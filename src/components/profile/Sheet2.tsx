import {
  HeartPulse,
  LineChart,
  Map,
  GraduationCap,
  KeyRound,
  HandCoins,
  Briefcase,
  Store,
  Factory,
  Lock,
  Landmark,
  Home,
} from "lucide-react";
import { useProfileStore } from "@/store/profile-store";
import {
  Big,
  Card,
  CardHead,
  Footer,
  MiniTable,
  Section,
  SheetChrome,
  fmt,
} from "./ui";

export function Sheet2({ showWhy, showSources }: { showWhy: boolean; showSources: boolean }) {
  const { profileMeta, oranga, employment, jobseeker, enterprise, whenua, whakapapa } =
    useProfileStore((s) => s.profile);

  return (
    <SheetChrome title={profileMeta.agency} sheet="Sheet 2 of 2 · A3 landscape">
      <Section
        icon={<HeartPulse size={18} strokeWidth={1.75} />}
        title="Oranga — whānau wellbeing & whānau housing"
        why={oranga.why}
        insight={oranga.insight}
        sources={`Sources: ${oranga.sources}`}
        showWhy={showWhy}
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Card>
            <CardHead icon={<KeyRound size={15} />} label="Do not own their homes" tag="Tāmaki" />
            <p className="mt-1.5 mb-0 text-[12px] italic text-neutral-700">
              About 4 in 5 Māori adults. Individual tenure, Census 2023.
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              <div>
                <div className="text-[11px] text-neutral-700">Māori · do not own</div>
                <Big>{oranga.maoriNotOwn}%</Big>
                <div className="text-[11.5px] text-neutral-600">
                  Own {oranga.maoriOwn}% · trust {oranga.maoriTrust}%
                </div>
              </div>
              <div>
                <div className="text-[11px] text-neutral-700">All Auckland hh own</div>
                <div className="text-[1.35rem] font-semibold tabular-nums text-accent-800">
                  {oranga.cityOwn}%
                </div>
                <div className="text-[11.5px] text-neutral-600">incl. family trust</div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHead icon={<Home size={15} />} label="Crowded homes" tag="Tāmaki / NZ" />
            <p className="mt-1.5 mb-0 text-[12px] italic text-neutral-700">
              Crowding is a national Māori fact that lands hardest in south Auckland.
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              <div>
                <div className="text-[11px] text-neutral-700">Māori nationally 2023</div>
                <Big>{oranga.nationalMaoriCrowded}%</Big>
                <div className="text-[11.5px] text-neutral-600">in crowded or severely crowded homes</div>
              </div>
              <div>
                <div className="text-[11px] text-neutral-700">Auckland households</div>
                <div className="text-[1.35rem] font-semibold tabular-nums text-accent-800">
                  {oranga.aucklandHhCrowded}%
                </div>
                <div className="text-[11.5px] text-neutral-600">
                  {fmt(oranga.aucklandCrowdedN)} hh · highest in the south
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHead icon={<GraduationCap size={15} />} label="NCEA L2+ school leavers" tag="Tāmaki" />
            <p className="mt-1.5 mb-0 text-[12px] italic text-neutral-700">
              The school-leaver gap is the live education risk in the city.
            </p>
            <div className="mt-2">
              <div className="text-[11px] text-neutral-700">Māori · Auckland region</div>
              <Big>{oranga.nceaMaoriAkl}%</Big>
              <div className="text-[11.5px] text-neutral-600">
                NCEA Level 2 or equivalent. Education Counts / Figure.NZ latest published series.
              </div>
            </div>
          </Card>

          <Card>
            <CardHead icon={<Landmark size={15} />} label="Māori home ownership · NZ" tag="National" />
            <p className="mt-1.5 mb-0 text-[12px] italic text-neutral-700">
              Individual ownership has fallen over a decade.
            </p>
            <div className="mt-2 flex gap-4">
              <div>
                <div className="text-[11px] text-neutral-700">2013</div>
                <div className="text-[1.35rem] font-semibold tabular-nums text-accent-800">
                  {oranga.nationalMaoriOwn2013}%
                </div>
              </div>
              <div>
                <div className="text-[11px] text-neutral-700">2023</div>
                <div className="text-[1.35rem] font-semibold tabular-nums text-accent-800">
                  {oranga.nationalMaoriOwn2023}%
                </div>
              </div>
            </div>
            <div className="mt-1 text-[11.5px] text-neutral-600">Tāmaki sits well below that national rate.</div>
          </Card>
        </div>
      </Section>

      <Section
        icon={<LineChart size={18} strokeWidth={1.75} />}
        title="Whairawa & whanaketanga"
        why="Why this matters: Jobs, benefits and Māori enterprise are the regional risk story in a city where Māori are 12% of residents and a much larger share of Jobseeker."
        insight={employment.insight}
        sources={`Sources: ${employment.sources} ${jobseeker.sources} ${enterprise.sources}`}
        showWhy={showWhy}
      >
        <div className="grid gap-3 lg:grid-cols-[1.05fr_1.15fr_1.1fr]">
          <Card>
            <CardHead icon={<Briefcase size={15} />} label="Employment" tag="Tāmaki" />
            <p className="mt-1.5 mb-0 text-[12px] italic text-neutral-700">
              Workforce held near 102,500 while unemployment jumped.
            </p>
            <MiniTable
              headers={["", "YE Dec 24", "YE Dec 25"]}
              rows={[
                ["Unemployment", `${employment.ueDec2024}%`, `${employment.ueDec2025}%`],
                ["Participation", "—", `${employment.lfprDec2025}%`],
                [
                  "Workforce (Q3)",
                  fmt(employment.workforce2024q3),
                  fmt(employment.workforce2025q3),
                ],
              ]}
            />
            <div className="mt-1.5 text-[11.5px] text-neutral-600">
              Participation {employment.lfprChange} pp year on year. HLFS; treat quarterly ethnicity
              cuts as indicative.
            </div>
          </Card>

          <Card>
            <CardHead icon={<HandCoins size={15} />} label="Jobseeker Support" tag="Tāmaki" />
            <p className="mt-1.5 mb-0 text-[12px] italic text-neutral-700">
              An honest series — no unexplained 23% → 77% jump.
            </p>
            <MiniTable
              headers={["June", "Māori on JS", "Note"]}
              rows={[
                ["2023", fmt(jobseeker.maoriJun2023), "baseline"],
                ["2024", fmt(jobseeker.maoriJun2024), ""],
                ["2025", fmt(jobseeker.maoriJun2025), ""],
                ["2026", fmt(jobseeker.maoriJun2026), `+${jobseeker.growth2326}% vs 2023`],
              ]}
            />
            <div className="mt-1.5 text-[11.5px] text-neutral-600">
              {fmt(jobseeker.maoriJun2026)} of {fmt(jobseeker.totalJun2026)} Auckland Jobseeker (
              {jobseeker.maoriShareJs}%). Work Ready {fmt(jobseeker.workReadyJun2026)}. MSD total-response
              ethnicity.
            </div>
          </Card>

          <Card>
            <CardHead icon={<Store size={15} />} label="Māori-owned businesses" tag="Tāmaki" />
            <MiniTable
              headers={["", "2020", "2021", "Δ"]}
              rows={[
                [
                  "Tāmaki owned",
                  fmt(enterprise.owned2020),
                  fmt(enterprise.owned2021),
                  `${enterprise.ownedChange < 0 ? "▼" : "▲"}${Math.abs(enterprise.ownedChange)}%`,
                ],
                [
                  "Significant employers",
                  fmt(enterprise.employers2020),
                  fmt(enterprise.employers2021),
                  `${enterprise.employersChange < 0 ? "▼" : "▲"}${Math.abs(enterprise.employersChange)}%`,
                ],
                [
                  "NZ total owned",
                  fmt(enterprise.nationalOwned2020),
                  fmt(enterprise.nationalOwned2021),
                  `${enterprise.nationalOwnedChange < 0 ? "▼" : "▲"}${Math.abs(enterprise.nationalOwnedChange)}%`,
                ],
              ]}
            />
            <div className="mt-1.5 text-[11.5px] text-neutral-600">
              Largest count of any TPK region; {enterprise.shareOfFirms2021}% of firms in Tāmaki. Te
              Matapaeroa 2021.
            </div>
          </Card>
        </div>
      </Section>

      <Section
        icon={<Map size={18} strokeWidth={1.75} />}
        title="Whenua Māori — Tāmaki"
        why="Why this matters: Whenua underpins identity. In Tāmaki the practical near-term path is papakāinga and settlement-returned land — not unlocking a large freehold estate."
        insight={whenua.insight}
        sources={`Sources: ${whenua.sources}`}
        showWhy={showWhy}
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Card>
            <CardHead icon={<Lock size={15} />} label="The isthmus fact" tag="Tāmaki" />
            <p className="mt-2 mb-0 text-[13px]">
              Remaining Māori freehold land in the city is a fragment of the whenua. Ngāti Whātua Ōrākei
              were left with {whenua.orakeiAcresTaken} acres — taken by the Crown in {whenua.orakeiYear}.
            </p>
            <div className="mt-2 text-[11.5px] text-neutral-600">
              Tāmaki sits across two Māori Land Court districts: {whenua.mlcDistricts}. There is no
              separate Tāmaki MLC district.
            </div>
          </Card>

          <Card>
            <CardHead icon={<Landmark size={15} />} label="Nineteen mana whenua" tag="Tāmaki" />
            <Big>{whakapapa.iwiCount}</Big>
            <p className="mt-1 mb-0 text-[12.5px] text-neutral-700">
              Iwi listed by TPK for the rohe. Development now runs through Treaty settlement whenua,
              papakāinga (Pūkaki and others) and returning uri to the city.
            </p>
          </Card>

          <Card>
            <CardHead icon={<Factory size={15} />} label="Māori freehold · Aotearoa" tag="National" />
            <div className="mt-2">
              <Big>{whenua.nationalHa}m ha</Big>
              <div className="text-[12.5px]">
                {whenua.nationalPct}% of the country · {fmt(whenua.nationalTitles)} titles
              </div>
              <p className="mt-1.5 mb-0 text-[12px] text-neutral-700">
                Concentrated in the central and eastern North Island — not on this isthmus.
              </p>
            </div>
          </Card>

          <Card>
            <CardHead icon={<Home size={15} />} label="The live whenua path" tag="Tāmaki" />
            <p className="mt-2 mb-0 text-[13px]">
              Papakāinga, rating-law changes, and settlement-returned blocks are the practical levers —
              because the rural landlocked-block story does not describe this city.
            </p>
          </Card>
        </div>
      </Section>

      <Footer
        left="Tāmaki Regional Profile 2026 — print-optimised layout (A3 landscape). Internal draft research; not an official public TPK publication. Figures as at August 2026 sources."
        right="Sources: TPK Oranga / Whakapapa framing; Health NZ C1.1; Stats NZ Census 2023; Auckland Council summaries; HLFS YE Dec 2025; MSD Benefit Fact Sheets Jun 2026; Te Matapaeroa 2021; Education Counts; Māori Land Court; TPK Tāmaki Makaurau rohe"
        show={showSources}
      />
    </SheetChrome>
  );
}
