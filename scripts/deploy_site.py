#!/usr/bin/env python3
"""Trigger, monitor, and configure Dokploy deployments for the mod-index site.

Reads DOKPLOY_URL, DOKPLOY_API_KEY, DOKPLOY_APP_ID, and optional SITE_HEALTH_URL
from the environment or repo-root .env via scripts/envfile.py.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT / "scripts") not in sys.path:
    sys.path.insert(0, str(ROOT / "scripts"))

from envfile import load_env_file  # noqa: E402

DEFAULT_WATCH_PATHS = ["site/**", "docs/installed/catalog.json"]
POLL_INTERVAL_S = 5
DEPLOY_TIMEOUT_S = 600


def require_config() -> tuple[str, str, str, str]:
    load_env_file(ROOT / ".env")
    base_url = os.environ.get("DOKPLOY_URL", "").strip().rstrip("/")
    api_key = os.environ.get("DOKPLOY_API_KEY", "").strip()
    app_id = os.environ.get("DOKPLOY_APP_ID", "").strip()
    health_url = os.environ.get("SITE_HEALTH_URL", "").strip()

    missing = [
        name
        for name, val in [
            ("DOKPLOY_URL", base_url),
            ("DOKPLOY_API_KEY", api_key),
            ("DOKPLOY_APP_ID", app_id),
        ]
        if not val
    ]
    if missing:
        raise SystemExit(
            f"Missing required config in environment or .env: {', '.join(missing)}"
        )
    return base_url, api_key, app_id, health_url


def api_request(
    base_url: str,
    api_key: str,
    path: str,
    *,
    method: str = "GET",
    payload: dict[str, Any] | None = None,
) -> Any:
    url = f"{base_url}{path}"
    headers = {
        "x-api-key": api_key,
        "Accept": "application/json",
    }
    data: bytes | None = None
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload).encode("utf-8")

    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw = resp.read().decode("utf-8").strip()
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace").strip()
        raise SystemExit(f"Dokploy API {method} {path} failed ({exc.code}): {body[:300]}")


def fetch_app(base_url: str, api_key: str, app_id: str) -> dict[str, Any]:
    qs = urllib.parse.urlencode({"applicationId": app_id})
    return api_request(base_url, api_key, f"/api/application.one?{qs}")


def sorted_deployments(app: dict[str, Any]) -> list[dict[str, Any]]:
    deps = list(app.get("deployments") or [])
    deps.sort(key=lambda d: d.get("createdAt") or "", reverse=True)
    return deps


def resolve_health_url(app: dict[str, Any], configured: str) -> str:
    if configured:
        return configured
    for dom in app.get("domains") or []:
        host = (dom.get("host") or "").strip()
        if host:
            scheme = "https" if dom.get("https") else "http"
            return f"{scheme}://{host}/api/health"
    return ""


def print_status(app: dict[str, Any]) -> None:
    deps = sorted_deployments(app)
    latest = deps[0] if deps else None
    domains = [d.get("host") for d in (app.get("domains") or []) if d.get("host")]
    print(f"Application:  {app.get('name')} ({app.get('appName')})")
    print(f"Source:       {app.get('sourceType')} {app.get('owner')}/{app.get('repository')} @ {app.get('branch')}")
    print(f"Auto-deploy:  {app.get('autoDeploy')} (trigger: {app.get('triggerType')})")
    print(f"Watch paths:  {app.get('watchPaths') or []}")
    print(f"Status:       {app.get('applicationStatus')}")
    if domains:
        print(f"Domains:      {', '.join(domains)}")
    if latest:
        title = (latest.get("title") or "").splitlines()[0][:80]
        print(
            f"Latest build: {latest.get('status')} | {latest.get('createdAt')} | "
            f"{latest.get('deploymentId')} | {title}"
        )


def poll_deployment(
    base_url: str,
    api_key: str,
    app_id: str,
    previous_ids: set[str],
    *,
    timeout_s: int = DEPLOY_TIMEOUT_S,
) -> dict[str, Any]:
    start = time.monotonic()
    target_id: str | None = None
    last_status = ""

    while time.monotonic() - start < timeout_s:
        app = fetch_app(base_url, api_key, app_id)
        deps = sorted_deployments(app)
        if target_id is None:
            for d in deps:
                did = d.get("deploymentId")
                if did and did not in previous_ids:
                    target_id = did
                    break
            if target_id is None and deps and deps[0].get("status") == "running":
                target_id = deps[0].get("deploymentId")

        current = next((d for d in deps if d.get("deploymentId") == target_id), None)
        if current:
            status = str(current.get("status") or "unknown")
            elapsed = int(time.monotonic() - start)
            if status != last_status or elapsed % 15 == 0:
                print(f"[{elapsed:>3d}s] deployment {target_id}: {status}", flush=True)
                last_status = status
            if status == "done":
                return current
            if status == "error":
                msg = current.get("errorMessage") or current.get("description") or "build failed"
                log_path = current.get("logPath") or ""
                raise SystemExit(
                    f"Deployment {target_id} failed: {msg}"
                    + (f" (logPath: {log_path})" if log_path else "")
                )

        time.sleep(POLL_INTERVAL_S)

    raise SystemExit(f"Timed out after {timeout_s}s waiting for Dokploy deployment.")


def check_health(health_url: str, retries: int = 6) -> None:
    if not health_url:
        return
    for attempt in range(1, retries + 1):
        try:
            req = urllib.request.Request(
                health_url,
                headers={
                    "Accept": "application/json",
                    "User-Agent": "lead-and-leylines-deploy/1.0",
                },
            )
            with urllib.request.urlopen(req, timeout=10) as resp:
                body = resp.read().decode("utf-8", errors="replace").strip()
                if resp.status == 200:
                    print(f"Health OK ({resp.status}) at {health_url}: {body}")
                    return
        except Exception as exc:
            if attempt == retries:
                raise SystemExit(f"Health check failed at {health_url}: {exc}")
        time.sleep(5)


def setup_autodeploy(
    base_url: str,
    api_key: str,
    app_id: str,
    *,
    branch: str | None,
    watch_paths: list[str] | None,
) -> None:
    payload: dict[str, Any] = {
        "applicationId": app_id,
        "autoDeploy": True,
        "triggerType": "push",
    }
    if branch:
        payload["branch"] = branch
    if watch_paths is not None:
        payload["watchPaths"] = watch_paths

    api_request(base_url, api_key, "/api/application.update", method="POST", payload=payload)
    app = fetch_app(base_url, api_key, app_id)
    print("Updated auto-deploy configuration:")
    print_status(app)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--status",
        action="store_true",
        help="Show Dokploy application and latest deployment status without deploying.",
    )
    parser.add_argument(
        "--setup-autodeploy",
        action="store_true",
        help="Ensure autoDeploy=true and triggerType=push on the Dokploy app.",
    )
    parser.add_argument(
        "--watch-paths",
        nargs="*",
        default=None,
        help="Optional watchPaths for --setup-autodeploy (omit to keep current, pass empty to clear, or pass paths).",
    )
    parser.add_argument(
        "--branch",
        default=None,
        help="Optional Git branch override for --setup-autodeploy.",
    )
    parser.add_argument(
        "--wait-active",
        action="store_true",
        help="If a deployment is already running, wait for it instead of triggering a second deploy.",
    )
    args = parser.parse_args()

    base_url, api_key, app_id, configured_health = require_config()

    if args.status:
        print_status(fetch_app(base_url, api_key, app_id))
        return

    if args.setup_autodeploy:
        watch = DEFAULT_WATCH_PATHS if args.watch_paths == [] else args.watch_paths
        setup_autodeploy(
            base_url,
            api_key,
            app_id,
            branch=args.branch,
            watch_paths=watch,
        )
        return

    app = fetch_app(base_url, api_key, app_id)
    deps = sorted_deployments(app)
    previous_ids = {d["deploymentId"] for d in deps if d.get("deploymentId")}

    if args.wait_active and deps and deps[0].get("status") == "running":
        running_id = deps[0]["deploymentId"]
        print(f"Waiting for active deployment {running_id}...")
        previous_ids.discard(running_id)
    else:
        print(f"Triggering Dokploy deployment for {app.get('appName')}...")
        api_request(
            base_url,
            api_key,
            "/api/application.deploy",
            method="POST",
            payload={"applicationId": app_id},
        )

    poll_deployment(base_url, api_key, app_id, previous_ids)
    health_url = resolve_health_url(app, configured_health)
    check_health(health_url)


if __name__ == "__main__":
    main()
