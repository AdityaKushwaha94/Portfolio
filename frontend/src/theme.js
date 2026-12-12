const KEY = "theme";

export const isDark = () => document.documentElement.classList.contains("dark");

export const setTheme = (dark, persist = true) => {
  document.documentElement.classList.toggle("dark", dark);
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", dark ? "#09090b" : "#ffffff"));
  if (persist) {
    try {
      localStorage.setItem(KEY, dark ? "dark" : "light");
    } catch {
      /* private mode: the choice lasts for this page only */
    }
  }
  window.dispatchEvent(new Event("themechange"));
};

export const toggleTheme = () => setTheme(!isDark());

// Until the visitor picks a theme, keep following the OS setting.
export const followSystem = () => {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const on = () => {
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      /* ignore */
    }
    setTheme(mq.matches, false);
  };
  mq.addEventListener("change", on);
  return () => mq.removeEventListener("change", on);
};
