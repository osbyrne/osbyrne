{
  description = "osbyrne website (Bun + TypeScript + Effect + EffectUI)";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    git-hooks = {
      url = "github:cachix/git-hooks.nix";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs =
    {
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
            preCommit = git-hooks.lib.${system}.run {
              src = ./.;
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
              };
            };
          in
          f {
            inherit
              system
              pkgs
              preCommit
              ;
          }
        );
    in
    {
      checks = forAllSystems (
        { preCommit, ... }: {
          pre-commit-check = preCommit;
        }
      );

      devShells = forAllSystems (
        { pkgs, preCommit, ... }:
        {
          default = pkgs.mkShell {
            packages = [
              pkgs.bun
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
