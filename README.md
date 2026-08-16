# Tāmaki Regional Profile 2026

An internal Te Puni Kōkiri draft snapshot for **Tāmaki Makaurau** — two A3 sheets covering demographics, whakapapa, oranga, whairawa and whenua.

Unofficial compilation from public Stats NZ, Te Puni Kōkiri, Health NZ and MSD series. Not an official TPK publication.

## What it is

- **Sheet 1 · People** — population 2023 / 2026 / 2033, age, local boards, te reo, mana whenua
- **Sheet 2 · Oranga** — housing, crowding, NCEA, employment, Jobseeker, Māori enterprise, whenua
- **Excel in / Excel out** — download the figures workbook, edit the Value column, upload it back

## Run it

```bash
npm install
npm run dev
```

Open the app at the local address Vite prints (port 8080).

```bash
npm run build      # production
npm run typecheck
npm test           # includes Excel format checks
```

## Update the numbers

1. Download **Tamaki-Regional-Profile-2026-figures.xlsx** from the profile (or from `public/`).
2. Edit the **Value** column only. Leave **Key** alone.
3. Save as `.xlsx` and upload it on the profile.
4. Blank cells keep the published figure. Invalid numbers are skipped, not written as zero.

## Share as a single file

A self-contained snapshot lives at:

- [`docs/index.html`](docs/index.html) — open in any browser, no install
- [`public/tamaki-regional-profile-2026.html`](public/tamaki-regional-profile-2026.html) — same file, downloadable from the app

Send that one HTML file by email or chat. Recipients double-click it. Print uses A3 landscape.

GitHub Pages (once enabled): https://samselwyn85.github.io/tamaki-regional-profile-2026/

## Geography

TPK Tāmaki Makaurau — South Kaipara to the southern Manukau. Statistical geography is the Auckland region (Waitematā + Auckland + Counties Manukau Health NZ districts).

## Sources

Health NZ C1.1 2025 update · Stats NZ 2023 Census and ethnic projections · Auckland Council Māori summaries · MSD Benefit Fact Sheets June 2026 · Te Matapaeroa 2021 · Education Counts · Māori Land Court · [TPK Tāmaki Makaurau rohe](https://www.tpk.govt.nz/en/a-matou-whakaarotau/rohe)
