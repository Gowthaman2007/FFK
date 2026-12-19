"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { NavBar } from "@/components/NavBar";
import { useCurrentTournamentId } from "@/lib/hooks/useCurrentTournamentId";
import { useLiveTournament } from "@/lib/hooks/useLiveTournament";

export default function TeamsPage() {
  const { id, loading } = useCurrentTournamentId();
  const { tournament, teams, matches, leaderboard, status } = useLiveTournament(id);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"points" | "kills" | "matches">("points");

  const rankedTeams = useMemo(() => {
    const query = search.trim().toLowerCase();
    return [...leaderboard]
      .filter((team) => !query || team.team_name.toLowerCase().includes(query) || team.team_code.toLowerCase().includes(query))
      .sort((a, b) => sortBy === "kills" ? b.kills - a.kills : sortBy === "matches" ? b.matches_played - a.matches_played : b.total_points - a.total_points);
  }, [leaderboard, search, sortBy]);

  const totalKills = leaderboard.reduce((sum, team) => sum + team.kills, 0);
  const totalPoints = leaderboard.reduce((sum, team) => sum + team.total_points, 0);
  const playedMatches = matches.filter((match) => match.status === "completed").length;

  return (
    <main className="min-h-screen">
      <NavBar />
      <section className="relative mx-auto max-w-7xl overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="pointer-events-none absolute -right-40 -top-20 h-96 w-96 rounded-full bg-red-600/[0.11] blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 top-64 h-80 w-80 rounded-full bg-slate-300/[0.045] blur-[110px]" />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/[0.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.22em] text-red-300">
              <span className={`h-2 w-2 rounded-full ${status === "live" ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" : "bg-red-400"}`} />
              {status === "live" ? "Live data connected" : status === "reconnecting" ? "Reconnecting" : "Connecting to arena"}
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[.2em] text-white/30">FFK WARS / TEAM DIVISION</div>
          </div>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.35em] text-white/35">The contenders</p>
              <h1 className="mt-3 font-display text-5xl font-bold uppercase leading-[.9] tracking-tight sm:text-7xl">ALL <span className="text-gradient">TEAMS.</span></h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">
                Every squad. Every point. One battlefield. Track team standings and tournament performance as the action unfolds.
              </p>
              {tournament && <p className="mt-5 inline-flex max-w-full items-center gap-2 rounded-lg border border-red-500/25 bg-red-500/[.07] px-3 py-2 text-xs font-black uppercase tracking-[.16em] shadow-[0_0_24px_rgba(239,48,56,.08)]"><span className="text-gradient">{tournament.name}</span> <span className="mx-2 text-red-400">/</span> <span className="text-white/55">{tournament.status}</span></p>}
            </div>
            <div className="grid min-w-[250px] grid-cols-2 gap-2 sm:gap-3">
              <div className="glass rounded-xl p-4"><div className="font-display text-3xl font-bold">{teams.length}</div><div className="mt-1 text-[9px] font-bold uppercase tracking-[.16em] text-white/35">Squads entered</div></div>
              <div className="glass rounded-xl p-4"><div className="font-display text-3xl font-bold">{playedMatches}<span className="text-white/25">/{matches.length}</span></div><div className="mt-1 text-[9px] font-bold uppercase tracking-[.16em] text-white/35">Matches played</div></div>
            </div>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            <div className="glass rounded-xl p-4 sm:p-5"><div className="text-[10px] font-bold uppercase tracking-[.2em] text-white/35">Total team points</div><div className="mt-2 font-display text-3xl font-bold">{totalPoints.toLocaleString("en-IN")} <span className="text-sm font-semibold text-white/30">PTS</span></div></div>
            <div className="glass rounded-xl p-4 sm:p-5"><div className="text-[10px] font-bold uppercase tracking-[.2em] text-white/35">Total eliminations</div><div className="mt-2 font-display text-3xl font-bold">{totalKills.toLocaleString("en-IN")}</div></div>
            <div className="glass rounded-xl p-4 sm:p-5"><div className="text-[10px] font-bold uppercase tracking-[.2em] text-white/35">Top team</div><div className="mt-2 truncate font-display text-xl font-bold uppercase">{leaderboard[0]?.team_name ?? "Awaiting teams"}</div></div>
          </div>
        </div>

        <div className="relative mt-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-[10px] font-bold uppercase tracking-[.25em] text-red-300">Squad standings</p><h2 className="mt-2 font-display text-2xl font-bold uppercase sm:text-3xl">The leaderboard</h2></div>
            <span className="text-[10px] font-bold uppercase tracking-[.16em] text-white/30">Ranked by tournament points</span>
          </div>

          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block w-full sm:max-w-sm">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35">⌕</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search team name or tag..." className="w-full rounded-xl border border-white/10 bg-white/[0.035] py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/30" />
            </label>
            <div className="flex flex-wrap gap-2">
              {(["points", "kills", "matches"] as const).map((key) => (
                <button key={key} onClick={() => setSortBy(key)} className={`rounded-lg border px-3 py-2 text-[10px] font-bold uppercase tracking-[.14em] ${sortBy === key ? "border-red-400/40 bg-red-500/10 text-red-200" : "border-white/10 bg-white/[.025] text-white/45 hover:text-white"}`}>
                  {key === "points" ? "Points" : key === "kills" ? "Eliminations" : "Matches"}
                </button>
              ))}
            </div>
          </div>

          {loading ? <div className="glass rounded-2xl p-12 text-center text-sm text-white/40">Loading team standings...</div> : rankedTeams.length === 0 ? (
            <div className="glass rounded-2xl border-dashed p-12 text-center"><div className="font-display text-xl font-bold uppercase">{search ? "No matching teams" : "The arena is waiting"}</div><p className="mt-2 text-sm text-white/40">{search ? "Try another team name or code." : "No teams have been added to this tournament yet."}</p></div>
          ) : (
            <div className="space-y-2">
              {rankedTeams.map((team, index) => {
                const originalRank = leaderboard.findIndex((item) => item.team_id === team.team_id) + 1;
                return (
                  <article key={team.team_id} className={`glass group relative overflow-hidden rounded-xl p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-400/25 sm:p-4 ${originalRank === 1 ? "border-amber-300/20" : ""}`}>
                    {originalRank === 1 && <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-200 to-red-500" />}
                    <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                      <div className={`w-8 shrink-0 text-center font-display text-xl font-bold ${originalRank === 1 ? "text-amber-300" : originalRank === 2 ? "text-slate-200" : originalRank === 3 ? "text-orange-300" : "text-white/30"}`}>{String(originalRank).padStart(2, "0")}</div>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[.045] sm:h-14 sm:w-14">
                        {team.logo_url ? <Image src={team.logo_url} alt={team.team_name} width={56} height={56} className="h-full w-full object-cover" /> : <span className="font-display text-sm font-bold text-white/65">{team.team_code.slice(0, 3).toUpperCase()}</span>}
                      </div>
                      <div className="min-w-0 flex-1"><h3 className="truncate font-display text-base font-bold uppercase sm:text-lg">{team.team_name}</h3><p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[.16em] text-white/35">{team.team_code}</p></div>
                      <div className="grid min-w-full grid-cols-3 gap-2 border-t border-white/[.07] pt-3 sm:min-w-0 sm:w-[330px] sm:border-0 sm:pt-0">
                        <div className="text-center sm:text-right"><div className="font-display text-lg font-bold">{team.kills}</div><div className="text-[9px] font-bold uppercase tracking-wider text-white/30">Kills</div></div>
                        <div className="text-center sm:text-right"><div className="font-display text-lg font-bold">{team.matches_played}</div><div className="text-[9px] font-bold uppercase tracking-wider text-white/30">Matches</div></div>
                        <div className="text-center sm:text-right"><div className="font-display text-xl font-bold text-gradient">{team.total_points}</div><div className="text-[9px] font-bold uppercase tracking-wider text-white/30">Points</div></div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          <p className="mt-4 text-center text-[9px] font-semibold uppercase tracking-[.18em] text-white/25">Standings update automatically with tournament results</p>
        </div>
      </section>
    </main>
  );
}
