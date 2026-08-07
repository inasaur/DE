import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Senior Product Designer/);
  assert.match(html, /Design Engineer/);
  assert.match(html, /Featured Projects/);
  assert.match(html, /AI &amp; Design Engineering/);
  assert.match(html, /Selected Experience/);
  assert.match(html, /Case Study Template/);
  assert.match(html, /\[Placeholder\]/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("keeps portfolio structure aligned with the PRD", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  for (const navItem of ["Home", "Projects", "Experiments", "About", "Resume", "Contact"]) {
    assert.match(page, new RegExp(`label: "${navItem}"`));
  }

  for (const section of [
    "Overview",
    "Problem",
    "Constraints",
    "My Role",
    "Discovery",
    "Design Process",
    "Key Decisions",
    "Solution",
    "Impact",
    "Reflection",
  ]) {
    assert.match(page, new RegExp(`"${section}"`));
  }

  assert.match(page, /Skip to content/);
  assert.match(page, /aria-label="Primary navigation"/);
  assert.match(page, /type="button" disabled/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});
