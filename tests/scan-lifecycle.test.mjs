import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { normalizeScanUrl } from "../scanner/scan-url.ts";

const original = process.cwd();
const sandbox = mkdtempSync(join(tmpdir(), "accessibility-scanner-test-"));
process.chdir(sandbox);
const { db } = await import("../database/db.ts");
after(() => {
  process.chdir(original);
  rmSync(sandbox, { recursive: true, force: true });
});

test("normalizes domain names and retains an explicit HTTP URL", () => {
  assert.equal(normalizeScanUrl(" example.com/path "), "https://example.com/path");
  assert.equal(normalizeScanUrl("http://localhost:3000/"), "http://localhost:3000/");
});

test("rejects absent, non-string, malformed or non-web inputs and credentials", () => {
  for (const value of [null, 42, {}, "", "https://", "ftp://example.com",
    "file:///tmp/a", "https://user:secret@example.com", "not a website"]) {
    assert.throws(() => normalizeScanUrl(value));
  }
});

test("persists a scan ID, lifecycle, mode and page title", () => {
  const id = "test-scan";
  db.addWebsite({ id, url: "https://example.com/", created_at: new Date().toISOString(),
    owner_id: "test", status: "scanning", mode: "demo" });
  db.addPage({ id: "test-page", website_id: id, url: "https://example.com/", title: "Scanning..." });
  assert.equal(db.getWebsite(id).status, "scanning");
  assert.equal(db.getPagesByWebsite(id).length, 1);
  db.updatePageTitle("test-page", "Example");
  db.updateWebsiteStatus(id, "complete");
  assert.equal(db.getPage("test-page").title, "Example");
  assert.equal(db.getWebsite(id).status, "complete");
  assert.equal(db.getWebsite(id).mode, "demo");
  db.updateWebsiteStatus(id, "failed");
  assert.equal(db.getWebsite(id).status, "failed");
  assert.equal(db.updateWebsiteStatus("missing", "complete"), null);
});
