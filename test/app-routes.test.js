import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

import app from "../src/app.js";

let server;
let baseUrl;

test.before(async () => {
    server = http.createServer(app);

    await new Promise((resolve) => {
        server.listen(0, resolve);
    });

    const { port } = server.address();

    baseUrl = `http://127.0.0.1:${port}`;
});

test.after(async () => {
    await new Promise((resolve) => {
        server.close(resolve);
    });
});

test("GET /sets/javascript-basics returns app shell", async () => {
   const response = await fetch(
    `${baseUrl}/sets/javascript-basics`
   );
   
   const body = await response.text();

   assert.equal(response.status, 200);

   assert.match(
    response.headers.get("content-type"),
    /text\/html/
   );

   assert.match(body, /Typed Quiz/i);
});

test("unknown set ids still return app shell", async () => {
    const response = await fetch(
        `${baseUrl}/sets/not-a-real-set`
    );

    const body = await response.text();

    assert.equal(response.status, 200);

    assert.match(
        response.headers.get("content-type"),
        /text\/html/
    );

    assert.match(body, /Typed Quiz/i);
});

test("unknown API set retains JSON not-found behavior", async () => {
  const response = await fetch(
    `${baseUrl}/api/sets/not-a-real-set`
  );

  assert.equal(response.status, 404);

  assert.match(
    response.headers.get("content-type"),
    /application\/json/
  );
});

test("root assets are served", async () => {
  const cssResponse = await fetch(
    `${baseUrl}/styles.css`
  );

  const jsResponse = await fetch(
    `${baseUrl}/js/app.js`
  );

  assert.equal(cssResponse.status, 200);
  assert.equal(jsResponse.status, 200);
});

test("GET / returns app shell", async () => {
  const response = await fetch(baseUrl);

  assert.equal(response.status, 200);

  assert.match(
    response.headers.get("content-type"),
    /text\/html/
  );
});

test("unrelated paths are not routed to the shell", async () => {
  const response = await fetch(
    `${baseUrl}/totally-unknown-route`
  );

  assert.equal(response.status, 404);
});