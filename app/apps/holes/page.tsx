import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AppShowcase from "@/components/AppShowcase";
import Footer from "@/components/Footer";
import DetailNav from "@/components/DetailNav";
import { holesConfig } from "@/lib/showcase-configs";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Holes — Tilt · Balance · Escape | Yozapps",
  description:
    "Holes: 500+ seviyeli minimalist denge oyunu. Eğ, dengede tut, kaç. App Store'da çok yakında.",
};

export default function HolesPage() {
  return (
    <main>
      <Nav />
      <AppShowcase config={holesConfig} />
      <nav className="mx-auto max-w-3xl px-4 pb-10 flex justify-center gap-6 text-sm text-fg-muted">
        <Link href="/apps/holes/support/" className="hover:text-fg transition-colors">Support · Destek</Link>
        <Link href="/apps/holes/privacy/" className="hover:text-fg transition-colors">Privacy · Gizlilik</Link>
      </nav>
      <DetailNav
        nextHref="/apps/onetapjump/"
        nextName="One Tap Jump"
        nextIcon="/onetapjump/icon.png"
      />
      <Footer />
    </main>
  );
}
