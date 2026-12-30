interface Fetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

interface Env {
  ASSETS: Fetcher;
  NIX_RS?: Fetcher;
}

interface HTMLRewriterElement {
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): this;
  prepend(content: string, contentOptions?: { html?: boolean }): this;
}

interface HTMLRewriterElementHandlers {
  element?(element: HTMLRewriterElement): void;
}

declare class HTMLRewriter {
  on(selector: string, handlers: HTMLRewriterElementHandlers): this;
  transform(response: Response): Response;
}

const MOUNTED_PROJECTS: Readonly<Record<string, string>> = {
  macclean: "https://macclean.osbyrne.workers.dev",
  macup: "https://macup.osbyrne.workers.dev",
  nixappstore: "https://nixappstore.osbyrne.workers.dev",
  gotham: "https://gotham.osbyrne.workers.dev",
  ballpoint: "https://ballpoint.osbyrne.workers.dev",
};

const prefixPath = (value: string, prefix: string): string => {
  if (!value.startsWith("/") || value.startsWith("//")) {
    return value;
  }
  if (value === prefix || value.startsWith(`${prefix}/`)) {
    return value;
  }
  return `${prefix}${value}`;
};

const rewriteSrcset = (value: string, prefix: string): string =>
  value
    .split(",")
    .map((entry) => {
      const trimmed = entry.trim();
      if (!trimmed) {
        return trimmed;
      }
      const spaceIdx = trimmed.search(/\s/);
      if (spaceIdx === -1) {
        return prefixPath(trimmed, prefix);
      }
      const urlPart = trimmed.slice(0, spaceIdx);
      const descriptor = trimmed.slice(spaceIdx);
      return `${prefixPath(urlPart, prefix)}${descriptor}`;
    })
    .join(", ");

const historyShimScript = (prefix: string): string => {
  const escaped = JSON.stringify(prefix);
  return `<script>(function(){var p=${escaped};var fix=function(u){if(typeof u!=="string"||!u.startsWith("/")||u.startsWith("//")||u===p||u.startsWith(p+"/"))return u;return p+u;};var ps=history.pushState.bind(history);history.pushState=function(s,t,u){return ps(s,t,u==null?u:fix(String(u)));};var rs=history.replaceState.bind(history);history.replaceState=function(s,t,u){return rs(s,t,u==null?u:fix(String(u)));};})();</script>`;
};

const matchMountedSlug = (pathname: string): { slug: string; rest: string } | null => {
  const trimmed = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  const slashIdx = trimmed.indexOf("/");
  const rawSlug = slashIdx === -1 ? trimmed : trimmed.slice(0, slashIdx);
  const slug = rawSlug.toLowerCase();
  if (!(slug in MOUNTED_PROJECTS)) {
    return null;
  }
  const rest = slashIdx === -1 ? "" : trimmed.slice(slashIdx);
  return { slug, rest };
};

const proxyToUpstream = async (
  request: Request,
  url: URL,
  slug: string,
  upstreamPath: string,
  rewriteHtml: boolean,
): Promise<Response> => {
  const upstreamOrigin = MOUNTED_PROJECTS[slug];
  if (!upstreamOrigin) {
    return new Response("Not Found", { status: 404 });
  }

  const upstreamUrl = new URL(`${upstreamPath}${url.search}`, upstreamOrigin);
  const headers = new Headers(request.headers);
  headers.delete("host");

  const init: RequestInit = {
    method: request.method,
    headers,
    redirect: "manual",
  };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = request.body;
  }

  const upstreamRes = await fetch(upstreamUrl.toString(), init);
  const prefix = `/${slug}`;
  const outHeaders = new Headers(upstreamRes.headers);

  const location = outHeaders.get("location");
  if (location) {
    if (location.startsWith(upstreamOrigin)) {
      const relative = location.slice(upstreamOrigin.length) || "/";
      outHeaders.set("location", `${url.origin}${prefix}${relative}`);
    } else if (location.startsWith("/") && !location.startsWith("//")) {
      outHeaders.set("location", prefixPath(location, prefix));
    }
  }

  const contentType = outHeaders.get("content-type") ?? "";
  if (!rewriteHtml || !contentType.toLowerCase().includes("text/html")) {
    return new Response(upstreamRes.body, {
      status: upstreamRes.status,
      statusText: upstreamRes.statusText,
      headers: outHeaders,
    });
  }

  outHeaders.delete("content-length");
  const baseResponse = new Response(upstreamRes.body, {
    status: upstreamRes.status,
    statusText: upstreamRes.statusText,
    headers: outHeaders,
  });

  const rewriteAttr = (attr: string): HTMLRewriterElementHandlers => ({
    element(el) {
      const val = el.getAttribute(attr);
      if (val) {
        el.setAttribute(attr, prefixPath(val, prefix));
      }
    },
  });

  return new HTMLRewriter()
    .on("head", {
      element(el) {
        el.prepend(historyShimScript(prefix), { html: true });
      },
    })
    .on("[href]", rewriteAttr("href"))
    .on("[src]", rewriteAttr("src"))
    .on("[action]", rewriteAttr("action"))
    .on("[poster]", rewriteAttr("poster"))
    .on("[srcset]", {
      element(el) {
        const val = el.getAttribute("srcset");
        if (val) {
          el.setAttribute("srcset", rewriteSrcset(val, prefix));
        }
      },
    })
    .on("meta[content]", {
      element(el) {
        const val = el.getAttribute("content");
        if (val && val.startsWith(upstreamOrigin)) {
          const rest = val.slice(upstreamOrigin.length);
          el.setAttribute("content", `${url.origin}${prefix}${rest}`);
        }
      },
    })
    .transform(baseResponse);
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (env.NIX_RS && (url.pathname === "/nix-rs" || url.pathname.startsWith("/nix-rs/"))) {
      return env.NIX_RS.fetch(request);
    }
    const matched = matchMountedSlug(url.pathname);

    if (matched) {
      const { slug, rest } = matched;
      if (rest === "" || url.pathname !== `/${slug}${rest}`) {
        const targetPath = `/${slug}${rest || "/"}`;
        return Response.redirect(`${url.origin}${targetPath}${url.search}`, 308);
      }
      return proxyToUpstream(request, url, slug, rest, true);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    if (assetResponse.status !== 404) {
      return assetResponse;
    }

    const referer = request.headers.get("referer");
    if (referer) {
      try {
        const refererUrl = new URL(referer);
        if (refererUrl.origin === url.origin) {
          const refMatch = matchMountedSlug(refererUrl.pathname);
          if (refMatch) {
            return proxyToUpstream(request, url, refMatch.slug, url.pathname, false);
          }
        }
      } catch {
        // Ignore malformed Referer header
      }
    }

    return assetResponse;
  },
};
