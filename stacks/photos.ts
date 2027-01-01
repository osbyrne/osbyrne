import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Alchemy from "alchemy";
import * as Effect from "effect/Effect";
import { PHOTO_HOST } from "../src/photo-host";

export default Alchemy.Stack(
  "osbyrne-photos",
  {
    providers: Cloudflare.providers(),
    state: Cloudflare.state(),
  },
  Effect.gen(function* () {
    const { accountId } = yield* yield* Cloudflare.CloudflareEnvironment;
    if (accountId !== "7512ee540130ed1366a5034ae53d3c58") {
      return yield* Effect.die(
        new Error("Deploy the photo bucket with the osbyrne Cloudflare profile"),
      );
    }

    const bucket = yield* Cloudflare.R2.Bucket("HomepagePhotos", {
      name: "osbyrne-homepage-photos",
      domains: [{ name: PHOTO_HOST, zone: "osbyrne.me", minTLS: "1.2" }],
      cors: [
        {
          allowedMethods: ["GET", "HEAD"],
          allowedOrigins: ["https://osbyrne.me", "http://127.0.0.1:5173"],
        },
      ],
    });

    return { bucket: bucket.bucketName, url: `https://${PHOTO_HOST}` };
  }),
);
