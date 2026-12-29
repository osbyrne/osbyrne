import * as stylex from "@stylexjs/stylex";
import { Effect, Layer, Schema } from "effect";
import { UiSchema } from "effect/ui";
import { BrowserHost, Html } from "effect/ui/html";
import { renderLinkIcon } from "./icons";
import { PROJECTS, SOCIAL_LINKS, type Project, type SiteLink } from "./projects";
import { styles } from "./styles";
import { sx } from "./sx";

const Placement = Schema.Literals(["above", "below"]);

const AppModel = Schema.Struct({
  hoveredProjectId: Schema.NullOr(Schema.String),
  previewPlacement: Placement,
});
type AppModel = Schema.Schema.Type<typeof AppModel>;

const AppMessage = UiSchema.TaggedEnum({
  ShowPreview: {
    projectId: Schema.String,
    placement: Placement,
  },
  HidePreview: {
    projectId: Schema.String,
  },
});

type H = Html.Tags<Schema.Schema.Type<typeof AppMessage>>;

const renderInlineLink = (h: H, link: SiteLink) =>
  sx(h.a, stylex.props(styles.link))
    .attr("href", link.url)
    .attr("target", "_blank")
    .attr("rel", "noopener noreferrer")
    .children(
      renderLinkIcon(h, link.kind),
      sx(h.span, stylex.props(styles.linkLabel)).children(link.label),
    );

const renderWebsitePreview = (
  h: H,
  project: Project,
  previewImage: string,
  placement: "above" | "below",
) =>
  sx(
    h.span,
    stylex.props(
      styles.previewCard,
      placement === "above" ? styles.previewAbove : styles.previewBelow,
    ),
  )
    .attr("role", "tooltip")
    .children(
      sx(h.img, stylex.props(styles.previewImage)).attrs({
        src: previewImage,
        alt: `${project.name} preview`,
        decoding: "async",
      }),
    );

const renderProjectParagraph = (h: H, model: AppModel, project: Project) => {
  const previewImage = project.previewImage;
  const isHovered = previewImage !== undefined && model.hoveredProjectId === project.id;

  const projectLink = sx(h.a, stylex.props(styles.projectName))
    .attr("href", project.url)
    .attr("target", "_blank")
    .attr("rel", "noopener noreferrer")
    .children(
      renderLinkIcon(h, project.kind),
      sx(h.span, stylex.props(styles.linkLabel)).children(project.name),
    );

  const linkNode =
    previewImage !== undefined
      ? sx(h.span, stylex.props(styles.linkAnchor))
          .on("pointerenter", ({ pointerType, y }) =>
            pointerType === "touch"
              ? undefined
              : AppMessage.ShowPreview({
                  projectId: project.id,
                  placement: y < 230 ? "below" : "above",
                }),
          )
          .on("pointerleave", () => AppMessage.HidePreview({ projectId: project.id }))
          .on("focusin", () =>
            AppMessage.ShowPreview({
              projectId: project.id,
              placement: "above",
            }),
          )
          .on("focusout", ({ within }) =>
            within ? undefined : AppMessage.HidePreview({ projectId: project.id }),
          )
          .children(
            projectLink,
            isHovered
              ? renderWebsitePreview(h, project, previewImage, model.previewPlacement)
              : undefined,
          )
      : projectLink;

  const extraLinks = project.links;

  return sx(h.p, stylex.props(styles.paragraph)).children(
    linkNode,
    `: ${project.description}`,
    ...(extraLinks && extraLinks.length > 0
      ? [
          " (",
          ...extraLinks.flatMap((link, index) =>
            index === 0 ? [renderInlineLink(h, link)] : [", ", renderInlineLink(h, link)],
          ),
          ")",
        ]
      : []),
  );
};

const App = Html.component({
  name: "OsbyrneSite",
  model: AppModel,
  message: AppMessage,
}).make({
  init: (): AppModel => ({
    hoveredProjectId: null,
    previewPlacement: "above",
  }),
  update: {
    ShowPreview: ($, { projectId, placement }) =>
      $.set({
        hoveredProjectId: projectId,
        previewPlacement: placement,
      }),
    HidePreview: ($, { projectId }) =>
      $.model.hoveredProjectId === projectId ? $.set({ ...$.model, hoveredProjectId: null }) : $,
  },
  view: (h, model) =>
    sx(h.main, stylex.props(styles.page)).children(
      sx(h.article, stylex.props(styles.article)).children(
        sx(h.h1, stylex.props(styles.heading)).children("Oscar Byrne"),
        sx(h.p, stylex.props(styles.socialList)).children(
          ...SOCIAL_LINKS.map((link) => renderInlineLink(h, link)),
        ),
        ...PROJECTS.map((project) => renderProjectParagraph(h, model, project)),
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
