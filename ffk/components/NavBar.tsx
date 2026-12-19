"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/live", label: "Live", active: false },
  { href: "/live", label: "Leaderboard", active: true },
  { href: "/teams", label: "Teams" },
  { href: "/matches", label: "Matches" },
  { href: "/history", label: "History" },
];

export function NavBar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#07080c]/80 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-red-400/30 bg-gradient-to-br from-red-500/25 to-red-950 font-display text-xl font-bold text-white shadow-[0_0_25px_rgba(239,68,68,.14)]">
            F<span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-red-500 blur-[2px]" />
          </span>
          <span className="font-display text-xl font-bold tracking-[.12em] text-white sm:text-2xl">FFK <span className="text-gradient">WARS</span></span>
        </Link>
        <nav className="flex items-center gap-0.5 overflow-x-auto text-xs font-bold uppercase tracking-[.12em] text-white/55 sm:gap-2 sm:text-sm">
          {links.map((item) => {
            const isActive = item.active === false ? false : pathname === item.href || pathname.startsWith(item.href + "/");
            return (
            <Link key={item.label} href={item.href} aria-current={isActive ? "page" : undefined} className={`whitespace-nowrap rounded-lg border px-3 py-2.5 transition-all duration-300 hover:border-red-500/20 hover:bg-red-500/[0.10] hover:text-white ${isActive ? "border-red-500/35 bg-red-500/[0.12] text-red-200 shadow-[0_0_22px_rgba(239,48,56,.16)]" : "border-transparent text-white/55"}`}>
              {item.label === "Live" && <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-red-500 align-middle shadow-[0_0_10px_rgba(239,68,68,.9)]" />}
              {item.label}
            </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
