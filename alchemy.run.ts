import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Alchemy from "alchemy";
import * as Effect from "effect/Effect";

export default Alchemy.Stack(
  "osbyrne",
  {
    providers: Cloudflare.providers(),
    state: Cloudflare.state(),
  },
  Effect.gen(function* () {
    const stage = yield* Alchemy.Stage;
    const isProd = stage === "prod";

    if (isProd) {
      const { accountId } = yield* yield* Cloudflare.CloudflareEnvironment;
      if (accountId !== "7512ee540130ed1366a5034ae53d3c58") {
        return yield* Effect.die(new Error("Deploy osbyrne.me with the osbyrne Cloudflare profile"));
      }
    }

    const zone = isProd
      ? yield* Cloudflare.Zone.Zone("Zone", {
          name: "osbyrne.me",
        }).pipe(Alchemy.AdoptPolicy.adopt(true))
      : undefined;

    const site = yield* Cloudflare.Website.StaticSite("Site", {
      name: isProd ? "osbyrne" : `osbyrne-${stage}`,
      command: "bun run build",
      outdir: "dist",
      workersDev: !isProd,
      ...(zone
        ? {
            domain: {
              name: "osbyrne.me",
              zone,
              redirects: ["www.osbyrne.me"],
            },
          }
        : {}),
      assets: {
        htmlHandling: "auto-trailing-slash",
        notFoundHandling: "none",
      },
      memo: {
        include: [
          "index.html",
          "package.json",
          "tsconfig.json",
          "vite.config.ts",
          "public/**",
          "src/**",
        ],
        lockfile: true,
      },
      dev: {
        command: "bun run dev",
        url: "http://127.0.0.1:5173",
      },
    }).pipe(Alchemy.AdoptPolicy.adopt(isProd));

    return {
      url: site.url,
      ...(zone ? { nameServers: zone.nameServers } : {}),
    };
  }),
);
