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
    default: "#52514b",
    [DARK]: "#a3a29a",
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
});

export const fonts = stylex.defineVars({
  serif: '"Computer Modern Serif", "CMU Serif", Georgia, serif',
});
