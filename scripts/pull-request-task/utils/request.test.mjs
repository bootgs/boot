import assert from "node:assert/strict";
import { test } from "node:test";
import { request } from "./request.mjs";

/**
 * Makes a stand-in for `fetch` that records its calls and gives one answer.
 *
 * @param   {number}  status - Status of the answer.
 * @param   {unknown} data - Body of the answer.
 * @returns {{send: typeof fetch, calls: Array<{url: string, options: object}>}} The stand-in and its calls.
 */
function fake(status, data) {
  const calls = [];

  const send = async (url, options) => {
    calls.push({ url, options });

    return { status, ok: status >= 200 && status < 300, json: async () => data };
  };

  return { send, calls };
}

test("sends the method, the token and the body, and gives the parsed answer", async () => {
  const { send, calls } = fake(200, { state: "closed" });

  assert.deepEqual(
    await request(send, "t0ken", "PATCH", "/repos/a/b/issues/1", { state: "closed" }),
    {
      state: "closed"
    }
  );
  assert.equal(calls[0].url, "https://api.github.com/repos/a/b/issues/1");
  assert.equal(calls[0].options.method, "PATCH");
  assert.equal(calls[0].options.headers.Authorization, "Bearer t0ken");
  assert.equal(calls[0].options.body, '{"state":"closed"}');
});

test("a request without a body sends none", async () => {
  const { send, calls } = fake(200, {});

  await request(send, "t0ken", "GET", "/repos/a/b/issues/1");

  assert.ok(!("body" in calls[0].options));
  assert.ok(!("Content-Type" in calls[0].options.headers));
});

test("404 gives null and another failure throws with the status", async () => {
  assert.equal(await request(fake(404, {}).send, "t", "GET", "/x"), null);
  await assert.rejects(request(fake(403, {}).send, "t", "GET", "/x"), /GET \/x answered 403/);
});
