import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AppShowcase from "@/components/AppShowcase";
import Footer from "@/components/Footer";
import DetailNav from "@/components/DetailNav";
import { oneTapJumpConfig } from "@/lib/showcase-configs";
import Link from "next/link";

export const metadata: Metadata = {
  title: "One Tap Jump — Tap · Hold · Leap | Yozapps",
  description:
    "One Tap Jump: tek dokunuşla oynanan dikey tırmanış oyunu. Basılı tut, nişan al, zıpla; perfect'leri zincirle. App Store'da çok yakında.",
};

export default function OneTapJumpPage() {
  return (
    <main>
      <Nav />
      <AppShowcase config={oneTapJumpConfig} />
      <nav className="mx-auto max-w-3xl px-4 pb-10 flex justify-center gap-6 text-sm text-fg-muted">
        <Link href="/apps/onetapjump/support/" className="hover:text-fg transition-colors">Support · Destek</Link>
        <Link href="/apps/onetapjump/privacy/" className="hover:text-fg transition-colors">Privacy · Gizlilik</Link>
      </nav>
      <DetailNav
        nextHref="/apps/safeoto/"
        nextName="Safe Oto"
        nextIcon="/safeoto/icon.jpg"
      />
      <Footer />
    </main>
  );
}
