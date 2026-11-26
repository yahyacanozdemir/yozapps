"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import type { LegalDoc } from "@/lib/legal";

// Gizlilik / destek gibi metin ağırlıklı sayfalar: aktif dile göre içerik.
export default function LegalPage({
  docs,
  kicker,
  links,
}: {
  docs: { tr: LegalDoc; en: LegalDoc };
  kicker: { tr: string; en: string };
  links?: { href: string; label: { tr: string; en: string } }[];
}) {
  const { lang } = useLang();
  const doc = docs[lang];

  return (
    <article className="relative mx-auto max-w-3xl px-4 pt-36 pb-24">
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,var(--glow),transparent_70%)] pointer-events-none" />
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative text-accent font-bold tracking-[0.25em] uppercase text-xs sm:text-sm mb-4 text-center"
      >
        {kicker[lang]}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08 }}
        className="relative font-display font-bold text-4xl sm:text-5xl tracking-tight text-center"
      >
        {doc.title}
      </motion.h1>
      <p className="relative mt-5 text-fg-muted text-base sm:text-lg leading-relaxed text-center">
        {doc.intro}
      </p>

      <div className="relative mt-12 space-y-10">
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h2 className="font-display font-bold text-xl sm:text-2xl mb-3">{s.h}</h2>
            {s.p?.map((t, i) => (
              <p key={i} className="text-fg-muted leading-relaxed mb-3">
                {t}
              </p>
            ))}
            {s.li && (
              <ul className="list-disc pl-5 space-y-2 text-fg-muted leading-relaxed">
                {s.li.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {links && links.length > 0 && (
        <div className="relative mt-14 flex flex-wrap justify-center gap-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex items-center rounded-2xl border border-border-c bg-bg-elev px-5 py-3 font-semibold text-sm hover:border-accent transition-colors"
            >
              {l.label[lang]}
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}
