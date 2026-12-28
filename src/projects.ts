import { Schema } from "effect";

export const Project = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  url: Schema.String,
  displayUrl: Schema.String,
  repoUrl: Schema.String,
  description: Schema.String,
});
export type Project = Schema.Schema.Type<typeof Project>;

export const PROJECTS: ReadonlyArray<Project> = [
  {
    id: "macclean",
    name: "Macclean",
    url: "https://macclean.osbyrne.workers.dev",
    displayUrl: "macclean.osbyrne.workers.dev",
    repoUrl: "https://github.com/osbyrne/macclean",
    description: "Native macOS SwiftUI cleaner for stale dev build artifacts, Bun, Brew, and Nix.",
  },
  {
    id: "macup",
    name: "Macup",
    url: "https://macup.osbyrne.workers.dev",
    displayUrl: "macup.osbyrne.workers.dev",
    repoUrl: "https://github.com/osbyrne/MacUp",
    description: "Keep your Mac awake so coding agents can finish their work uninterrupted.",
  },
  {
    id: "nixappstore",
    name: "Nix App Store",
    url: "https://nixappstore.osbyrne.workers.dev",
    displayUrl: "nixappstore.osbyrne.workers.dev",
    repoUrl: "https://github.com/osbyrne/nix-app-store",
    description: "The native macOS App Store for Determinate Nix and nix-darwin.",
  },
  {
    id: "nix-rs",
    name: "Nix-rs",
    url: "https://github.com/osbyrne/nix-rs",
    displayUrl: "github.com/osbyrne/nix-rs",
    repoUrl: "https://github.com/osbyrne/nix-rs",
    description: "High-performance drop-in Rust rewrite of Nix built via Strangler Fig migration.",
  },
  {
    id: "gotham",
    name: "Gotham",
    url: "https://gotham.osbyrne.workers.dev",
    displayUrl: "gotham.osbyrne.workers.dev",
    repoUrl: "https://github.com/osbyrne/gotham",
    description: "Local-first personal chief of staff.",
  },
];
