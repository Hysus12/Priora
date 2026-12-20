import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { siteContent } from "./public/assets/content/index.js";
import worker from "./worker.mjs";

for (const locale of ["zh", "en"]) {
  test(locale + " entry points match their content modules", async () => {
    for (const page of ["home", "product", "about", "contact", "proof"]) {
      const file = "./public/" + locale + "/" + (page === "home" ? "" : page + "/") + "index.html";
      const html = await readFile(file, "utf8");
      assert.ok(html.includes('data-locale="' + locale + '"'));
      assert.ok(html.includes('data-page="' + page + '"'));
      assert.ok(siteContent[locale].pages[page].hero.title);
    }
  });
}

function submit(fields, env = {}, origin = "https://example.org") {
  const req = new Request("https://example.org/api/contact", {
    method: "POST", headers: { origin, "Content-Type": "application/json" },
    body: JSON.stringify(fields)
  });
  return worker.fetch(req, env);
}
const fields = {
  firstName: "Test", lastName: "Person", organization: "Demo",
  email: "hello@example.org", message: "Hello"
};

test("the contact endpoint validates requests and requires a mail binding", async () => {
  assert.equal((await submit(fields, {}, "https://example.net")).status, 403);
  assert.equal((await submit({})).status, 400);
  assert.equal((await submit({ ...fields, message: "x".repeat(25000) })).status, 413);
  assert.equal((await submit(fields)).status, 503);
});

test("the contact endpoint sends only to the configured inbox", async () => {
  let message;
  const env = {
    CONTACT_EMAIL: { send: async data => { message = data; } },
    CONTACT_FROM: "website@example.org", CONTACT_TO: "team@example.org"
  };
  const result = await submit(fields, env);
  assert.equal(result.status, 200);
  assert.equal(message.to, env.CONTACT_TO);
  assert.equal(message.replyTo, fields.email);
});
