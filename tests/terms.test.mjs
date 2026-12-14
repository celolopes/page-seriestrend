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

function visibleEmail(html) {
  const text = html.replace(/<[^>]*>/g, " ");
  return text.match(/[\w.+-]+@[\w.-]+\.[a-z]+/i)?.[0];
}

test("All translations cover the Portuguese terms and use the same contact email", async () => {
  const original = await terms("");
  const expected = sections(original);
  assert.deepEqual(expected.map(({ number }) => number), Array.from({ length: 15 }, (_, i) => i + 1));
  const date = original.match(/\d{2}\/\d{2}\/\d{4}/)?.[0];
  assert.ok(date);
  const email = visibleEmail(original);
  assert.ok(email);

  const [day, month, year] = date.split("/");
  const englishDate = new Date(`${year}-${month}-${day}`).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });
  const translations = [
    ["/en", "en", englishDate],
    ["/es", "es", date],
    ["/zh", "zh-Hant", `${year}/${month}/${day}`],
  ];
  for (const [prefix, language, localDate] of translations) {
    const html = await terms(prefix);
    assert.deepEqual(sections(html), expected, prefix);
    assert.ok(html.includes(`lang="${language}"`), prefix);
    assert.ok(html.includes(localDate), prefix);
    assert.equal(html.match(/@SeriesTrend/g)?.length, 2, prefix);
    assert.equal(visibleEmail(html), email, prefix);
    if (language === "en") {
      assert.ok(html.includes(`href="mailto:${email}"`), prefix);
    }
    for (const suffix of ["", "/privacy-policy", "/contact"]) {
      assert.ok(html.includes(`href="${prefix}${suffix}"`), prefix + suffix);
    }
  }
});
