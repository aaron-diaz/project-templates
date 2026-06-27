{
  description = "Node.js Express project";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-25.11";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = import nixpkgs { inherit system; };
      in {
        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            nodejs_latest
            pnpm
            typescript
            prisma
            
            python3 gcc gnumake pkg-config
            prisma-engines
            postgresql_15
            openssl
            zlib
          ];

          shellHook = ''
            export PRISMA_QUERY_ENGINE_BINARY="${pkgs.prisma-engines}/bin/query-engine"
            export PRISMA_MIGRATION_ENGINE_BINARY="${pkgs.prisma-engines}/bin/migration-engine"
            export PRISMA_INTROSPECTION_ENGINE_BINARY="${pkgs.prisma-engines}/bin/introspection-engine"
            export PRISMA_FMT_BINARY="${pkgs.prisma-engines}/bin/prisma-fmt"
            export PATH="$PWD/node_modules/.bin:$PATH"

            . setup-postgres.sh
            echo "🚀 Node.js $(node --version) | Express + Prisma + PostgreSQL ready."
          '';
        };
      }
    );
}
