"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "kanjimocha_dark_mode";
const CHANGE_EVENT = "kanjimocha-dark-mode-change";
let inMemoryDarkMode: boolean | undefined;

function getDarkModeSnapshot(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) return stored === "true";
  } catch {
    return inMemoryDarkMode ?? window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  return inMemoryDarkMode ?? window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function subscribe(onChange: () => void): () => void {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      inMemoryDarkMode = undefined;
      onChange();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  mediaQuery.addEventListener("change", onChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
    mediaQuery.removeEventListener("change", onChange);
  };
}

export function useDarkMode() {
  const isDark = useSyncExternalStore(
    subscribe,
    getDarkModeSnapshot,
    () => false,
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggle = useCallback(() => {
    const next = !getDarkModeSnapshot();
    inMemoryDarkMode = next;
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch (error) {
      console.error("Gagal menyimpan preferensi mode gelap:", error);
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { isDark, toggle };
}
