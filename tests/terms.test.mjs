import assert from "node:assert/strict";
import test from "node:test";

const host = `http://127.0.0.1:${process.env.PORT || 3000}`;

async function terms(prefix) {
  const path = `${prefix}/terms`;
  const response = await fetch(host + path);
  assert.equal(response.status, 200, path);
  const main = (await response.text()).match(/<main\b.*?<\/main>/s)?.[0];
  assert.ok(main, path);
  return main;
}

function sections(html) {
  return html.split(/<h2\b[^>]*>/).slice(1).map((section) => ({
    number: Number(section.match(/^(\d+)\./)?.[1]),
    blocks: [...section.matchAll(/<(p|ul|li)\b/g)].map((match) => match[1]),
  }));
}

test("Spanish and Traditional Chinese terms cover all Portuguese sections", async () => {
  const original = await terms("");
  const expected = sections(original);
  assert.deepEqual(expected.map(({ number }) => number), Array.from({ length: 15 }, (_, i) => i + 1));
  const date = original.match(/\d{2}\/\d{2}\/\d{4}/)?.[0];
  assert.ok(date);
  const email = original.match(/[\w.+-]+@[\w.-]+\.[a-z]+/i)?.[0];
  assert.ok(email);

  for (const [prefix, language] of [["/es", "es"], ["/zh", "zh-Hant"]]) {
    const html = await terms(prefix);
    assert.deepEqual(sections(html), expected, prefix);
    assert.ok(html.includes(`lang="${language}"`), prefix);
    const localDate = language === "zh-Hant" ? date.split("/").reverse().join("/") : date;
    assert.ok(html.includes(localDate), prefix);
    assert.equal(html.match(/@SeriesTrend/g)?.length, 2, prefix);
    assert.ok(html.includes(email), prefix);
    for (const suffix of ["", "/privacy-policy", "/contact"]) {
      assert.ok(html.includes(`href="${prefix}${suffix}"`), prefix + suffix);
    }
  }
});
