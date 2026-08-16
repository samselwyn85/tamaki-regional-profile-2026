import {
  type ProfileBundle,
  cloneProfile,
  defaultProfile,
} from "@/data/profile";

export type FieldKind = "number" | "text";

export type CatalogField = {
  key: string;
  section: string;
  label: string;
  unit: string;
  kind: FieldKind;
  notes: string;
  get: (p: ProfileBundle) => string | number;
  set: (p: ProfileBundle, value: string | number) => void;
};

export function parseNumber(v: unknown): { ok: true; value: number } | { ok: false; reason: string } {
  if (typeof v === "number") {
    if (!Number.isFinite(v)) return { ok: false, reason: "not a finite number" };
    return { ok: true, value: v };
  }
  if (v == null) return { ok: false, reason: "empty" };
  const s = String(v).trim();
  if (s === "" || s === "—" || s === "-" || s === "n/a" || s === "N/A") {
    return { ok: false, reason: "empty" };
  }
  const cleaned = s.replace(/,/g, "").replace(/%/g, "").replace(/\s/g, "");
  if (cleaned === "") return { ok: false, reason: "empty" };
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { ok: false, reason: `not a number (“${s}”)` };
  return { ok: true, value: n };
}

function num(v: unknown): number {
  const parsed = parseNumber(v);
  return parsed.ok ? parsed.value : 0;
}

