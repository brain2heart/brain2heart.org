{
  description = "brain2heart.org: Astro site with Keystatic CMS";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { nixpkgs, ... }:
    let
      systems = [
        "x86_64-linux"
        "aarch64-linux"
        "x86_64-darwin"
        "aarch64-darwin"
      ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = [
            pkgs.nodejs_24
          ];
        };
      });

      apps = forAllSystems (pkgs: rec {
        dev = {
          type = "app";
          program = toString (
            pkgs.writeShellScript "brain2heart-dev" ''
              exec ${pkgs.nodejs_24}/bin/npm run dev
            ''
          );
        };
        default = dev;
      });
    };
}
