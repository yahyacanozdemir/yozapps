// Uygulama yasal / destek sayfalarının ortak sabitleri.
// Destek e-postası tek yerden yönetilir: tüm gizlilik + destek sayfaları buradan okur.
export const SUPPORT_EMAIL = "support@yozapps.com";

// Geriye dönük ad (Holes metinleri bunu kullanıyor).
export const HOLES_SUPPORT_EMAIL = SUPPORT_EMAIL;

// Politika yürürlük tarihleri (her güncellemede ilgili satırı değiştir).
export const HOLES_POLICY_DATE = { tr: "26 Kasım 2026", en: "November 26, 2026" };
export const ONETAPJUMP_POLICY_DATE = { tr: "26 Kasım 2026", en: "November 26, 2026" };

export type LegalSection = { h: string; p?: string[]; li?: string[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };
