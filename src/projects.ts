import { Schema } from "effect";

export const ProjectCategory = Schema.Literals(["macOS", "Nix", "Rust"]);
export type ProjectCategory = Schema.Schema.Type<typeof ProjectCategory>;

export const FilterCategory = Schema.Literals(["All", "macOS", "Nix", "Rust"]);
export type FilterCategory = Schema.Schema.Type<typeof FilterCategory>;

export const ThemeMode = Schema.Literals(["system", "light", "dark"]);
export type ThemeMode = Schema.Schema.Type<typeof ThemeMode>;

export const Project = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  tagline: Schema.String,
  url: Schema.String,
  displayUrl: Schema.String,
  repoUrl: Schema.String,
  categories: Schema.Array(ProjectCategory),
  stack: Schema.Array(Schema.String),
});
export type Project = Schema.Schema.Type<typeof Project>;

export const FILTER_OPTIONS: ReadonlyArray<FilterCategory> = ["All", "macOS", "Nix", "Rust"];

export const PROJECTS: ReadonlyArray<Project> = [
  {
    id: "macclean",
    name: "macclean",
    tagline: "Native macOS SwiftUI cleaner for stale dev build artifacts, Bun, Brew, and Nix.",
    url: "https://macclean.osbyrne.workers.dev",
    displayUrl: "macclean.osbyrne.workers.dev",
    repoUrl: "https://github.com/osbyrne/macclean",
    categories: ["macOS", "Nix"],
    stack: ["SwiftUI", "macOS"],
  },
  {
    id: "macup",
    name: "macup",
    tagline: "Keep your Mac awake so coding agents can finish their work uninterrupted.",
    url: "https://macup.osbyrne.workers.dev",
    displayUrl: "macup.osbyrne.workers.dev",
    repoUrl: "https://github.com/osbyrne/MacUp",
    categories: ["macOS"],
    stack: ["Swift", "macOS"],
  },
  {
    id: "nixappstore",
    name: "nixappstore",
    tagline: "The native macOS App Store for Determinate Nix and nix-darwin.",
    url: "https://nixappstore.osbyrne.workers.dev",
    displayUrl: "nixappstore.osbyrne.workers.dev",
    repoUrl: "https://github.com/osbyrne/nix-app-store",
    categories: ["macOS", "Nix"],
    stack: ["Swift", "Nix"],
  },
  {
    id: "nix-rs",
    name: "nix-rs",
    tagline: "High-performance drop-in Rust rewrite of Nix built via Strangler Fig migration.",
    url: "https://github.com/osbyrne/nix-rs",
    displayUrl: "github.com/osbyrne/nix-rs",
    repoUrl: "https://github.com/osbyrne/nix-rs",
    categories: ["Nix", "Rust"],
    stack: ["Rust", "Nix"],
  },
  {
    id: "gotham",
    name: "gotham",
    tagline: "Local-first personal chief of staff.",
    url: "https://gotham.osbyrne.workers.dev",
    displayUrl: "gotham.osbyrne.workers.dev",
    repoUrl: "https://github.com/osbyrne/gotham",
    categories: ["Rust"],
    stack: ["Rust", "Local-first"],
  },
];
