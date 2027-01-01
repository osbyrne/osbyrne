import * as stylex from "@stylexjs/stylex";
import { colors, fonts } from "./tokens.stylex";

const MOBILE = "@media (max-width: 600px)";

// A project title is "icon, gap, name". These must match `icon` and `projectLink`.
const ICON_SIZE = "0.76em";
const ICON_GAP = "0.34em";

// Where the text of a title begins, measured from the icon's left edge.
const TITLE_TEXT_START = `calc(${ICON_SIZE} + ${ICON_GAP})`;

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
    fontFamily: fonts.text,
    fontSize: "19px",
    lineHeight: 1.7,
  },
  page: {
    minHeight: "100dvh",
    backgroundColor: colors.bg,
    color: colors.text,
    fontFamily: fonts.text,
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
    fontFamily: fonts.text,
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
    fontFamily: fonts.text,
    fontSize: {
      default: "18px",
      [MOBILE]: "17px",
    },
    lineHeight: 1.6,
  },
  sectionHeading: {
    margin: 0,
    marginBottom: "10px",
    fontSize: "22px",
    lineHeight: 1.25,
  },
  readingHeading: {
    marginTop: "24px",
  },
  readingList: {
    margin: 0,
  },
  homepagePhoto: {
    display: "block",
    maxWidth: "100%",
    maxHeight: {
      default: "max(1px, calc(100svh - 160px))",
      [MOBILE]: "max(1px, calc(100svh - 120px))",
    },
    width: "auto",
    height: "auto",
    objectFit: "contain",
    marginBottom: "24px",
  },
  projectList: {
    // One grid for the whole table so the header row and every project share
    // the same column edges: "Last commit" over the dates, "Project" over the
    // titles and descriptions.
    display: "grid",
    gridTemplateColumns: "max-content minmax(0, 1fr)",
    columnGap: {
      default: "1.5em",
      [MOBILE]: "1em",
    },
    alignItems: "baseline",
    fontFamily: fonts.text,
    fontSize: {
      default: "19px",
      [MOBILE]: "18px",
    },
    lineHeight: 1.72,
    color: colors.text,
  },
  columnHeader: {
    // Slightly smaller than the data so "Last commit" stays narrower than the
    // yyyy-mm-dd dates and the date column keeps its width.
    fontSize: "0.85em",
    color: colors.textMuted,
    paddingBottom: "6px",
  },
  project: {
    margin: 0,
    marginBottom: "22px",
  },
  projectDate: {
    // yyyy-mm-dd: tabular figures keep every date the same width, and no-wrap
    // keeps the hyphens from becoming line-break points on narrow screens.
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
    color: colors.textMuted,
  },
  projectName: {
    display: "block",
  },
  projectDescription: {
    display: "block",
    // The description starts under the title's text, not its icon.
    marginInlineStart: TITLE_TEXT_START,
    textWrap: "pretty",
  },
  linkGroup: {
    // "(Twitter, Instagram)" moves to the next line as a unit instead of
    // stranding a lone link; narrower than that, it wraps on its own.
    display: "inline-block",
    maxWidth: "100%",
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
  projectLink: {
    fontWeight: 700,
    color: colors.link,
    textDecorationLine: "none",
    display: "inline-flex",
    alignItems: "baseline",
    gap: ICON_GAP,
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
    width: ICON_SIZE,
    height: ICON_SIZE,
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
