const GROUPS = [
  {
    label: "Backend",
    tone: "text-violet-300",
    items: [
      "Python 3.10+",
      "FastAPI",
      "python-telegram-bot (async)",
      "SQLite (WAL)",
      "Jinja2 SSR",
      "asyncio",
      "unittest",
    ],
  },
  {
    label: "Firmware",
    tone: "text-signal-soft",
    items: [
      "C++",
      "PlatformIO",
      "Arduino / ESP32",
      "Z-Stack ZNP",
      "Zigbee IAS Zone",
      "mbedTLS",
      "NVS flash storage",
    ],
  },
  {
    label: "Hardware",
    tone: "text-amber-300",
    items: [
      "ESP32-WROOM",
      "TI CC2652P",
      "Sonoff Zigbee Bridge Pro",
      "SNZB-04P contact",
      "Zigbee PIR motion",
      "UART / serial bring-up",
    ],
  },
  {
    label: "Operations",
    tone: "text-ok-soft",
    items: [
      "Railway",
      "GitHub Actions CI",
      "TLS certificate pinning",
      "Idempotent event ingest",
      "Structured audit logging",
      "Rehearsed restore runbook",
    ],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="border-t border-white/5 py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Stack</p>
          <h2 className="h2 mt-3">What it's actually built with</h2>
          <p className="lede mt-4">
            Deliberately boring choices in the places where boring is a feature.
            SQLite instead of Postgres until real concurrent load justifies the
            move; server-rendered HTML instead of a second front-end framework.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((g) => (
            <div key={g.label} className="card p-5">
              <h3
                className={`text-xs font-bold uppercase tracking-wider ${g.tone}`}
              >
                {g.label}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {g.items.map((i) => (
                  <li key={i} className="text-sm text-slate-400">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
