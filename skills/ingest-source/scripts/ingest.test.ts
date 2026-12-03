import { afterEach, beforeEach, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { ingest, inspect } from "./ingest";

const originalDirectory = process.cwd();
const source = "docs/Billing policy.md";
const decision = "Customers can cancel an invoice before payment.";
const billingDecision = { topic: "billing", title: "Billing", text: decision };
const page = "aiddbrain/wiki/pages/billing.md";
const index = "aiddbrain/wiki/index.md";
const metadata = "aiddbrain/sources.yaml";
let project: string;

beforeEach(() => {
  project = mkdtempSync(join(originalDirectory, ".s0001-test-"));
  process.chdir(project);
  mkdirSync("docs");
  writeFileSync(source, decision);
});

afterEach(() => {
  process.chdir(originalDirectory);
  rmSync(project, { recursive: true, force: true });
});

function record(text = decision) {
  return ingest(source, { ...billingDecision, text });
}

test("S0001R1 creates a page and updates one entry in place", () => {
  record();
  const unrelated = "- Issue a receipt after payment. [Receipts](../../../docs/receipts.md)";
  writeFileSync(page, readFileSync(page, "utf8") + unrelated + "\n");
  record("Customers can cancel an unpaid invoice.");
  const content = readFileSync(page, "utf8");
  expect(content).toContain("Customers can cancel an unpaid invoice.");
  expect(content.match(/Billing%20policy\.md/g)).toHaveLength(1);
  expect(content).toContain(unrelated);
  expect(readFileSync(source, "utf8")).toBe(decision);
});

test("S0001R2 resolves the encoded citation and rejects external paths", () => {
  expect(() => ingest("../README.md", billingDecision)).toThrow("relative");
  expect(Bun.file(page).size).toBe(0);
  record();
  const line = readFileSync(page, "utf8").split("\n").find(line => line.includes(decision))!;
  const href = line.match(/\]\(([^)]+)\)/)![1];
  expect(href).toContain("Billing%20policy.md");
  expect(resolve("aiddbrain/wiki/pages", decodeURIComponent(href))).toBe(resolve(source));
});

test("S0001R2 rejects a source that is no longer UTF-8 after inspection", () => {
  expect(inspect(source).content).toBe(decision);
  writeFileSync(source, new Uint8Array([0xff]));
  expect(() => record()).toThrow("UTF-8");
  expect(readFileSync(source)).toEqual(Buffer.from([0xff]));
});

test("S0001R2 rejects a source or destination redirected outside the project", () => {
  mkdirSync("external-fixture");
  const target = resolve(originalDirectory, "docs");
  symlinkSync(target, "docs/redirect", "junction");
  expect(() => ingest("docs/redirect/brief.md", billingDecision)).toThrow("in the project");
  symlinkSync(target, "aiddbrain", "junction");
  expect(() => record()).toThrow("redirected");
});

test("S0001R3 indexes all pages in file name order", () => {
  mkdirSync("aiddbrain/wiki/pages", { recursive: true });
  writeFileSync("aiddbrain/wiki/pages/receipts.md", "---\ntitle: Receipts\ntopic: receipts\n---\n\n# Receipts\n");
  record();
  expect(readFileSync(index, "utf8")).toBe("# Wiki index\n\n- [Billing](pages/billing.md)\n- [Receipts](pages/receipts.md)\n");
});

test("S0001R4 activates Draft and preserves Closed records", () => {
  mkdirSync("aiddbrain");
  writeFileSync(metadata, 'sources:\n  "docs/Billing policy.md":\n    status: Draft\n  docs/other.md:\n    status: Closed\n');
  expect(record().status).toBe("Active");
  expect(Bun.YAML.parse(readFileSync(metadata, "utf8"))).toEqual({
    sources: { [source]: { status: "Active" }, "docs/other.md": { status: "Closed" } },
  });
  writeFileSync(metadata, readFileSync(metadata, "utf8").replace("Active", "Closed"));
  expect(record().status).toBe("Closed");
});

test("S0001R4 restores the page and preserves the Draft record when publishing the index fails", () => {
  record();
  const oldPage = readFileSync(page);
  const oldIndex = readFileSync(index);
  const oldMetadata = readFileSync(metadata, "utf8").replace("Active", "Draft");
  writeFileSync(metadata, oldMetadata);
  expect(() => ingest(source, { ...billingDecision, text: "Revised decision." }, (path, content) => {
    const isIndexWrite = path === resolve(index);
    if (isIndexWrite) throw new Error("Index write failed.");
    writeFileSync(path, content);
  })).toThrow("Index write failed.");
  expect(readFileSync(page)).toEqual(oldPage);
  expect(readFileSync(index)).toEqual(oldIndex);
  expect(readFileSync(metadata, "utf8")).toBe(oldMetadata);
});
