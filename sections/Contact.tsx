"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { socials } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const { lang } = useLanguage();
  const isId = lang === "id";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !message) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/transmit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "mt-2 w-full border-0 border-b border-[#f3efe6]/25 bg-transparent px-0 py-3 text-base text-[#f3efe6] outline-none transition-colors placeholder:text-[#f3efe6]/35 focus:border-[#d96a55]";

  return (
    <section id="contact" className="bg-[#161410] text-[#f3efe6]">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-20 sm:px-10 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#f3efe6]/60">
            05 — {isId ? "Kontak" : "Contact"}
          </p>
          <h2 className="mt-8 text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
            {isId ? "Punya proyek? " : "Have a project? "}
            <span className="font-serif-display font-light italic text-[#d96a55]">
              {isId ? "Ceritakan." : "Tell me."}
            </span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#f3efe6]/75">
            {isId
              ? "Untuk kolaborasi film, program kreator, atau produk Web3 — email adalah cara tercepat."
              : "For film collaborations, creator programs, or Web3 products — email is the fastest way to reach me."}
          </p>
          <a
            href="mailto:mrsamweb3@gmail.com"
            className="font-serif-display mt-8 inline-block text-2xl italic text-[#f3efe6] underline decoration-[#b63a2a] decoration-2 underline-offset-8 hover:text-[#d96a55] sm:text-3xl"
          >
            mrsamweb3@gmail.com
          </a>

          <ul className="mt-12 space-y-3">
            {socials
              .filter((s) => s.label !== "Email")
              .map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#f3efe6]/70 hover:text-[#d96a55]"
                  >
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 lg:pt-16">
          <label className="block">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#f3efe6]/60">
              {isId ? "Nama" : "Name"}
            </span>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isId ? "Nama kamu" : "Your name"}
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#f3efe6]/60">Email</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#f3efe6]/60">
              {isId ? "Pesan" : "Message"}
            </span>
            <textarea
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              placeholder={
                isId ? "Ceritakan proyek atau idenya…" : "Tell me about the project or idea…"
              }
              className={`${inputClass} resize-none`}
            />
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="border border-[#f3efe6]/40 px-8 py-3.5 font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#f3efe6] transition-colors hover:bg-[#f3efe6] hover:text-[#161410] disabled:opacity-50"
          >
            {status === "sending"
              ? isId
                ? "Mengirim…"
                : "Sending…"
              : isId
                ? "Kirim pesan"
                : "Send message"}
          </button>

          {status === "sent" && (
            <p className="text-sm text-emerald-300">
              {isId
                ? "Terkirim. Saya balas lewat email."
                : "Sent. I'll reply by email."}
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-[#d96a55]">
              {isId
                ? "Gagal terkirim. Email langsung saja ke mrsamweb3@gmail.com."
                : "That didn't go through. Email me directly at mrsamweb3@gmail.com."}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
