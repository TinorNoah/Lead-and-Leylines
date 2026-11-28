"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribeTheme(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("ll-theme", next);
    } catch {
      // Ignore storage quota / privacy mode errors.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to Paper light mode" : "Switch to Slate dark mode"}
      title={theme === "dark" ? "Switch to Paper mode" : "Switch to Slate dark mode"}
      className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-rule bg-surface px-2.5 font-mono text-xs text-muted transition-colors hover:border-rule-strong hover:text-foreground"
    >
      {theme === "dark" ? (
        <Sun className="h-3.5 w-3.5 text-ocher" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-antwerp" />
      )}
      <span>{theme === "dark" ? "Paper" : "Slate"}</span>
    </button>
  );
}
