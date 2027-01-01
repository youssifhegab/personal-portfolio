export const THEME_STORAGE_KEY = "theme";

/**
 * Runs before the page is painted, so a saved choice never flashes the other theme.
 * Without a saved choice, the CSS follows the system setting.
 */
export const APPLY_SAVED_THEME = `try {
  const theme = localStorage.getItem("${THEME_STORAGE_KEY}");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {}`;
