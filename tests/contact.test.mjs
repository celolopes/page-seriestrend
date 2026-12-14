import assert from "node:assert/strict";
import test from "node:test";

const host = `http://127.0.0.1:${process.env.PORT || 3000}`;

async function contact(path) {
  const response = await fetch(host + path);
  assert.equal(response.status, 200, path);
  const html = (await response.text()).match(/<main\b.*?<\/main>/s)?.[0];
  assert.ok(html, path);
  const form = html.match(/<form\b.*?<\/form>/s)?.[0];
  assert.ok(form, path);
  return {
    html,
    form,
    text: html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " "),
    links: [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]),
    topics: [...form.matchAll(/<option\b[^>]*value="([^"]*)"/g)].map((match) => match[1]),
  };
}

test("Contact pages share the support address, topics and required fields", async () => {
  const original = await contact("/contato");
  const recipient = original.links.find((link) => link.startsWith("mailto:"));
  assert.ok(recipient);
  assert.deepEqual(original.topics, ["", "support", "suggestion", "feedback", "partnership", "other"]);

  for (const [path, home, lang, responseTime] of [
    ["/contato", "/", "pt-BR", "24 horas úteis"],
    ["/en/contact", "/en", "en", "24 business hours"],
    ["/es/contact", "/es", "es", "24 horas hábiles"],
    ["/zh/contact", "/zh", "zh-Hant", "24 個工作小時"],
  ]) {
    const page = path === "/contato" ? original : await contact(path);
    assert.equal(page.links[0], home, path);
    assert.deepEqual(page.links.slice(1), original.links.slice(1), path);
    assert.deepEqual(page.topics, original.topics, path);
    assert.ok(page.html.includes(`lang="${lang}"`), path);
    assert.ok(page.text.includes(responseTime), path);
    assert.ok(page.text.includes(recipient.slice("mailto:".length)), path);
    assert.ok(page.form.includes(`action="${recipient}"`), path);
    assert.match(page.form, /method="post"/i, path);
    assert.match(page.form, /type="email"/, path);
    const fields = page.form.match(/<(?:input|select|textarea)\b[^>]*>/g);
    assert.equal(fields.length, 4, path);
    for (const key of ["name", "email", "subject", "message"]) {
      const field = fields.find((tag) => tag.includes(`name="${key}"`));
      assert.ok(field?.includes(`id="${key}"`), path);
      assert.match(field, /\brequired\b/, path);
      assert.ok(page.form.includes(`for="${key}"`), path);
    }
  }
});
