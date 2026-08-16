/** Sourced figures for the Tāmaki Regional Profile 2026.
 *  Every number is from a public official series. See `sources` on each block.
 */

export const profileMeta = {
  title: "Tāmaki Regional Profile 2026",
  agency: "Te Puni Kōkiri · Ministry of Māori Development · Internal draft",
  horizon: "Horizon 2023 · 2026 · 2033",
  geography:
    "TPK Tāmaki Makaurau — South Kaipara to the southern reaches of the Mānukau Harbour; Ngāti Whātua in the north to Waikato Tainui in the south. Statistical geography is the Auckland region (Waitematā + Auckland + Counties Manukau Health NZ districts).",
  framing:
    "Internal draft · reference August 2026. Unofficial compilation from public Stats NZ, Te Puni Kōkiri, Health NZ and MSD series — not an official TPK publication.",
  iwiNote:
    "Nineteen iwi are listed for the rohe on tpk.govt.nz. The list is sourced from Te Kāhui Māngai and regional offices and does not necessarily reflect the views of Te Puni Kōkiri.",
  manaWhenua: [
    "Ngāti Whātua",
    "Ngāti Whātua o Ōrākei",
    "Ngāti Whātua o Kaipara",
    "Te Uri o Hau",
    "Te Kawerau ā Maki",
    "Ngāti Te Ata Waiohua",
    "Ngāti Tamaoho",
    "Ngāi Tai ki Tāmaki",
    "Te Ahiwaru",
    "Te Ākitai Waiohua",
    "Ngāti Maru",
    "Ngāti Tamaterā",
    "Ngāti Paoa",
    "Ngāti Whanaunga",
    "Te Patukirikiri",
    "Ngāti Rehua",
    "Ngāti Hako",
    "Ngāti Manuhiri",
    "Waikato Tainui",
  ],
};

export const population = {
  sources:
    "Health NZ C1.1 prioritised-ethnicity projections, 2025 update (Waitematā + Auckland + Counties Manukau, as at 30 June). National: Stats NZ ethnic population projections 2023(base)–2048, median. Census usually resident: Stats NZ 2023 Census.",
  insight:
    "Tāmaki holds the largest Māori population in the country — yet the Māori share of the city stays near 12% through 2033, because Asian growth outruns every other group.",
  why: "Māori ethnic population here is younger and growing, but Tāmaki is also Aotearoa’s most diverse region. Service demand is driven by absolute numbers — not by a rising share of the city.",
  years: [
    {
      year: 2023,
      maori: 215_600,
      maoriShare: 12.1,
      nonMaori: 1_565_600,
      nonMaoriShare: 87.9,
      total: 1_781_200,
    },
    {
      year: 2026,
      maori: 223_000,
      maoriShare: 12.0,
      nonMaori: 1_642_600,
      nonMaoriShare: 88.0,
      total: 1_865_600,
    },
    {
      year: 2033,
      maori: 247_400,
      maoriShare: 12.2,
      nonMaori: 1_783_800,
      nonMaoriShare: 87.8,
      total: 2_031_200,
    },
  ],
  maoriGrowth2333: 14.7,
  nonMaoriGrowth2333: 13.9,
  censusEthnic2018: 181_194,
  censusEthnic2023: 203_544,
  censusShare2018: 11.5,
  censusShare2023: 12.3,
  censusTotal2023: 1_656_486,
  descent2018: 207_183,
  descent2023: 227_898,
  descentShareOfNz: 23.3,
  descentShareOfRegion: 13.8,
};

export const nationalMaori = {
  sources: "Stats NZ national ethnic population projections 2023(base)–2048, median series.",
  y2023: 911_200,
  y2026: 944_900,
  y2033: 1_055_500,
  growth2333: 16,
};

