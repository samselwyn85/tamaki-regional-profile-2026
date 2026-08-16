import * as XLSX from "xlsx";
import { catalog, applyCatalog, extractValues } from "@/data/catalog";
import { type ProfileBundle, defaultProfile } from "@/data/profile";

export const FIGURES_SHEET = "Figures";
export const REQUIRED_COLUMNS = ["Key", "Value"] as const;
export const OPTIONAL_COLUMNS = ["Section", "Label", "Unit", "Notes"] as const;
export const EXPECTED_KEYS = catalog.map((f) => f.key);
export const ACCEPTED_EXTENSIONS = [".xlsx", ".xls", ".csv"] as const;

export type WorkbookReport = {
  ok: boolean;
  rejected: boolean;
  message: string;
  sheet?: string;
  columns: string[];
  applied: number;
  expected: number;
  missing: string[];
  unknown: string[];
  invalid: { key: string; reason: string; value?: unknown }[];
  omitted: string[];
  duplicates: string[];
  profile?: ProfileBundle;
};

const KEY_ALIASES = ["key", "id", "figure key", "figure_key"];
const VALUE_ALIASES = ["value", "figure", "number", "n"];

function normHeader(h: string): string {
  return h.trim().toLowerCase().replace(/[_-]+/g, " ");
}

function pickColumn(headers: string[], aliases: string[]): string | undefined {
  const mapped = headers.map((h) => [h, normHeader(h)] as const);
  for (const alias of aliases) {
    const hit = mapped.find(([, n]) => n === alias);
    if (hit) return hit[0];
  }
  return undefined;
}

function findFiguresSheet(wb: XLSX.WorkBook): string | undefined {
  return (
    wb.SheetNames.find((n) => n.toLowerCase() === "figures") ??
    wb.SheetNames.find((n) => n.toLowerCase() === "data") ??
    wb.SheetNames.find((n) => n !== "How_to_use" && n.toLowerCase() !== "readme") ??
    wb.SheetNames[0]
  );
}

export function emptyReport(message: string, extra: Partial<WorkbookReport> = {}): WorkbookReport {
  return {
    ok: false,
    rejected: true,
    message,
    columns: [],
    applied: 0,
    expected: catalog.length,
    missing: [],
    unknown: [],
    invalid: [],
    omitted: [],
    duplicates: [],
    ...extra,
  };
}

