/**
 * Semantic color palette for Rahau Sub.
 * Includes both Light and Dark mode variations.
 */
export const Colors = {
  light: {
    primary: "#2B2E80",        // Main branding blue
    secondary: "#1b6ca8",      // Darker Sky blue
    accent: "#1b6ca8",         // Matched to secondary
    background: "#f5f7fc",     // Page background
    surface: "#ffffff",        // Card/Modal background
    text: "#1a1f36",           // Heading text
    textMuted: "#6b7280",      // Subtitle/Body text
    border: "#e4e9ff",         // Light borders
    inputBorder: "#d7dcf4",    // Form borders
    success: "#20a85b",
    error: "#d14343",
    icon: "#2b6cb0",
    tabActive: "#2B2E80",
    tabInactive: "#a0aec0",
    gradient: ["#1b6ca8", "#16113a"] as const,
  },
  dark: {
    primary: "#4c51bf",        // Lighter blue for dark contrast
    secondary: "#2A98CF",
    accent: "#63b3ed",
    background: "#0f172a",     // Slate-900
    surface: "#1e293b",        // Slate-800
    text: "#f8fafc",           // Slate-50
    textMuted: "#94a3b8",      // Slate-400
    border: "#334155",         // Slate-700
    inputBorder: "#475569",    // Slate-600
    success: "#4ade80",
    error: "#f87171",
    icon: "#63b3ed",
    tabActive: "#f8fafc",
    tabInactive: "#64748b",
    gradient: ["#1b6ca8", "#16113a"] as const, // Subtle dark gradient
  },
};

export type ThemeType = "light" | "dark";
