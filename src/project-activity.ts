import { Schema } from "effect";
import snapshot from "./project-activity.json";
import { PROJECT_DEFINITIONS, ProjectActivity, type Project } from "./projects";

const activity = Schema.decodeUnknownSync(Schema.Record(Schema.String, ProjectActivity))(snapshot);

export const PROJECTS: ReadonlyArray<Project> = PROJECT_DEFINITIONS.map((project) => ({
  ...project,
  description: activity[project.githubUrl]?.description ?? null,
  latestCommit: activity[project.githubUrl]?.latestCommit ?? null,
  latestRelease: activity[project.githubUrl]?.latestRelease ?? null,
}));
