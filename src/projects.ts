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
    url: "https://macclean.osbyrne.workers.dev",
    kind: "website",
    previewImage: "https://macclean.osbyrne.workers.dev/share.jpg",
    description: "Native macOS SwiftUI cleaner for stale dev build artifacts, Bun, Brew, and Nix.",
  },
  {
    id: "macup",
    name: "Macup",
    url: "https://macup.osbyrne.workers.dev",
    kind: "website",
    previewImage: "https://macup.osbyrne.workers.dev/og-image.jpg",
    description: "Keep your Mac awake so coding agents can finish their work uninterrupted.",
  },
  {
    id: "nixappstore",
    name: "Nix App Store",
    url: "https://nixappstore.osbyrne.workers.dev",
    kind: "website",
    previewImage: "https://nixappstore.osbyrne.workers.dev/icon.png",
    description: "The native macOS App Store for Determinate Nix and nix-darwin.",
  },
  {
    id: "nix-rs",
    name: "Nix-rs",
    url: "https://github.com/osbyrne/nix-rs",
    kind: "github",
    description: "High-performance drop-in Rust rewrite of Nix built via Strangler Fig migration.",
  },
  {
    id: "gotham",
    name: "Gotham",
    url: "https://gotham.osbyrne.workers.dev",
    kind: "website",
    previewImage: "https://gotham.osbyrne.workers.dev/screenshots/today-light.png",
    description: "Local-first personal chief of staff.",
  },
  {
    id: "ballpoint",
    name: "Ballpoint",
    url: "https://ballpoint.osbyrne.workers.dev",
    kind: "website",
    previewImage: "https://ballpoint.osbyrne.workers.dev/icon.png",
    description:
      "A minimal Rust and Rune shell for zero-authority WebAssembly framebuffer apps, content-addressed by Blake3.",
  },
  {
    id: "utxowear",
    name: "Utxowear",
    url: "https://utxowear.com",
    kind: "website",
    previewImage: "https://utxowear.com/images/link-preview.png",
    description: "Clothing inspired by cryptography whitepapers.",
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
];
