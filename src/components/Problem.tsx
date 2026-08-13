const CONSTRAINTS = [
  {
    title: "The market has no landline mentality",
    body: "Colombian conjuntos cerrados run on WhatsApp and Telegram, on low-end Android phones. A native app nobody installs is worse than a message thread everybody already reads. So the product ships as a Telegram bot in Spanish — zero install, zero training.",
  },
  {
    title: "Power cuts are routine, not exceptional",
    body: "A building outage is a Tuesday. That makes recovery behaviour a first-class feature: the system has to notice when a sensor never came back and say so, rather than sitting quietly and looking healthy.",
  },
  {
    title: "Silence is the dangerous failure",
    body: "A false alarm annoys someone. A missed alarm is the whole product failing at the one moment it exists for. Every architectural decision here bends toward making silence detectable.",
  },
  {
    title: "One backend, many strangers",
    body: "Residents of different apartments must never see each other's doors. Multi-tenancy isn't a scaling feature here, it's a privacy requirement under Colombia's Ley 1581 habeas data law.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="border-t border-white/5 py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">The problem</p>
          <h2 className="h2 mt-3">
            Four constraints that shaped every decision
          </h2>
          <p className="lede mt-4">
            This wasn't a generic IoT exercise. The context — gated residential
            complexes of 500–2000 units in Bogotá — dictated the engineering
            more than any technology preference did.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {CONSTRAINTS.map((c, i) => (
            <article key={c.title} className="card p-5">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-semibold text-white">{c.title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {c.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
