import type { Plugin } from "vite";

const rootUrl = "https://sanding-izyan-adam.vercel.app/";

export function mainLinkHtml(html: string): string {
  const rootTag = `<meta property="og:url" content="${rootUrl}"`;
  if (html.split(rootTag).length !== 2) {
    throw new Error("Expected exactly one root Open Graph URL in index.html.");
  }
  return html.replace(
    rootTag,
    `<meta property="og:url" content="${rootUrl}main"`,
  );
}

export function socialPreview(): Plugin {
  return {
    name: "main-link-social-preview",
    enforce: "post",
    transformIndexHtml(html, context) {
      if (!context.server || !context.originalUrl) return html;
      const path = context.originalUrl.split("?")[0];
      return path === "/main" || path === "/main/" ? mainLinkHtml(html) : html;
    },
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        const url = request.url ?? "";
        const queryStart = url.indexOf("?");
        const path = queryStart < 0 ? url : url.slice(0, queryStart);
        if (path === "/main" || path === "/main/") {
          request.url =
            "/main/index.html" + (queryStart < 0 ? "" : url.slice(queryStart));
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
      this.emitFile({
        type: "asset",
        fileName: "main/index.html",
        source: mainLinkHtml(index.source),
      });
    },
  };
}
