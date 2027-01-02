import { Schema } from "effect";

export const LinkKind = Schema.Literals(["website", "twitter", "youtube", "github", "instagram"]);
export type LinkKind = Schema.Schema.Type<typeof LinkKind>;

export const SiteLink = Schema.Struct({
  label: Schema.String,
  url: Schema.String,
  kind: LinkKind,
});
export type SiteLink = Schema.Schema.Type<typeof SiteLink>;

export const GitHubRepositoryUrl = Schema.TemplateLiteral([
  "https://github.com/",
  Schema.String,
  "/",
  Schema.String,
]);
export type GitHubRepositoryUrl = Schema.Schema.Type<typeof GitHubRepositoryUrl>;

export const LatestCommit = Schema.Struct({
  committedAt: Schema.String,
  url: Schema.optional(Schema.String),
});
export type LatestCommit = Schema.Schema.Type<typeof LatestCommit>;

export const LatestRelease = Schema.Struct({
  tag: Schema.String,
  publishedAt: Schema.String,
  url: Schema.String,
});
export type LatestRelease = Schema.Schema.Type<typeof LatestRelease>;

export const ProjectActivity = Schema.Struct({
  description: Schema.NullOr(Schema.String),
  latestCommit: Schema.NullOr(LatestCommit),
  latestRelease: Schema.NullOr(LatestRelease),
});
export type ProjectActivity = Schema.Schema.Type<typeof ProjectActivity>;

const ProjectDefinition = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  url: Schema.String,
  kind: LinkKind,
  previewImage: Schema.optional(Schema.String),
  links: Schema.optional(Schema.Array(SiteLink)),
  githubUrl: GitHubRepositoryUrl,
  privateRepository: Schema.optional(Schema.Literal(true)),
});
type ProjectDefinition = Schema.Schema.Type<typeof ProjectDefinition>;

export type Project = ProjectDefinition & ProjectActivity;

export const SOCIAL_LINKS: ReadonlyArray<SiteLink> = [
  {
    label: "GitHub",
    url: "https://github.com/osbyrne",
    kind: "github",
  },
  {
    label: "Twitter",
    url: "https://x.com/osbyrneagain",
    kind: "twitter",
  },
  {
    label: "YouTube",
    url: "https://youtube.com/@osbyrne",
    kind: "youtube",
  },
];

export const PROJECT_DEFINITIONS: ReadonlyArray<ProjectDefinition> = [
  {
    id: "macclean",
    name: "Macclean",
    url: "https://osbyrne.me/macclean/",
    kind: "website",
    previewImage: "/macclean/share.jpg",
    githubUrl: "https://github.com/osbyrne/macclean",
  },
  {
    id: "macup",
    name: "Macup",
    url: "https://macup.osbyrne.me/",
    kind: "website",
    previewImage: "https://macup.osbyrne.me/og-image.jpg",
    githubUrl: "https://github.com/osbyrne/MacUp",
  },
  {
    id: "nixappstore",
    name: "Nix App Store",
    url: "https://osbyrne.me/nixappstore/",
    kind: "website",
    previewImage: "/nixappstore/icon.png",
    githubUrl: "https://github.com/osbyrne/nix-app-store",
  },
  {
    id: "nix-rs",
    name: "Nix-rs",
    url: "https://osbyrne.me/nix-rs/",
    kind: "website",
    githubUrl: "https://github.com/osbyrne/nix-rs",
  },
  {
    id: "gotham",
    name: "Gotham",
    url: "https://osbyrne.me/gotham/",
    kind: "website",
    previewImage: "/gotham/screenshots/today-light.png",
    githubUrl: "https://github.com/osbyrne/gotham",
  },
  {
    id: "ballpoint",
    name: "Ballpoint",
    url: "https://osbyrne.me/ballpoint/",
    kind: "website",
    previewImage: "/ballpoint/icon.png",
    githubUrl: "https://github.com/osbyrne/ballpoint",
  },
  {
    id: "utxowear",
    name: "Utxowear",
    url: "https://utxowear.com",
    kind: "website",
    previewImage: "https://utxowear.com/images/link-preview.png",
    githubUrl: "https://github.com/osbyrne/utxowear",
    links: [
      {
        label: "Twitter",
        url: "https://x.com/utxowear",
        kind: "twitter",
      },
      {
        label: "Instagram",
        url: "https://instagram.com/utxowear",
        kind: "instagram",
      },
    ],
  },
  {
    id: "pixelist",
    name: "Pixelist",
    url: "https://pixelist.osbyrne.workers.dev",
    kind: "website",
    githubUrl: "https://github.com/osbyrne/pixelist",
  },
  {
    id: "pixelpipes",
    name: "Pixelpipes",
    url: "https://pixelpipes.osbyrne.workers.dev",
    kind: "website",
    previewImage: "https://pixelpipes.osbyrne.workers.dev/og-image.png",
    githubUrl: "https://github.com/osbyrne/pixelpipes",
  },
];
