const LINKS = [
  { href: "#demo", label: "Live demo" },
  { href: "#architecture", label: "Architecture" },
  { href: "#hardware", label: "Hardware" },
  { href: "#engineering", label: "Engineering" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/80 backdrop-blur">
      <nav className="container-page flex h-14 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-bold text-white">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-ok opacity-75 animate-pulse-ring" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ok" />
          </span>
          Alerta
        </a>

        <ul className="hidden items-center gap-6 text-sm text-slate-400 sm:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://github.com/sahinmeric"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:text-white"
        >
          By Sahin Meric
        </a>
      </nav>
    </header>
  );
}