export const catalog: CatalogField[] = [
  // Meta / stories
  {
    key: "meta.title",
    section: "Header",
    label: "Profile title",
    unit: "",
    kind: "text",
    notes: "Shown in the header and browser tab.",
    get: (p) => p.profileMeta.title,
    set: (p, v) => {
      p.profileMeta.title = String(v);
    },
  },
  {
    key: "meta.agency",
    section: "Header",
    label: "Agency line",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.profileMeta.agency,
    set: (p, v) => {
      p.profileMeta.agency = String(v);
    },
  },
  {
    key: "meta.horizon",
    section: "Header",
    label: "Horizon line",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.profileMeta.horizon,
    set: (p, v) => {
      p.profileMeta.horizon = String(v);
    },
  },
  {
    key: "meta.geography",
    section: "Header",
    label: "Geography note",
    unit: "",
    kind: "text",
    notes: "Footer geography sentence.",
    get: (p) => p.profileMeta.geography,
    set: (p, v) => {
      p.profileMeta.geography = String(v);
    },
  },
  {
    key: "meta.framing",
    section: "Header",
    label: "Draft framing",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.profileMeta.framing,
    set: (p, v) => {
      p.profileMeta.framing = String(v);
    },
  },

  // Population years
  ...[0, 1, 2].flatMap((i) => {
    const year = defaultProfile.population.years[i]!.year;
    return [
      {
        key: `pop.${year}.maori`,
        section: "Demographics",
        label: `Tāmaki Māori population ${year}`,
        unit: "people",
        kind: "number" as const,
        notes: "Health NZ C1.1, Waitematā + Auckland + Counties Manukau.",
        get: (p: ProfileBundle) => p.population.years[i]!.maori,
        set: (p: ProfileBundle, v: string | number) => {
          p.population.years[i]!.maori = num(v);
        },
      },
      {
        key: `pop.${year}.maoriShare`,
        section: "Demographics",
        label: `Tāmaki Māori share ${year}`,
        unit: "%",
        kind: "number" as const,
        notes: "Share of regional total.",
        get: (p: ProfileBundle) => p.population.years[i]!.maoriShare,
        set: (p: ProfileBundle, v: string | number) => {
          p.population.years[i]!.maoriShare = num(v);
        },
      },
      {
        key: `pop.${year}.nonMaori`,
        section: "Demographics",
        label: `Tāmaki non-Māori population ${year}`,
        unit: "people",
        kind: "number" as const,
        notes: "",
        get: (p: ProfileBundle) => p.population.years[i]!.nonMaori,
        set: (p: ProfileBundle, v: string | number) => {
          p.population.years[i]!.nonMaori = num(v);
        },
      },
      {
        key: `pop.${year}.nonMaoriShare`,
        section: "Demographics",
        label: `Tāmaki non-Māori share ${year}`,
        unit: "%",
        kind: "number" as const,
        notes: "",
        get: (p: ProfileBundle) => p.population.years[i]!.nonMaoriShare,
        set: (p: ProfileBundle, v: string | number) => {
          p.population.years[i]!.nonMaoriShare = num(v);
        },
      },
      {
        key: `pop.${year}.total`,
        section: "Demographics",
        label: `Tāmaki total population ${year}`,
        unit: "people",
        kind: "number" as const,
        notes: "",
        get: (p: ProfileBundle) => p.population.years[i]!.total,
        set: (p: ProfileBundle, v: string | number) => {
          p.population.years[i]!.total = num(v);
        },
      },
    ];
  }),
  {
    key: "pop.maoriGrowth2333",
    section: "Demographics",
    label: "Māori growth 2023–33",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.population.maoriGrowth2333,
    set: (p, v) => {
      p.population.maoriGrowth2333 = num(v);
    },
  },
  {
    key: "pop.nonMaoriGrowth2333",
    section: "Demographics",
    label: "Non-Māori growth 2023–33",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.population.nonMaoriGrowth2333,
    set: (p, v) => {
      p.population.nonMaoriGrowth2333 = num(v);
    },
  },
  {
    key: "pop.censusEthnic2018",
    section: "Demographics",
    label: "Census Māori ethnicity 2018",
    unit: "people",
    kind: "number",
    notes: "Usually resident.",
    get: (p) => p.population.censusEthnic2018,
    set: (p, v) => {
      p.population.censusEthnic2018 = num(v);
    },
  },
  {
    key: "pop.censusEthnic2023",
    section: "Demographics",
    label: "Census Māori ethnicity 2023",
    unit: "people",
    kind: "number",
    notes: "Usually resident.",
    get: (p) => p.population.censusEthnic2023,
    set: (p, v) => {
      p.population.censusEthnic2023 = num(v);
    },
  },
  {
    key: "pop.censusShare2023",
    section: "Demographics",
    label: "Census Māori share of Auckland 2023",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.population.censusShare2023,
    set: (p, v) => {
      p.population.censusShare2023 = num(v);
    },
  },
  {
    key: "pop.descent2018",
    section: "Demographics",
    label: "Māori descent 2018",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.population.descent2018,
    set: (p, v) => {
      p.population.descent2018 = num(v);
    },
  },
  {
    key: "pop.descent2023",
    section: "Demographics",
    label: "Māori descent 2023",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.population.descent2023,
    set: (p, v) => {
      p.population.descent2023 = num(v);
    },
  },
  {
    key: "pop.descentShareOfNz",
    section: "Demographics",
    label: "Share of all NZ Māori descent 2023",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.population.descentShareOfNz,
    set: (p, v) => {
      p.population.descentShareOfNz = num(v);
    },
  },
  {
    key: "pop.descentShareOfRegion",
    section: "Demographics",
    label: "Descent share of region 2023",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.population.descentShareOfRegion,
    set: (p, v) => {
      p.population.descentShareOfRegion = num(v);
    },
  },
  {
    key: "pop.insight",
    section: "Demographics",
    label: "Demographics insight",
    unit: "",
    kind: "text",
    notes: "Lead sentence on Sheet 1.",
    get: (p) => p.population.insight,
    set: (p, v) => {
      p.population.insight = String(v);
    },
  },
  {
    key: "pop.why",
    section: "Demographics",
    label: "Demographics why this matters",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.population.why,
    set: (p, v) => {
      p.population.why = String(v);
    },
  },
  {
    key: "pop.sources",
    section: "Demographics",
    label: "Demographics sources",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.population.sources,
    set: (p, v) => {
      p.population.sources = String(v);
    },
  },

  {
    key: "nz.maori.2023",
    section: "National population",
    label: "NZ Māori ERP 2023",
    unit: "people",
    kind: "number",
    notes: "Stats NZ median series.",
    get: (p) => p.nationalMaori.y2023,
    set: (p, v) => {
      p.nationalMaori.y2023 = num(v);
    },
  },
  {
    key: "nz.maori.2026",
    section: "National population",
    label: "NZ Māori projected 2026",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.nationalMaori.y2026,
    set: (p, v) => {
      p.nationalMaori.y2026 = num(v);
    },
  },
  {
    key: "nz.maori.2033",
    section: "National population",
    label: "NZ Māori projected 2033",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.nationalMaori.y2033,
    set: (p, v) => {
      p.nationalMaori.y2033 = num(v);
    },
  },
  {
    key: "nz.maori.growth2333",
    section: "National population",
    label: "NZ Māori growth 2023–33",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.nationalMaori.growth2333,
    set: (p, v) => {
      p.nationalMaori.growth2333 = num(v);
    },
  },

  ...defaultProfile.age.bands.flatMap((band, i) => {
    const slug = band.label.replace("–", "-");
    return (["y2023", "y2026", "y2033"] as const).flatMap((yr) => [
      {
        key: `age.${slug}.${yr}.n`,
        section: "Age",
        label: `Māori ${band.label} count ${yr.slice(1)}`,
        unit: "people",
        kind: "number" as const,
        notes: "",
        get: (p: ProfileBundle) => p.age.bands[i]![yr].n,
        set: (p: ProfileBundle, v: string | number) => {
          p.age.bands[i]![yr].n = num(v);
        },
      },
      {
        key: `age.${slug}.${yr}.pct`,
        section: "Age",
        label: `Māori ${band.label} share ${yr.slice(1)}`,
        unit: "%",
        kind: "number" as const,
        notes: "",
        get: (p: ProfileBundle) => p.age.bands[i]![yr].pct,
        set: (p: ProfileBundle, v: string | number) => {
          p.age.bands[i]![yr].pct = num(v);
        },
      },
    ]);
  }),
  {
    key: "age.working.2023",
    section: "Age",
    label: "Working-age Māori 2023",
    unit: "people",
    kind: "number",
    notes: "15–64",
    get: (p) => p.age.workingAge.y2023,
    set: (p, v) => {
      p.age.workingAge.y2023 = num(v);
    },
  },
  {
    key: "age.working.2026",
    section: "Age",
    label: "Working-age Māori 2026",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.age.workingAge.y2026,
    set: (p, v) => {
      p.age.workingAge.y2026 = num(v);
    },
  },
  {
    key: "age.working.2033",
    section: "Age",
    label: "Working-age Māori 2033",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.age.workingAge.y2033,
    set: (p, v) => {
      p.age.workingAge.y2033 = num(v);
    },
  },
  {
    key: "age.working.growth",
    section: "Age",
    label: "Working-age growth 2023–33",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.age.workingAge.growth,
    set: (p, v) => {
      p.age.workingAge.growth = num(v);
    },
  },
  {
    key: "age.older.2023",
    section: "Age",
    label: "Māori 65+ 2023",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.age.older.y2023,
    set: (p, v) => {
      p.age.older.y2023 = num(v);
    },
  },
  {
    key: "age.older.2026",
    section: "Age",
    label: "Māori 65+ 2026",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.age.older.y2026,
    set: (p, v) => {
      p.age.older.y2026 = num(v);
    },
  },
  {
    key: "age.older.2033",
    section: "Age",
    label: "Māori 65+ 2033",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.age.older.y2033,
    set: (p, v) => {
      p.age.older.y2033 = num(v);
    },
  },
  {
    key: "age.older.growth",
    section: "Age",
    label: "65+ growth 2023–33",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.age.older.growth,
    set: (p, v) => {
      p.age.older.growth = num(v);
    },
  },
  {
    key: "age.medianMaori2023",
    section: "Age",
    label: "Median age Māori 2023",
    unit: "years",
    kind: "number",
    notes: "",
    get: (p) => p.age.medianMaori2023,
    set: (p, v) => {
      p.age.medianMaori2023 = num(v);
    },
  },
  {
    key: "age.medianAuckland2023",
    section: "Age",
    label: "Median age all Auckland 2023",
    unit: "years",
    kind: "number",
    notes: "",
    get: (p) => p.age.medianAuckland2023,
    set: (p, v) => {
      p.age.medianAuckland2023 = num(v);
    },
  },
  {
    key: "age.under25Descent",
    section: "Age",
    label: "Share of Māori descent under 25",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.age.under25Descent,
    set: (p, v) => {
      p.age.under25Descent = num(v);
    },
  },
  {
    key: "age.insight",
    section: "Age",
    label: "Age insight",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.age.insight,
    set: (p, v) => {
      p.age.insight = String(v);
    },
  },

  ...defaultProfile.southAuckland.boards.flatMap((b, i) => [
    {
      key: `board.${i}.name`,
      section: "Local boards",
      label: `Board ${i + 1} name`,
      unit: "",
      kind: "text" as const,
      notes: "",
      get: (p: ProfileBundle) => p.southAuckland.boards[i]!.name,
      set: (p: ProfileBundle, v: string | number) => {
        p.southAuckland.boards[i]!.name = String(v);
      },
    },
    {
      key: `board.${i}.n`,
      section: "Local boards",
      label: `Board ${i + 1} Māori count`,
      unit: "people",
      kind: "number" as const,
      notes: b.name,
      get: (p: ProfileBundle) => p.southAuckland.boards[i]!.n,
      set: (p: ProfileBundle, v: string | number) => {
        p.southAuckland.boards[i]!.n = num(v);
      },
    },
    {
      key: `board.${i}.pct`,
      section: "Local boards",
      label: `Board ${i + 1} Māori share`,
      unit: "%",
      kind: "number" as const,
      notes: b.name,
      get: (p: ProfileBundle) => p.southAuckland.boards[i]!.pct,
      set: (p: ProfileBundle, v: string | number) => {
        p.southAuckland.boards[i]!.pct = num(v);
      },
    },
  ]),
  {
    key: "board.insight",
    section: "Local boards",
    label: "Local boards insight",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.southAuckland.insight,
    set: (p, v) => {
      p.southAuckland.insight = String(v);
    },
  },

  {
    key: "whakapapa.teReoAucklandAllPct",
    section: "Whakapapa",
    label: "Tāmaki residents who speak te reo",
    unit: "%",
    kind: "number",
    notes: "All ethnicities.",
    get: (p) => p.whakapapa.teReoAucklandAllPct,
    set: (p, v) => {
      p.whakapapa.teReoAucklandAllPct = num(v);
    },
  },
  {
    key: "whakapapa.teReoAucklandApprox",
    section: "Whakapapa",
    label: "Tāmaki te reo speakers (approx)",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.whakapapa.teReoAucklandApprox,
    set: (p, v) => {
      p.whakapapa.teReoAucklandApprox = num(v);
    },
  },
  {
    key: "whakapapa.teReoShareOfNational",
    section: "Whakapapa",
    label: "Share of NZ te reo speakers in Tāmaki",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.whakapapa.teReoShareOfNational,
    set: (p, v) => {
      p.whakapapa.teReoShareOfNational = num(v);
    },
  },
  {
    key: "whakapapa.teReoNational2023",
    section: "Whakapapa",
    label: "NZ te reo speakers 2023",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.whakapapa.teReoNational2023,
    set: (p, v) => {
      p.whakapapa.teReoNational2023 = num(v);
    },
  },
  {
    key: "whakapapa.teReoNationalPct",
    section: "Whakapapa",
    label: "NZ te reo speaker rate 2023",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.whakapapa.teReoNationalPct,
    set: (p, v) => {
      p.whakapapa.teReoNationalPct = num(v);
    },
  },
  {
    key: "whakapapa.iwiCount",
    section: "Whakapapa",
    label: "Mana whenua iwi listed by TPK",
    unit: "iwi",
    kind: "number",
    notes: "",
    get: (p) => p.whakapapa.iwiCount,
    set: (p, v) => {
      p.whakapapa.iwiCount = num(v);
    },
  },
  {
    key: "whakapapa.ngapuhiNational",
    section: "Whakapapa",
    label: "Ngāpuhi national affiliation 2023",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.whakapapa.ngapuhiNational,
    set: (p, v) => {
      p.whakapapa.ngapuhiNational = num(v);
    },
  },
  {
    key: "whakapapa.insight",
    section: "Whakapapa",
    label: "Whakapapa insight",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.whakapapa.insight,
    set: (p, v) => {
      p.whakapapa.insight = String(v);
    },
  },
  {
    key: "whakapapa.why",
    section: "Whakapapa",
    label: "Whakapapa why this matters",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.whakapapa.why,
    set: (p, v) => {
      p.whakapapa.why = String(v);
    },
  },

  {
    key: "oranga.maoriNotOwn",
    section: "Oranga",
    label: "Tāmaki Māori who do not own",
    unit: "%",
    kind: "number",
    notes: "Individual tenure, 15+.",
    get: (p) => p.oranga.maoriNotOwn,
    set: (p, v) => {
      p.oranga.maoriNotOwn = num(v);
    },
  },
  {
    key: "oranga.maoriOwn",
    section: "Oranga",
    label: "Tāmaki Māori who own",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.oranga.maoriOwn,
    set: (p, v) => {
      p.oranga.maoriOwn = num(v);
    },
  },
  {
    key: "oranga.maoriTrust",
    section: "Oranga",
    label: "Tāmaki Māori in a family trust",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.oranga.maoriTrust,
    set: (p, v) => {
      p.oranga.maoriTrust = num(v);
    },
  },
  {
    key: "oranga.cityOwn",
    section: "Oranga",
    label: "All Auckland household ownership",
    unit: "%",
    kind: "number",
    notes: "Including family trust.",
    get: (p) => p.oranga.cityOwn,
    set: (p, v) => {
      p.oranga.cityOwn = num(v);
    },
  },
  {
    key: "oranga.nationalMaoriOwn2013",
    section: "Oranga",
    label: "NZ Māori individual ownership 2013",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.oranga.nationalMaoriOwn2013,
    set: (p, v) => {
      p.oranga.nationalMaoriOwn2013 = num(v);
    },
  },
  {
    key: "oranga.nationalMaoriOwn2023",
    section: "Oranga",
    label: "NZ Māori individual ownership 2023",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.oranga.nationalMaoriOwn2023,
    set: (p, v) => {
      p.oranga.nationalMaoriOwn2023 = num(v);
    },
  },
  {
    key: "oranga.nationalMaoriCrowded",
    section: "Oranga",
    label: "NZ Māori in crowded homes 2023",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.oranga.nationalMaoriCrowded,
    set: (p, v) => {
      p.oranga.nationalMaoriCrowded = num(v);
    },
  },
  {
    key: "oranga.aucklandHhCrowded",
    section: "Oranga",
    label: "Auckland households crowded",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.oranga.aucklandHhCrowded,
    set: (p, v) => {
      p.oranga.aucklandHhCrowded = num(v);
    },
  },
  {
    key: "oranga.aucklandCrowdedN",
    section: "Oranga",
    label: "Auckland crowded households",
    unit: "households",
    kind: "number",
    notes: "",
    get: (p) => p.oranga.aucklandCrowdedN,
    set: (p, v) => {
      p.oranga.aucklandCrowdedN = num(v);
    },
  },
  {
    key: "oranga.nceaMaoriAkl",
    section: "Oranga",
    label: "Auckland Māori school leavers NCEA L2+",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.oranga.nceaMaoriAkl,
    set: (p, v) => {
      p.oranga.nceaMaoriAkl = num(v);
    },
  },
  {
    key: "oranga.insight",
    section: "Oranga",
    label: "Oranga insight",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.oranga.insight,
    set: (p, v) => {
      p.oranga.insight = String(v);
    },
  },
  {
    key: "oranga.why",
    section: "Oranga",
    label: "Oranga why this matters",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.oranga.why,
    set: (p, v) => {
      p.oranga.why = String(v);
    },
  },

  {
    key: "js.maoriJun2023",
    section: "Jobseeker",
    label: "Māori Jobseeker Jun 2023",
    unit: "people",
    kind: "number",
    notes: "MSD Auckland regional council, total-response ethnicity.",
    get: (p) => p.jobseeker.maoriJun2023,
    set: (p, v) => {
      p.jobseeker.maoriJun2023 = num(v);
    },
  },
  {
    key: "js.maoriJun2024",
    section: "Jobseeker",
    label: "Māori Jobseeker Jun 2024",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.jobseeker.maoriJun2024,
    set: (p, v) => {
      p.jobseeker.maoriJun2024 = num(v);
    },
  },
  {
    key: "js.maoriJun2025",
    section: "Jobseeker",
    label: "Māori Jobseeker Jun 2025",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.jobseeker.maoriJun2025,
    set: (p, v) => {
      p.jobseeker.maoriJun2025 = num(v);
    },
  },
  {
    key: "js.maoriJun2026",
    section: "Jobseeker",
    label: "Māori Jobseeker Jun 2026",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.jobseeker.maoriJun2026,
    set: (p, v) => {
      p.jobseeker.maoriJun2026 = num(v);
    },
  },
  {
    key: "js.totalJun2026",
    section: "Jobseeker",
    label: "All Auckland Jobseeker Jun 2026",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.jobseeker.totalJun2026,
    set: (p, v) => {
      p.jobseeker.totalJun2026 = num(v);
    },
  },
  {
    key: "js.maoriShareJs",
    section: "Jobseeker",
    label: "Māori share of Auckland Jobseeker",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.jobseeker.maoriShareJs,
    set: (p, v) => {
      p.jobseeker.maoriShareJs = num(v);
    },
  },
  {
    key: "js.workReadyJun2026",
    section: "Jobseeker",
    label: "Jobseeker Work Ready Jun 2026",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.jobseeker.workReadyJun2026,
    set: (p, v) => {
      p.jobseeker.workReadyJun2026 = num(v);
    },
  },
  {
    key: "js.growth2326",
    section: "Jobseeker",
    label: "Māori Jobseeker growth 2023–26",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.jobseeker.growth2326,
    set: (p, v) => {
      p.jobseeker.growth2326 = num(v);
    },
  },
  {
    key: "js.insight",
    section: "Jobseeker",
    label: "Jobseeker insight",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.jobseeker.insight,
    set: (p, v) => {
      p.jobseeker.insight = String(v);
    },
  },

  {
    key: "emp.ueDec2024",
    section: "Employment",
    label: "Māori unemployment YE Dec 2024",
    unit: "%",
    kind: "number",
    notes: "Auckland HLFS.",
    get: (p) => p.employment.ueDec2024,
    set: (p, v) => {
      p.employment.ueDec2024 = num(v);
    },
  },
  {
    key: "emp.ueDec2025",
    section: "Employment",
    label: "Māori unemployment YE Dec 2025",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.employment.ueDec2025,
    set: (p, v) => {
      p.employment.ueDec2025 = num(v);
    },
  },
  {
    key: "emp.lfprDec2025",
    section: "Employment",
    label: "Māori participation YE Dec 2025",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.employment.lfprDec2025,
    set: (p, v) => {
      p.employment.lfprDec2025 = num(v);
    },
  },
  {
    key: "emp.lfprChange",
    section: "Employment",
    label: "Participation change year on year",
    unit: "pp",
    kind: "number",
    notes: "Negative = decline.",
    get: (p) => p.employment.lfprChange,
    set: (p, v) => {
      p.employment.lfprChange = num(v);
    },
  },
  {
    key: "emp.workforce2024q3",
    section: "Employment",
    label: "Māori workforce 2024 Q3",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.employment.workforce2024q3,
    set: (p, v) => {
      p.employment.workforce2024q3 = num(v);
    },
  },
  {
    key: "emp.workforce2025q3",
    section: "Employment",
    label: "Māori workforce 2025 Q3",
    unit: "people",
    kind: "number",
    notes: "",
    get: (p) => p.employment.workforce2025q3,
    set: (p, v) => {
      p.employment.workforce2025q3 = num(v);
    },
  },
  {
    key: "emp.insight",
    section: "Employment",
    label: "Employment insight",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.employment.insight,
    set: (p, v) => {
      p.employment.insight = String(v);
    },
  },

  {
    key: "biz.owned2020",
    section: "Enterprise",
    label: "Tāmaki Māori-owned businesses 2020",
    unit: "firms",
    kind: "number",
    notes: "Te Matapaeroa, TPK region.",
    get: (p) => p.enterprise.owned2020,
    set: (p, v) => {
      p.enterprise.owned2020 = num(v);
    },
  },
  {
    key: "biz.owned2021",
    section: "Enterprise",
    label: "Tāmaki Māori-owned businesses 2021",
    unit: "firms",
    kind: "number",
    notes: "",
    get: (p) => p.enterprise.owned2021,
    set: (p, v) => {
      p.enterprise.owned2021 = num(v);
    },
  },
  {
    key: "biz.ownedChange",
    section: "Enterprise",
    label: "Owned businesses change 2020–21",
    unit: "%",
    kind: "number",
    notes: "Negative = decline.",
    get: (p) => p.enterprise.ownedChange,
    set: (p, v) => {
      p.enterprise.ownedChange = num(v);
    },
  },
  {
    key: "biz.employers2020",
    section: "Enterprise",
    label: "Significant employers of Māori 2020",
    unit: "firms",
    kind: "number",
    notes: "",
    get: (p) => p.enterprise.employers2020,
    set: (p, v) => {
      p.enterprise.employers2020 = num(v);
    },
  },
  {
    key: "biz.employers2021",
    section: "Enterprise",
    label: "Significant employers of Māori 2021",
    unit: "firms",
    kind: "number",
    notes: "",
    get: (p) => p.enterprise.employers2021,
    set: (p, v) => {
      p.enterprise.employers2021 = num(v);
    },
  },
  {
    key: "biz.employersChange",
    section: "Enterprise",
    label: "Employers change 2020–21",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.enterprise.employersChange,
    set: (p, v) => {
      p.enterprise.employersChange = num(v);
    },
  },
  {
    key: "biz.nationalOwned2020",
    section: "Enterprise",
    label: "NZ Māori-owned businesses 2020",
    unit: "firms",
    kind: "number",
    notes: "",
    get: (p) => p.enterprise.nationalOwned2020,
    set: (p, v) => {
      p.enterprise.nationalOwned2020 = num(v);
    },
  },
  {
    key: "biz.nationalOwned2021",
    section: "Enterprise",
    label: "NZ Māori-owned businesses 2021",
    unit: "firms",
    kind: "number",
    notes: "",
    get: (p) => p.enterprise.nationalOwned2021,
    set: (p, v) => {
      p.enterprise.nationalOwned2021 = num(v);
    },
  },
  {
    key: "biz.nationalOwnedChange",
    section: "Enterprise",
    label: "NZ owned businesses change 2020–21",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.enterprise.nationalOwnedChange,
    set: (p, v) => {
      p.enterprise.nationalOwnedChange = num(v);
    },
  },
  {
    key: "biz.shareOfFirms2021",
    section: "Enterprise",
    label: "Māori-owned share of Tāmaki firms 2021",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.enterprise.shareOfFirms2021,
    set: (p, v) => {
      p.enterprise.shareOfFirms2021 = num(v);
    },
  },
  {
    key: "biz.insight",
    section: "Enterprise",
    label: "Enterprise insight",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.enterprise.insight,
    set: (p, v) => {
      p.enterprise.insight = String(v);
    },
  },

  {
    key: "whenua.orakeiAcresTaken",
    section: "Whenua",
    label: "Ōrākei remaining acres taken",
    unit: "acres",
    kind: "number",
    notes: "",
    get: (p) => p.whenua.orakeiAcresTaken,
    set: (p, v) => {
      p.whenua.orakeiAcresTaken = num(v);
    },
  },
  {
    key: "whenua.orakeiYear",
    section: "Whenua",
    label: "Year remaining Ōrākei acres taken",
    unit: "year",
    kind: "number",
    notes: "",
    get: (p) => p.whenua.orakeiYear,
    set: (p, v) => {
      p.whenua.orakeiYear = num(v);
    },
  },
  {
    key: "whenua.nationalHa",
    section: "Whenua",
    label: "NZ Māori freehold land",
    unit: "million ha",
    kind: "number",
    notes: "",
    get: (p) => p.whenua.nationalHa,
    set: (p, v) => {
      p.whenua.nationalHa = num(v);
    },
  },
  {
    key: "whenua.nationalPct",
    section: "Whenua",
    label: "NZ Māori freehold share of land",
    unit: "%",
    kind: "number",
    notes: "",
    get: (p) => p.whenua.nationalPct,
    set: (p, v) => {
      p.whenua.nationalPct = num(v);
    },
  },
  {
    key: "whenua.nationalTitles",
    section: "Whenua",
    label: "NZ Māori freehold titles",
    unit: "titles",
    kind: "number",
    notes: "",
    get: (p) => p.whenua.nationalTitles,
    set: (p, v) => {
      p.whenua.nationalTitles = num(v);
    },
  },
  {
    key: "whenua.mlcDistricts",
    section: "Whenua",
    label: "Māori Land Court districts",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.whenua.mlcDistricts,
    set: (p, v) => {
      p.whenua.mlcDistricts = String(v);
    },
  },
  {
    key: "whenua.insight",
    section: "Whenua",
    label: "Whenua insight",
    unit: "",
    kind: "text",
    notes: "",
    get: (p) => p.whenua.insight,
    set: (p, v) => {
      p.whenua.insight = String(v);
    },
  },
];

