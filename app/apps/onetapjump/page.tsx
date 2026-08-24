import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AppShowcase from "@/components/AppShowcase";
import Footer from "@/components/Footer";
import DetailNav from "@/components/DetailNav";
import { oneTapJumpConfig } from "@/lib/showcase-configs";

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
      <DetailNav
        nextHref="/apps/safeoto/"
        nextName="Safe Oto"
        nextIcon="/safeoto/icon.jpg"
      />
      <Footer />
    </main>
  );
}
