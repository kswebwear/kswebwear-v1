"use client";

import { Moon, Sun } from "lucide-react";
import clsx from "clsx";

// The theme lives on <html data-theme>, not in React state: the layout's inline script sets it
// before first paint, and the icons below follow it through CSS, so nothing re-renders or flashes.
const toggle = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme !== "dark";
  if (dark) root.dataset.theme = "dark";
  else delete root.dataset.theme;
  try {
    localStorage.setItem("ks-theme", dark ? "dark" : "light");
  } catch {
    // Private mode: the choice just won't survive a reload.
  }
};

export default function ThemeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Light / dark theme"
      className={clsx(
        "flex h-ks-tap w-ks-tap flex-none items-center justify-center border border-ks-line text-ks-ink hover:border-ks-ink",
        className
      )}
    >
      <Moon size={18} aria-hidden="true" className="dark:hidden" />
      <Sun size={18} aria-hidden="true" className="hidden dark:block" />
    </button>
  );
}