export const age = {
  sources:
    "Health NZ C1.1 2025 update, Māori prioritised ethnicity, Waitematā + Auckland + Counties Manukau, as at 30 June. Median age: Auckland Council / Stats NZ 2023 Census Māori ethnicity summary.",
  insight:
    "By 2033 nearly one in ten Tāmaki Māori will be 65+ — the 65+ group grows 83% while the 0–14 share falls from 29% to 25%.",
  bands: [
    {
      label: "0–14",
      y2023: { pct: 29, n: 63_000 },
      y2026: { pct: 27, n: 60_900 },
      y2033: { pct: 25, n: 61_300 },
    },
    {
      label: "15–29",
      y2023: { pct: 27, n: 58_600 },
      y2026: { pct: 27, n: 61_000 },
      y2033: { pct: 27, n: 65_900 },
    },
    {
      label: "30–64",
      y2023: { pct: 38, n: 81_500 },
      y2026: { pct: 38, n: 85_700 },
      y2033: { pct: 39, n: 96_900 },
    },
    {
      label: "65+",
      y2023: { pct: 6, n: 12_600 },
      y2026: { pct: 7, n: 15_300 },
      y2033: { pct: 9, n: 23_100 },
    },
  ],
  workingAge: { y2023: 140_100, y2026: 146_700, y2033: 162_800, growth: 16 },
  older: { y2023: 12_600, y2026: 15_300, y2033: 23_100, growth: 83 },
  medianMaori2023: 26.2,
  medianAuckland2023: 35.9,
  under25Descent: 47.5,
};

export const southAuckland = {
  sources:
    "Auckland Council / Stats NZ 2023 Census Māori ethnicity summary, by local board.",
  insight:
    "Māori in Tāmaki are not spread evenly. Three southern boards — Manurewa, Papakura and Māngere-Ōtāhuhu — are where the city’s Māori share is highest.",
  boards: [
    { name: "Manurewa", n: 24_858, pct: 25.2 },
    { name: "Papakura", n: 17_811, pct: 24.6 },
    { name: "Henderson-Massey", n: 22_629, pct: 18.1 },
    { name: "Māngere-Ōtāhuhu", n: 13_302, pct: 16.9 },
    { name: "Ōtara-Papatoetoe", n: 13_749, pct: 15.8 },
  ],
};

export const whakapapa = {
  sources:
    "TPK Tāmaki Makaurau rohe page (19 iwi); Stats NZ 2023 Census (te reo speakers national 213,849 / 4.3%; Auckland speak-te-reo 2.6% of residents — Infometrics / Census); Te Whata / Stats NZ Māori descent 227,898 in Auckland (23.3% of all Māori descent); Ngāpuhi national affiliation 184,470 (2023 Census).",
  insight:
    "Nineteen mana whenua iwi hold the rohe — but most Māori who live here affiliate to iwi outside it. Tāmaki is Aotearoa’s mātāwaka capital.",
  why: "Language and iwi affiliation are the Whakapapa markers TPK tracks. Tāmaki’s distinctive fact is scale plus displacement: the largest Māori community, on whenua that is almost entirely alienated, with a thin city-wide te reo rate.",
  teReoNational2023: 213_849,
  teReoNationalPct: 4.3,
  teReoAucklandAllPct: 2.6,
  teReoAucklandApprox: 43_000,
  teReoShareOfNational: 20,
  ngapuhiNational: 184_470,
  iwiCount: 19,
};

export const oranga = {
  sources:
    "Stats NZ / Auckland Council 2023 Census dwellings & households (city tenure 59.5%); individual tenure for Māori in Auckland — own 18.1%, family trust 4.3%, do not own 77.6% (Auckland Council dwellings report). National Māori individual ownership 27.5% in 2023, down from 31.2% in 2013 (RNZ / Te Whata). Crowding: 21.7% of Māori nationally in crowded homes (2023 Census); Auckland households 8.8% crowded, highest in south Auckland. NCEA: Auckland Māori school leavers with NCEA L2+ 68% (Education Counts / Figure.NZ).",
  insight:
    "More than three in four Māori adults in Tāmaki do not own their home (77.6%) — against 59.5% household ownership for the city as a whole, and 27.5% individual ownership for Māori nationally.",
  why: "Oranga in Tāmaki is a housing story first. Income, crowding and school attainment sit on top of a tenure gap that has not closed.",
  maoriOwn: 18.1,
  maoriTrust: 4.3,
  maoriNotOwn: 77.6,
  cityOwn: 59.5,
  nationalMaoriOwn2023: 27.5,
  nationalMaoriOwn2013: 31.2,
  nationalMaoriCrowded: 21.7,
  aucklandHhCrowded: 8.8,
  aucklandCrowdedN: 45_792,
  nceaMaoriAkl: 68,
};

