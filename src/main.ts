import * as stylex from "@stylexjs/stylex";
import { Effect, Layer, Schema } from "effect";
import { UiSchema } from "effect/ui";
import { BrowserHost, Html } from "effect/ui/html";
import { PROJECTS, type Project } from "./projects";
import { styles } from "./styles";
import { sx } from "./sx";

const AppModel = Schema.Struct({});
const AppMessage = UiSchema.TaggedEnum({});

type H = Html.Tags<Schema.Schema.Type<typeof AppMessage>>;

const renderProjectParagraph = (h: H, project: Project) => {
  const hasSeparateRepo = project.url !== project.repoUrl;

  return sx(h.p, stylex.props(styles.paragraph)).children(
    sx(h.a, stylex.props(styles.projectName))
      .attr("href", project.url)
      .attr("target", "_blank")
      .attr("rel", "noopener noreferrer")
      .children(project.name),
    `: ${project.description} `,
    hasSeparateRepo ? "Available at " : "Source at ",
    sx(h.a, stylex.props(styles.link))
      .attr("href", project.url)
      .attr("target", "_blank")
      .attr("rel", "noopener noreferrer")
      .children(project.displayUrl),
    ...(hasSeparateRepo
      ? [
          " (source on ",
          sx(h.a, stylex.props(styles.link))
            .attr("href", project.repoUrl)
            .attr("target", "_blank")
            .attr("rel", "noopener noreferrer")
            .children("GitHub"),
          ").",
        ]
      : ["."]),
  );
};

const App = Html.component({
  name: "OsbyrneSite",
  model: AppModel,
  message: AppMessage,
}).make({
  init: () => ({}),
  update: {},
  view: (h) =>
    sx(h.main, stylex.props(styles.page)).children(
      sx(h.article, stylex.props(styles.article)).children(
        sx(h.h1, stylex.props(styles.heading)).children("Oscar Byrne"),
        sx(h.p, stylex.props(styles.paragraph)).children(
          "I build native macOS utilities, Nix infrastructure, and local-first Rust software. You can find my work on ",
          sx(h.a, stylex.props(styles.link))
            .attr("href", "https://github.com/osbyrne")
            .attr("target", "_blank")
            .attr("rel", "noopener noreferrer")
            .children("GitHub"),
          ".",
        ),
        ...PROJECTS.map((project) => renderProjectParagraph(h, project)),
        sx(h.p, stylex.props(styles.mutedParagraph)).children(
          "Built with Effect, StyleX, and Alchemy. ",
          sx(h.a, stylex.props(styles.link))
            .attr("href", "https://github.com/osbyrne/osbyrne")
            .attr("target", "_blank")
            .attr("rel", "noopener noreferrer")
            .children("Source"),
          ".",
        ),
      ),
    ),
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
