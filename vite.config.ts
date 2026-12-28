import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import stylex from "@stylexjs/unplugin";
import { defineConfig, type Plugin } from "vite";

const stylexHtmlPlugin = (): Plugin => {
  let outDir = "dist";
  return {
    name: "stylex-html",
    enforce: "post",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html, ctx) {
      if (!ctx.server) return html;
      return html.replace(
        "</head>",
        '    <link rel="stylesheet" href="/virtual:stylex.css" />\n    <script type="module" src="/@id/virtual:stylex:runtime"></script>\n  </head>',
      );
    },
    closeBundle() {
      const htmlPath = resolve(outDir, "index.html");
      const cssRelPath = "assets/stylex.css";
      const cssPath = resolve(outDir, cssRelPath);
      if (!existsSync(htmlPath) || !existsSync(cssPath)) {
        return;
      }
      const html = readFileSync(htmlPath, "utf8");
      if (!html.includes(cssRelPath)) {
        writeFileSync(
          htmlPath,
          html.replace(
            "</head>",
            `    <link rel="stylesheet" crossorigin href="/${cssRelPath}" />\n  </head>`,
          ),
        );
      }
    },
  };
};

export default defineConfig({
  plugins: [
    stylex.vite({
      useCSSLayers: true,
      devMode: "full",
    }),
    stylexHtmlPlugin(),
  ],
});