export const jobseeker = {
  sources:
    "MSD Benefit Fact Sheets, Auckland Regional Council tables, June 2026 quarter. Ethnicity is total-response (people can be in more than one group).",
  insight:
    "Māori Jobseeker in Tāmaki rose from 18,432 in June 2023 to 23,340 in June 2026 — up 27% in three years. Māori are 12% of the city and 29% of Jobseeker.",
  maoriJun2023: 18_432,
  maoriJun2024: 20_883,
  maoriJun2025: 22_833,
  maoriJun2026: 23_340,
  totalJun2026: 81_702,
  maoriShareJs: 28.6,
  workReadyJun2026: 45_165,
  growth2326: 27,
};

export const employment = {
  sources:
    "Auckland Council HLFS quarterly overview, year ended December 2025; Auckland Economic Monitor / Stats NZ HLFS workforce by ethnicity, 2025 Q3.",
  insight:
    "Māori unemployment in Auckland reached 14.2% in the year to December 2025, up from 10.3% a year earlier — while the Māori workforce held near 102,500.",
  ueDec2024: 10.3,
  ueDec2025: 14.2,
  lfprDec2025: 64.6,
  lfprChange: -2.9,
  workforce2024q3: 102_400,
  workforce2025q3: 102_500,
};

export const enterprise = {
  sources: "Te Puni Kōkiri, Te Matapaeroa 2021 data tables, TPK Region = Tāmaki Makaurau.",
  insight:
    "Tāmaki has the largest count of Māori-owned businesses of any TPK region — and one of the smallest shares of all firms (8.2%). The 2020–21 dip matches the national series.",
  owned2020: 5_151,
  owned2021: 4_947,
  ownedChange: -4,
  employers2020: 3_651,
  employers2021: 3_687,
  employersChange: 1,
  nationalOwned2020: 21_084,
  nationalOwned2021: 20_499,
  nationalOwnedChange: -3,
  shareOfFirms2021: 8.2,
};

export const whenua = {
  sources:
    "TPK Tāmaki Makaurau rohe (19 iwi); Māori Land Court — Tāmaki straddles Taitokerau and Waikato-Maniapoto districts; MLC national update (≈1.4 million ha Māori freehold, 5.5% of Aotearoa, 27,137 titles). Ōrākei history is on the public record (Crown acquisition of the remaining 12.5 acres in 1951). Papakāinga (e.g. Pūkaki) featured on the TPK Tāmaki page.",
  insight:
    "Tāmaki’s whenua story is scarcity, not surplus: a city built on alienated land, with papakāinga and settlement returns as the live development path — not landlocked rural blocks.",
  nationalHa: 1.4,
  nationalPct: 5.5,
  nationalTitles: 27_137,
  orakeiAcresTaken: 12.5,
  orakeiYear: 1951,
  mlcDistricts: "Taitokerau (north) and Waikato-Maniapoto (south)",
};

export type ProfileBundle = {
  profileMeta: typeof profileMeta;
  population: typeof population;
  nationalMaori: typeof nationalMaori;
  age: typeof age;
  southAuckland: typeof southAuckland;
  whakapapa: typeof whakapapa;
  oranga: typeof oranga;
  jobseeker: typeof jobseeker;
  employment: typeof employment;
  enterprise: typeof enterprise;
  whenua: typeof whenua;
};

export const defaultProfile: ProfileBundle = {
  profileMeta,
  population,
  nationalMaori,
  age,
  southAuckland,
  whakapapa,
  oranga,
  jobseeker,
  employment,
  enterprise,
  whenua,
};

export function cloneProfile(src: ProfileBundle = defaultProfile): ProfileBundle {
  return structuredClone(src);
}
