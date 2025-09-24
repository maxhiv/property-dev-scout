{ pkgs }: {
  deps = [
    pkgs.nodejs_20
    pkgs.nodejs_20.pkgs.pnpm
    pkgs.postgresql_15
    pkgs.postgis
  ];
}
