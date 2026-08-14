import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "idle" | "detecting" | "alerted" | "confirmed" | "escalated";

type LogEntry = {
  id: number;
  source: "sensor" | "hub" | "backend" | "telegram";
  text: string;
  at: string;
};

type ChatMessage = {
  id: number;
  kind: "alert" | "resident" | "resolution" | "guard";
  text: string;
  buttons?: boolean;
};

/** Seconds the resident has to answer before the backend escalates on its own.
 *  Real deployments default to 3 minutes — compressed here so the demo
 *  actually resolves while you're watching it. */
const ESCALATION_TIMEOUT = 20;

const PIPELINE = [
  { key: "sensor", label: "SNZB-04", detail: "Zigbee contact" },
  { key: "hub", label: "Hub", detail: "ESP32 + CC2652P" },
  { key: "backend", label: "Backend", detail: "FastAPI · SQLite" },
  { key: "telegram", label: "Telegram", detail: "Resident" },
] as const;

const SOURCE_STYLES: Record<LogEntry["source"], string> = {
  sensor: "text-amber-400",
  hub: "text-signal",
  backend: "text-violet-400",
  telegram: "text-ok",
};

function clockNow(offsetMs = 0) {
  const d = new Date(Date.now() + offsetMs);
  return d.toLocaleTimeString("en-GB", { hour12: false });
}

