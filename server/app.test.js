const test = require("node:test");
const assert = require("node:assert");
const http = require("node:http");
const nodemailer = require("nodemailer");

// Capture mail instead of sending it
const sent = [];
nodemailer.createTransport = () => ({ sendMail: async (m) => sent.push(m) });

const PORT = 4599;
const post = (path, body) =>
  fetch(`http://localhost:${PORT}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

test("email and chat endpoints", async (t) => {
  let forwarded;
  const upstream = http.createServer(async (req, res) => {
    forwarded = JSON.parse((await req.toArray()).join(""));
    res.setHeader("Content-Type", "application/json");
    res.end('{"answer":"hi"}');
  });
  await new Promise((r) => upstream.listen(0, r));
  Object.assign(process.env, {
    PORT,
    CLIENT: "http://client.test",
    GMAIL_USER: "owner@example.com",
    CHAT_AP: `http://localhost:${upstream.address().port}`,
  });
  require("./app");
  await new Promise((r) => setTimeout(r, 300));

  const ok = { name: "<b>A</b>", email: "a@b.co", message: "{{email}} $& <i>" };

  await t.test("escapes input and sets replyTo", async () => {
    assert.equal((await post("/email", ok)).status, 200);
    const [owner, thanks] = sent;
    assert.equal(owner.replyTo, "a@b.co");
    assert.ok(owner.html.includes("&lt;b&gt;A&lt;/b&gt; (a@b.co)"));
    assert.ok(owner.html.includes("{{email}} $&amp; &lt;i&gt;"));
    assert.equal(thanks.to, "a@b.co");
    assert.ok(!thanks.html.includes("&lt;i&gt;"), "message is not echoed");
  });

  await t.test("rejects bad input, then rate limits", async () => {
    for (const bad of [
      { email: "a@b.co,c@d.co" },
      { name: { x: 1 } },
      { message: "x".repeat(5001) },
      { name: "a\nb" },
    ]) {
      assert.equal((await post("/email", { ...ok, ...bad })).status, 400);
    }
    assert.equal((await post("/email", ok)).status, 429);
    assert.equal(sent.length, 2);
  });

  await t.test("chat forwards only the query", async () => {
    const res = await post("/chat", { query: "q", model: "other" });
    assert.deepEqual(await res.json(), { answer: "hi" });
    assert.deepEqual(forwarded, { query: "q" });
    assert.equal((await post("/chat", {})).status, 400);
  });

  setImmediate(() => process.exit());
});
