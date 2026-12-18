"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GitHubCalendar } from "react-github-calendar";
import { projects } from "@/lib/portfolio";

export function Activity() {
  return (
    <GitHubCalendar
      username="taslimzafar"
      colorScheme="light"
      theme={{ light: ["#ebe8dc", "#f7baa5", "#e98868", "#ce3515", "#802815"] }}
    />
  );
}
export function Portrait() {
  return (
    <figure
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.transform =
          "perspective(1100px) rotateY(" +
          ((e.clientX - r.left) / r.width - 0.5) * 12 +
          "deg) rotateX(" +
          (0.5 - (e.clientY - r.top) / r.height) * 10 +
          "deg)";
      }}
      onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
    >
      <Image
        className="portrait"
        src="/portrait.png"
        width={1254}
        height={1254}
        sizes="(max-width:760px) 80vw, 40vw"
        priority
        alt="MD Taslim"
      />
      <svg className="seal" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" />
        </defs>
        <circle cx="60" cy="60" r="60" fill="#cf3617" />
        <text fill="white" fontFamily="monospace" fontSize="11">
          <textPath href="#ring" textLength="274">
            FULL-STACK DEVELOPER · APPLIED AI ·{" "}
          </textPath>
        </text>
        <path
          stroke="white"
          strokeWidth="6"
          d="M60 32v56M32 60h56M40 40l40 40M40 80l40-40"
        />
      </svg>
    </figure>
  );
}
type Message = {
  mode: "ai" | "portfolio" | "visitor" | "error";
  text: string;
  target?: string;
};
export function Guide() {
  const dialog = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null),
    log = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
    if (!busy && dialog.current?.open) input.current?.focus();
  }, [busy, history]);
  async function ask(q: string) {
    if (busy || !q.trim()) return;
    const questions = [
      ...history.filter((m) => m.mode === "visitor").map((m) => m.text),
      q,
    ].slice(-4);
    setHistory((h) => [...h, { mode: "visitor", text: q }]);
    setBusy(true);
    if (input.current) input.current.value = "";
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questions }),
        signal: AbortSignal.timeout(18000),
      });
      if (!response.ok) throw Error();
      const reply: Message = await response.json();
      setHistory((h) => [...h, reply]);
    } catch {
      setHistory((h) => [
        ...h,
        {
          mode: "error",
          text: "The guide couldn’t connect. Please try again or browse the case studies.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button
        id="talk"
        onClick={() => {
          dialog.current?.showModal();
          input.current?.focus();
        }}
      >
        <b>✳</b> Talk to My AI
      </button>
      <dialog ref={dialog} aria-labelledby="guide">
        <div className="bar">
          <strong id="guide">✳　Taslim’s AI guide</strong>
          <button
            id="close"
            aria-label="Close guide"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <div ref={log} id="log" role="log" aria-live="polite">
          <p>
            I’m Taslim’s AI representative. Ask about his résumé or projects. Up
            to four recent questions may be sent to the AI provider. Please
            leave out personal details.
          </p>
          {history.map(({ text, mode, target }, i) => (
            <p key={i} className={mode === "visitor" ? "mine" : ""}>
              {mode === "portfolio" && (
                <small>Portfolio search · AI unavailable</small>
              )}
              {mode === "ai" && <small>AI response</small>}
              {text}
              {target && (
                <a
                  href={"#" + target}
                  onClick={() => {
                    dialog.current?.close();
                    const el = document.getElementById(target);
                    if (el instanceof HTMLDetailsElement) el.open = true;
                    el?.scrollIntoView();
                  }}
                >
                  {target === "about"
                    ? "See background"
                    : target === "contact"
                      ? "Get in touch"
                      : "Explore " +
                        projects[Number(target.slice(7))]?.[0]}{" "}
                  →
                </a>
              )}
            </p>
          ))}
          {busy && <p>Checking Taslim’s work…</p>}
        </div>
        <div id="suggest">
          {["AI work", "Payments", "Skills", "Availability"].map((t) => (
            <button key={t} disabled={busy} onClick={() => ask(t)}>
              {t}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input.current?.value || "");
          }}
        >
          <input
            ref={input}
            required
            maxLength={300}
            aria-label="Your question"
            placeholder="Ask about Taslim’s work…"
          />
          <button disabled={busy} aria-label="Send question">
            ↑
          </button>
        </form>
      </dialog>
    </>
  );
}
