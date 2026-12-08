/// <reference types="node" />
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync, readFileSync } from "node:fs";
import App from "./App";
const routes = [
  "",
  "evolution",
  "analytics",
  "proposal",
  "lab",
  "sources",
  "strategy",
  "fan-perspective",
];
afterEach(() => vi.unstubAllGlobals());
describe("page rendering and static hosting", () => {
  for (const route of routes)
    it(`renders /${route} and has a built entry`, () => {
      vi.stubGlobal("window", {
        location: { pathname: `${import.meta.env.BASE_URL}${route}/` },
      });
      const html = renderToStaticMarkup(<App />);
      expect(html).toContain("<h1>");
      expect(html).not.toContain("Page not found");
      expect(html).not.toContain("NaN");
      expect(existsSync(`dist/${route ? route + "/" : ""}index.html`)).toBe(
        true,
      );
      for (const match of html.matchAll(/href="(\/beyond-the-arc\/[^"#]*)/g)) {
        const path = match[1].replace("/beyond-the-arc/", "dist/");
        expect(
          existsSync(path.endsWith("/") ? path + "index.html" : path),
        ).toBe(true);
      }
    });
  it("resolves every citation target and built asset", () => {
    vi.stubGlobal("window", {
      location: { pathname: `${import.meta.env.BASE_URL}sources/` },
    });
    const sources = renderToStaticMarkup(<App />);
    for (const route of routes) {
      vi.stubGlobal("window", {
        location: { pathname: `${import.meta.env.BASE_URL}${route}/` },
      });
      const html = renderToStaticMarkup(<App />);
      for (const match of html.matchAll(/sources\/#([^" ]+)/g))
        expect(sources).toContain(`id="${match[1]}"`);
    }
    for (const match of readFileSync("dist/index.html", "utf8").matchAll(
      /(?:src|href)="\/beyond-the-arc\/([^" ]+)"/g,
    ))
      expect(existsSync(`dist/${match[1]}`)).toBe(true);
  });
  it("shows an unknown-route fallback", () => {
    vi.stubGlobal("window", {
      location: { pathname: `${import.meta.env.BASE_URL}missing/` },
    });
    expect(renderToStaticMarkup(<App />)).toContain("Page not found");
  });
});
