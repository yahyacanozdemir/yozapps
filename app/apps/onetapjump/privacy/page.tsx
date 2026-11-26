import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { oneTapJumpPrivacy } from "@/lib/onetapjump-legal";

export const metadata: Metadata = {
  title: "One Tap Jump — Privacy Policy | Yozapps",
  description: "One Tap Jump gizlilik politikası / One Tap Jump privacy policy.",
};

export default function OneTapJumpPrivacyPage() {
  return (
    <main>
      <Nav />
      <LegalPage
        docs={oneTapJumpPrivacy}
        kicker={{ tr: "One Tap Jump · Gizlilik", en: "One Tap Jump · Privacy" }}
        links={[
          { href: "/apps/onetapjump/support/", label: { tr: "Destek", en: "Support" } },
          { href: "/contact/", label: { tr: "İletişim Formu", en: "Contact Form" } },
          { href: "/apps/onetapjump/", label: { tr: "One Tap Jump'a dön", en: "Back to One Tap Jump" } },
        ]}
      />
      <Footer />
    </main>
  );
}
