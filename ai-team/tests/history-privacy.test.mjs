import test from "node:test";
import assert from "node:assert/strict";
import { assessRoutingLane } from "../../relay-runtime/routing-policy.mjs";

test("every forwarded history entry is checked before allowing the public free lane", () => {
  for (let index = 0; index < 6; index++) {
    const history = Array.from({ length: 6 }, () => ({ role: "assistant", content: "Hello there" }));
    history[index].content = "Synthetic private repository test";
    const route = assessRoutingLane({ question: "Write a greeting", history });
    assert.equal(route.publicFreeAllowed, false, `history index ${index}`);
    assert.equal(route.lane, "trusted");
  }
});

test("six harmless history entries still allow the public free lane", () => {
  const history = Array.from({ length: 6 }, () => ({ role: "assistant", content: "Hello there" }));
  const route = assessRoutingLane({ question: "Write a greeting", history });
  assert.equal(route.publicFreeAllowed, true);
  assert.equal(route.lane, "public_free");
});
