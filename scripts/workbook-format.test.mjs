import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { after, test } from "node:test";
import { createServer } from "vite";

const require = createRequire(import.meta.url);
const XLSX = require("xlsx");

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
const { parseWorkbook, buildWorkbook, workbookToArrayBuffer, catalog, parseNumber, defaultProfile } =
  await server.ssrLoadModule("/src/lib/workbook.ts").then(async (wb) => {
    const cat = await server.ssrLoadModule("/src/data/catalog.ts");
    const profile = await server.ssrLoadModule("/src/data/profile.ts");
    return { ...wb, catalog: cat.catalog, parseNumber: cat.parseNumber, defaultProfile: profile.defaultProfile };
  });

after(async () => {
  await server.close();
});

function toBuf(wb) {
  return XLSX.write(wb, { bookType: "xlsx", type: "array" });
}

test("downloaded template has required Figures format", () => {
  const wb = buildWorkbook(defaultProfile);
  assert.deepEqual(wb.SheetNames, ["How_to_use", "Figures"]);
  const header = XLSX.utils.sheet_to_json(wb.Sheets.Figures, { header: 1 })[0];
  assert.deepEqual(header, ["Key", "Section", "Label", "Value", "Unit", "Notes"]);
  const rows = XLSX.utils.sheet_to_json(wb.Sheets.Figures);
  assert.equal(rows.length, catalog.length);
  assert.ok(rows.every((r) => typeof r.Key === "string" && r.Key.length > 0));
  assert.ok(rows.some((r) => r.Key === "pop.2023.maori"));
});

test("valid workbook applies every catalog key", () => {
  const buf = workbookToArrayBuffer(buildWorkbook(defaultProfile));
  const report = parseWorkbook(buf, "Tamaki-Regional-Profile-2026-figures.xlsx");
  assert.equal(report.rejected, false);
  assert.equal(report.ok, true);
  assert.equal(report.applied, catalog.length);
  assert.equal(report.invalid.length, 0);
  assert.equal(report.unknown.length, 0);
  assert.equal(report.profile.population.years[0].maori, 215600);
});

test("rejects file missing Key/Value columns", () => {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["A", "B"], [1, 2]]), "Figures");
  const report = parseWorkbook(toBuf(wb), "bad.xlsx");
  assert.equal(report.rejected, true);
  assert.match(report.message, /Key and Value/);
});

test("rejects unknown keys only workbook", () => {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.aoa_to_sheet([
      ["Key", "Value"],
      ["not.a.real.key", 12],
    ]),
    "Figures",
  );
  const report = parseWorkbook(toBuf(wb), "unknown.xlsx");
  assert.equal(report.rejected, true);
  assert.ok(report.unknown.includes("not.a.real.key"));
});

test("invalid numbers are skipped, not written as zero", () => {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.aoa_to_sheet([
      ["Key", "Value"],
      ["pop.2023.maori", "not-a-number"],
      ["pop.2026.maori", 250000],
    ]),
    "Figures",
  );
  const report = parseWorkbook(toBuf(wb), "partial.xlsx");
  assert.equal(report.rejected, false);
  assert.equal(report.ok, false);
  assert.equal(report.applied, 1);
  assert.equal(report.invalid.length, 1);
  assert.equal(report.invalid[0].key, "pop.2023.maori");
  assert.equal(report.profile.population.years[0].maori, 215600);
  assert.equal(report.profile.population.years[1].maori, 250000);
});

test("blank value keeps the published figure", () => {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.aoa_to_sheet([
      ["Key", "Value"],
      ["pop.2023.maori", ""],
      ["pop.2026.maori", 250000],
    ]),
    "Figures",
  );
  const report = parseWorkbook(toBuf(wb), "blank.xlsx");
  assert.equal(report.rejected, false);
  assert.ok(report.omitted.includes("pop.2023.maori"));
  assert.equal(report.profile.population.years[0].maori, 215600);
});

test("accepts commas, percent suffix, and lowercase headers", () => {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.aoa_to_sheet([
      ["key", "value"],
      ["pop.2023.maori", "215,600"],
      ["pop.2023.maoriShare", "12.1%"],
    ]),
    "Data",
  );
  const report = parseWorkbook(toBuf(wb), "aliases.xlsx");
  assert.equal(report.rejected, false);
  assert.equal(report.applied, 2);
  assert.equal(report.profile.population.years[0].maori, 215600);
  assert.equal(report.profile.population.years[0].maoriShare, 12.1);
});

test("csv with the same columns is accepted", () => {
  const csv = "Key,Value\npop.2023.maori,888888\n";
  const buf = new TextEncoder().encode(csv).buffer;
  const report = parseWorkbook(buf, "figures.csv");
  assert.equal(report.rejected, false);
  assert.equal(report.profile.population.years[0].maori, 888888);
});

test("rejects unsupported extensions", () => {
  const report = parseWorkbook(new ArrayBuffer(8), "notes.pdf");
  assert.equal(report.rejected, true);
  assert.match(report.message, /\.xlsx/);
});

test("public template file still matches the format", () => {
  const buf = readFileSync("/workspace/public/Tamaki-Regional-Profile-2026-figures.xlsx");
  const report = parseWorkbook(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), "public.xlsx");
  assert.equal(report.rejected, false);
  assert.ok(report.applied >= 140);
});

test("parseNumber helper", () => {
  assert.deepEqual(parseNumber(12.1), { ok: true, value: 12.1 });
  assert.deepEqual(parseNumber("215,600"), { ok: true, value: 215600 });
  assert.deepEqual(parseNumber("12.1%"), { ok: true, value: 12.1 });
  assert.equal(parseNumber("abc").ok, false);
  assert.equal(parseNumber("").ok, false);
});

mkdirSync("/workspace/screenshots", { recursive: true });
writeFileSync("/tmp/format-ok", "ok");
