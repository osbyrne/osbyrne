import { Schema } from "effect";

export const LinkKind = Schema.Literals(["website", "twitter", "youtube", "github", "instagram"]);
export type LinkKind = Schema.Schema.Type<typeof LinkKind>;

export const SiteLink = Schema.Struct({
  label: Schema.String,
  url: Schema.String,
  kind: LinkKind,
});
export type SiteLink = Schema.Schema.Type<typeof SiteLink>;

export const Project = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  url: Schema.String,
  kind: LinkKind,
  description: Schema.String,
  previewImage: Schema.optional(Schema.String),
  links: Schema.optional(Schema.Array(SiteLink)),
  // GitHub repo as "owner/name"; the source for `lastCommit`.
  repo: Schema.optional(Schema.String),
  // Latest commit on the repo's default branch, ISO 8601 in UTC. Displayed as
  // yyyy-mm-dd and used to sort projects; refresh with `bun run projects:commits`.
  lastCommit: Schema.optional(Schema.String),
});
export type Project = Schema.Schema.Type<typeof Project>;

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

export const PROJECTS: ReadonlyArray<Project> = [
  {
    id: "macclean",
    name: "Macclean",
    url: "https://osbyrne.me/macclean/",
    kind: "website",
    previewImage: "/macclean/share.jpg",
    description: "Native macOS SwiftUI cleaner for stale dev build artifacts, Bun, Brew, and Nix.",
    repo: "osbyrne/macclean",
    lastCommit: "2026-12-31T00:13:46Z",
  },
  {
    id: "macup",
    name: "Macup",
    url: "https://osbyrne.me/macup/",
    kind: "website",
    previewImage: "/macup/og-image.jpg",
    description: "Keep your Mac awake so coding agents can finish their work uninterrupted.",
    repo: "osbyrne/MacUp",
    lastCommit: "2026-12-31T00:13:41Z",
  },
  {
    id: "nixappstore",
    name: "Nix App Store",
    url: "https://osbyrne.me/nixappstore/",
    kind: "website",
    previewImage: "/nixappstore/icon.png",
    description: "The native macOS App Store for Determinate Nix and nix-darwin.",
    repo: "osbyrne/nix-app-store",
    lastCommit: "2026-12-31T00:13:47Z",
  },
  {
    id: "nix-rs",
    name: "Nix-rs",
    url: "https://osbyrne.me/nix-rs/",
    kind: "website",
    description: "High-performance drop-in Rust rewrite of Nix built via Strangler Fig migration.",
    repo: "osbyrne/nix-rs",
    lastCommit: "2026-12-31T00:13:47Z",
  },
  {
    id: "gotham",
    name: "Gotham",
    url: "https://osbyrne.me/gotham/",
    kind: "website",
    previewImage: "/gotham/screenshots/today-light.png",
    description: "Local-first personal chief of staff.",
    repo: "osbyrne/gotham",
    lastCommit: "2026-12-31T00:13:44Z",
  },
  {
    id: "ballpoint",
    name: "Ballpoint",
    url: "https://osbyrne.me/ballpoint/",
    kind: "website",
    previewImage: "/ballpoint/icon.png",
    description:
      "A minimal Rust and Rune shell for zero-authority WebAssembly framebuffer apps, content-addressed by Blake3.",
    repo: "osbyrne/ballpoint",
    lastCommit: "2026-12-30T21:35:03Z",
  },
  {
    id: "utxowear",
    name: "Utxowear",
    url: "https://utxowear.com",
    kind: "website",
    previewImage: "https://utxowear.com/images/link-preview.png",
    description: "Clothing inspired by cryptography whitepapers.",
    repo: "osbyrne/utxowear",
    lastCommit: "2026-12-30T19:14:58Z",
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
    description: "Browser-based image pixelizer with PNG and animated MP4 export.",
    repo: "osbyrne/pixelist",
    lastCommit: "2026-12-31T00:13:48Z",
  },
  {
    id: "pixelpipes",
    name: "Pixelpipes",
    url: "https://pixelpipes.osbyrne.workers.dev",
    kind: "website",
    previewImage: "https://pixelpipes.osbyrne.workers.dev/og-image.png",
    description:
      "Browser-native batch and branching image editor driven by one shared effect tree.",
    repo: "osbyrne/pixelpipes",
    lastCommit: "2026-12-31T00:13:48Z",
  },
];
