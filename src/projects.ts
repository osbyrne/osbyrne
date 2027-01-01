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

export const LatestCommit = Schema.Struct({ committedAt: Schema.String });
export type LatestCommit = Schema.Schema.Type<typeof LatestCommit>;

export const LatestRelease = Schema.Struct({
  tag: Schema.String,
  publishedAt: Schema.String,
  url: Schema.String,
});
export type LatestRelease = Schema.Schema.Type<typeof LatestRelease>;

export const ProjectActivity = Schema.Struct({
  latestCommit: Schema.NullOr(LatestCommit),
  latestRelease: Schema.NullOr(LatestRelease),
});
export type ProjectActivity = Schema.Schema.Type<typeof ProjectActivity>;

const ProjectDefinition = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  url: Schema.String,
  kind: LinkKind,
  description: Schema.NullOr(Schema.String),
  previewImage: Schema.optional(Schema.String),
  links: Schema.optional(Schema.Array(SiteLink)),
  githubUrl: GitHubRepositoryUrl,
  privateRepository: Schema.optional(Schema.Literal(true)),
});
type ProjectDefinition = Schema.Schema.Type<typeof ProjectDefinition>;

export type Project = ProjectDefinition & ProjectActivity;

export const SOCIAL_LINKS: ReadonlyArray<SiteLink> = [
  {
    label: "Twitter",
    url: "https://x.com/sobyrneagain",
    kind: "twitter",
  },
  {
    label: "YouTube",
    url: "https://youtube.com/@osbyrne",
    kind: "youtube",
  },
  {
    label: "GitHub",
    url: "https://github.com/osbyrne",
    kind: "github",
  },
];

export const PROJECT_DEFINITIONS: ReadonlyArray<ProjectDefinition> = [
  {
    id: "macclean",
    name: "Macclean",
    url: "https://osbyrne.me/macclean/",
    kind: "website",
    previewImage: "/macclean/share.jpg",
    description: "Disk cleaner for JS and Rust devs",
    githubUrl: "https://github.com/osbyrne/macclean",
  },
  {
    id: "macup",
    name: "Macup",
    url: "https://osbyrne.me/macup/",
    kind: "website",
    previewImage: "/macup/og-image.jpg",
    description: "Keep your Mac awake to let agents work",
    githubUrl: "https://github.com/osbyrne/MacUp",
  },
  {
    id: "nixappstore",
    name: "Nix App Store",
    url: "https://osbyrne.me/nixappstore/",
    kind: "website",
    previewImage: "/nixappstore/icon.png",
    description: "The native macOS App Store for Determinate Nix and nix-darwin",
    githubUrl: "https://github.com/osbyrne/nix-app-store",
  },
  {
    id: "nix-rs",
    name: "Nix-rs",
    url: "https://osbyrne.me/nix-rs/",
    kind: "website",
    description:
      "High-performance drop-in Rust rewrite of Nix built via Strangler Fig migration with Forge",
    githubUrl: "https://github.com/osbyrne/nix-rs",
  },
  {
    id: "gotham",
    name: "Gotham",
    url: "https://osbyrne.me/gotham/",
    kind: "website",
    previewImage: "/gotham/screenshots/today-light.png",
    description: "Gotham: local-first personal chief of staff",
    githubUrl: "https://github.com/osbyrne/gotham",
  },
  {
    id: "ballpoint",
    name: "Ballpoint",
    url: "https://osbyrne.me/ballpoint/",
    kind: "website",
    previewImage: "/ballpoint/icon.png",
    description: "Minimal Rust + Rune browser for zero-authority WebAssembly framebuffer apps",
    githubUrl: "https://github.com/osbyrne/ballpoint",
  },
  {
    id: "utxowear",
    name: "Utxowear",
    url: "https://utxowear.com",
    kind: "website",
    previewImage: "https://utxowear.com/images/link-preview.png",
    description: null,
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
    description: "Browser-based image pixelizer with PNG and animated MP4 export",
    githubUrl: "https://github.com/osbyrne/pixelist",
  },
  {
    id: "pixelpipes",
    name: "Pixelpipes",
    url: "https://pixelpipes.osbyrne.workers.dev",
    kind: "website",
    previewImage: "https://pixelpipes.osbyrne.workers.dev/og-image.png",
    description: null,
    githubUrl: "https://github.com/osbyrne/pixelpipes",
    privateRepository: true,
  },
];
