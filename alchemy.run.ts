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

    const site = yield* Cloudflare.Website.StaticSite("Site", {
      name: isProd ? "osbyrne" : `osbyrne-${stage}`,
      command: "bun run build",
      outdir: "dist",
      workersDev: true,
      assets: {
        htmlHandling: "auto-trailing-slash",
        notFoundHandling: "single-page-application",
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
    };
  }),
);
