import Link from "next/link";

const links = [
  { href: "/live", label: "Live" },
  { href: "/live", label: "Leaderboard" },
  { href: "/teams", label: "Teams" },
  { href: "/matches", label: "Matches" },
  { href: "/history", label: "History" },
];

export function NavBar() {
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
          {links.map((item) => (
            <Link key={item.href} href={item.href} className={`whitespace-nowrap rounded-lg px-3 py-2.5 hover:bg-red-500/[0.10] hover:text-white ${item.label === "Leaderboard" ? "border border-red-500/20 bg-red-500/[0.06] text-red-200 shadow-[0_0_18px_rgba(239,48,56,.08)]" : ""}`}>
              {item.label === "Live" && <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-red-500 align-middle shadow-[0_0_10px_rgba(239,68,68,.9)]" />}
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
