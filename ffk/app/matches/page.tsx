"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavBar } from "@/components/NavBar";
import { useCurrentTournamentId } from "@/lib/hooks/useCurrentTournamentId";
import { useLiveTournament } from "@/lib/hooks/useLiveTournament";

const statusStyle: Record<string, string> = {
  upcoming: "border-white/10 bg-white/[.035] text-white/45",
  live: "border-red-400/35 bg-red-500/10 text-red-300 shadow-[0_0_18px_rgba(239,48,56,.10)]",
  completed: "border-white/10 bg-white/[.035] text-white/55"
};

export default function MatchesPage() {
  const { id } = useCurrentTournamentId();
  const { tournament, matches, results, teams } = useLiveTournament(id);
  const [openMatch, setOpenMatch] = useState<string | null>(null);
  const teamName = (teamId: string) => teams.find((t) => t.id === teamId)?.team_name ?? "Unknown team";
  const completed = matches.filter((m) => m.status === "completed").length;
  const live = matches.filter((m) => m.status === "live").length;
  const totalKills = results.reduce((sum, result) => sum + result.kills, 0);
  const totalPoints = results.reduce((sum, result) => sum + result.total_points, 0);

  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <motion.header initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: [.2,.7,.2,1] }} className="relative mb-8 overflow-hidden rounded-3xl border border-red-500/15 bg-[#0b0b10] p-6 shadow-[0_22px_70px_rgba(0,0,0,.28)] sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full bg-red-600/15 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-56 w-56 rounded-full bg-red-900/15 blur-[85px]" />
          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/[.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.2em] text-red-300"><span className="h-1.5 w-1.5 rounded-full bg-red-400 shadow-[0_0_10px_#ef3038]" /> FFK WARS / Match centre</div>
              <p className="text-[10px] font-bold uppercase tracking-[.28em] text-white/35">Every round. Every result. Every point.</p>
              <h1 className="mt-2 font-display text-4xl font-black uppercase tracking-tight sm:text-5xl">Match <span className="text-gradient">Arena.</span></h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/50">{tournament?.name ?? "Tournament match results and standings"} — explore each match to see team placements, eliminations and points earned.</p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:min-w-[270px]">
              {[{label:"Total matches",value:matches.length},{label:"Completed",value:completed},{label:"Total eliminations",value:totalKills},{label:"Points awarded",value:totalPoints}].map((stat,index)=><motion.div key={stat.label} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.12+index*.07}} className="rounded-xl border border-white/[.07] bg-black/35 p-3"><div className="font-display text-2xl font-black text-white">{stat.value}</div><div className="mt-1 text-[9px] font-bold uppercase tracking-[.13em] text-white/35">{stat.label}</div></motion.div>)}
            </div>
          </div>
          {live > 0 && <div className="relative mt-6 inline-flex items-center gap-2 rounded-lg border border-red-400/25 bg-red-500/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-red-300"><span className="h-2 w-2 animate-pulse rounded-full bg-red-400" /> {live} match{live === 1 ? "" : "es"} live now</div>}
        </motion.header>

        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-red-300">Tournament rounds</p><h2 className="mt-1 font-display text-xl font-black uppercase sm:text-2xl">Match results</h2></div>
          <p className="text-[10px] font-semibold uppercase tracking-[.15em] text-white/30">Select a match to expand its scoreboard</p>
        </div>

        {matches.length === 0 ? (
          <div className="glass rounded-2xl px-6 py-16 text-center"><div className="text-3xl">🏁</div><h3 className="mt-3 font-display text-lg font-bold">No matches yet</h3><p className="mt-1 text-sm text-white/40">Tournament matches will appear here once they are created.</p></div>
        ) : (
          <div className="space-y-3">
            {matches.map((m,index) => {
              const mResults = results.filter((r) => r.match_id === m.id).sort((a,b) => (a.placement ?? 99) - (b.placement ?? 99));
              const isOpen = openMatch === m.id;
              const kills = mResults.reduce((sum,r)=>sum+r.kills,0);
              const points = mResults.reduce((sum,r)=>sum+r.total_points,0);
              return (
                <motion.section key={m.id} layout initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:Math.min(index*.045,.35),type:"spring",stiffness:180,damping:22}} className={`group relative overflow-hidden rounded-2xl border bg-[#0d0d12]/95 transition-colors duration-300 ${isOpen ? "border-red-500/30 shadow-[0_16px_45px_rgba(239,48,56,.09)]" : "border-white/[.075] hover:border-red-500/20"}`}>
                  <div className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] ${m.status === "live" ? "bg-red-400 shadow-[0_0_16px_#ef3038]" : "bg-white/10"}`} />
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpenMatch(isOpen ? null : m.id)} className="relative flex w-full flex-col gap-4 px-4 py-4 text-left sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="flex min-w-0 items-center gap-4">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-display text-lg font-black ${isOpen ? "border-red-400/30 bg-red-500/10 text-red-300" : "border-white/10 bg-white/[.035] text-white/65"}`}>{String(m.match_number).padStart(2,"0")}</div>
                      <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="font-display text-base font-black uppercase tracking-wide">Match {m.match_number}</h3><span className={`rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[.12em] ${statusStyle[m.status] ?? statusStyle.upcoming}`}>{m.status}</span></div><p className="mt-1 text-xs font-semibold uppercase tracking-[.13em] text-white/35">{m.map ?? "Map to be announced"}</p></div>
                    </div>
                    <div className="flex items-center justify-between gap-5 pl-16 sm:justify-end sm:pl-0">
                      <div className="flex gap-5 text-right"><div><div className="font-display text-lg font-black text-white/85">{mResults.length}</div><div className="text-[8px] font-bold uppercase tracking-wider text-white/30">Teams</div></div><div><div className="font-display text-lg font-black text-white/85">{kills}</div><div className="text-[8px] font-bold uppercase tracking-wider text-white/30">Kills</div></div><div><div className="font-display text-lg font-black text-red-300">{points}</div><div className="text-[8px] font-bold uppercase tracking-wider text-white/30">Points</div></div></div>
                      <motion.span animate={{rotate:isOpen?180:0}} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[.035] text-sm text-white/55">⌄</motion.span>
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && <motion.div key="scoreboard" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.32,ease:[.22,1,.36,1]}} className="overflow-hidden">
                      <div className="border-t border-white/[.07] bg-black/25 px-3 py-4 sm:px-6 sm:py-5">
                        {mResults.length === 0 ? <div className="rounded-xl border border-dashed border-white/10 px-4 py-9 text-center"><p className="font-display font-bold text-white/65">Scoreboard awaiting results</p><p className="mt-1 text-xs text-white/35">Results will appear here when the match is scored.</p></div> : (
                          <div className="overflow-x-auto rounded-xl border border-white/[.07]">
                            <table className="w-full min-w-[560px] text-left text-sm">
                              <thead className="bg-white/[.035] text-[9px] font-bold uppercase tracking-[.16em] text-white/35"><tr><th className="px-3 py-3 sm:px-4">Rank</th><th className="px-3 py-3 sm:px-4">Team</th><th className="px-3 py-3 text-center sm:px-4">Placement</th><th className="px-3 py-3 text-center sm:px-4">Eliminations</th><th className="px-3 py-3 text-center sm:px-4">Points</th></tr></thead>
                              <tbody>{mResults.map((r,i)=><motion.tr key={r.id} initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}} transition={{delay:i*.025}} className={`border-t border-white/[.055] transition-colors hover:bg-red-500/[.045] ${i===0?"bg-red-500/[.055]":""}`}><td className="px-3 py-3 font-display font-black text-red-300 sm:px-4">#{i+1}</td><td className="px-3 py-3 font-semibold text-white/85 sm:px-4">{teamName(r.team_id)}</td><td className="px-3 py-3 text-center text-white/65 sm:px-4">{r.placement ?? "—"}</td><td className="px-3 py-3 text-center text-white/65 sm:px-4">{r.kills}</td><td className="px-3 py-3 text-center font-display font-black text-white sm:px-4">{r.total_points}</td></motion.tr>)}</tbody>
                            </table>
                          </div>
                        )}
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[9px] font-bold uppercase tracking-[.16em] text-white/25"><span>FFK WARS / Official match scoreboard</span><span>{mResults.length} team results recorded</span></div>
                      </div>
                    </motion.div>}
                  </AnimatePresence>
                </motion.section>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
