"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { reply } from "@/lib/guide";
import { projects } from "@/lib/portfolio";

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
        src="/portrait.webp"
        width={1100}
        height={1100}
        sizes="(max-width:760px) 80vw, 40vw"
        preload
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
  mode: "guide" | "visitor";
  text: string;
  target?: string;
};
export function Guide() {
  const dialog = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null),
    log = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<Message[]>([]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
    if (dialog.current?.open) input.current?.focus();
  }, [history]);
  function ask(q: string) {
    if (!q.trim()) return;
    const answer = reply(q, history.at(-1)?.target);
    setHistory((h) => [
      ...h.slice(-38),
      { mode: "visitor", text: q },
      { mode: "guide", ...answer },
    ]);
    if (input.current) input.current.value = "";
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
          <button className="clear" onClick={() => setHistory([])}>
            Clear
          </button>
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
            I’m Taslim’s local AI guide. I search his résumé and projects in
            your browser. Your questions stay on this device.
          </p>
          {history.map(({ text, mode, target }, i) => (
            <p key={i} className={mode === "visitor" ? "mine" : ""}>
              {text}
              {target && (
                <a
                  href={"#" + target}
                  onClick={() => {
                    dialog.current?.close();
                    const el = document.getElementById(target);
                    if (el instanceof HTMLDetailsElement) el.open = true;
                    el?.scrollIntoView();
                    el?.querySelector<HTMLElement>("summary,a")?.focus({
                      preventScroll: true,
                    });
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
        </div>
        <div id="suggest">
          {[
            "AI work",
            "Enterprise AI",
            "Skills",
            "Availability",
            "Another project",
          ].map((t) => (
            <button key={t} onClick={() => ask(t)}>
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
            autoComplete="off"
            spellCheck={false}
            required
            maxLength={300}
            aria-label="Your question"
            placeholder="Ask about Taslim’s work…"
          />
          <button aria-label="Send question">↑</button>
        </form>
      </dialog>
    </>
  );
}
