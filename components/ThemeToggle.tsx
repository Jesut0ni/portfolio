"use client";

import { useEffect, useState } from "react";

// The saved theme is applied in the layout before the page paints.
export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    setDark(next);
    try {
      localStorage.theme = next ? "dark" : "light";
    } catch {
      // Private browsing can block storage. The switch still works for this visit.
    }
  }

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark">
      {dark ? "Light" : "Dark"}
    </button>
  );
}
