import Link from "next/link";
import type { Route } from "next";
import type { ConstructorStanding, DriverStanding } from "@/lib/types";
import { teamColor, teamShort } from "@/lib/format";

interface Props {
  season: number;
  rounds: number;
  drivers: DriverStanding[];
  teams: ConstructorStanding[];
}

/** Takes the race hero's place once the final round has been run. */
export default function ChampionHero({ season, rounds, drivers, teams }: Props) {
  const [champion, runnerUp] = drivers;
  const parts = champion.driver_name.split(" ");
  const family = parts.at(-1);
  const given = parts.slice(0, -1).join(" ");
  const topTeam = teams[0];

  return (
    <section className="panel-carbon panel-flat relative overflow-hidden">
      <div className="container-max grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-end gap-10 pt-10 md:pt-14 pb-10">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="chip chip-red">Season complete</span>
            <span className="chip">{rounds} rounds</span>
          </div>

          <h1 className="mt-6">
            <Link href={`/drivers/${champion.driver_code.toLowerCase()}` as Route} className="group block">
              <span className="block text-[clamp(1.4rem,3vw,2.2rem)] text-white/75 mb-2">{given}</span>
              <span className="block font-display leading-[0.88] text-[clamp(3rem,9vw,7rem)] group-hover:text-f1-soft transition-colors">
                {family}
              </span>
              <span className="block font-display italic text-f1-soft text-[clamp(1.8rem,4.6vw,3.4rem)] leading-none mt-3">
                {season} champion
              </span>
            </Link>
          </h1>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/standings" className="btn btn-primary">
              Final standings <span aria-hidden>→</span>
            </Link>
            <Link href="/calendar" className="btn btn-ghost">
              Every race
            </Link>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-white/10 pt-7">
          <Stat label="Points" value={String(champion.points)} />
          <Stat label="Wins" value={String(champion.wins)} />
          <Stat label="Winning margin" value={`${champion.points - runnerUp.points} pts`} />
          {topTeam && (
            <Stat
              label="Teams' champion"
              value={
                <span className="inline-flex items-center gap-3">
                  <span aria-hidden className="team-pip !h-7" style={{ background: teamColor(topTeam.team) }} />
                  {teamShort(topTeam.team)}
                </span>
              }
            />
          )}
        </dl>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="eyebrow">{label}</dt>
      <dd className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] tabular leading-tight mt-1">{value}</dd>
    </div>
  );
}
