const DECISIONS = [
  {
    id: "ADR-001",
    title: "The backend owns all business logic",
    body: "Alerting, escalation, scheduling and routing live in one place. The hub reports facts and nothing else. A logic bug is then a git push away from fixed, instead of a firmware re-flash across a fleet.",
  },
  {
    id: "ADR-006",
    title: "The sensor layer must stay replaceable",
    body: "The backend never learns whether a hub speaks Zigbee, Wi-Fi or LoRa — the hub normalises events first. Already proven twice: two completely different sensor stacks shipped against the same wire contract, with zero backend changes.",
  },
  {
    id: "ADR-005",
    title: "One hub per apartment",
    body: "Hubs are never shared. Tenancy is fixed at registration, so one misbehaving radio network can't spill into a neighbour's alerts — a privacy boundary enforced by topology, not by a WHERE clause.",
  },
  {
    id: "ADR-008",
    title: "A hardware abstraction layer in the firmware",
    body: "Application code speaks in DoorOpened and TamperDetected, never in ZNP frames. A simulator driver satisfies the same interface, so the whole backend can be exercised with no radio present — and swapping the coordinator chip touches one file.",
  },
];

export default function Architecture() {
  return (
    <section id="architecture" className="border-t border-white/5 py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Architecture</p>
          <h2 className="h2 mt-3">Four layers, one contract between each</h2>
          <p className="lede mt-4">
            The interesting design work wasn't in any single layer — it was in
            the boundaries. Each one is a frozen contract, which is what made it
            possible to replace an entire sensor stack mid-project without
            touching the backend.
          </p>
        </div>

        <div className="card mt-10 overflow-x-auto p-5 sm:p-7">
          <svg
            viewBox="0 0 920 250"
            className="min-w-[760px] w-full"
            role="img"
            aria-label="Architecture: Zigbee sensor to coordinator over Zigbee, coordinator to ESP32 host over UART, host to cloud backend over HTTPS with TLS, backend to resident and guard over the Telegram Bot API."
          >
            <defs>
              <linearGradient id="boxFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1d2434" />
                <stop offset="100%" stopColor="#141924" />
              </linearGradient>
              <marker
                id="arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
              </marker>
            </defs>

            {[
              { x: 10, label: "SNZB-04", sub: "Zigbee sensor", tone: "#f59e0b" },
              { x: 210, label: "CC2652P", sub: "Z-Stack coordinator", tone: "#38bdf8" },
              { x: 410, label: "ESP32", sub: "Alerta firmware", tone: "#38bdf8" },
              { x: 610, label: "Backend", sub: "FastAPI · multi-tenant", tone: "#a78bfa" },
              { x: 810, label: "Telegram", sub: "resident · guard", tone: "#10b981" },
            ].map((n) => (
              <g key={n.label}>
                <rect
                  x={n.x}
                  y={70}
                  width={100}
                  height={72}
                  rx={10}
                  fill="url(#boxFill)"
                  stroke={n.tone}
                  strokeOpacity="0.45"
                />
                <circle cx={n.x + 14} cy={88} r={3.5} fill={n.tone} />
                <text
                  x={n.x + 50}
                  y={106}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="14"
                  fontWeight="700"
                >
                  {n.label}
                </text>
                <text
                  x={n.x + 50}
                  y={124}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="10"
                >
                  {n.sub}
                </text>
              </g>
            ))}

            {[
              { x: 110, label: "Zigbee", sub: "IAS Zone" },
              { x: 310, label: "UART", sub: "ZNP" },
              { x: 510, label: "HTTPS", sub: "TLS pinned" },
              { x: 710, label: "Bot API", sub: "HTTPS" },
            ].map((c) => (
              <g key={c.label}>
                <line
                  x1={c.x + 4}
                  y1={106}
                  x2={c.x + 96}
                  y2={106}
                  stroke="#475569"
                  strokeWidth="1.5"
                  markerEnd="url(#arrow)"
                  strokeDasharray="6 6"
                  className="animate-dash"
                />
                <text
                  x={c.x + 50}
                  y={95}
                  textAnchor="middle"
                  fill="#cbd5e1"
                  fontSize="10"
                  fontWeight="600"
                >
                  {c.label}
                </text>
                <text
                  x={c.x + 50}
                  y={126}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                >
                  {c.sub}
                </text>
              </g>
            ))}

            {/* Ownership bands */}
            <g>
              <rect x={10} y={170} width={300} height={26} rx={6} fill="#f59e0b" fillOpacity="0.09" />
              <text x={160} y={187} textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">
                Off-the-shelf radio
              </text>

              <rect x={320} y={170} width={290} height={26} rx={6} fill="#38bdf8" fillOpacity="0.09" />
              <text x={465} y={187} textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="600">
                Firmware I wrote — C++ / PlatformIO
              </text>

              <rect x={620} y={170} width={290} height={26} rx={6} fill="#a78bfa" fillOpacity="0.09" />
              <text x={765} y={187} textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">
                Backend I wrote — Python / FastAPI
              </text>
            </g>

            <text x={10} y={225} fill="#64748b" fontSize="10">
              Every boundary above is a versioned contract — the hub↔backend one is frozen and written down before firmware is built against it.
            </text>
          </svg>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {DECISIONS.map((d) => (
            <article key={d.id} className="card p-5">
              <span className="chip">{d.id}</span>
              <h3 className="mt-3 font-semibold text-white">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {d.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
