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
  const recipient = "seriestrend.app@gmail.com";
  assert.deepEqual(original.topics, ["", "support", "suggestion", "feedback", "partnership", "other"]);

  for (const [path, home, lang, responseTime] of [
    ["/contato", "/", "pt-BR", "24 horas úteis"],
    ["/en/contact", "/en", "en", "24 business hours"],
    ["/es/contact", "/es", "es", "24 horas hábiles"],
    ["/zh/contact", "/zh", "zh-Hant", "24 個工作小時"],
  ]) {
    const page = path === "/contato" ? original : await contact(path);
    const base = home === "/" ? "" : home;
    assert.deepEqual(page.links, [
      home, home, base + "/privacy-policy", base + "/terms",
      "https://instagram.com", "https://twitter.com", "https://facebook.com",
    ], path);
    assert.equal(page.html.match(/<h1\b/g)?.length, 1, path);
    assert.match(page.html, /<details>.*?<summary>.*?<li>.*?<li>.*?<li>/s, path);
    assert.match(page.form, /aria-labelledby="contact-heading"/, path);
    assert.match(page.form, /aria-describedby="contact-count"/, path);
    assert.deepEqual(page.topics, original.topics, path);
    assert.ok(page.html.includes(`lang="${lang}"`), path);
    assert.ok(page.text.includes(responseTime), path);
    assert.ok(page.text.includes(recipient), path);
    assert.doesNotMatch(page.html, /mailto:|rascunho|email draft|borrador|草稿/i, path);
    assert.ok(page.form.includes('action="/api/contact"'), path);
    assert.match(page.form, /method="post"/i, path);
    assert.match(page.form, /type="email"/, path);
    const fields = page.form.match(/<(?:input|select|textarea)\b[^>]*>/g);
    assert.equal(fields.length, 5, path);
    assert.ok(fields.some((tag) => tag.includes('name="website"') && tag.includes("hidden")), path);
    for (const key of ["name", "email", "subject", "message"]) {
      const field = fields.find((tag) => tag.includes(`name="${key}"`));
      assert.ok(field?.includes(`id="${key}"`), path);
      assert.match(field, /\brequired\b/, path);
      if (key !== "subject") assert.match(field, /maxlength="\d+"/i, path);
      assert.ok(page.form.includes(`for="${key}"`), path);
    }
  }
});

test("The contact API rejects invalid submissions before sending email", async () => {
  const url = host + "/api/contact";
  assert.equal((await fetch(url)).status, 405);
  const input = {
    name: "Ana", email: "ana@example.org", subject: "support",
    message: "Mensagem de teste", language: "pt-BR", website: "",
  };
  for (const [status, body, headers] of [
    [415, "not JSON", { "content-type": "text/plain" }],
    [403, "{}", { "sec-fetch-site": "cross-site" }],
    [413, "x".repeat(33000)],
    [400, "{"],
    [400, "null"],
    ...[
      { name: "   " }, { name: "Ana\r\nBcc: foo@example.org" },
      { email: "ana@example.org,foo@example.org" }, { email: "a@x.com\nBcc: foo@example.org" },
      { subject: "toString" }, { language: "__proto__" }, { message: " " },
      { message: "x".repeat(5001) }, { website: "spam" }, { to: "foo@example.org" },
    ].map((fields) => [400, JSON.stringify({ ...input, ...fields })]),
  ]) {
    const result = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body,
    });
    assert.equal(result.status, status, body.slice(0, 160));
    assert.deepEqual(await result.json(), { ok: false });
  }
});
