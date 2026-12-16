"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { useSeason } from "@/components/seasonal/useSeason";
import { site } from "@/data/site";

const SUBJECT = "Hello from your portfolio";

export default function ContactBox() {
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);
  const season = useSeason();

  // Reset the "Opening your mail app" confirmation after a few seconds.
  useEffect(() => {
    if (!opened) return;
    const t = setTimeout(() => setOpened(false), 3000);
    return () => clearTimeout(t);
  }, [opened]);

  // Opens the visitor's own mail app with my address, a subject and their message already filled in.
  // They review it there and press send themselves.
  function openMailApp() {
    const body = message.trim();
    if (!body) return;
    const params = `subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(body)}`;
    window.location.href = `mailto:${site.email}?${params}`;
    setOpened(true);
  }

  // Fallback for visitors with no mail app set up (common with webmail users on desktop).
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: nothing else to do, the address is still visible in the mail app link.
    }
  }

  return (
    <section id="contact" className="scroll-mt-10">
      <h2 className="flex items-center gap-3 text-sm font-semibold text-neutral-400">
        <Mail className="size-5" />
        Mail Me
      </h2>

      <div className="mt-4 flex flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 focus-within:border-neutral-600">
        <label htmlFor="contact-message" className="sr-only">
          Your message
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) openMailApp();
          }}
          maxLength={1500}
          placeholder={season === "christmas" ? "Hi there, Merry Christmas! Let's chat" : "Hi there, let's chat"}
          className="h-[30vh] min-h-40 w-full resize-none bg-transparent p-4 text-sm outline-none placeholder:text-neutral-500"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 px-4 py-3">
          <button
            type="button"
            onClick={copyEmail}
            className="flex items-center gap-2 text-xs text-neutral-500 transition hover:text-neutral-300"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? "Copied!" : "No mail app? Copy my email"}
          </button>

          <button
            type="button"
            onClick={openMailApp}
            disabled={!message.trim()}
            aria-live="polite"
            className={`group flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition duration-150 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100 ${
              opened
                ? "bg-green-600 text-white"
                : "bg-neutral-200 text-neutral-950 hover:bg-neutral-50 active:bg-neutral-400"
            }`}
          >
            {opened ? (
              <>
                <Check className="size-4" />
                Opening your mail app…
              </>
            ) : (
              <>
                <Send className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-active:translate-x-1" />
                Open in my mail app
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
