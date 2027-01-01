{
  description = "osbyrne website (Bun + TypeScript + Effect + StyleX + Alchemy)";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    git-hooks = {
      url = "github:cachix/git-hooks.nix";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs =
    {
      self,
      nixpkgs,
      git-hooks,
      ...
    }:
    let
      systems = [
        "aarch64-darwin"
        "x86_64-darwin"
        "aarch64-linux"
        "x86_64-linux"
      ];
      forAllSystems =
        f:
        nixpkgs.lib.genAttrs systems (
          system:
          let
            pkgs = nixpkgs.legacyPackages.${system};
          in
          f {
            inherit system pkgs;
          }
        );
    in
    {
      checks = forAllSystems (
        { system, pkgs }:
        {
          pre-commit-check = import ./git-hook.nix {
            inherit pkgs git-hooks system;
            src = self;
            includeNodeModulesHooks = false;
          };
        }
      );

      devShells = forAllSystems (
        { system, pkgs }:
        let
          preCommit = import ./git-hook.nix {
            inherit pkgs git-hooks system;
            src = self;
            includeNodeModulesHooks = true;
          };
        in
        {
          default = pkgs.mkShell {
            packages = [
              pkgs.bun
              pkgs.gh
              pkgs.typescript
              pkgs.oxlint
              pkgs.oxfmt
            ]
            ++ preCommit.enabledPackages;
            shellHook = preCommit.shellHook;
          };
        }
      );
    };
}
