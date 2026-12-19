"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { NavBar } from "@/components/NavBar";
import { LiveBadge } from "@/components/LiveBadge";
import { useCurrentTournamentId } from "@/lib/hooks/useCurrentTournamentId";
import { useLiveTournament } from "@/lib/hooks/useLiveTournament";

function UsersIcon({ size = 17 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}
function SwordsIcon({ size = 17 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14.5 17.5 3 3L21 17l-3-3M3 3l7.5 7.5M14 4l6-1-1 6-7.5 7.5-3-3L16 6"/><path d="m5 14-2 2 5 5 2-2"/></svg>;
}
function CrosshairIcon({ size = 17 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M22 12h-3M12 22v-3M2 12h3"/></svg>;
}

export default function HomePage() {
  const [showIntro, setShowIntro] = useState(true);
  const introCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (introCloseTimer.current) clearTimeout(introCloseTimer.current);
    };
  }, []);

  const handleIntroEnded = () => {
    if (introCloseTimer.current) clearTimeout(introCloseTimer.current);
    introCloseTimer.current = setTimeout(() => setShowIntro(false), 2000);
  };

  const skipIntro = () => {
    if (introCloseTimer.current) clearTimeout(introCloseTimer.current);
    setShowIntro(false);
  };

  const { id, loading } = useCurrentTournamentId();
  const { tournament, teams, matches, leaderboard, status } = useLiveTournament(id);
  const leader = leaderboard[0];
  const totalKills = leaderboard.reduce((sum, row) => sum + row.kills, 0);
  const completedMatches = matches.filter((match) => match.status === "completed").length;
  const topTeams = leaderboard.slice(0, 3);

  return (
    <main className="min-h-screen overflow-hidden">
      {showIntro && (
        <div className="fixed inset-0 z-[9999] bg-black">
          <div className="absolute inset-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-black">
            <video
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={handleIntroEnded}
              onError={skipIntro}
              className="h-full w-full object-contain"
            >
              <source src="/ffk-intro.mp4" type="video/mp4" />
            </video>
          </div>
          <button onClick={skipIntro} className="absolute bottom-6 right-6 z-10 rounded-full border border-white/20 bg-black/60 px-5 py-2.5 text-xs font-bold tracking-[.18em] text-white/80 backdrop-blur-xl hover:border-red-400/60 hover:text-white">
            SKIP INTRO ↗
          </button>
        </div>
      )}

      <NavBar />

      <section className="relative isolate mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="pointer-events-none absolute -left-44 top-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-red-600/10 blur-[130px]" />
        <div className="pointer-events-none absolute -right-36 top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-orange-500/[0.08] blur-[120px]" />

        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_.88fr]">
          <div className="ffk-animate-in">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-red-500/25 bg-red-500/[0.07] px-4 py-2 text-[10px] font-bold tracking-[.24em] text-red-300 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-red-400 shadow-[0_0_14px_rgba(248,70,70,.95)]" />
              THE BATTLEFIELD IS LIVE
            </div>

            <p className="mb-2 font-display text-sm font-bold uppercase tracking-[.42em] text-white/45">Welcome to the arena</p>
            <h1 className="font-display text-6xl font-bold uppercase leading-[.84] tracking-tight sm:text-8xl lg:text-[7.4rem]">
              FFK <span className="block text-gradient">WARS<span className="text-white">.</span></span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/55 sm:text-lg">
              Where teams fight for glory. Follow every match, every elimination and every point as the leaderboard shifts in real time.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/live" className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-red-600 to-red-500 px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-[0_12px_35px_rgba(220,38,38,.24)] hover:shadow-[0_14px_42px_rgba(220,38,38,.4)]">
                VIEW LIVE TABLE <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link href="/teams" className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.035] px-6 py-3.5 text-sm font-bold tracking-wide text-white/80 hover:border-white/30 hover:bg-white/[0.07]">
                EXPLORE TEAMS
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[0.09] pt-6 text-[10px] font-bold uppercase tracking-[.2em] text-white/35">
              <span>TEAM FIRST</span><span className="h-1 w-1 rounded-full bg-red-500" />
              <span>LIVE SCORING</span><span className="h-1 w-1 rounded-full bg-red-500" />
              <span>NO SECOND PLACE MINDSET</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-red-600/20 via-transparent to-orange-400/10 blur-2xl" />
            <div className="glass relative overflow-hidden rounded-[1.7rem] border border-white/[0.12]">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.055),transparent_42%,rgba(239,68,68,.06))]" />
              <div className="relative flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/15 font-display text-lg font-bold text-red-300">F</span>
                  <div><div className="font-display text-sm font-bold tracking-[.16em]">TOURNAMENT CONTROL</div><div className="text-[10px] uppercase tracking-[.16em] text-white/35">FFK WARS NETWORK</div></div>
                </div>
                {tournament?.status === "live" ? <LiveBadge status={status} /> : <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold tracking-widest text-white/45">{tournament?.status?.toUpperCase() ?? "STANDBY"}</span>}
              </div>

              <div className="relative px-5 py-7 sm:px-7 sm:py-9">
                <div className="text-[10px] font-bold uppercase tracking-[.25em] text-red-300/80">Current operation</div>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">{tournament?.name ?? "Next battle awaits"}</h2>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/45">
                  <span>{tournament ? new Date(tournament.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "Tournament schedule"}</span>
                  {tournament?.status === "live" && <><span className="text-white/20">/</span><span>Match {tournament.current_match} of {tournament.total_matches}</span></>}
                </div>

                <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { label: "Registered teams", value: teams.length.toString(), icon: UsersIcon },
                    { label: "Matches done", value: completedMatches.toString(), icon: SwordsIcon },
                    { label: "Total eliminations", value: totalKills.toLocaleString("en-IN"), icon: CrosshairIcon },
                  ].map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.48, delay: 0.12 + index * 0.09, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{ y: -5, scale: 1.025, transition: { duration: 0.22 } }}
                        className="group relative isolate overflow-hidden ffk-card rounded-xl border border-red-500/[0.16] bg-[linear-gradient(145deg,rgba(38,17,20,.78),rgba(12,12,16,.94)_65%)] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,.045)] transition-colors duration-300 hover:border-red-400/40 hover:shadow-[0_14px_35px_rgba(0,0,0,.32),0_0_24px_rgba(220,38,38,.09)] sm:p-4"
                      >
                        <div className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-red-500/[0.10] blur-2xl transition-all duration-500 group-hover:bg-red-500/[0.22] group-hover:scale-150" />
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-400/45 to-transparent opacity-70" />
                        <div className="relative flex items-center gap-1">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-400/20 bg-red-500/[0.10] text-red-300 transition-all duration-300 group-hover:border-red-300/40 group-hover:bg-red-500/[0.18] group-hover:shadow-[0_0_18px_rgba(239,68,68,.18)] sm:h-9 sm:w-9">
                            <Icon size={17} />
                          </div>
                        </div>
                        <div className="relative mt-3 font-display text-2xl font-bold tracking-tight text-white sm:mt-4 sm:text-3xl">{item.value}</div>
                        <div className="relative mt-1.5 text-[9px] font-bold uppercase leading-4 tracking-[.1em] text-white/45 sm:text-[10px] sm:tracking-[.12em]">{item.label}</div>
                        <div className="relative mt-3 h-[2px] overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.75, delay: 0.28 + index * 0.1, ease: "easeOut" }}
                            className="h-full origin-left rounded-full bg-gradient-to-r from-red-700 via-red-400 to-rose-200"
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-7 border-t border-white/[0.08] pt-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[.2em] text-white/45">Current standings</span>
                    <Link href="/live" className="text-[10px] font-bold uppercase tracking-widest text-red-300 hover:text-white">Full leaderboard ↗</Link>
                  </div>
                  {loading ? <div className="py-8 text-center text-sm text-white/35">Loading tournament data...</div> : topTeams.length ? (
                    <div className="space-y-2">
                      {topTeams.map((team, index) => (
                        <div key={team.team_id} className={`flex items-center gap-3 rounded-xl border px-3 py-3 ${index === 0 ? "border-red-400/25 bg-red-500/[0.07]" : "border-white/[0.06] bg-white/[0.02]"}`}>
                          <span className={`w-6 font-display text-lg font-bold ${index === 0 ? "text-amber-300" : "text-white/35"}`}>{String(index + 1).padStart(2, "0")}</span>
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.05]">
                            {team.logo_url ? <Image src={team.logo_url} alt={team.team_name} width={36} height={36} className="h-full w-full object-cover" /> : <span className="font-display text-xs font-bold text-white/65">{team.team_code.slice(0, 3).toUpperCase()}</span>}
                          </div>
                          <div className="min-w-0 flex-1"><div className="truncate text-sm font-bold">{team.team_name}</div><div className="text-[10px] uppercase tracking-wider text-white/35">{team.team_code}</div></div>
                          <div className="text-right"><div className="font-display text-xl font-bold text-white">{team.total_points}</div><div className="text-[9px] uppercase tracking-widest text-white/35">points</div></div>
                        </div>
                      ))}
                    </div>
                  ) : <div className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-white/40">No team standings yet. The arena is getting ready.</div>}
                </div>
              </div>
              <div className="relative flex items-center justify-between border-t border-white/[0.08] bg-black/20 px-5 py-3 text-[9px] font-bold uppercase tracking-[.2em] text-white/30 sm:px-7">
                <span>FFK WARS // ESTABLISH DOMINANCE</span><span>01 — 03</span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 -z-10 h-24 w-24 border-b border-l border-red-500/40" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-[10px] font-bold uppercase tracking-[.28em] text-red-300">The contenders</p><h2 className="mt-2 font-display text-3xl font-bold uppercase sm:text-4xl">Top teams <span className="text-white/35">in the arena</span></h2></div>
          <Link href="/teams" className="text-xs font-bold uppercase tracking-widest text-white/55 hover:text-red-300">All teams ↗</Link>
        </div>
        {topTeams.length ? (
          <div className="grid gap-3 md:grid-cols-3">
            {topTeams.map((team, index) => (
              <div key={team.team_id} className={`glass group relative overflow-hidden rounded-2xl p-5 ${index === 0 ? "border-amber-300/20" : ""}`}>
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-red-500/[0.07] blur-2xl transition group-hover:bg-red-500/[0.15]" />
                <div className="relative flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.045]">
                    {team.logo_url ? <Image src={team.logo_url} alt={team.team_name} width={56} height={56} className="h-full w-full object-cover" /> : <span className="font-display text-lg font-bold text-white/60">{team.team_code.slice(0, 3).toUpperCase()}</span>}
                  </div>
                  <div className="min-w-0 flex-1"><div className="text-[9px] font-bold uppercase tracking-[.2em] text-white/35">Rank #{index + 1}</div><div className="truncate font-display text-xl font-bold uppercase">{team.team_name}</div><div className="text-xs text-white/40">{team.kills} kills · {team.matches_played} matches</div></div>
                  <div className="font-display text-2xl font-bold text-gradient">{team.total_points}</div>
                </div>
              </div>
            ))}
          </div>
        ) : <div className="glass rounded-2xl p-8 text-center text-sm text-white/40">Teams will be featured here once a tournament is created.</div>}
      </section>

      <footer className="border-t border-white/[0.07] bg-black/25">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 text-[10px] font-semibold uppercase tracking-[.18em] text-white/30 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} FFK WARS. All battles. One legacy.</span>
          <div className="flex gap-5"><Link href="/matches" className="hover:text-white/70">Matches</Link><Link href="/history" className="hover:text-white/70">Archives</Link><Link href="/admin/login" className="hover:text-white/70">Admin</Link></div>
        </div>
      </footer>
    </main>
  );
}
