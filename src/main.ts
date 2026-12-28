import * as stylex from "@stylexjs/stylex";
import { Effect, Layer, Schema } from "effect";
import { UiSchema } from "effect/ui";
import { BrowserHost, Html } from "effect/ui/html";
import { FILTER_OPTIONS, FilterCategory, PROJECTS, ThemeMode, type Project } from "./projects";
import { styles } from "./styles";
import { sx } from "./sx";
import { darkTheme, lightTheme } from "./tokens.stylex";

const AppModel = Schema.Struct({
  filter: FilterCategory,
  theme: ThemeMode,
});

const AppMessage = UiSchema.TaggedEnum({
  SelectedFilter: { filter: FilterCategory },
  CycledTheme: {},
});

const nextTheme = (current: ThemeMode): ThemeMode => {
  switch (current) {
    case "system":
      return "dark";
    case "dark":
      return "light";
    case "light":
      return "system";
  }
};

const themeLabel = (mode: ThemeMode): string => {
  switch (mode) {
    case "system":
      return "theme: auto";
    case "dark":
      return "theme: dark";
    case "light":
      return "theme: light";
  }
};

const themeOverride = (mode: ThemeMode) => {
  switch (mode) {
    case "light":
      return lightTheme;
    case "dark":
      return darkTheme;
    case "system":
      return null;
  }
};

const renderProjectCard = (
  h: Html.Tags<Schema.Schema.Type<typeof AppMessage>>,
  project: Project,
) => {
  const hasSeparateRepo = project.url !== project.repoUrl;

  return sx(h.li, stylex.props(styles.projectCard)).children(
    sx(h.div, stylex.props(styles.projectTopRow)).children(
      sx(h.a, stylex.props(styles.projectNameLink))
        .attr("href", project.url)
        .attr("target", "_blank")
        .attr("rel", "noopener noreferrer")
        .children(project.name),
      sx(h.div, stylex.props(styles.tagList)).children(
        ...project.stack.map((label) => sx(h.span, stylex.props(styles.tag)).children(label)),
      ),
    ),
    sx(h.p, stylex.props(styles.projectTagline)).children(project.tagline),
    sx(h.div, stylex.props(styles.projectLinksRow)).children(
      sx(h.a, stylex.props(styles.primaryUrl))
        .attr("href", project.url)
        .attr("target", "_blank")
        .attr("rel", "noopener noreferrer")
        .children(`${project.displayUrl} ↗`),
      ...(hasSeparateRepo
        ? [
            sx(h.a, stylex.props(styles.secondaryUrl))
              .attr("href", project.repoUrl)
              .attr("target", "_blank")
              .attr("rel", "noopener noreferrer")
              .children(sx(h.span, stylex.props(styles.footerTool)).children("GitHub"), " ↗"),
          ]
        : []),
    ),
  );
};

const App = Html.component({
  name: "OsbyrneSite",
  model: AppModel,
  message: AppMessage,
}).make({
  init: () => ({
    filter: "All" as const,
    theme: "system" as const,
  }),
  update: {
    SelectedFilter: ($, { filter }) => $.evolve({ filter: () => filter }),
    CycledTheme: ($) => $.evolve({ theme: nextTheme }),
  },
  view: (h, model) => {
    const activeFilter = model.filter;
    const visibleProjects =
      activeFilter === "All"
        ? PROJECTS
        : PROJECTS.filter((project) => project.categories.includes(activeFilter));

    return sx(h.div, stylex.props(themeOverride(model.theme), styles.page)).children(
      sx(h.div, stylex.props(styles.container)).children(
        sx(h.header, stylex.props(styles.header)).children(
          sx(h.div, stylex.props(styles.topBar)).children(
            sx(h.div, stylex.props(styles.identity)).children(
              sx(h.h1, stylex.props(styles.title)).children("Oscar Byrne"),
              sx(h.span, stylex.props(styles.handle)).children("@osbyrne"),
            ),
            sx(h.div, stylex.props(styles.headerActions)).children(
              sx(h.a, stylex.props(styles.headerLink))
                .attr("href", "https://github.com/osbyrne")
                .attr("target", "_blank")
                .attr("rel", "noopener noreferrer")
                .children(sx(h.span, stylex.props(styles.footerTool)).children("GitHub"), " ↗"),
              sx(h.button, stylex.props(styles.themeButton))
                .attr("type", "button")
                .attr("aria-label", "Cycle color theme")
                .on("click", AppMessage.CycledTheme())
                .children(themeLabel(model.theme)),
            ),
          ),
          sx(h.p, stylex.props(styles.bio)).children(
            "Building native ",
            sx(h.span, stylex.props(styles.inlineEntity)).children("macOS"),
            " utilities, ",
            sx(h.span, stylex.props(styles.inlineEntity)).children("Nix"),
            " infrastructure, and local-first ",
            sx(h.span, stylex.props(styles.inlineEntity)).children("Rust"),
            " software.",
          ),
        ),
        sx(h.main, stylex.props(styles.section)).children(
          sx(h.div, stylex.props(styles.sectionHeader)).children(
            sx(h.div, stylex.props(styles.sectionTitleGroup)).children(
              sx(h.h2, stylex.props(styles.sectionTitle)).children("Projects"),
              sx(h.span, stylex.props(styles.sectionCount)).children(
                `${visibleProjects.length}/${PROJECTS.length}`,
              ),
            ),
            sx(h.div, stylex.props(styles.filterBar))
              .attr("role", "group")
              .attr("aria-label", "Filter projects by category")
              .children(
                ...FILTER_OPTIONS.map((filter) =>
                  sx(
                    h.button,
                    stylex.props(
                      styles.filterButton,
                      filter !== "All" && styles.filterButtonTool,
                      model.filter === filter && styles.filterButtonActive,
                    ),
                  )
                    .attr("type", "button")
                    .attr("aria-pressed", `${model.filter === filter}`)
                    .on("click", AppMessage.SelectedFilter({ filter }))
                    .children(filter),
                ),
              ),
          ),
          sx(h.ul, stylex.props(styles.projectList)).children(
            ...visibleProjects.map((project) => renderProjectCard(h, project)),
          ),
        ),
        sx(h.footer, stylex.props(styles.footer)).children(
          sx(h.p, stylex.props(styles.footerText)).children(
            "Built with ",
            sx(h.span, stylex.props(styles.footerTool)).children("Effect"),
            ", ",
            sx(h.span, stylex.props(styles.footerTool)).children("StyleX"),
            ", and ",
            sx(h.span, stylex.props(styles.footerTool)).children("Alchemy"),
            ".",
          ),
          sx(h.a, stylex.props(styles.footerLink))
            .attr("href", "https://github.com/osbyrne/osbyrne")
            .attr("target", "_blank")
            .attr("rel", "noopener noreferrer")
            .children("source ↗"),
        ),
      ),
    );
  },
});

const applyDocumentStyles = () => {
  const htmlProps = stylex.props(styles.html);
  if (htmlProps.className) {
    document.documentElement.className = htmlProps.className;
  }
  const bodyProps = stylex.props(styles.body);
  if (bodyProps.className) {
    document.body.className = bodyProps.className;
  }
};

applyDocumentStyles();

const root = document.getElementById("app");
if (!root) {
  throw new Error("Missing #app mount element");
}

const Main = BrowserHost.mount(App, {}, root);

Effect.runFork(Layer.launch(Main));
