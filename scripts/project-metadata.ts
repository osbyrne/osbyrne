import { readFile, writeFile } from "node:fs/promises";
import { Schema } from "effect";
import { PROJECT_DEFINITIONS, ProjectActivity } from "../src/projects";

const checkDescriptions = process.argv.includes("--check-descriptions");
const publicOnly = process.argv.includes("--public-only");
const projects = PROJECT_DEFINITIONS.filter((project) => !publicOnly || !project.privateRepository);

const Repository = Schema.Struct({
  description: Schema.NullOr(Schema.String),
  defaultBranchRef: Schema.NullOr(
    Schema.Struct({ target: Schema.Struct({ committedDate: Schema.String, url: Schema.String }) }),
  ),
  latestRelease: Schema.NullOr(
    Schema.Struct({
      tagName: Schema.String,
      publishedAt: Schema.NullOr(Schema.String),
      url: Schema.String,
    }),
  ),
});
const Repositories = Schema.Record(Schema.String, Schema.NullOr(Repository));
const ActivitySnapshot = Schema.Record(Schema.String, ProjectActivity);

const fields = checkDescriptions
  ? "description"
  : `description
      defaultBranchRef { target { ... on Commit { committedDate url } } }
      latestRelease { tagName publishedAt url }`;

const query = projects.map(({ githubUrl }, index) => {
  const [, owner, name] = new URL(githubUrl).pathname.split("/");
  return `repo${index}: repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(name)}) { ${fields} }`;
});

const gh = Bun.spawn(["gh", "api", "graphql", "-f", `query={ ${query.join("\n")} }`], {
  stdout: "pipe",
  stderr: "inherit",
});
const output = await new Response(gh.stdout).text();
if ((await gh.exited) !== 0) {
  throw new Error("Could not read project metadata from GitHub with gh.");
}

const response = JSON.parse(output) as { data: unknown };
const snapshot = new URL("../src/project-activity.json", import.meta.url);
const previous = Schema.decodeUnknownSync(ActivitySnapshot)(
  JSON.parse(await readFile(snapshot, "utf8")),
);

if (checkDescriptions) {
  const descriptions = Schema.decodeUnknownSync(
    Schema.Record(
      Schema.String,
      Schema.NullOr(
        Schema.Struct({
          description: Schema.NullOr(Schema.String),
        }),
      ),
    ),
  )(response.data);

  for (const [index, project] of projects.entries()) {
    const repository = descriptions[`repo${index}`];
    if (!repository) {
      throw new Error(`GitHub returned no repository for ${project.githubUrl}.`);
    }
    if (repository.description !== previous[project.githubUrl]?.description) {
      console.error(
        `${project.githubUrl}: run bun run projects:refresh to update the saved description`,
      );
      process.exitCode = 1;
    }
  }
} else {
  const repositories = Schema.decodeUnknownSync(Repositories)(response.data);
  const activity = PROJECT_DEFINITIONS.map((project) => {
    const index = projects.indexOf(project);
    if (index === -1) {
      const cached = previous[project.githubUrl];
      if (!cached) {
        throw new Error(
          `No cached activity for ${project.githubUrl}. Refresh with private access first.`,
        );
      }
      return [project.githubUrl, cached] as const;
    }

    const repository = repositories[`repo${index}`];
    if (!repository) {
      throw new Error(`GitHub returned no repository for ${project.githubUrl}.`);
    }
    const commit = repository.defaultBranchRef?.target;
    const release = project.privateRepository ? null : repository.latestRelease;
    return [
      project.githubUrl,
      {
        description: repository.description,
        latestCommit: commit
          ? {
              committedAt: commit.committedDate,
              ...(project.privateRepository ? {} : { url: commit.url }),
            }
          : null,
        latestRelease: release?.publishedAt
          ? { tag: release.tagName, publishedAt: release.publishedAt, url: release.url }
          : null,
      },
    ] as const;
  });

  await writeFile(snapshot, `${JSON.stringify(Object.fromEntries(activity), null, 2)}\n`);
}
