import test from "node:test";
import assert from "node:assert/strict";

import { resolvePageRoute } from "../public/js/page-route.js";

test("resolves the root path to the sets list", () => {
  assert.deepEqual(resolvePageRoute("/"), { type: "list" });
});

test("resolves a set path and preserves its decoded ID", () => {
  assert.deepEqual(resolvePageRoute("/sets/javascript-basics"), {
    type: "set",
    setId: "javascript-basics"
  });

  assert.deepEqual(resolvePageRoute("/sets/java%20script/"), {
    type: "set",
    setId: "java script"
  });
});

test("rejects malformed or unsupported set paths", () => {
  for (const pathname of [
    "/sets",
    "/sets/",
    "/sets/id/extra",
    "/unknown",
    "/sets/%E0%A4%A"
  ]) {
    assert.deepEqual(
      resolvePageRoute(pathname),
      { type: "not-found" },
      pathname
    );
  }
});
