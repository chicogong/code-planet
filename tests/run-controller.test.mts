import assert from "node:assert/strict";
import test from "node:test";

import { RunController } from "../src/lib/runController.ts";

test("a stopped run cannot finish a newer run", () => {
  const controller = new RunController();
  const firstRun = controller.begin();
  assert.equal(typeof firstRun, "number");

  controller.stop();
  const secondRun = controller.begin();
  assert.equal(typeof secondRun, "number");
  assert.notEqual(firstRun, secondRun);

  assert.equal(controller.finish(firstRun as number), false);
  assert.equal(controller.isActive(secondRun as number), true);
  assert.equal(controller.finish(secondRun as number), true);
});

test("only one run can begin at a time", () => {
  const controller = new RunController();
  const runId = controller.begin();

  assert.equal(typeof runId, "number");
  assert.equal(controller.begin(), null);
  assert.equal(controller.finish(runId as number), true);
  assert.equal(typeof controller.begin(), "number");
});
