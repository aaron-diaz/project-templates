{
  description = "Project templates for multiple languages";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-24.05";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    {
      templates = {
        nodejs-express = {
          path = ./nodejs-express;
          description = "Node.js + Express backend with TypeScript";
        };
        python = {
          path = ./python;
          description = "Python 3.11 with Poetry";
        };
      };
    };
}
