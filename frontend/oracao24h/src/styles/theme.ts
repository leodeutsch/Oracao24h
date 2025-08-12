import type { DefaultTheme } from "styled-components";

export const theme: DefaultTheme = {
  colors: {
    primary: "#7f1d1d",
    secondary: "#fff1f2",
    background: "#f9fafb",
    text: "#333333",
    textLight: "#6b7280",
    border: "#e5e7eb",
    colorfulBorder: "#fecaca",
    overlay: "rgba(0, 0, 0, 0.5)",
    primaryShade: "rgba(127, 29, 29, 0.8)",
    secondaryShade: "rgba(127, 29, 29, 0.5)",
  },
  fonts: {
    primary:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    heading:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  sizes: {
    maxWidth: "1200px",
    headerHeight: "80px",
  },
  transitions: {
    default: "0.3s ease",
    slow: "0.6s ease",
  },
  shadows: {
    small: "0 2px 4px rgba(0, 0, 0, 0.1)",
    medium: "0 4px 8px rgba(0, 0, 0, 0.2)",
    large: "0 8px 16px rgba(0, 0, 0, 0.3)",
  },
};
