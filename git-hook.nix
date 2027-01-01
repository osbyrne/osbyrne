{
  pkgs,
  git-hooks,
  system,
  src ? ./.,
  includeNodeModulesHooks ? true,
}:
git-hooks.lib.${system}.run {
  inherit src;
  hooks = {
    nixfmt.enable = true;
    check-merge-conflicts.enable = true;

    oxfmt = {
      enable = true;
      package = pkgs.oxfmt;
    };

    oxlint = {
      enable = true;
      package = pkgs.oxlint;
    };

    tsc = {
      enable = includeNodeModulesHooks;
      name = "tsc";
      description = "Type-check with TypeScript";
      entry = "${pkgs.bun}/bin/bun x tsc --noEmit";
      files = "\\.(ts|tsx)$|tsconfig\\.json$|package\\.json$|bun\\.lock$";
      pass_filenames = false;
    };

    project-descriptions = {
      enable = includeNodeModulesHooks;
      name = "Check project descriptions against GitHub";
      entry = "${pkgs.bun}/bin/bun run projects:check-descriptions";
      files = "^(src/projects\\.ts|src/project-activity\\.json|scripts/project-metadata\\.ts)$";
      pass_filenames = false;
    };
  };
}
