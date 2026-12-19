"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LeaderboardRow, Match, MatchResult } from "@/lib/types";

const medal = (rank: number) => (rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : null);

export function LeaderboardTable({ rows, compact = false, matches = [], results = [] }: { rows: LeaderboardRow[]; compact?: boolean; matches?: Match[]; results?: MatchResult[] }) {
  const [selected, setSelected] = useState<LeaderboardRow | null>(null);
  const teamResults = selected ? results.filter((result) => result.team_id === selected.team_id).sort((a, b) => {
    const am = matches.find((match) => match.id === a.match_id)?.match_number ?? 0;
    const bm = matches.find((match) => match.id === b.match_id)?.match_number ?? 0;
    return am - bm;
  }) : [];
  const close = () => setSelected(null);

  if (rows.length === 0) {
    return <div className="glass rounded-2xl border border-white/[0.07] px-6 py-12 text-center"><div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05] text-xl">🏆</div><p className="font-display font-semibold text-white/75">No teams yet</p><p className="mt-1 text-sm text-white/40">Teams will appear here once they are added.</p></div>;
  }

  return (
    <>
      <div className="mb-3 flex items-center justify-end gap-2 text-[10px] font-semibold uppercase tracking-[.14em] text-white/35"><span className="h-1.5 w-1.5 rounded-full bg-red-400 shadow-[0_0_9px_#ef3038]" /> Select any team to view its breakdown</div>
      <div className="hidden overflow-x-auto rounded-2xl border border-white/[0.08] bg-black/20 shadow-[0_20px_60px_rgba(0,0,0,.2)] sm:block">
        <table className="w-full text-left">
          <thead className="bg-white/[0.035] text-[11px] uppercase tracking-[0.14em] text-white/45"><tr><th className="px-4 py-4">Rank</th><th className="px-4 py-4">Team</th><th className="px-4 py-4 text-center">Matches</th><th className="px-4 py-4 text-center">Kills</th><th className="px-4 py-4 text-center">Placement Pts</th><th className="px-4 py-4 text-center">Kill Pts</th><th className="px-4 py-4 text-center">Total</th></tr></thead>
          <tbody>
            {rows.map((r, i) => <motion.tr key={r.team_id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.006, x: 3 }} transition={{ type: "spring", stiffness: 190, damping: 22, mass: 0.8 }} role="button" tabIndex={0} aria-label={`View ${r.team_name} team statistics`} onClick={() => setSelected(r)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelected(r); } }} className={`cursor-pointer border-t border-white/[0.06] outline-none transition hover:brightness-125 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-400 ${i < 4 ? `ffk-rank-${i + 1}` : "hover:bg-white/[.035]"}`}>
              <td className="px-4 py-4 font-display text-lg font-bold">{medal(i + 1) ?? `#${i + 1}`}</td>
              <td className="px-4 py-4"><div className="font-display font-bold tracking-wide">{r.team_name}</div><div className="mt-0.5 text-xs text-white/35">{r.team_code}</div></td>
              <td className="px-4 py-4 text-center text-white/65">{r.matches_played}</td><td className="px-4 py-4 text-center text-white/65">{r.kills}</td><td className="px-4 py-4 text-center text-white/65">{r.placement_points}</td><td className="px-4 py-4 text-center text-white/65">{r.kill_points}</td><td className="px-4 py-4 text-center"><span className="font-display text-2xl font-bold text-gradient">{r.total_points}</span></td>
            </motion.tr>)}
          </tbody>
        </table>
      </div>

      <div className="space-y-2.5 sm:hidden">
        {rows.map((r, i) => <motion.button type="button" key={r.team_id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.012, x: 3 }} transition={{ type: "spring", stiffness: 190, damping: 22, mass: 0.8 }} onClick={() => setSelected(r)} whileTap={{ scale: .975 }} className={`glass flex w-full items-center justify-between gap-3 rounded-2xl p-4 text-left ${i < 4 ? `ffk-rank-${i + 1}` : ""}`}>
          <div className="min-w-0"><div className="truncate font-display text-lg font-bold">{medal(i + 1) ?? `#${i + 1}`} {r.team_name}</div><div className="mt-1 text-xs text-white/45">Kills: {r.kills} · Placement: {r.placement_points} · Matches: {r.matches_played}</div><div className="mt-2 text-[9px] font-bold uppercase tracking-widest text-red-300/70">Tap for team breakdown ↗</div></div>
          <div className="shrink-0 text-right"><div className="text-[10px] uppercase tracking-wider text-white/35">Points</div><div className="font-display text-2xl font-bold text-gradient">{r.total_points}</div></div>
        </motion.button>)}
      </div>

      <AnimatePresence>
        {selected && <motion.div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-md sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
          <motion.section role="dialog" aria-modal="true" aria-labelledby="team-detail-title" initial={{ opacity: 0, y: 28, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .97 }} transition={{ type: "spring", stiffness: 260, damping: 25 }} className="ffk-card relative my-auto flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-red-400/20 bg-[#0c0d12] shadow-[0_30px_100px_rgba(0,0,0,.7),0_0_55px_rgba(239,48,56,.10)]">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-red-500/15 blur-[75px]" />
            <div className="pointer-events-none absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-slate-300/[.07] blur-[70px]" />
            <div className="relative shrink-0 border-b border-white/[.08] p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[.05]">{selected.logo_url ? <Image src={selected.logo_url} alt={selected.team_name} width={64} height={64} className="h-full w-full object-cover" /> : <span className="font-display text-lg font-black text-white/70">{selected.team_code.slice(0,3).toUpperCase()}</span>}</div>
                  <div className="min-w-0"><div className="text-[9px] font-bold uppercase tracking-[.25em] text-red-300">Team performance dossier</div><h2 id="team-detail-title" className="mt-1 truncate font-display text-2xl font-black uppercase sm:text-3xl">{selected.team_name}</h2><p className="mt-1 text-xs font-semibold tracking-widest text-white/35">{selected.team_code}</p></div>
                </div>
                <button type="button" onClick={close} aria-label="Close team details" className="rounded-xl border border-white/10 bg-white/[.04] px-3 py-2 text-white/65 hover:border-red-400/40 hover:text-white">✕</button>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[{label:"Overall points",value:selected.total_points},{label:"Eliminations",value:selected.kills},{label:"Kill points",value:selected.kill_points},{label:"Matches played",value:selected.matches_played}].map((stat,index)=><motion.div key={stat.label} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:index*.06}} className="ffk-card ffk-detail-stat rounded-xl border border-white/[.07] bg-white/[.035] p-2.5"><div className="font-display text-2xl font-black text-white">{stat.value}</div><div className="mt-1 text-[9px] font-bold uppercase tracking-[.13em] text-white/35">{stat.label}</div></motion.div>)}
              </div>
            </div>
            <div className="relative min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between"><div><div className="text-[9px] font-bold uppercase tracking-[.25em] text-red-300">Match-by-match</div><h3 className="mt-1 font-display text-lg font-bold uppercase">Performance breakdown</h3></div><span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold text-white/40">{teamResults.length} results</span></div>
              {teamResults.length ? <div className="space-y-2">{teamResults.map((result,index)=>{const match=matches.find((item)=>item.id===result.match_id);return <motion.div key={result.id} initial={{opacity:0,x:12}} animate={{opacity:1,x:0}} transition={{delay:index*.045}} className="ffk-card rounded-xl border border-white/[.07] bg-white/[.025] p-3 sm:p-4"><div className="mb-3 flex items-center justify-between"><span className="font-display font-bold uppercase">Match {match?.match_number ?? index+1}</span><span className="font-display text-lg font-black text-gradient">{result.total_points} PTS</span></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><div><div className="text-[9px] uppercase tracking-wider text-white/35">Placement</div><div className="mt-1 font-bold">{result.placement ? `#${result.placement}` : "—"}</div></div><div><div className="text-[9px] uppercase tracking-wider text-white/35">Eliminations</div><div className="mt-1 font-bold">{result.kills}</div></div><div><div className="text-[9px] uppercase tracking-wider text-white/35">Placement pts</div><div className="mt-1 font-bold">{result.placement_points}</div></div><div><div className="text-[9px] uppercase tracking-wider text-white/35">Kill pts</div><div className="mt-1 font-bold">{result.kill_points}</div></div></div></motion.div>})}</div> : <div className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-white/40">No match results recorded for this team yet.</div>}
            </div>
            <div className="relative flex shrink-0 items-center justify-between border-t border-white/[.07] px-5 py-3 text-[9px] font-bold uppercase tracking-[.16em] text-white/25 sm:px-7"><span>FFK WARS / TEAM INTELLIGENCE</span><span>LIVE DATA</span></div>
          </motion.section>
        </motion.div>}
      </AnimatePresence>
    </>
  );
}
