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
    "mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-white/40";

  return (
    <section id="contact" className="border-t border-white/10 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {isId ? "Kontak" : "Contact"}
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-300">
            {isId
              ? "Untuk kolaborasi film, program kreator, atau produk Web3 — email adalah cara tercepat."
              : "For film collaborations, creator programs, or Web3 products — email is the fastest way to reach me."}
          </p>
          <a
            href="mailto:mrsamweb3@gmail.com"
            className="mt-5 inline-block text-lg font-medium text-white underline decoration-[#c93a2e] decoration-2 underline-offset-4"
          >
            mrsamweb3@gmail.com
          </a>

          <ul className="mt-10 space-y-2.5">
            {socials
              .filter((s) => s.label !== "Email")
              .map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-zinc-300 hover:text-white"
                  >
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="text-sm font-medium text-zinc-200">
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
            <span className="text-sm font-medium text-zinc-200">Email</span>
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
            <span className="text-sm font-medium text-zinc-200">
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
            className="rounded-full bg-[#f2efe9] px-6 py-3 text-sm font-medium text-[#0e0d0c] transition-colors hover:bg-white disabled:opacity-50"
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
            <p className="text-sm text-emerald-400">
              {isId
                ? "Terkirim. Saya balas lewat email."
                : "Sent. I'll reply by email."}
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-400">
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
