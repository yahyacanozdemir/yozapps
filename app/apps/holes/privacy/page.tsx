import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { holesPrivacy } from "@/lib/holes-legal";

export const metadata: Metadata = {
  title: "Holes — Privacy Policy | Yozapps",
  description: "Holes gizlilik politikası / Holes privacy policy.",
};

export default function HolesPrivacyPage() {
  return (
    <main>
      <Nav />
      <LegalPage
        docs={holesPrivacy}
        kicker={{ tr: "Holes · Gizlilik", en: "Holes · Privacy" }}
        links={[
          { href: "/apps/holes/support/", label: { tr: "Destek", en: "Support" } },
          { href: "/apps/holes/", label: { tr: "Holes'a dön", en: "Back to Holes" } },
        ]}
      />
      <Footer />
    </main>
  );
}
