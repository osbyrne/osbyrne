// Refreshes each project's `lastCommit` in src/projects.ts with the latest
// commit on the repo's default branch. Projects without a `repo` field are
// left untouched.
//
// Public repos go through the unauthenticated GitHub API. Private repos 404
// there, so the script falls back to a locally authenticated `gh` when one is
// available (it is not on CI, where private repos stay at their current value).
//
//   bun run projects:commits
import { readFileSync, writeFileSync } from "node:fs";
import { PROJECTS } from "../src/projects";

type CommitList = Array<{ commit?: { committer?: { date?: string } } }>;

const latestCommitFromApi = async (repo: string): Promise<string | undefined> => {
  const response = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=1`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) {
    return undefined;
  }
  return ((await response.json()) as CommitList)[0]?.commit?.committer?.date;
};

const latestCommitFromGh = async (repo: string): Promise<string | undefined> => {
  const gh = Bun.spawn(
    ["gh", "api", `repos/${repo}/commits?per_page=1`, "--jq", ".[0].commit.committer.date"],
    {
      stdout: "pipe",
      stderr: "pipe",
    },
  );
  const output = await new Response(gh.stdout).text();
  return (await gh.exited) === 0 ? output.trim() || undefined : undefined;
};

const file = new URL("../src/projects.ts", import.meta.url);
let source = readFileSync(file, "utf8");

for (const project of PROJECTS) {
  if (!project.repo) {
    continue;
  }
  const lastCommit =
    (await latestCommitFromApi(project.repo)) ?? (await latestCommitFromGh(project.repo));
  if (!lastCommit) {
    console.error(`${project.id}: no commit date from API or gh, keeping current value`);
    continue;
  }
  const field = new RegExp(`(id: "${project.id}"[\\s\\S]*?lastCommit: ")([^"]*)(")`);
  if (!field.test(source)) {
    console.error(`${project.id}: no lastCommit field in src/projects.ts, skipping`);
    continue;
  }
  source = source.replace(field, `$1${lastCommit}$3`);
  console.log(`${project.id}: ${lastCommit}`);
}

writeFileSync(file, source);
