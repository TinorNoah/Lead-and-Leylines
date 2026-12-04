"use client";

import {
  createContext,
  createElement,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type SiteTheme = "light" | "dark";
export type DualityMode = "lead" | "leyline";
export type ReducedMotionPref = "system" | "on" | "off";

type PreferencesSnapshot = {
  initialMode: DualityMode;
  initialTheme: SiteTheme;
};

const PreferencesContext = createContext<PreferencesSnapshot>({
  initialMode: "lead",
  initialTheme: "dark",
});

export function PreferencesProvider({
  initialMode,
  initialTheme,
  children,
}: PreferencesSnapshot & { children: ReactNode }) {
  return createElement(
    PreferencesContext.Provider,
    { value: { initialMode, initialTheme } },
    children,
  );
}

function writePreferenceCookie(name: string, value: string): void {
  try {
    document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors in restricted contexts.
  }
}

function subscribeDataAttr(attr: string, callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [attr],
  });
  return () => observer.disconnect();
}

export function useThemePreference(): [SiteTheme, (next: SiteTheme) => void] {
  const { initialTheme } = useContext(PreferencesContext);
  const theme = useSyncExternalStore<SiteTheme>(
    (cb) => subscribeDataAttr("data-theme", cb),
    () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"),
    () => initialTheme,
  );

  function setTheme(next: SiteTheme) {
    document.documentElement.setAttribute("data-theme", next);
    writePreferenceCookie("ll-theme", next);
    try {
      localStorage.setItem("ll-theme", next);
    } catch {
      // Ignore storage quota / privacy mode errors.
    }
  }

  return [theme, setTheme];
}

export function useModePreference(): [DualityMode, (next: DualityMode) => void] {
  const { initialMode } = useContext(PreferencesContext);
  const mode = useSyncExternalStore<DualityMode>(
    (cb) => subscribeDataAttr("data-mode", cb),
    () => (document.documentElement.getAttribute("data-mode") === "leyline" ? "leyline" : "lead"),
    () => initialMode,
  );

  function setMode(next: DualityMode) {
    document.documentElement.setAttribute("data-mode", next);
    writePreferenceCookie("ll-mode", next);
    try {
      localStorage.setItem("ll-mode", next);
    } catch {
      // Ignore storage errors.
    }
  }

  return [mode, setMode];
}

export function useReducedMotionPreference(): [
  ReducedMotionPref,
  (next: ReducedMotionPref) => void,
  boolean,
] {
  const pref = useSyncExternalStore<ReducedMotionPref>(
    (cb) => subscribeDataAttr("data-reduced-motion", cb),
    () => {
      const attr = document.documentElement.getAttribute("data-reduced-motion");
      if (attr === "true") return "on";
      if (attr === "false") return "off";
      return "system";
    },
    () => "system",
  );

  const systemReduced = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  function setPref(next: ReducedMotionPref) {
    if (next === "on") {
      document.documentElement.setAttribute("data-reduced-motion", "true");
    } else if (next === "off") {
      document.documentElement.setAttribute("data-reduced-motion", "false");
    } else {
      document.documentElement.removeAttribute("data-reduced-motion");
    }
    try {
      localStorage.setItem("ll-reduced-motion", next);
    } catch {
      // Ignore storage errors.
    }
  }

  const effective = pref === "on" ? true : pref === "off" ? false : systemReduced;
  return [pref, setPref, effective];
}

const noopSubscribe = () => () => {};

function getIsAppleSnapshot(): boolean {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const platform = nav.userAgentData?.platform ?? navigator.platform ?? navigator.userAgent ?? "";
  return /mac|iphone|ipad|ipod/i.test(platform);
}

export function useIsApplePlatform(): boolean {
  return useSyncExternalStore(noopSubscribe, getIsAppleSnapshot, () => true);
}

export function useMediaQuery(query: string, serverFallback = false): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => serverFallback,
  );
}
