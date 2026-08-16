import { useEffect, useRef, useState } from "react";
import { FileSpreadsheet, FileUp, FileText, Printer, Info, RotateCcw } from "lucide-react";
import { Sheet1 } from "./Sheet1";
import { Sheet2 } from "./Sheet2";
import { useProfileStore } from "@/store/profile-store";
import type { WorkbookReport } from "@/lib/workbook";

type SheetId = "1" | "2";

export function Viewer() {
  const [sheet, setSheet] = useState<SheetId>("1");
  const [showWhy, setShowWhy] = useState(true);
  const [showSources, setShowSources] = useState(true);
  const [status, setStatus] = useState<string | null>(null);
  const [report, setReport] = useState<WorkbookReport | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const profile = useProfileStore((s) => s.profile);
  const source = useProfileStore((s) => s.source);
  const fileName = useProfileStore((s) => s.fileName);
  const hydrate = useProfileStore((s) => s.hydrate);
  const applyExcel = useProfileStore((s) => s.applyExcel);
  const reset = useProfileStore((s) => s.reset);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  async function onUpload(file: File) {
    try {
      const { parseWorkbook } = await import("@/lib/workbook");
      const buf = await file.arrayBuffer();
      const next = parseWorkbook(buf, file.name);
      setReport(next);
      setStatus(next.message);
      if (!next.rejected && next.profile) applyExcel(next.profile, file.name);
    } catch (err) {
      setReport(null);
      setStatus(err instanceof Error ? err.message : "Could not read that workbook.");
    }
  }

  const reportTone = report
    ? report.rejected
      ? "text-red-800"
      : report.ok
        ? "text-accent-800"
        : "text-accent-2-800"
    : "text-accent-800";

  return (
    <div className="min-h-dvh bg-bg text-text">
      <div className="no-print border-b border-neutral-300/80 bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-accent-800 font-heading text-[13px] font-semibold tracking-wide text-paper">
              T
            </div>
            <div>
              <div className="font-heading text-[1.05rem] font-semibold leading-tight text-accent-900">
                {profile.profileMeta.title}
              </div>
              <div className="text-[12px] text-neutral-600">
                {source === "excel"
                  ? `Using your Excel${fileName ? ` · ${fileName}` : ""}`
                  : "Te Puni Kōkiri Tāmaki Makaurau · published figures"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-md border border-neutral-300 bg-paper p-0.5">
              {(
                [
                  ["1", "Sheet 1 · People"],
                  ["2", "Sheet 2 · Oranga"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSheet(id)}
                  className={`rounded-sm px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                    sheet === id
                      ? "bg-accent-800 text-paper"
                      : "text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-1.5 rounded-md border border-neutral-300 bg-paper px-2.5 py-1.5 text-[12px] text-neutral-700">
              <input
                type="checkbox"
                checked={showWhy}
                onChange={(e) => setShowWhy(e.target.checked)}
                className="accent-accent"
              />
              Why this matters
            </label>
            <label className="flex items-center gap-1.5 rounded-md border border-neutral-300 bg-paper px-2.5 py-1.5 text-[12px] text-neutral-700">
              <input
                type="checkbox"
                checked={showSources}
                onChange={(e) => setShowSources(e.target.checked)}
                className="accent-accent"
              />
              Sources
            </label>
            <button
              type="button"
              onClick={() => {
                void (async () => {
                  const { downloadCurrentWorkbook } = await import("@/lib/workbook");
                  downloadCurrentWorkbook(profile);
                  setReport(null);
                  setStatus("Workbook downloaded. Edit the Value column, then upload it back.");
                })();
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-accent-800 px-2.5 py-1.5 text-[12.5px] font-medium text-paper hover:bg-accent-700"
            >
              <FileSpreadsheet size={14} /> Download Excel
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-paper px-2.5 py-1.5 text-[12.5px] font-medium text-neutral-800 hover:bg-neutral-100"
            >
              <FileUp size={14} /> Upload Excel
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void onUpload(file);
              }}
            />
            {source === "excel" ? (
              <button
                type="button"
                onClick={() => {
                  reset();
                  setReport(null);
                  setStatus("Reverted to published figures.");
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-paper px-2.5 py-1.5 text-[12.5px] font-medium text-neutral-800 hover:bg-neutral-100"
              >
                <RotateCcw size={14} /> Reset
              </button>
            ) : null}
            <a
              href="/tamaki-regional-profile-2026.html"
              download="Tamaki-Regional-Profile-2026.html"
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-paper px-2.5 py-1.5 text-[12.5px] font-medium text-neutral-800 hover:bg-neutral-100"
            >
              <FileText size={14} /> Single HTML
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-paper px-2.5 py-1.5 text-[12.5px] font-medium text-neutral-800 hover:bg-neutral-100"
            >
              <Printer size={14} /> Print
            </button>
          </div>
        </div>
        {status ? (
          <div className={`mx-auto max-w-[1480px] px-4 pb-2.5 text-[12px] ${reportTone} sm:px-6`}>
            <div>{status}</div>
            {report && !report.rejected && report.invalid.length > 0 ? (
              <ul className="mt-1 mb-0 list-disc pl-4 text-neutral-700">
                {report.invalid.slice(0, 6).map((issue) => (
                  <li key={issue.key}>
                    <span className="font-medium">{issue.key}</span> — {issue.reason}
                  </li>
                ))}
                {report.invalid.length > 6 ? <li>…and {report.invalid.length - 6} more</li> : null}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="no-print mx-auto max-w-[1480px] px-4 pt-5 sm:px-6">
        <div className="grid gap-4 rounded-xl border border-neutral-300 bg-paper p-4 sm:grid-cols-[auto_1fr] sm:p-5">
          <div className="flex size-14 items-center justify-center rounded-lg bg-accent-800 font-heading text-[1.6rem] font-semibold text-paper">
            T
          </div>
          <div>
            <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-accent-700">
              Te Puni Kōkiri · Tāmaki Makaurau
            </div>
            <h1 className="mt-0.5 font-heading text-[1.7rem] font-semibold leading-tight text-accent-900 sm:text-[2rem]">
              {profile.profileMeta.title}
            </h1>
            <p className="mt-1.5 mb-0 max-w-[68ch] text-[14px] leading-snug text-neutral-700">
              Download the Excel workbook, change any Value, and upload it back. Required columns are{" "}
              <span className="font-medium text-accent-900">Key</span> and{" "}
              <span className="font-medium text-accent-900">Value</span> on a sheet named Figures.
            </p>
            <div className="mt-2 flex flex-wrap gap-2 text-[11.5px] text-neutral-600">
              <span className="inline-flex items-center gap-1">
                <FileSpreadsheet size={12} /> .xlsx · .xls · .csv
              </span>
              <span className="inline-flex items-center gap-1">
                <FileText size={12} /> Two A3 sheets
              </span>
              <span className="inline-flex items-center gap-1">
                <Info size={12} /> Public Stats NZ / TPK / Health NZ / MSD
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1480px] px-3 py-5 sm:px-6">
        <div className={sheet === "1" ? "block" : "hidden print:block"}>
          <Sheet1 showWhy={showWhy} showSources={showSources} />
        </div>
        <div className={`mt-0 print:mt-0 ${sheet === "2" ? "block" : "hidden print:block"} print:mt-0`}>
          <div className="hidden print:block print:break-before-page" />
          <Sheet2 showWhy={showWhy} showSources={showSources} />
        </div>
      </div>
    </div>
  );
}
