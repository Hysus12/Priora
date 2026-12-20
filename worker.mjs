const fieldLimits = {
  firstName: 120,
  lastName: 120,
  email: 254,
  jobTitle: 200,
  organization: 250,
  message: 4000
};

function json(status, data, headers = {}) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

async function submitContact(request, url, env) {
  if (request.method !== "POST") {
    return json(405, { error: "Method not allowed" }, { Allow: "POST" });
  }
  if (request.headers.has("Origin") && request.headers.get("Origin") !== url.origin) {
    return json(403, { error: "Invalid origin" });
  }
  if (request.headers.get("Content-Type")?.split(";")[0].trim() !== "application/json") {
    return json(415, { error: "Expected JSON" });
  }

  let data;
  try {
    const body = await new Response(request.body?.pipeThrough(new TransformStream({
      start() { this.bytes = 0; },
      transform(chunk, controller) {
        this.bytes += chunk.byteLength;
        if (this.bytes > 24_576) throw new RangeError("Contact request too large");
        controller.enqueue(chunk);
      }
    }))).text();
    data = JSON.parse(body);
  } catch (error) {
    if (error instanceof RangeError) return json(413, { error: "Request too large" });
    return json(400, { error: "Invalid JSON" });
  }

  const fields = {};
  for (const [name, limit] of Object.entries(fieldLimits)) {
    const value = typeof data?.[name] === "string" ? data[name].trim() : "";
    if (value.length > limit || (!value && name !== "jobTitle")) {
      return json(400, { error: "Invalid contact details" });
    }
    fields[name] = value;
  }

  if (!/^[^\s@<>(),;:\\"]+@[^\s@<>(),;:\\"]+\.[^\s@<>(),;:\\"]+$/.test(fields.email)) {
    return json(400, { error: "Invalid email address" });
  }
  if (!env.CONTACT_EMAIL || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return json(503, { error: "Contact form temporarily unavailable" });
  }

  try {
    await env.CONTACT_EMAIL.send({
      from: env.CONTACT_FROM,
      to: env.CONTACT_TO,
      replyTo: fields.email,
      subject: "New Demo Request",
      text: [
        "You have a new demo request:",
        "",
        `Name: ${fields.firstName} ${fields.lastName}`,
        `Email: ${fields.email}`,
        `Job Title: ${fields.jobTitle}`,
        `Organization: ${fields.organization}`,
        `Message: ${fields.message}`
      ].join("\n")
    });
    return json(200, { success: true });
  } catch (error) {
    console.error("Contact email delivery failed", error?.code ?? error?.name);
    return json(502, { error: "Failed to send email" });
  }
}

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") return submitContact(request, url, env);
    if (/^\/priora_v2(?:\/|$)/.test(url.pathname)) {
      const path = url.pathname.slice("/priora_v2".length);
      url.pathname = "/" + path.replace(/^\/+/, "");
      return Response.redirect(url, 301);
    }
    return env.ASSETS.fetch(request);
  }
};
