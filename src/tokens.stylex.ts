import * as stylex from "@stylexjs/stylex";

const DARK = "@media (prefers-color-scheme: dark)";

export const colors = stylex.defineVars({
  bg: {
    default: "#fafaf8",
    [DARK]: "#0e0e0d",
  },
  text: {
    default: "#181816",
    [DARK]: "#efeee9",
  },
  textMuted: {
    default: "#6b695f",
    [DARK]: "#a4a39a",
  },
  link: {
    default: "#181816",
    [DARK]: "#efeee9",
  },
  linkUnderline: {
    default: "#b5b3aa",
    [DARK]: "#4d4c46",
  },
  linkUnderlineHover: {
    default: "#181816",
    [DARK]: "#efeee9",
  },
  previewBg: {
    default: "#ffffff",
    [DARK]: "#181816",
  },
  previewBorder: {
    default: "rgba(24, 24, 22, 0.14)",
    [DARK]: "rgba(239, 238, 233, 0.16)",
  },
  previewShadow: {
    default: "0 12px 32px rgba(24, 24, 22, 0.14), 0 2px 6px rgba(24, 24, 22, 0.06)",
    [DARK]: "0 14px 36px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.35)",
  },
});

export const fonts = stylex.defineVars({
  // Site-wide text face.
  text: '"Maple Mono Variable", "Maple Mono", ui-monospace, Menlo, Consolas, monospace',
});
