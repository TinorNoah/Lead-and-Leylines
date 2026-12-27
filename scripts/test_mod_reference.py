#!/usr/bin/env python3
"""Walk the reference check through an add, an update, a removal, and an override change on a tiny fake pack.

Run: python3 scripts/test_mod_reference.py
"""

from __future__ import annotations

import contextlib
import hashlib
import io
import tempfile
import zipfile
from collections import defaultdict
from pathlib import Path

import mod_reference as ref


def fake_mod(slug: str, version: str, depends: str = "") -> None:
    """A jar in the cache plus its packwiz file."""
    raw = io.BytesIO()
    with zipfile.ZipFile(raw, "w") as zf:
        toml = f'[[mods]]\nmodId = "{slug}"\nversion = "{version}"\n'
        if depends:
            toml += f'[[dependencies.{slug}]]\nmodId = "{depends}"\ntype = "required"\n'
        zf.writestr("META-INF/neoforge.mods.toml", toml)
    digest = hashlib.sha1(raw.getvalue()).hexdigest()
    (ref.CACHE_JARS / digest).write_bytes(raw.getvalue())
    (ref.PACK / "mods" / f"{slug}.pw.toml").write_text(
        f'name = "{slug}"\nfilename = "{slug}-{version}.jar"\nside = "both"\n[download]\nhash-format = "sha1"\nhash = "{digest}"\n')


def fake_page(path: str, body: str) -> None:
    page = ref.page_of(path)
    page.parent.mkdir(parents=True, exist_ok=True)
    page.write_text(f'+++\npath = "{path}"\nkind = "content"\nstatus = "verified"\nevidence = ["code"]\nchecked = 2026-01-01\n+++\n\n# Page\n\n{body}\n\n## Evidence\n\n- x\n')


def problems() -> dict[str, list[str]]:
    ref.override_index.cache_clear()
    return dict(ref.check_problems()[0])


def stamp(*paths: str) -> None:
    ref.override_index.cache_clear()
    with contextlib.redirect_stdout(io.StringIO()):
        assert ref.cmd_stamp(list(paths)) == 0


def main() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        ref.ROOT, ref.PACK, ref.REF = root, root / "pack", root / "docs" / "mods" / "reference"
        ref.COVERAGE, ref.CACHE_JARS = ref.REF / "coverage.json", root / "cache"
        ref._prism_files = lambda: defaultdict(list)
        ref.PACK_PAGES = {"pack/configs": ["config/**"]}
        for folder in (ref.PACK / "mods", ref.PACK / "config", ref.CACHE_JARS, ref.REF / "data"):
            folder.mkdir(parents=True)
        (ref.PACK / "config" / "alpha-common.toml").write_text("speed = 1\n")
        fake_mod("alpha", "1.0")
        fake_mod("beta", "1.0", depends="alpha")
        fake_mod("gamma", "1.0")
        (ref.REF / "data" / "alpha.tsv").write_text("kind\tid\tname\nitem\talpha:sword\tSword\n")
        fake_page("mods/alpha.pw.toml", "| Name | ID |\n|---|---|\n| Sword | `alpha:sword` |")
        fake_page("mods/beta.pw.toml", "Adds to alpha.")
        fake_page("mods/gamma.pw.toml", "Stands alone. See [Alpha](alpha.md).")
        fake_page("pack/configs", "Speeds alpha up.")
        stamp("mods/alpha.pw.toml", "mods/beta.pw.toml", "mods/gamma.pw.toml", "pack/configs")
        assert problems() == {}, problems()

        # Add: only the new mod is named.
        fake_mod("delta", "1.0")
        found = problems()
        assert list(found) == ["missing"] and len(found["missing"]) == 1 and "delta" in found["missing"][0], found
        fake_page("mods/delta.pw.toml", "New.")
        assert "never stamped" in problems()["missing"][0]
        stamp("mods/delta.pw.toml")
        assert problems() == {}

        # Version-only update: that page is stale, its dependent and the page linking to it are listed, gamma's own record is not.
        fake_mod("alpha", "1.1")
        found = problems()
        assert list(found) == ["stale build"] and len(found["stale build"]) == 1, found
        assert "alpha-1.0.jar" in found["stale build"][0] and "alpha-1.1.jar" in found["stale build"][0]
        assert "recheck mods/beta.pw.toml, mods/gamma.pw.toml" in found["stale build"][0] and "delta" not in found["stale build"][0]
        stamp("mods/alpha.pw.toml")
        assert problems() == {}

        # Override change without any version change.
        (ref.PACK / "config" / "alpha-common.toml").write_text("speed = 2\n")
        assert [row.split(":")[0] for row in problems()["override changed"]] == ["mods/alpha.pw.toml", "pack/configs"]
        stamp("mods/alpha.pw.toml", "pack/configs")

        # New named content that no page explains.
        with (ref.REF / "data" / "alpha.tsv").open("a") as tsv:
            tsv.write("item\talpha:shield\tShield\n")
        assert "alpha:shield" in problems()["unexplained content"][0]
        fake_page("mods/alpha.pw.toml", "| Name | ID |\n|---|---|\n| Gear | `alpha:{sword,shield}` |")
        assert problems() == {}

        # Remove: the leftover page, the leftover record, and the pages that linked to it.
        (ref.PACK / "mods" / "alpha.pw.toml").unlink()
        found = problems()
        assert "recheck mods/beta.pw.toml, mods/gamma.pw.toml" in found["removed"][0] and set(found) == {"removed"}, found
        ref.page_of("mods/alpha.pw.toml").unlink()
        found = problems()
        assert "still in coverage.json" in found["removed"][0] and "alpha.md" in found["broken link"][0], found
        fake_page("mods/gamma.pw.toml", "Stands alone.")
        stamp("mods/gamma.pw.toml")  # stamping also drops records of removed mods
        assert problems() == {}, problems()
    print("ok: add, update, override change, new content, and removal each flag only the records that need work")


if __name__ == "__main__":
    main()
