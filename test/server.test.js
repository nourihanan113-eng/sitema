const assert = require("node:assert/strict");
const { after, test } = require("node:test");
const { createServer } = require("../server.js");

const servers = [];

after(async () => {
  await Promise.all(servers.map((server) => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  })));
});

async function startServer(options) {
  const server = createServer(options);
  servers.push(server);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  return `http://127.0.0.1:${server.address().port}`;
}

test("serves the site but keeps server files private", async () => {
  const baseUrl = await startServer({ apiKey: "" });

  const home = await fetch(`${baseUrl}/`);
  assert.equal(home.status, 200);
  assert.match(home.headers.get("content-type"), /text\/html/);

  const backend = await fetch(`${baseUrl}/server.js`);
  assert.equal(backend.status, 404);
  const backendWithDifferentCase = await fetch(`${baseUrl}/SERVER.JS`);
  assert.equal(backendWithDifferentCase.status, 404);

  const chat = await fetch(`${baseUrl}/api/chat`, { method: "POST" });
  assert.equal(chat.status, 503);
});

test("validates chat input before calling Gemini", async () => {
  const baseUrl = await startServer({
    apiKey: "test-key",
    fetchImpl: async () => {
      throw new Error("Gemini must not be called for invalid input");
    }
  });

  const response = await fetch(`${baseUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language: "fr",
      messages: [
        { role: "user", content: "Bonjour" },
        { role: "assistant", content: "Bonjour !" }
      ]
    })
  });
  assert.equal(response.status, 400);
});

test("sends a stateless, multilingual conversation to Gemini", async () => {
  let upstreamUrl;
  let upstreamOptions;
  const baseUrl = await startServer({
    apiKey: "test-key",
    fetchImpl: async (url, options) => {
      upstreamUrl = url;
      upstreamOptions = options;
      return {
        ok: true,
        json: async () => ({
          steps: [{
            type: "model_output",
            content: [{ type: "text", text: "La réponse est prête." }]
          }]
        })
      };
    }
  });

  const response = await fetch(`${baseUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language: "fr",
      messages: [
        { role: "user", content: "Bonjour" },
        { role: "assistant", content: "Bonjour !" },
        { role: "user", content: "Que visiter à Fès ?" }
      ]
    })
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { reply: "La réponse est prête." });
  assert.equal(upstreamUrl, "https://generativelanguage.googleapis.com/v1beta/interactions");
  assert.equal(upstreamOptions.headers["x-goog-api-key"], "test-key");

  const payload = JSON.parse(upstreamOptions.body);
  assert.equal(payload.model, "gemini-4-hydrogen");
  assert.equal(payload.store, false);
  assert.match(payload.system_instruction, /language code "fr"/);
  assert.deepEqual(payload.input, [
    { type: "user_input", content: [{ type: "text", text: "Bonjour" }] },
    { type: "model_output", content: [{ type: "text", text: "Bonjour !" }] },
    { type: "user_input", content: [{ type: "text", text: "Que visiter à Fès ?" }] }
  ]);
});
