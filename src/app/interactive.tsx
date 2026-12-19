"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { reply } from "@/lib/guide";
import { projects } from "@/lib/portfolio";

export function ProjectFilters() {
  const [active, setActive] = useState("All");
  useEffect(() => {
    const reset = () => setActive("All");
    window.addEventListener("show-project", reset);
    return () => window.removeEventListener("show-project", reset);
  }, []);
  return (
    <div className="filters" aria-label="Filter projects" role="group">
      {["All", "Applied AI", "Frontend"].map((label) => (
        <button
          key={label}
          aria-pressed={label === active}
          onClick={() => setActive(label)}
        >
          {label}
        </button>
      ))}
    </div>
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
  useEffect(() => {
    const open = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dialog.current?.showModal();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", open);
    return () => window.removeEventListener("keydown", open);
  }, []);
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
        aria-keyshortcuts="Control+k Meta+k"
        title="Open guide (Ctrl or ⌘ + K)"
        onClick={() => {
          dialog.current?.showModal();
          input.current?.focus();
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4" />
        </svg>{" "}
        Talk to My AI
      </button>
      <dialog ref={dialog} aria-labelledby="guide">
        <div className="bar">
          <Image src="/portrait.webp" width={36} height={36} alt="" />
          <strong id="guide">Taslim’s AI guide</strong>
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
                    window.dispatchEvent(new Event("show-project"));
                    const el = document.getElementById(target);
                    if (el instanceof HTMLDetailsElement) el.open = true;
                    requestAnimationFrame(() => {
                      el?.scrollIntoView();
                      el?.querySelector<HTMLElement>("summary,a")?.focus({
                        preventScroll: true,
                      });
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
            "How do you work?",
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
