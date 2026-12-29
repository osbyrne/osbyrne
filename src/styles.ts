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
    marginBottom: "14px",
    fontFamily: fonts.serif,
    fontSize: {
      default: "34px",
      [MOBILE]: "28px",
    },
    fontWeight: 700,
    lineHeight: 1.15,
    color: colors.text,
  },
  socialList: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: "18px",
    rowGap: "6px",
    margin: 0,
    marginBottom: "34px",
    fontFamily: fonts.serif,
    fontSize: {
      default: "18px",
      [MOBILE]: "17px",
    },
    lineHeight: 1.6,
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
  linkAnchor: {
    position: "relative",
    display: "inline-block",
  },
  link: {
    color: colors.link,
    textDecorationLine: "none",
    display: "inline-flex",
    alignItems: "baseline",
    gap: "0.34em",
  },
  projectName: {
    fontWeight: 700,
    color: colors.link,
    textDecorationLine: "none",
    display: "inline-flex",
    alignItems: "baseline",
    gap: "0.34em",
  },
  linkLabel: {
    textDecorationLine: "underline",
    textDecorationThickness: "1px",
    textUnderlineOffset: "3px",
    textDecorationColor: {
      default: colors.linkUnderline,
      ":hover": colors.linkUnderlineHover,
    },
  },
  icon: {
    display: "inline-block",
    width: "0.76em",
    height: "0.76em",
    flexShrink: 0,
    transform: "translateY(0.08em)",
    color: colors.text,
    opacity: 0.35,
  },
  previewCard: {
    position: "absolute",
    left: 0,
    zIndex: 20,
    width: "max-content",
    lineHeight: 0,
    borderRadius: "10px",
    overflow: "hidden",
    backgroundColor: colors.previewBg,
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: colors.previewBorder,
    boxShadow: colors.previewShadow,
    pointerEvents: "none",
    display: {
      default: "block",
      [MOBILE]: "none",
    },
  },
  previewAbove: {
    bottom: "calc(100% + 10px)",
  },
  previewBelow: {
    top: "calc(100% + 10px)",
  },
  previewImage: {
    display: "block",
    maxWidth: "300px",
    maxHeight: "200px",
    width: "auto",
    height: "auto",
    borderRadius: "10px",
    objectFit: "cover",
  },
});
