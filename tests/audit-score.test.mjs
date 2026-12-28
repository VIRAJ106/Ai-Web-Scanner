import assert from "node:assert/strict";
import { test } from "node:test";
import { auditScore, resultStatus } from "../scanner/audit-score.ts";

test("only completed scans with a page have a numeric score", () => {
  for (const status of ["scanning", "failed"]) {
    assert.equal(auditScore(resultStatus(status, true), []), null);
  }
  assert.equal(resultStatus("complete", false), "failed");
  assert.equal(resultStatus(undefined, false), "failed");
  assert.equal(resultStatus(undefined, true), "complete");
  assert.equal(auditScore(resultStatus("complete", true), []), 100);
});

test("keeps the original audit penalty and caps scores at zero", () => {
  assert.equal(auditScore("complete", [
    { severity: "critical" }, { severity: "warning" }, { severity: "passed" },
  ]), 88);
  assert.equal(auditScore("complete", Array.from({ length: 11 }, () => ({ severity: "critical" }))), 0);
});
