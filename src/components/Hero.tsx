const STATS = [
  { value: "3", label: "layers built", sub: "sensor · firmware · cloud" },
  { value: "278", label: "backend tests", sub: "green on every push" },
  { value: "17", label: "architecture ADRs", sub: "decisions, written down" },
  { value: "10.7k", label: "lines shipped", sub: "Python + C++" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-page py-20 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow animate-fade-up">Engineering case study</p>

          <h1 className="mt-4 text-pretty text-4xl font-extrabold leading-[1.1] tracking-tight text-white animate-fade-up sm:text-6xl">
            A door opens at 3 a.m.
            <br />
            <span className="bg-gradient-to-r from-signal via-signal-soft to-alert-soft bg-clip-text text-transparent">
              Someone has to know.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-400 animate-fade-up">
            <strong className="font-semibold text-slate-200">Alerta</strong> is a
            residential door-security system for apartment buildings in Colombia
            — built from the radio up. A Zigbee contact sensor talks to firmware
            I wrote, running on a coordinator I flashed, reporting to a
            multi-tenant backend I designed, which reaches the resident on
            Telegram before they're fully awake.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-500">
            Not a tutorial project. Real hardware, real radios, real failure
            modes — including the ones that took weeks to understand.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#demo"
              className="group rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
            >
              Try the alert flow
              <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <a
              href="#architecture"
              className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-white/30 hover:text-white"
            >
              See the architecture
            </a>
          </div>
        </div>

        <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-ink-900/90 px-4 py-5 text-center">
              <dt className="text-2xl font-bold text-white">{s.value}</dt>
              <dd className="mt-1 text-xs font-medium text-slate-300">
                {s.label}
              </dd>
              <dd className="mt-0.5 text-[11px] text-slate-500">{s.sub}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
