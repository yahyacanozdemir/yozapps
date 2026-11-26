import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { holesSupport } from "@/lib/holes-legal";

export const metadata: Metadata = {
  title: "Holes — Support | Yozapps",
  description: "Holes destek ve sık sorulan sorular / Holes support and FAQ.",
};

export default function HolesSupportPage() {
  return (
    <main>
      <Nav />
      <LegalPage
        docs={holesSupport}
        kicker={{ tr: "Holes · Destek", en: "Holes · Support" }}
        links={[
          { href: "/apps/holes/privacy/", label: { tr: "Gizlilik Politikası", en: "Privacy Policy" } },
          { href: "/contact/", label: { tr: "İletişim Formu", en: "Contact Form" } },
          { href: "/apps/holes/", label: { tr: "Holes'a dön", en: "Back to Holes" } },
        ]}
      />
      <Footer />
    </main>
  );
}
