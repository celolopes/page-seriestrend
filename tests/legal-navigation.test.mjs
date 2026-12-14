import assert from "node:assert/strict";
import test from "node:test";

const host = "http://127.0.0.1:" + (process.env.PORT || 3000);

for (const [document, count, updated] of [
  ["/terms", 15, "2026-04-08"],
  ["/privacy-policy", 11, "2026-11-18"],
]) {
  test(document + " has a complete section index and localized navigation", async () => {
    let reference;
    for (const [prefix, language] of [["", "pt-BR"], ["/en", "en"], ["/es", "es"], ["/zh", "zh-Hant"]]) {
      const path = prefix + document;
      const response = await fetch(host + path);
      assert.equal(response.status, 200, path);
      const html = (await response.text()).match(/<main\b.*?<\/main>/s)?.[0];
      assert.ok(html?.includes('lang="' + language + '"'), path);
      assert.equal(html.match(/<h1\b/g)?.length, 1, path);
      assert.ok(html.includes('dateTime="' + updated + '"'), path);
      const tabs = html.match(/<nav class="legal-documents".*?<\/nav>/s)?.[0];
      assert.ok(tabs, path);
      assert.deepEqual([...tabs.matchAll(/href="([^"]+)"/g)].map((link) => link[1]),
        [prefix + "/terms", prefix + "/privacy-policy"], path);
      const current = tabs.match(/<a\b[^>]*aria-current="page"[^>]*>/g);
      assert.equal(current?.length, 1, path);
      assert.ok(current[0].includes('href="' + path + '"'), path);
      const index = html.match(/<ol id="legal-index".*?<\/ol>/s)?.[0];
      assert.ok(index, path);
      const headings = [...html.matchAll(/<h2\b[^>]*id="([^"]+)"/g)].map((match) => match[1]);
      assert.equal(new Set(headings).size, count, path);
      assert.equal(headings.length, count, path);
      assert.deepEqual([...index.matchAll(/href="#([^"]+)"/g)].map((link) => link[1]), headings, path);
      reference ??= headings;
      assert.deepEqual(headings, reference, path);
      assert.ok(html.includes('href="' + (prefix ? prefix + "/contact" : "/contato") + '"'), path);
    }
  });
}
