const STORIES = [
  {
    tag: "Reliability",
    title: "A watchdog that lied about its own timeout",
    problem:
      "The hub rebooted whenever two HTTPS requests arrived back to back. It looked exactly like a TLS defect.",
    finding:
      "It wasn't. The task watchdog was silently running at the framework's 5-second default instead of the 60 seconds the firmware asked for — the init call returns an error code nobody had checked. One certificate-chain verification takes about 4 seconds unaccelerated on this chip, so a single request just fit and a second one didn't.",
    result: "30 minutes and 7 consecutive deliveries with zero crashes after the fix.",
  },
  {
    tag: "Field behaviour",
    title: "The sensor that never came back",
    problem:
      "After a long building power cut, a paired sensor stayed completely silent. No waiting, retriggering, or re-opening the network brought it back — only physically pressing the button on the sensor itself.",
    finding:
      "Rejoining is initiated by the device, so a coordinator architecturally cannot drag a sleeping sensor back onto the network. This was not fixable where I wanted to fix it.",
    result:
      "So the product answer replaced the engineering one: after a reboot the backend watches a bounded recovery window, and if the sensor stays silent past it, the resident gets a message asking them to press the button — plus a confirmation once it rejoins. Validated end to end against real hardware in production.",
  },
  {
    tag: "Monitoring",
    title: "Detecting the absence of events",
    problem:
      "A hub that dies quietly looks identical to a hub on a night where nothing happened. The dangerous state and the healthy state produce exactly the same data: none.",
    finding:
      "Heartbeats make silence measurable. A periodic sweep flags a hub whose last heartbeat has aged past threshold, and notifies on both edges — going offline and coming back.",
    result:
      "Observed live: hub powered off, flagged at 562 seconds, resident notified, then confirmed reconnected on the very next heartbeat.",
  },
  {
    tag: "Correctness",
    title: "Delivering exactly once, over a bad network",
    problem:
      "A hub that posts an event and loses the response has to retry. Retrying naively means the resident's phone buzzes twice for one door.",
    finding:
      "Events carry a client-generated id and the backend treats them idempotently, so a retry is free. The hub queues undelivered events in flash and drains them when connectivity returns.",
    result:
      "Survived a real backend outage during testing: 7 queued events, 7 delivered, no duplicates. Alerts are also persisted, so a backend restart mid-alert doesn't lose the pending escalation.",
  },
];

export default function Engineering() {
  return (
    <section id="engineering" className="border-t border-white/5 py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Engineering</p>
          <h2 className="h2 mt-3">Four problems worth writing down</h2>
          <p className="lede mt-4">
            Every one of these was found by running the thing for real —
            overnight, on battery, through actual power cuts — rather than by
            reading code. Each is stated the way it was actually experienced:
            symptom first, cause second.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {STORIES.map((s) => (
            <article key={s.title} className="card p-5 sm:p-7">
              <span className="chip">{s.tag}</span>
              <h3 className="mt-3 text-lg font-bold text-white">{s.title}</h3>

              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                <div className="border-l-2 border-alert/40 pl-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-alert-soft">
                    Symptom
                  </dt>
                  <dd className="mt-1 text-slate-400">{s.problem}</dd>
                </div>
                <div className="border-l-2 border-signal/40 pl-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-signal">
                    Cause
                  </dt>
                  <dd className="mt-1 text-slate-400">{s.finding}</dd>
                </div>
                <div className="border-l-2 border-ok/40 pl-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-ok-soft">
                    Outcome
                  </dt>
                  <dd className="mt-1 text-slate-300">{s.result}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
