export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-14">
      <div className="container-page">
        <div className="card p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">
            Built end to end by Sahin Meric
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
            Full-stack developer in Bogotá, Colombia. Alerta is an active
            product in pilot preparation — the source repository is private, but
            I'm happy to walk through the code, the decision log, or the
            hardware bring-up notes in a conversation.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://github.com/sahinmeric"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sahinmeric/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-white/30 hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-white/30 hover:text-white"
            >
              Back to top
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-600">
          This page is a case study. The alert flow above is a client-side
          simulation of the production escalation logic — it contacts no server.
        </p>
      </div>
    </footer>
  );
}
