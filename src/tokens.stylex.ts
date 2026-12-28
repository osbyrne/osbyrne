import * as stylex from "@stylexjs/stylex";

const DARK = "@media (prefers-color-scheme: dark)";

export const colors = stylex.defineVars({
  bg: {
    default: "#fafaf9",
    [DARK]: "#0c0c0b",
  },
  surface: {
    default: "#ffffff",
    [DARK]: "#141413",
  },
  surfaceHover: {
    default: "#f5f5f3",
    [DARK]: "#1c1c1a",
  },
  border: {
    default: "#e7e5e0",
    [DARK]: "#272724",
  },
  borderStrong: {
    default: "#d2cfc7",
    [DARK]: "#3c3c37",
  },
  text: {
    default: "#161614",
    [DARK]: "#f2f1ed",
  },
  textMuted: {
    default: "#5b5a54",
    [DARK]: "#9e9d95",
  },
  textSubtle: {
    default: "#7d7b73",
    [DARK]: "#78776f",
  },
  accent: {
    default: "#161614",
    [DARK]: "#f2f1ed",
  },
  accentText: {
    default: "#fafaf9",
    [DARK]: "#0c0c0b",
  },
  link: {
    default: "#1f5eff",
    [DARK]: "#7aa2ff",
  },
  pillBg: {
    default: "#f0efe9",
    [DARK]: "#1f1f1c",
  },
  pillText: {
    default: "#4a4943",
    [DARK]: "#b5b4ac",
  },
});

export const lightTheme = stylex.createTheme(colors, {
  bg: "#fafaf9",
  surface: "#ffffff",
  surfaceHover: "#f5f5f3",
  border: "#e7e5e0",
  borderStrong: "#d2cfc7",
  text: "#161614",
  textMuted: "#5b5a54",
  textSubtle: "#7d7b73",
  accent: "#161614",
  accentText: "#fafaf9",
  link: "#1f5eff",
  pillBg: "#f0efe9",
  pillText: "#4a4943",
});

export const darkTheme = stylex.createTheme(colors, {
  bg: "#0c0c0b",
  surface: "#141413",
  surfaceHover: "#1c1c1a",
  border: "#272724",
  borderStrong: "#3c3c37",
  text: "#f2f1ed",
  textMuted: "#9e9d95",
  textSubtle: "#78776f",
  accent: "#f2f1ed",
  accentText: "#0c0c0b",
  link: "#7aa2ff",
  pillBg: "#1f1f1c",
  pillText: "#b5b4ac",
});

export const fonts = stylex.defineVars({
  body: '"Computer Modern Serif", "CMU Serif", Georgia, serif',
  display: '"Instrument Serif", "Computer Modern Serif", Georgia, serif',
});