export default function AlertSimulator() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [stage, setStage] = useState(-1);
  const [remaining, setRemaining] = useState(ESCALATION_TIMEOUT);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const counter = useRef(0);
  const timers = useRef<number[]>([]);
  const logBox = useRef<HTMLDivElement>(null);

  const nextId = () => ++counter.current;

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const after = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const pushLog = useCallback((source: LogEntry["source"], text: string) => {
    setLog((prev) => [...prev, { id: nextId(), source, text, at: clockNow() }]);
  }, []);

  const pushMessage = useCallback((msg: Omit<ChatMessage, "id">) => {
    setMessages((prev) => [...prev, { ...msg, id: nextId() }]);
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  /* Keep the trace pinned to its newest line. Scroll the box itself rather
     than calling scrollIntoView on a sentinel — that scrolls the nearest
     scrollable ancestor, which on first paint is the document, and it dragged
     every visitor down to the simulator before they'd seen the hero. */
  useEffect(() => {
    const box = logBox.current;
    if (!box) return;
    box.scrollTop = box.scrollHeight;
  }, [log]);

  const reset = useCallback(() => {
    clearTimers();
    setPhase("idle");
    setStage(-1);
    setRemaining(ESCALATION_TIMEOUT);
    setLog([]);
    setMessages([]);
  }, [clearTimers]);

  const openDoor = useCallback(() => {
    clearTimers();
    setLog([]);
    setMessages([]);
    setRemaining(ESCALATION_TIMEOUT);
    setPhase("detecting");

    setStage(0);
    pushLog("sensor", "IAS Zone status change → contact open");

    after(450, () => {
      setStage(1);
      pushLog("hub", "AF incoming · debounce window 400ms passed");
      pushLog("hub", "POST /api/events  event_id=b7f1… (idempotent)");
    });

    after(1100, () => {
      setStage(2);
      pushLog("backend", "hub → apartment resolved · tenant scoped");
      pushLog("backend", "armed=true · outside active hours → ALERT");
      pushLog("backend", "alert persisted (survives a restart)");
    });

    after(1650, () => {
      setStage(3);
      setPhase("alerted");
      pushLog("telegram", "alert delivered to 1 resident");
      pushMessage({
        kind: "alert",
        text: "🚨 *Puerta abierta* — Apartamento 502\nDetectada a las " +
          clockNow() +
          ".\nNo esperábamos actividad a esta hora.",
        buttons: true,
      });
    });
  }, [after, clearTimers, pushLog, pushMessage]);

  /* The escalation countdown. Only runs while an alert is unanswered. */
  useEffect(() => {
    if (phase !== "alerted") return;

    const iv = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          window.clearInterval(iv);
          return 0;
        }
        return r - 1;
      });
    }, 1000);

    return () => window.clearInterval(iv);
  }, [phase]);

  /* Timeout reached with no answer — the backend escalates by itself.
     This is the behaviour the whole product exists for. */
  useEffect(() => {
    if (phase !== "alerted" || remaining > 0) return;

    setPhase("escalated");
    pushLog("backend", "no resident response · timeout reached");
    pushLog("backend", "auto-escalation → building security");
    pushMessage({
      kind: "resolution",
      text: "⏱️ Sin respuesta. Escalando automáticamente a seguridad.",
    });
    pushMessage({
      kind: "guard",
      text: "🛡️ *Portería* — Apartamento 502 reporta puerta abierta sin confirmación del residente. Verificar.",
    });
    pushLog("telegram", "guard notified · incident opened");
  }, [phase, remaining, pushLog, pushMessage]);

  const confirm = useCallback(() => {
    clearTimers();
    setPhase("confirmed");
    pushMessage({ kind: "resident", text: "Soy yo ✅" });
    pushLog("telegram", "callback_query → confirm");
    pushLog("backend", "alert closed by resident · no escalation");
    pushMessage({
      kind: "resolution",
      text: "✅ Confirmado. Alerta cerrada, no se notificó a seguridad.",
    });
  }, [clearTimers, pushLog, pushMessage]);

  const escalate = useCallback(() => {
    clearTimers();
    setPhase("escalated");
    pushMessage({ kind: "resident", text: "Enviar seguridad 🛡️" });
    pushLog("telegram", "callback_query → escalate");
    pushLog("backend", "resident-triggered escalation · incident opened");
    pushMessage({
      kind: "guard",
      text: "🛡️ *Portería* — El residente del Apartamento 502 solicita verificación inmediata.",
    });
    pushLog("telegram", "guard notified");
  }, [clearTimers, pushLog, pushMessage]);

  const running = phase !== "idle";
  const settled = phase === "confirmed" || phase === "escalated";

  return (
    <section id="demo" className="border-t border-white/5 py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Live demo</p>
          <h2 className="h2 mt-3">The alert flow, running in your browser</h2>
          <p className="lede mt-4">
            This is the real escalation logic — sensor debounce, tenant
            resolution, persisted alerts, and the auto-escalation timer —
            reimplemented client-side so you can watch it end to end. Open the
            door, then either answer or don't. Not answering is the interesting
            case.
          </p>
        </div>

        {/* Pipeline */}
        <div className="card mt-10 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {PIPELINE.map((node, i) => {
              const active = stage >= i;
              const current = stage === i && !settled;
              return (
                <div key={node.key} className="flex flex-1 items-center gap-3">
                  <div
                    className={[
                      "flex-1 rounded-lg border px-3 py-2.5 transition-all duration-500",
                      active
                        ? "border-signal/50 bg-signal/10"
                        : "border-white/10 bg-white/[0.02]",
                    ].join(" ")}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={[
                          "h-1.5 w-1.5 rounded-full transition-colors",
                          active ? "bg-signal" : "bg-slate-700",
                          current ? "animate-pulse" : "",
                        ].join(" ")}
                      />
                      <span
                        className={[
                          "text-sm font-semibold transition-colors",
                          active ? "text-white" : "text-slate-500",
                        ].join(" ")}
                      >
                        {node.label}
                      </span>
                    </div>
                    <p className="mt-0.5 pl-3.5 font-mono text-[10px] text-slate-500">
                      {node.detail}
                    </p>
                  </div>
                  {i < PIPELINE.length - 1 && (
                    <span
                      className={[
                        "hidden text-lg transition-colors sm:block",
                        stage > i ? "text-signal" : "text-slate-700",
                      ].join(" ")}
                    >
                      →
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.05fr]">
          {/* Controls + backend log */}
          <div className="flex flex-col gap-4">
            <div className="card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-white">Front door</h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Apartamento 502 · armed · 03:14
                  </p>
                </div>
                <span
                  className={[
                    "rounded-md px-2 py-1 font-mono text-[11px] transition-colors",
                    running
                      ? "bg-alert/15 text-alert-soft"
                      : "bg-ok/15 text-ok-soft",
                  ].join(" ")}
                >
                  {running ? "OPEN" : "CLOSED"}
                </span>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={openDoor}
                  disabled={phase === "detecting" || phase === "alerted"}
                  className="flex-1 rounded-lg bg-alert px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-alert-soft disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Open the door
                </button>
                <button
                  onClick={reset}
                  disabled={!running}
                  className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Reset
                </button>
              </div>

              {phase === "alerted" && (
                <div className="mt-4 animate-fade-up">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-slate-400">
                      Auto-escalating to security in
                    </span>
                    <span className="font-mono font-bold text-alert-soft">
                      {remaining}s
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-alert to-alert-soft transition-[width] duration-1000 ease-linear"
                      style={{
                        width: `${(remaining / ESCALATION_TIMEOUT) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="card flex min-h-[13rem] flex-1 flex-col p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Backend trace
              </h3>
              <div
                ref={logBox}
                className="mt-3 flex-1 space-y-1.5 overflow-y-auto font-mono text-[11px] leading-relaxed"
              >
                {log.length === 0 && (
                  <p className="text-slate-600">
                    Waiting for a sensor event…
                  </p>
                )}
                {log.map((e) => (
                  <div key={e.id} className="flex gap-2 animate-fade-up">
                    <span className="shrink-0 text-slate-600">{e.at}</span>
                    <span
                      className={`shrink-0 font-semibold ${SOURCE_STYLES[e.source]}`}
                    >
                      [{e.source}]
                    </span>
                    <span className="text-slate-400">{e.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Telegram mock */}
          <div className="card flex min-h-[26rem] flex-col overflow-hidden">
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-signal/20 text-sm">
                🔔
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Alerta Bot</p>
                <p className="text-[11px] text-slate-500">
                  {phase === "alerted" ? "esperando respuesta…" : "bot"}
                </p>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.length === 0 && (
                <p className="pt-16 text-center text-sm text-slate-600">
                  No alerts. Open the door to trigger one.
                </p>
              )}

              {messages.map((m) => (
                <div
                  key={m.id}
                  className={
                    m.kind === "resident"
                      ? "flex justify-end animate-fade-up"
                      : "flex justify-start animate-fade-up"
                  }
                >
                  <div
                    className={[
                      "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      m.kind === "alert" &&
                        "rounded-tl-sm border border-alert/30 bg-alert/10 text-slate-100",
                      m.kind === "resident" &&
                        "rounded-br-sm bg-signal/20 text-slate-100",
                      m.kind === "resolution" &&
                        "rounded-tl-sm bg-white/5 text-slate-300",
                      m.kind === "guard" &&
                        "rounded-tl-sm border border-amber-500/30 bg-amber-500/10 text-slate-100",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <p className="whitespace-pre-line">
                      {m.text.replace(/\*/g, "")}
                    </p>

                    {m.buttons && (
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button
                          onClick={confirm}
                          disabled={phase !== "alerted"}
                          className="rounded-lg border border-white/15 bg-white/5 px-2 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-ok/60 hover:bg-ok/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Soy yo ✅
                        </button>
                        <button
                          onClick={escalate}
                          disabled={phase !== "alerted"}
                          className="rounded-lg border border-white/15 bg-white/5 px-2 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-alert/60 hover:bg-alert/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Enviar seguridad 🛡️
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {settled && (
              <div
                className={[
                  "border-t px-4 py-3 text-center text-xs font-medium animate-fade-up",
                  phase === "confirmed"
                    ? "border-ok/20 bg-ok/10 text-ok-soft"
                    : "border-amber-500/20 bg-amber-500/10 text-amber-300",
                ].join(" ")}
              >
                {phase === "confirmed"
                  ? "Resolved by the resident — security was never disturbed."
                  : "Escalated to building security — an incident is now open."}
              </div>
            )}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-slate-600">
          Fully client-side. No backend is contacted, and the real system's
          timeout is configurable per apartment rather than {ESCALATION_TIMEOUT}s.
        </p>
      </div>
    </section>
  );
}