export function parseWorkbook(data: ArrayBuffer, fileName = ""): WorkbookReport {
  const lower = fileName.toLowerCase();
  if (lower && !ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
    return emptyReport("Use an .xlsx, .xls or .csv file downloaded from this profile.");
  }

  let wb: XLSX.WorkBook;
  try {
    wb = XLSX.read(data, { type: "array" });
  } catch {
    return emptyReport("That file is not a readable Excel workbook. Save as .xlsx and try again.");
  }

  if (!wb.SheetNames.length) return emptyReport("That workbook has no sheets.");

  const sheetName = findFiguresSheet(wb);
  if (!sheetName) return emptyReport("That workbook has no sheets.");
  const sheet = wb.Sheets[sheetName];
  if (!sheet) return emptyReport("Could not read the Figures sheet.");

  const grid = XLSX.utils.sheet_to_json<(string | number | null)[]>(sheet, {
    header: 1,
    defval: "",
    raw: true,
  });
  const headerRow = (grid[0] ?? []).map((c) => String(c ?? "").trim());
  const columns = headerRow.filter(Boolean);

  const keyCol = pickColumn(headerRow, ["key", ...KEY_ALIASES]);
  const valueCol = pickColumn(headerRow, ["value", ...VALUE_ALIASES]);

  if (!keyCol || !valueCol) {
    return emptyReport(
      `Figures sheet needs columns named Key and Value (found: ${columns.join(", ") || "none"}). Download the template and keep those headers.`,
      { sheet: sheetName, columns },
    );
  }

  const keyIdx = headerRow.indexOf(keyCol);
  const valueIdx = headerRow.indexOf(valueCol);
  const values: Record<string, unknown> = {};
  const duplicates: string[] = [];
  let dataRows = 0;

  for (let i = 1; i < grid.length; i++) {
    const row = grid[i] ?? [];
    const key = String(row[keyIdx] ?? "").trim();
    if (!key) continue;
    dataRows += 1;
    if (Object.prototype.hasOwnProperty.call(values, key)) duplicates.push(key);
    values[key] = row[valueIdx];
  }

  if (dataRows === 0) {
    return emptyReport("No Key / Value rows found. Keep the Key column as downloaded.", {
      sheet: sheetName,
      columns,
    });
  }

  const appliedResult = applyCatalog(values);
  const knownKeys = new Set(Object.keys(values).filter((k) => catalog.some((f) => f.key === k)));
  const missing = catalog.map((f) => f.key).filter((k) => !knownKeys.has(k));

  if (appliedResult.applied === 0) {
    return emptyReport(
      "No recognised figure keys in that file. Use the Key column from the downloaded workbook.",
      {
        sheet: sheetName,
        columns,
        unknown: appliedResult.unknown,
        invalid: appliedResult.invalid,
        omitted: appliedResult.omitted,
        duplicates,
        missing,
      },
    );
  }

  const problems: string[] = [];
  if (appliedResult.invalid.length) {
    problems.push(
      `${appliedResult.invalid.length} invalid number${appliedResult.invalid.length === 1 ? "" : "s"}`,
    );
  }
  if (appliedResult.unknown.length) {
    problems.push(`${appliedResult.unknown.length} unknown key${appliedResult.unknown.length === 1 ? "" : "s"} ignored`);
  }
  if (duplicates.length) {
    problems.push(`${duplicates.length} duplicate key${duplicates.length === 1 ? "" : "s"} (last value used)`);
  }

  const ok = appliedResult.invalid.length === 0;
  const base = `Loaded ${appliedResult.applied} of ${catalog.length} figures from the ${sheetName} sheet`;
  const message = problems.length ? `${base} — ${problems.join("; ")}.` : `${base}.`;

  return {
    ok,
    rejected: false,
    message,
    sheet: sheetName,
    columns,
    applied: appliedResult.applied,
    expected: catalog.length,
    missing,
    unknown: appliedResult.unknown,
    invalid: appliedResult.invalid,
    omitted: appliedResult.omitted,
    duplicates,
    profile: appliedResult.profile,
  };
}

export function buildWorkbook(profile: ProfileBundle = defaultProfile): XLSX.WorkBook {
  const wb = XLSX.utils.book_new();

  const howTo = [
    ["Tāmaki Regional Profile 2026 — figures workbook"],
    [""],
    ["Required format"],
    ["Sheet name", "Figures"],
    ["Required columns", "Key | Value"],
    ["Optional columns", "Section | Label | Unit | Notes"],
    ["Accepted files", ".xlsx  .xls  .csv"],
    [""],
    ["Rules"],
    ["1. Do not rename or delete the Key column. Keys join each row to the HTML."],
    ["2. Edit Value only. Numbers may use commas (215,600) or a % suffix (12.1%)."],
    ["3. Leave a Value blank to keep the published figure for that row."],
    ["4. Save as Excel Workbook (.xlsx), then Upload Excel on the profile."],
    ["5. Unknown keys and unreadable numbers are reported and skipped — they do not become 0."],
    [""],
    ["How to update the HTML profile"],
    ["Download this file from the profile → edit Value → upload it back. Reset restores published figures."],
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(howTo), "How_to_use");

  const header = ["Key", "Section", "Label", "Value", "Unit", "Notes"];
  const rows = catalog.map((field) => [
    field.key,
    field.section,
    field.label,
    field.get(profile),
    field.unit,
    field.notes,
  ]);
  const figures = XLSX.utils.aoa_to_sheet([header, ...rows]);
  figures["!cols"] = [
    { wch: 32 },
    { wch: 20 },
    { wch: 44 },
    { wch: 18 },
    { wch: 14 },
    { wch: 56 },
  ];
  XLSX.utils.book_append_sheet(wb, figures, FIGURES_SHEET);
  return wb;
}

export function workbookToArrayBuffer(wb: XLSX.WorkBook): ArrayBuffer {
  return XLSX.write(wb, { bookType: "xlsx", type: "array" }) as ArrayBuffer;
}

export function downloadCurrentWorkbook(profile: ProfileBundle) {
  const wb = buildWorkbook(profile);
  XLSX.writeFile(wb, "Tamaki-Regional-Profile-2026-figures.xlsx");
}

export function valuesFromProfile(profile: ProfileBundle) {
  return extractValues(profile);
}
