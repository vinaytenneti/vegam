/**
 * The app's theme: Light, Dark, or System (follow the computer's setting). The shell's CSS reads the hidden
 * #th-light / #th-dark radios, so applying a theme means checking one of them. The choice is kept on this device.
 */
export type ThemePref = "light" | "dark" | "system";

const KEY = "vegham-theme";
const EVENT = "vg-theme";

export function getThemePref(): ThemePref {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "light" || v === "dark") return v;
  } catch {
    // Storage can be blocked; fall back to the system setting.
  }
  return "system";
}

const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

export function applyTheme(pref: ThemePref = getThemePref()) {
  const dark = pref === "dark" || (pref === "system" && systemDark());
  const el = document.getElementById(dark ? "th-dark" : "th-light") as HTMLInputElement | null;
  if (el) el.checked = true;
}

export function setThemePref(pref: ThemePref) {
  try {
    if (pref === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, pref);
  } catch {
    // Still applies for this visit.
  }
  applyTheme(pref);
  window.dispatchEvent(new CustomEvent(EVENT, { detail: pref }));
}

/** Calls back when the theme choice changes anywhere in the app. */
export function onThemePref(cb: (pref: ThemePref) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<ThemePref>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

/** Keeps the app in step with the computer while the choice is System. */
export function followSystem() {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = () => {
    if (getThemePref() === "system") applyTheme("system");
  };
  applyTheme();
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
