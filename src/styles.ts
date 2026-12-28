import * as stylex from "@stylexjs/stylex";
import { colors, fonts } from "./tokens.stylex";

const MOBILE = "@media (max-width: 600px)";

export const styles = stylex.create({
  html: {
    colorScheme: "light dark",
    WebkitFontSmoothing: "antialiased",
    MozOsxFontSmoothing: "grayscale",
  },
  body: {
    margin: 0,
    padding: 0,
    backgroundColor: colors.bg,
    color: colors.text,
    fontFamily: fonts.serif,
    fontSize: "19px",
    lineHeight: 1.7,
  },
  page: {
    minHeight: "100dvh",
    backgroundColor: colors.bg,
    color: colors.text,
    fontFamily: fonts.serif,
  },
  article: {
    boxSizing: "border-box",
    maxWidth: "640px",
    marginInline: "auto",
    paddingTop: {
      default: "88px",
      [MOBILE]: "48px",
    },
    paddingBottom: {
      default: "96px",
      [MOBILE]: "64px",
    },
    paddingInline: {
      default: "28px",
      [MOBILE]: "20px",
    },
  },
  heading: {
    margin: 0,
    marginBottom: "24px",
    fontFamily: fonts.serif,
    fontSize: {
      default: "34px",
      [MOBILE]: "28px",
    },
    fontWeight: 700,
    lineHeight: 1.15,
    color: colors.text,
  },
  paragraph: {
    margin: 0,
    marginBottom: "22px",
    fontFamily: fonts.serif,
    fontSize: {
      default: "19px",
      [MOBILE]: "18px",
    },
    lineHeight: 1.72,
    color: colors.text,
  },
  mutedParagraph: {
    margin: 0,
    marginTop: "40px",
    fontFamily: fonts.serif,
    fontSize: "16px",
    lineHeight: 1.65,
    color: colors.textMuted,
  },
  projectName: {
    fontWeight: 700,
    color: colors.link,
    textDecorationLine: "underline",
    textDecorationThickness: "1px",
    textUnderlineOffset: "3px",
    textDecorationColor: {
      default: colors.linkUnderline,
      ":hover": colors.linkUnderlineHover,
    },
  },
  link: {
    color: colors.link,
    textDecorationLine: "underline",
    textDecorationThickness: "1px",
    textUnderlineOffset: "3px",
    textDecorationColor: {
      default: colors.linkUnderline,
      ":hover": colors.linkUnderlineHover,
    },
  },
});
