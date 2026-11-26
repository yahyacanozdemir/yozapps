import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { oneTapJumpSupport } from "@/lib/onetapjump-legal";

export const metadata: Metadata = {
  title: "One Tap Jump — Support | Yozapps",
  description: "One Tap Jump destek ve sık sorulan sorular / One Tap Jump support and FAQ.",
};

export default function OneTapJumpSupportPage() {
  return (
    <main>
      <Nav />
      <LegalPage
        docs={oneTapJumpSupport}
        kicker={{ tr: "One Tap Jump · Destek", en: "One Tap Jump · Support" }}
        links={[
          { href: "/apps/onetapjump/privacy/", label: { tr: "Gizlilik Politikası", en: "Privacy Policy" } },
          { href: "/contact/", label: { tr: "İletişim Formu", en: "Contact Form" } },
          { href: "/apps/onetapjump/", label: { tr: "One Tap Jump'a dön", en: "Back to One Tap Jump" } },
        ]}
      />
      <Footer />
    </main>
  );
}
