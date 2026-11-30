"use client";

import { useState } from "react";
import { ArrowLeft, CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { siteMeta } from "@/lib/links";
import { Button } from "@/components/ui/Button";
import { MapEmbed } from "@/components/widgets/MapEmbed";

export default function KontakPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Mohon lengkapi nama, email, dan pesan Anda.");
      return;
    }
    if (!email.includes("@")) {
      setError("Mohon masukkan alamat email yang valid.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <>
      <section
        className="w-full pt-32 pb-16 text-white"
        style={{ background: "var(--grad-cta)" }}
      >
        <div className="fluid-container">
          <p className="text-xs font-bold uppercase tracking-wider text-mint-200">
            Hubungi Penulis
          </p>
          <h1 className="h1-fluid mt-2 text-white">Kontak &amp; Masukan</h1>
          <p className="mt-3 max-w-2xl text-mint-50/90">
            Punya pertanyaan seputar topik artikel, saran materi edukasi, atau
            ingin bertukar tautan blogroll? Silakan kirim pesan melalui formulir
            di bawah ini.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="fluid-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-card border border-[var(--line)] bg-[var(--white)] p-6 md:p-8 shadow-sm2">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2
                  className="mx-auto h-14 w-14 text-teal-700"
                  aria-hidden="true"
                />
                <h2 className="h2-fluid text-teal-900 dark:text-mint-50">
                  Terima Kasih, {name}!
                </h2>
                <p className="text-sm text-ink-600 max-w-md mx-auto">
                  Pesan Anda telah tercatat pada pratinjau formulir ini. Untuk
                  korespondensi langsung, Anda juga dapat menghubungi{" "}
                  <a
                    href={`mailto:${siteMeta.email}`}
                    className="font-bold text-teal-700 underline"
                  >
                    {siteMeta.email}
                  </a>
                  .
                </p>
                <Button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  variant="secondary"
                >
                  Kirim Pesan Lain
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <h2 className="h3-fluid text-teal-900 dark:text-mint-50">
                  Formulir Pesan
                </h2>

                {error && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-coral-100 px-4 py-3 text-sm font-semibold text-coral-500"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-bold text-teal-900 dark:text-mint-50 mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full min-h-[44px] rounded-2xl border border-[var(--line)] bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-teal-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-bold text-teal-900 dark:text-mint-50 mb-1.5"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full min-h-[44px] rounded-2xl border border-[var(--line)] bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-teal-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-bold text-teal-900 dark:text-mint-50 mb-1.5"
                  >
                    Pesan atau Pertanyaan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tulis pesan Anda di sini..."
                    className="w-full rounded-2xl border border-[var(--line)] bg-transparent p-4 text-sm focus:outline-none focus:border-teal-700"
                  />
                </div>

                <Button type="submit" variant="primary">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Kirim Pesan
                </Button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-card border border-[var(--line)] bg-[var(--white)] p-6 shadow-sm2 space-y-4">
              <h2 className="h3-fluid text-teal-900 dark:text-mint-50">
                Informasi Kontak
              </h2>
              <p className="flex items-start gap-2.5 text-sm text-ink-600">
                <MapPin className="h-4 w-4 text-coral-500 shrink-0 mt-1" aria-hidden="true" />
                <span>{siteMeta.location}</span>
              </p>
              <p className="flex items-center gap-2.5 text-sm text-ink-600">
                <Mail className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>{siteMeta.email}</span>
              </p>
              <MapEmbed />
            </div>

            <Button href="/" variant="secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke Beranda
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
