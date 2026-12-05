import { afterEach, beforeEach, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { query } from "./query";

const page = "pages/billing.md";
const citation = "../../../docs/decisions/Billing%20policy.md";
const decision = "Customers can cancel an invoice before payment.";
let fixture: string;
let project: string;

beforeEach(() => {
  fixture = mkdtempSync(join(tmpdir(), "aiddbrain-query-"));
  project = join(fixture, "project");
  mkdirSync(join(project, "aiddbrain/wiki/pages"), { recursive: true });
  mkdirSync(join(project, "docs/decisions"), { recursive: true });
  writeFileSync(join(project, "aiddbrain/wiki/index.md"), `[Billing](${page})`);
  writeFileSync(join(project, "aiddbrain/wiki", page), `${decision} [Billing policy.md](${citation})`);
  writeFileSync(join(project, "docs/decisions/Billing policy.md"), decision);
});

afterEach(() => rmSync(fixture, { recursive: true, force: true }));

test("S0002R1 reads the index and its linked page", () => {
  expect(query(project, { command: "index" }).text).toContain(page);
  expect(query(project, { command: "page", link: page }).text).toContain(decision);
});

test("S0002R2 reads the original file with an encoded space", () => {
  expect(query(project, { command: "source", page, link: citation })).toEqual({
    path: join(project, "docs/decisions/Billing policy.md"),
    name: "Billing policy.md",
    text: decision,
  });
});

test("S0002R2 decodes a link only once", () => {
  writeFileSync(join(project, "docs/decisions/Billing%20policy.md"), "Literal escape");
  expect(query(project, { command: "source", page, link: citation.replace("%20", "%2520") }).text)
    .toBe("Literal escape");
});

test.each([
  "https://example.test/source.md",
  "../../../docs/decisions/Billing%ZZpolicy.md",
  "../../../docs%2Fdecisions/Billing%20policy.md",
  "../../../%2e%2e/outside.md",
  "../../../../outside.md",
  "../../../docs/decisions",
  "../../../docs/decisions/missing.md",
])("S0002R4 rejects the citation %s", link => {
  writeFileSync(join(fixture, "outside.md"), "Outside the project");
  expect(() => query(project, { command: "source", page, link })).toThrow();
});

test("S0002R4 rejects a citation through a link outside the project", () => {
  const outside = join(fixture, "outside");
  mkdirSync(outside);
  writeFileSync(join(outside, "private.md"), "Outside the project");
  symlinkSync(outside, join(project, "escape"), "junction");
  expect(() => query(project, { command: "source", page, link: "../../../escape/private.md" }))
    .toThrow("resolves outside");
});

test("rejects wiki pages outside the wiki through traversal or a link", () => {
  symlinkSync(join(project, "docs"), join(project, "aiddbrain/wiki/escape"), "junction");
  expect(() => query(project, { command: "page", link: "../../docs/decisions/Billing%20policy.md" }))
    .toThrow("outside");
  expect(() => query(project, { command: "page", link: "escape/decisions/Billing%20policy.md" }))
    .toThrow("resolves outside");
});
