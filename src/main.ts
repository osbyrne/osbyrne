import * as stylex from "@stylexjs/stylex";
import { Effect, Layer, Schema } from "effect";
import { Command, Component, UiSchema } from "effect/ui";
import { BrowserHost, Html } from "effect/ui/html";
import { renderLinkIcon } from "./icons";
import { PHOTO_HOST } from "./photo-host";
import { PROJECTS } from "./project-activity";
import { SOCIAL_LINKS, type Project, type SiteLink } from "./projects";
import { styles } from "./styles";
import { sx } from "./sx";

import "@fontsource-variable/maple-mono";

const SORTED_PROJECTS = [...PROJECTS].sort((a, b) =>
  (b.latestCommit?.committedAt ?? "").localeCompare(a.latestCommit?.committedAt ?? ""),
);

const Placement = Schema.Literals(["above", "below"]);
const Photo = Schema.Struct({ key: Schema.String, alt: Schema.String });
const readPhotos = Schema.decodeUnknownSync(Schema.Array(Photo));
const photoOrigin = `https://${PHOTO_HOST}`;

const AppModel = Schema.Struct({
  hoveredProjectId: Schema.NullOr(Schema.String),
  previewPlacement: Placement,
  photo: Schema.NullOr(Photo),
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
  ShowPhoto: { photo: Photo },
});

const LoadPhoto = Command.make("LoadPhoto", {}, () =>
  Effect.tryPromise(async (signal) => {
    const response = await fetch(`${photoOrigin}/photos.json`, { signal });
    if (!response.ok) return undefined;
    const photos = readPhotos(await response.json()).filter(({ key }) =>
      /^[a-z\d][a-z\d_.-]*\.(?:avif|jpe?g|png|webp)$/i.test(key),
    );
    return photos[Math.floor(Math.random() * photos.length)];
  }).pipe(
    Effect.match({
      onSuccess: (photo) => (photo ? AppMessage.ShowPhoto({ photo }) : Component.noop),
      onFailure: () => Component.noop,
    }),
  ),
);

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

  const projectLink = sx(h.a, stylex.props(styles.projectLink))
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

  const name = sx(h.span, stylex.props(styles.projectName)).children(linkNode);

  const description = sx(h.span, stylex.props(styles.projectDescription)).children(
    project.description ?? undefined,
    ...(extraLinks && extraLinks.length > 0
      ? [
          project.description ? " " : undefined,
          sx(h.span, stylex.props(styles.linkGroup)).children(
            "(",
            ...extraLinks.flatMap((link, index) =>
              index === 0 ? [renderInlineLink(h, link)] : [", ", renderInlineLink(h, link)],
            ),
            ")",
          ),
        ]
      : []),
  );

  const commit = project.latestCommit;
  const commitDate = commit?.committedAt.slice(0, 10);
  const date = sx(h.span, stylex.props(styles.projectDate)).children(
    commit?.url
      ? sx(h.a, stylex.props(styles.link, styles.linkLabel))
          .attr("href", commit.url)
          .attr("aria-label", `Latest commit for ${project.name} on ${commitDate}`)
          .children(commitDate)
      : commitDate,
  );
  const row = sx(h.p, stylex.props(styles.project)).children(name, description);
  return [date, row];
};

const App = Html.component({
  name: "OsbyrneSite",
  model: AppModel,
  message: AppMessage,
}).make({
  init: ($) =>
    $.set({ hoveredProjectId: null, previewPlacement: "above", photo: null }).run(LoadPhoto.make()),
  update: {
    ShowPreview: ($, { projectId, placement }) =>
      $.set({
        ...$.model,
        hoveredProjectId: projectId,
        previewPlacement: placement,
      }),
    HidePreview: ($, { projectId }) =>
      $.model.hoveredProjectId === projectId ? $.set({ ...$.model, hoveredProjectId: null }) : $,
    ShowPhoto: ($, { photo }) => $.set({ ...$.model, photo }),
  },
  view: (h, model) =>
    sx(h.main, stylex.props(styles.page)).children(
      sx(h.article, stylex.props(styles.article)).children(
        model.photo
          ? sx(h.img, stylex.props(styles.homepagePhoto)).attrs({
              src: `${photoOrigin}/${encodeURIComponent(model.photo.key)}`,
              alt: model.photo.alt,
              decoding: "async",
              fetchpriority: "high",
            })
          : undefined,
        sx(h.h1, stylex.props(styles.heading)).children("Oscar Byrne"),
        sx(h.p, stylex.props(styles.socialList)).children(
          ...SOCIAL_LINKS.map((link) => renderInlineLink(h, link)),
        ),
        sx(h.h2, stylex.props(styles.sectionHeading)).children("Projects"),
        sx(h.section, stylex.props(styles.projectList)).children(
          sx(h.span, stylex.props(styles.columnHeader)).children("Last commit"),
          sx(h.span, stylex.props(styles.columnHeader)).children("Project"),
          ...SORTED_PROJECTS.flatMap((project) => renderProjectParagraph(h, model, project)),
        ),
        sx(h.h2, stylex.props(styles.sectionHeading, styles.readingHeading)).children(
          "Things I like",
        ),
        sx(h.p, stylex.props(styles.readingList)).children(
          sx(h.a, stylex.props(styles.link, styles.linkLabel))
            .attr("href", "https://osbyrne.raindrop.page/archive-37288524")
            .children("articles & blogposts I enjoyed"),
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
