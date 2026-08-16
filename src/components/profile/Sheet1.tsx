import {
  Users,
  TreePine,
  Landmark,
  Languages,
  MapPinned,
  TrendingUp,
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

export function Sheet1({ showWhy, showSources }: { showWhy: boolean; showSources: boolean }) {
  const { profileMeta, population, nationalMaori, age, southAuckland, whakapapa } =
    useProfileStore((s) => s.profile);

  return (
    <SheetChrome title={profileMeta.agency} sheet="Sheet 1 of 2 · A3 landscape">
      <Section
        icon={<Users size={18} strokeWidth={1.75} />}
        title="Demographics — structure of the population, 2023–2033"
        why={population.why}
        insight={population.insight}
        sources={`Sources: ${population.sources}`}
        showWhy={showWhy}
      >
        <div className="grid gap-3 lg:grid-cols-[1.25fr_0.75fr_1.05fr]">
          <Card>
            <CardHead icon={<Users size={15} />} label="Population" tag="Tāmaki" />
            <MiniTable
              headers={["Year", "Māori", "Non-Māori"]}
              rows={population.years.map((y) => [
                String(y.year),
                `${fmt(y.maori)} · ${y.maoriShare}%`,
                `${fmt(y.nonMaori)} · ${y.nonMaoriShare}%`,
              ])}
            />
            <div className="mt-2 flex flex-wrap gap-4 text-[12.5px]">
              <div>
                <span className="text-accent-800 font-semibold">Māori +{population.maoriGrowth2333}%</span>
                <span className="text-neutral-600"> · 2023–33</span>
              </div>
              <div className="text-neutral-700">Non-Māori +{population.nonMaoriGrowth2333}%</div>
            </div>
            <p className="mt-1.5 mb-0 text-[11px] leading-snug text-neutral-600">
              % = share of region. Health NZ C1.1 (prioritised ethnicity) summed across Waitematā,
              Auckland and Counties Manukau. Census usually resident Māori: {fmt(population.censusEthnic2023)}{" "}
              ({population.censusShare2023}% of Auckland, 2023).
            </p>
          </Card>

          <Card tone="accent-2">
            <CardHead
              icon={<Landmark size={15} />}
              label="NZ Māori population"
              tag="National"
              tone="accent-2"
            />
            <div className="mt-2 space-y-1.5">
              {[
                ["2023", nationalMaori.y2023, "ERP"],
                ["2026", nationalMaori.y2026, "median"],
                ["2033", nationalMaori.y2033, "median"],
              ].map(([yr, n, note]) => (
                <div key={String(yr)} className="flex items-baseline justify-between gap-3">
                  <span className="text-[12px] text-neutral-700">{yr}</span>
                  <span className="tabular-nums text-[1.15rem] font-semibold">{fmt(n as number)}</span>
                  <span className="text-[11px] text-neutral-600">{note}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 text-[12.5px] text-neutral-700">
              {nationalMaori.growth2333}% growth 2023–33
            </div>
          </Card>

          <Card>
            <CardHead icon={<MapPinned size={15} />} label="Māori descent · Tāmaki" tag="Census 2023" />
            <p className="mt-2 mb-0 text-[12.5px] italic text-neutral-700">
              Nearly one in four Māori in Aotearoa live here.
            </p>
            <div className="mt-2 flex flex-wrap gap-5">
              <div>
                <div className="text-[11px] text-neutral-700">Descent 2023</div>
                <Big>{fmt(population.descent2023)}</Big>
                <div className="text-[11.5px] text-neutral-600">
                  {population.descentShareOfNz}% of all Māori descent
                </div>
              </div>
              <div>
                <div className="text-[11px] text-neutral-700">2018</div>
                <div className="text-[1.35rem] font-semibold tabular-nums text-accent-800">
                  {fmt(population.descent2018)}
                </div>
                <div className="text-[11.5px] text-neutral-600">
                  {population.descentShareOfRegion}% of the region
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-[1.2fr_0.7fr_1.1fr]">
          <Card>
            <CardHead icon={<Users size={15} />} label="Māori age structure" tag="Tāmaki" />
            <MiniTable
              headers={["Age", "2023", "2026", "2033"]}
              rows={age.bands.map((b) => [
                b.label,
                `${b.y2023.pct}% · ${fmt(b.y2023.n)}`,
                `${b.y2026.pct}% · ${fmt(b.y2026.n)}`,
                `${b.y2033.pct}% · ${fmt(b.y2033.n)}`,
              ])}
            />
            <div className="mt-1.5 text-[11.5px] text-neutral-600">
              Median age 2023: Māori {age.medianMaori2023} · all Auckland {age.medianAuckland2023}.{" "}
              {age.under25Descent}% of Māori descent are under 25.
            </div>
          </Card>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <Card>
              <CardHead icon={<Users size={15} />} label="Working-age Māori (15–64)" tag="Tāmaki" />
              <div className="mt-2 flex gap-4">
                <div>
                  <div className="text-[11px] text-neutral-700">2023</div>
                  <div className="text-[1.25rem] font-semibold tabular-nums text-accent-800">
                    {fmt(age.workingAge.y2023)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-700">2033</div>
                  <div className="text-[1.25rem] font-semibold tabular-nums text-accent-800">
                    {fmt(age.workingAge.y2033)}
                  </div>
                </div>
              </div>
              <div className="mt-1 text-[12px] text-neutral-700">~{age.workingAge.growth}% growth by 2033</div>
            </Card>
            <Card>
              <CardHead icon={<TrendingUp size={15} />} label="Older Māori (65+)" tag="Tāmaki" />
              <div className="mt-2 flex gap-4">
                <div>
                  <div className="text-[11px] text-neutral-700">2023</div>
                  <div className="text-[1.25rem] font-semibold tabular-nums text-accent-800">
                    {fmt(age.older.y2023)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-700">2033</div>
                  <div className="text-[1.25rem] font-semibold tabular-nums text-accent-800">
                    {fmt(age.older.y2033)}
                  </div>
                </div>
              </div>
              <div className="mt-1 text-[12px]">
                <TrendingUp size={13} className="inline text-accent" /> {age.older.growth}% growth — nearly
                doubles
              </div>
            </Card>
          </div>

          <Card>
            <CardHead icon={<MapPinned size={15} />} label="Where Māori live in the city" tag="Local boards" />
            <p className="mt-1.5 mb-1 text-[12px] italic text-neutral-700">{southAuckland.insight}</p>
            <MiniTable
              headers={["Local board", "Māori 2023", "Share of board"]}
              rows={southAuckland.boards.map((b) => [b.name, fmt(b.n), `${b.pct}%`])}
            />
          </Card>
        </div>
      </Section>

      <Section
        icon={<TreePine size={18} strokeWidth={1.75} />}
        title="Whakapapa — te reo Māori & connection to iwi"
        why={whakapapa.why}
        insight={whakapapa.insight}
        sources={`Sources: ${whakapapa.sources}`}
        showWhy={showWhy}
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Card>
            <CardHead icon={<Languages size={15} />} label="Te reo speakers in the city" tag="Tāmaki" />
            <p className="mt-2 mb-0 text-[13px] italic">
              About 1 in 40 residents can hold a conversation — a thin rate in a large city.
            </p>
            <div className="mt-2">
              <Big>{whakapapa.teReoAucklandAllPct}%</Big>
              <div className="text-[12px]">≈ {fmt(whakapapa.teReoAucklandApprox)} people · Census 2023</div>
              <div className="mt-1 text-[11.5px] text-neutral-600">
                Roughly {whakapapa.teReoShareOfNational}% of all NZ speakers live in Tāmaki. A Māori-only
                2023 regional extract is not on this sheet.
              </div>
            </div>
          </Card>

          <Card tone="accent-2">
            <CardHead
              icon={<Languages size={15} />}
              label="Te reo speakers"
              tag="National"
              tone="accent-2"
            />
            <div className="mt-2">
              <Big tone="ink">{fmt(whakapapa.teReoNational2023)}</Big>
              <p className="mt-1 mb-0 text-[13px]">
                can hold a conversation ({whakapapa.teReoNationalPct}% of NZ)
              </p>
            </div>
          </Card>

          <Card>
            <CardHead icon={<Landmark size={15} />} label="Mana whenua in the rohe" tag="Tāmaki" />
            <p className="mt-2 mb-0 text-[13px] italic">Nineteen iwi, listed by TPK for the region.</p>
            <div className="mt-2">
              <Big>{whakapapa.iwiCount}</Big>
              <div className="mt-1 text-[11.5px] leading-snug text-neutral-700">
                Ngāti Whātua, Waiohua, Marutūāhu, Ngāti Manuhiri, Waikato Tainui and others — from South
                Kaipara to the Manukau.
              </div>
            </div>
          </Card>

          <Card tone="accent-2">
            <CardHead
              icon={<Users size={15} />}
              label="Largest iwi affiliation"
              tag="National"
              tone="accent-2"
            />
            <div className="mt-1 text-[11px] uppercase tracking-wider text-accent-2-800">Ngāpuhi</div>
            <Big tone="ink">{fmt(whakapapa.ngapuhiNational)}</Big>
            <p className="mt-1 mb-0 text-[12px] text-neutral-700">
              Nationwide affiliation, 2023 Census. Ngāpuhi is not mana whenua in Tāmaki — they are the
              emblem of the mātāwaka city.
            </p>
          </Card>
        </div>
      </Section>

      <Footer
        left={`${profileMeta.geography} ${profileMeta.framing}`}
        right="Sources: TPK Tāmaki Makaurau rohe; Health NZ C1.1 2025 update; Stats NZ 2023 Census / ethnic projections; Auckland Council Māori ethnicity summary; Te Whata descent counts; Te Ture mō Te Reo Māori 2016 / Maihi Karauna"
        show={showSources}
      />
    </SheetChrome>
  );
}
