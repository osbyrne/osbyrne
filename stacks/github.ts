import * as Cloudflare from "@alchemy.run/cloudflare";
import * as GitHub from "@alchemy.run/github";
import * as Alchemy from "alchemy";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Redacted from "effect/Redacted";

const REPO = {
  owner: "osbyrne",
  repository: "osbyrne",
} as const;

export default Alchemy.Stack(
  "osbyrne-github",
  {
    providers: Layer.mergeAll(Cloudflare.providers(), GitHub.providers()),
    state: Cloudflare.state(),
  },
  Effect.gen(function* () {
    const { accountId } = yield* yield* Cloudflare.CloudflareEnvironment;

    const apiToken = yield* Cloudflare.ApiToken.AccountApiToken("OsbyrneCIToken", {
      name: "osbyrne-github-actions",
      accountId,
      policies: [
        {
          effect: "allow",
          permissionGroups: [
            "Zone Read",
            "DNS Write",
            "Dynamic URL Redirects Write",
            "Workers Routes Write",
          ],
          resources: { "com.cloudflare.api.account.zone.0cb5a43c6c2deaef9350d35778c30df4": "*" },
        },
        {
          effect: "allow",
          permissionGroups: [
            "Account Settings Write",
            "Secrets Store Write",
            "Workers Observability Write",
            "Workers Scripts Write",
            "Workers Tail Read",
          ],
          resources: {
            [`com.cloudflare.api.account.${accountId}`]: "*",
          },
        },
      ],
    });

    yield* GitHub.Secrets({
      ...REPO,
      secrets: {
        CLOUDFLARE_API_TOKEN: apiToken.value,
        CLOUDFLARE_ACCOUNT_ID: Redacted.make(accountId),
      },
    });

    return {
      tokenId: apiToken.tokenId,
      tokenName: apiToken.name,
    };
  }),
);
