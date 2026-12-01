import type { Plugin } from "vite";

const rootUrl = "https://sanding-izyan-adam.vercel.app/";

export function linkHtml(html: string, route: "main" | "single"): string {
  const rootTag = `<meta property="og:url" content="${rootUrl}"`;
  if (html.split(rootTag).length !== 2) {
    throw new Error("Expected exactly one root Open Graph URL in index.html.");
  }
  return html.replace(
    rootTag,
    `<meta property="og:url" content="${rootUrl}${route}"`,
  );
}

export const mainLinkHtml = (html: string): string => linkHtml(html, "main");

function linkRoute(path: string): "main" | "single" | undefined {
  if (path === "/main" || path === "/main/") return "main";
  if (path === "/single" || path === "/single/") return "single";
  return undefined;
}

export function socialPreview(): Plugin {
  return {
    name: "rsvp-link-social-preview",
    enforce: "post",
    transformIndexHtml(html, context) {
      if (!context.server || !context.originalUrl) return html;
      const path = context.originalUrl.split("?")[0] ?? "";
      const route = linkRoute(path);
      return route ? linkHtml(html, route) : html;
    },
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        const url = request.url ?? "";
        const queryStart = url.indexOf("?");
        const path = queryStart < 0 ? url : url.slice(0, queryStart);
        const route = linkRoute(path);
        if (route) {
          request.url =
            `/${route}/index.html` + (queryStart < 0 ? "" : url.slice(queryStart));
        }
        next();
      });
    },
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset" || typeof index.source !== "string") {
        throw new Error(
          "Cannot generate the /main preview: built index.html is missing.",
        );
      }
      for (const route of ["main", "single"] as const) {
        this.emitFile({
          type: "asset",
          fileName: `${route}/index.html`,
          source: linkHtml(index.source, route),
        });
      }
    },
  };
}
