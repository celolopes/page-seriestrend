import assert from "node:assert/strict";
import test from "node:test";

const host = `http://127.0.0.1:${process.env.PORT || 3000}`;

async function policy(prefix) {
  const path = `${prefix}/privacy-policy`;
  const response = await fetch(host + path);
  assert.equal(response.status, 200, path);
  const html = (await response.text()).match(/<main\b.*?<\/main>/s)?.[0];
  assert.ok(html, path);
  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  const article = html.match(/<article\b.*?<\/article>/s)?.[0];
  assert.ok(article, path);
  const links = [...article.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
  return {
    html,
    text,
    links,
    date: html.match(/<time dateTime="([^"]+)"/i)?.[1],
    email: text.match(/[\w.+-]+@[\w.-]+\.[a-z]+/i)?.[0],
    blocks: [...article.matchAll(/<(h2|h3|p|ul|li)\b/g)].map((match) => match[1]),
  };
}

test("Translated privacy policies follow the Portuguese policy and use local links", async () => {
  const original = await policy("");
  assert.ok(original.email && original.date);
  assert.equal(original.blocks.filter((tag) => tag === "h2").length, 11);
  const [year, month, day] = original.date.split("-");

  for (const [prefix, lang, date, helpLocale] of [
    ["/en", "en", `${month}/${day}/${year}`, "en"],
    ["/es", "es", `${day}/${month}/${year}`, "es-419"],
    ["/zh", "zh-Hant", `${year}/${month}/${day}`, "zh-TW"],
  ]) {
    const page = await policy(prefix);
    assert.deepEqual(page.blocks, original.blocks, prefix);
    assert.equal(page.date, original.date, prefix);
    assert.ok(page.text.includes(date), prefix);
    assert.equal(page.email, original.email, prefix);
    assert.ok(page.html.includes(`lang="${lang}"`), prefix);
    assert.equal(page.html.match(/id="google-drive-backup"/g)?.length, 1, prefix);
    assert.ok(page.html.includes(`href="${prefix}"`), prefix);
    assert.deepEqual(page.links, [
      `https://support.google.com/drive/answer/6374270?hl=${helpLocale}`,
      "https://myaccount.google.com/connections",
      "https://policies.google.com/privacy",
      "#google-drive-backup",
      `${prefix}/contact`,
    ], prefix);
    for (const term of ["Android", "Premium", "drive.appdata", "GPS", "Trakt", "Google Analytics"]) {
      assert.ok(page.text.includes(term), `${prefix} ${term}`);
    }
    const sections = page.html.split(/<h2\b[^>]*>/).slice(1);
    const [intro, collection, backup, , sharing, , , children] = sections;
    assert.doesNotMatch(collection, /personally identifiable|personal identificable|可識別個人身[份分]/i);
    assert.match(backup, /\b10\b/, prefix);
    assert.equal(children.match(/\b13\b/g)?.length, 2, prefix);
    if (lang === "zh-Hant") {
      assert.match(intro, /除本隱私政策所述的情況外/);
      assert.match(sharing, /可能會分享您的資訊/);
      assert.equal(children.match(/未滿 13 歲/g)?.length, 2);
    }
  }
});