export type ApplyIssue = {
  key: string;
  reason: string;
  value?: unknown;
};

export function applyCatalog(
  values: Record<string, unknown>,
  base: ProfileBundle = defaultProfile,
): {
  profile: ProfileBundle;
  applied: number;
  unknown: string[];
  invalid: ApplyIssue[];
  omitted: string[];
} {
  const profile = cloneProfile(base);
  const known = new Map(catalog.map((f) => [f.key, f]));
  let applied = 0;
  const unknown: string[] = [];
  const invalid: ApplyIssue[] = [];
  const omitted: string[] = [];

  for (const [key, value] of Object.entries(values)) {
    const field = known.get(key);
    if (!field) {
      unknown.push(key);
      continue;
    }
    if (field.kind === "number") {
      const parsed = parseNumber(value);
      if (!parsed.ok) {
        if (parsed.reason === "empty") omitted.push(key);
        else invalid.push({ key, reason: parsed.reason, value });
        continue;
      }
      field.set(profile, parsed.value);
      applied += 1;
      continue;
    }
    field.set(profile, value == null ? "" : String(value));
    applied += 1;
  }
  return { profile, applied, unknown, invalid, omitted };
}

export function extractValues(profile: ProfileBundle): Record<string, string | number> {
  const out: Record<string, string | number> = {};
  for (const field of catalog) out[field.key] = field.get(profile);
  return out;
}
