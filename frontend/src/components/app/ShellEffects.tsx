"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Toaster, toast } from "@/components/app/Toast";

const THEME_KEY = "vegham-theme";

const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** On Windows and Linux the search shortcut is Ctrl K, so the label says so. */
function fixShortcutLabels() {
  if (isMac()) return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const hits: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (node.nodeValue?.trim() === "⌘K") hits.push(node);
  }
  hits.forEach((node) => (node.nodeValue = "Ctrl K"));
}

/** What a button says when it's pressed in this preview, which has no backend yet. */
function buttonMessage(label: string) {
  const l = label.toLowerCase();
  if (/^(save|done|apply|update)/.test(l)) return "Saved";
  if (/^(copy|copy link)/.test(l)) return "Copied";
  if (/^(discard|cancel|reset)/.test(l)) return "Changes discarded";
  if (/^(export|download)/.test(l)) return "Export started. This is sample data.";
  if (/^(add|new|create|invite|connect|upload|import)/.test(l)) return `${label}: this opens in the full app. This is a preview.`;
  if (/^(call|test|start|try|play)/.test(l)) return `${label}: available once a number is connected.`;
  return `${label}: this works in the full app. This is a preview.`;
}

/**
 * Makes the ported pages respond in the browser: switches, chips, tabs, choice cards and radios change when
 * clicked, and buttons that don't go anywhere yet say what they would do. Nothing is saved.
 */
function onDemoClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null;
  const main = target?.closest(".app main");
  if (!target || !main || target.closest(".ib")) return; // Conversations handles its own clicks.
  if (target.closest("a[href], input, textarea, label[for], button[type=submit]")) return;

  const sw = target.closest<HTMLElement>(".sw, .tg");
  if (sw) {
    sw.classList.toggle("on");
    return;
  }

  const seg = target.closest<HTMLElement>(".perm > span, .seg > span, .seg > button");
  if (seg) {
    seg.parentElement?.querySelectorAll(":scope > .on").forEach((el) => el.classList.remove("on"));
    seg.classList.add("on");
    return;
  }

  const chip = target.closest<HTMLElement>(".chip2");
  if (chip) {
    const group = chip.parentElement;
    const multi = (group?.querySelectorAll(":scope > .chip2.on").length ?? 0) > 1;
    if (multi) chip.classList.toggle("on");
    else {
      group?.querySelectorAll(":scope > .chip2.on").forEach((el) => el.classList.remove("on"));
      chip.classList.add("on");
    }
    return;
  }

  const pick = target.closest<HTMLElement>(".pick");
  if (pick && !pick.matches("tr")) {
    const group = Array.from(pick.parentElement?.querySelectorAll<HTMLElement>(":scope > .pick") ?? []);
    const on = group.filter((el) => el.classList.contains("on"));
    const tick = on[0]?.querySelector(":scope > .tick");
    if (on.length > 1) {
      // Several can be chosen here, so the card toggles.
      if (pick.classList.contains("on")) {
        pick.classList.remove("on");
        pick.querySelector(":scope > .tick")?.remove();
      } else {
        pick.classList.add("on");
        if (tick) pick.prepend(tick.cloneNode(true));
      }
    } else if (!pick.classList.contains("on")) {
      on.forEach((el) => el.classList.remove("on"));
      pick.classList.add("on");
      if (tick) pick.prepend(tick);
    }
    return;
  }

  const radioRow = target.closest<HTMLElement>(".radio")?.parentElement ?? target.closest<HTMLElement>(":has(> .radio)");
  if (radioRow?.parentElement) {
    radioRow.parentElement.querySelectorAll(".radio.on").forEach((el) => el.classList.remove("on"));
    radioRow.querySelector(":scope > .radio")?.classList.add("on");
    return;
  }

  const row = target.closest<HTMLElement>("tbody tr");
  if (row && !row.querySelector("a[href]")) {
    const cell = row.querySelector("td");
    const initials = cell?.querySelector(".av")?.textContent ?? "";
    const name = cell?.textContent?.trim().slice(initials.trim().length).replace(/\s+/g, " ").trim();
    toast(`${name ? name + ": a" : "A"} full profile opens here in the live app. Ryan Mitchell's is the sample.`);
    return;
  }

  const btn = target.closest<HTMLElement>(".obtn, .pbtn, .stab, .sel");
  if (btn) {
    if (btn.classList.contains("stab")) {
      btn.parentElement?.querySelectorAll(":scope > .stab").forEach((el) => el.classList.remove("on"));
      btn.classList.add("on");
      return;
    }
    const label = (btn.textContent || "").replace(/\s+/g, " ").trim();
    if (label) toast(buttonMessage(label));
  }
}

/**
 * The shell's menus, settings pop-up and theme are driven by hidden radio inputs, as in the design boards.
 * This closes any open menu when the page changes, opens search with Cmd+K or Ctrl+K, closes pop-ups with Escape,
 * follows the system's light or dark setting until a theme is chosen, and makes the preview pages clickable.
 */
export default function ShellEffects() {
  const path = usePathname();

  useEffect(() => {
    const none = document.getElementById("ov-none") as HTMLInputElement | null;
    if (none) none.checked = true;
    fixShortcutLabels();
  }, [path]);

  useEffect(() => {
    // Cmd+K or Ctrl+K opens search; Escape closes any open menu or pop-up.
    const onKey = (e: KeyboardEvent) => {
      const pick = (id: string) => {
        const el = document.getElementById(id) as HTMLInputElement | null;
        if (el) el.checked = true;
      };
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        pick("ov-pal");
      } else if (e.key === "Escape") {
        pick("ov-none");
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onDemoClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDemoClick);
    };
  }, []);

  useEffect(() => {
    const light = document.getElementById("th-light") as HTMLInputElement | null;
    const dark = document.getElementById("th-dark") as HTMLInputElement | null;
    if (!light || !dark) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      // Storage can be blocked; the system setting is followed instead.
    }
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      if (saved) return;
      (system.matches ? dark : light).checked = true;
    };
    if (saved === "dark") dark.checked = true;
    else if (saved === "light") light.checked = true;
    else follow();
    system.addEventListener("change", follow);

    const save = () => {
      saved = dark.checked ? "dark" : "light";
      try {
        localStorage.setItem(THEME_KEY, saved);
      } catch {
        // Ignored for the same reason.
      }
    };
    light.addEventListener("change", save);
    dark.addEventListener("change", save);
    return () => {
      system.removeEventListener("change", follow);
      light.removeEventListener("change", save);
      dark.removeEventListener("change", save);
    };
  }, []);

  return <Toaster />;
}
