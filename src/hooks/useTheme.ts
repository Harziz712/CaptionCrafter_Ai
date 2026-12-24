import { useState } from "react";

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("captioncrafter:theme", next ? "dark" : "light");
    } catch {
      // The choice still applies until the page is closed.
    }
    setDark(next);
  };

  return { dark, toggle };
}
