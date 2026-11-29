import assert from "node:assert/strict";
import test from "node:test";

async function getWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  return (await import(workerUrl.href)).default;
}

const env = {
  ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
};
const ctx = { waitUntil() {}, passThroughOnException() {} };

test("server-renders the complete verified portfolio", async () => {
  const worker = await getWorker();
  const response = await worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    env,
    ctx,
  );
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Albion Selmanaj/);
  assert.match(html, /Accounting &amp; Finance Specialist/);
  assert.match(html, /Hellocare by Solaborate/);
  assert.match(html, /BKT Kosova/);
  assert.match(html, /Everett Sky and Core Group/);
  assert.match(html, /August 2026–Present/);
  const hellocare = html.match(/<article class="timeline-entry">(?:(?!<\/article>)[\s\S])*Hellocare by Solaborate(?:(?!<\/article>)[\s\S])*<\/article>/)?.[0];
  assert.ok(hellocare, "Hellocare experience is rendered");
  assert.match(hellocare, /Until July 2026/);
  assert.doesNotMatch(hellocare, /Present|Current|8\/1\/2026/);
  assert.match(html, /2024–2025/);
  assert.match(html, /University of Prishtina “Hasan Prishtina”/);
  assert.match(html, /KAF Institute/);
  assert.match(html, /PAC-Consulting/);
  assert.match(html, /selmanajalbion03@gmail.com/);
  assert.match(html, /href="https:\/\/mail\.google\.com\/mail\/\?view=cm&amp;fs=1&amp;to=selmanajalbion03%40gmail\.com"/);
  assert.match(html, /href="tel:\+38349533890"/);
  assert.match(html, /src="\/albion-selmanaj-portrait-square\.jpg"/);
  assert.match(html, /alt="Portrait of Albion Selmanaj"/);
  assert.match(html, /width="960" height="960"/);
  assert.match(
    html,
    /rel="canonical" href="https:\/\/www\.albionselmanaj\.com\/"/,
  );
  assert.match(html, /application\/ld\+json/);
  assert.doesNotMatch(html, /Professional ledger|AS \/ 26/);
  assert.doesNotMatch(
    html,
    /Lorem|testimonial|revenue|Download CV|LinkedIn|GitHub/i,
  );
});

test("navigation anchors resolve to existing sections", async () => {
  const worker = await getWorker();
  const response = await worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    env,
    ctx,
  );
  const html = await response.text();
  for (const id of ["profile", "experience", "expertise", "education", "languages", "contact"]) {
    assert.match(html, new RegExp(`href="#${id}"`));
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test("unknown routes return a non-success response", async () => {
  const worker = await getWorker();
  const response = await worker.fetch(
    new Request("http://localhost/not-a-real-page", {
      headers: { accept: "text/html" },
    }),
    env,
    ctx,
  );
  assert.ok(response.status >= 400);
});
