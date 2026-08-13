const TIMELINE = [
  {
    step: "01",
    title: "Bet on a single chip",
    status: "Attempted",
    tone: "signal" as const,
    body: "The ESP32-C6 has a Zigbee radio on-die. One chip instead of two: lower bill of materials, one firmware, no UART between them. It was clearly the right first choice.",
  },
  {
    step: "02",
    title: "It never came back",
    status: "Disproven",
    tone: "alert" as const,
    body: "Starting the Zigbee coordinator role never returned control to the application. Not a crash — a hang. I reproduced it across 8 independent configurations on 2 physical units before concluding it wasn't my bug, and found matching open issues upstream.",
  },
  {
    step: "03",
    title: "Pivot to a split architecture",
    status: "Shipped",
    tone: "ok" as const,
    body: "A TI CC2652P runs the Zigbee stack; an ESP32 hosts it over UART and owns Wi-Fi, TLS and the retry queue. The fallback had been written into the original decision record before it was needed, so the pivot was a planned branch rather than a scramble.",
  },
  {
    step: "04",
    title: "Validate on real radios",
    status: "Validated",
    tone: "ok" as const,
    body: "Pairing, IAS Zone enrollment, contact events and tamper decode all working against a real sensor — including a protocol bug where the sensor addressed its traffic to a fixed endpoint regardless of which one had configured it.",
  },
];

const TONE_CLASSES = {
  signal: "border-signal/40 bg-signal/10 text-signal-soft",
  alert: "border-alert/40 bg-alert/10 text-alert-soft",
  ok: "border-ok/40 bg-ok/10 text-ok-soft",
};

export default function Hardware() {
  return (
    <section id="hardware" className="border-t border-white/5 py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Hardware</p>
          <h2 className="h2 mt-3">
            The part where the obvious choice was wrong
          </h2>
          <p className="lede mt-4">
            The most valuable thing this project produced wasn't a feature. It
            was a negative result — documented well enough that the pivot took
            days instead of restarting the project.
          </p>
        </div>

        <ol className="mt-10 space-y-3">
          {TIMELINE.map((t) => (
            <li key={t.step} className="card relative p-5 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
                <span className="font-mono text-sm font-bold text-slate-600">
                  {t.step}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold text-white">{t.title}</h3>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${TONE_CLASSES[t.tone]}`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {t.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="card mt-4 border-signal/20 bg-signal/[0.04] p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-slate-300">
            <strong className="font-semibold text-white">
              Why this is on a portfolio page.
            </strong>{" "}
            Anyone can show the thing that worked. The reason this project has a
            written decision log is that the failure was expensive, and the only
            way it stayed cheap the second time was having written down —
            before starting — what would count as failure and what the fallback
            would be. That habit is the transferable skill, not the Zigbee
            trivia.
          </p>
        </div>
      </div>
    </section>
  );
}
