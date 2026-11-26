import { HOLES_POLICY_DATE, HOLES_SUPPORT_EMAIL, type LegalDoc } from "@/lib/legal";

const mail = HOLES_SUPPORT_EMAIL;

// ---------------------------------------------------------------------------
// Gizlilik Politikası — uygulamadaki gerçek veri akışına göre yazıldı:
// Firebase (Analytics, Crashlytics, Remote Config, Installations, Messaging),
// Google AdMob (+ ATT / UMP onayı), RevenueCat (satın almalar), cihazda kayıt.
// SDK değişirse bu metni ve App Store "App Privacy" beyanını birlikte güncelle.
// ---------------------------------------------------------------------------

export const holesPrivacy: { tr: LegalDoc; en: LegalDoc } = {
  tr: {
    title: "Holes Gizlilik Politikası",
    intro: `Yürürlük tarihi: ${HOLES_POLICY_DATE.tr}. Bu politika, Yozapps tarafından geliştirilen Holes mobil oyununun ("Uygulama") hangi verileri neden işlediğini açıklar.`,
    sections: [
      {
        h: "Özet",
        li: [
          "Hesap oluşturmanız gerekmez; adınızı, e-postanızı veya telefon numaranızı istemeyiz.",
          "Oyun ilerlemeniz ve ayarlarınız yalnızca cihazınızda saklanır.",
          "Reklam kişiselleştirme için cihaz reklam kimliği (IDFA) yalnızca Uygulama Takip Şeffaflığı (ATT) izni verirseniz kullanılır.",
          "Ödemeleri Apple işler; kart bilgilerinizi hiçbir zaman görmeyiz.",
          "Verilerinizi satmayız ve veri simsarlarıyla paylaşmayız.",
        ],
      },
      {
        h: "Veri sorumlusu",
        p: [
          `Uygulama, bağımsız mobil uygulama stüdyosu Yozapps (yozapps.com) tarafından geliştirilir ve yayınlanır. Bu politika kapsamındaki veriler bakımından veri sorumlusu Yozapps'tir. İletişim: ${mail}`,
        ],
      },
      {
        h: "Cihazınızda saklanan veriler",
        p: [
          "Seviye ilerlemesi, elmas bakiyesi, sahip olunan ve seçili top stilleri, dil, ses, titreşim, bildirim ve tek el modu tercihleri cihazınızda yerel olarak tutulur. Uygulamayı sildiğinizde bu veriler de silinir.",
        ],
      },
      {
        h: "Üçüncü taraf hizmetler ve topladıkları veriler",
        li: [
          "Google Firebase Analytics: uygulama içi kullanım olayları (ör. ekran görüntüleme, seviye başlatma/bitirme), cihaz modeli, işletim sistemi sürümü, dil, yaklaşık konum (IP'den ülke/şehir düzeyinde) ve Uygulamanın oluşturduğu rastgele, anonim bir kimlik. Amaç: oyunu ve dengesini iyileştirmek.",
          "Google Firebase Crashlytics: çökme raporları, hata kayıtları ve cihaz/sürüm bilgisi. Amaç: hataları bulup düzeltmek.",
          "Google Firebase Remote Config ve Installations: oyun ayarlarını uzaktan güncellemek için bir kurulum kimliği.",
          "Google Firebase Cloud Messaging: bildirimlere izin verirseniz bildirim gönderebilmek için cihaz bildirim jetonu.",
          "Google AdMob: reklam göstermek için cihaz bilgisi, IP adresi ve reklam etkileşimleri; ATT izni verirseniz reklam kimliği (IDFA) ile kişiselleştirilmiş reklam. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de reklam onayınız Google'ın onay penceresiyle (UMP) alınır.",
          "RevenueCat: uygulama içi satın almaları doğrulamak ve geri yüklemek için anonim bir kullanıcı kimliği ile satın alma geçmişi (ürün, tarih, fiyat). Ödeme Apple tarafından işlenir.",
        ],
        p: [
          "Bu hizmetler verileri kendi gizlilik politikalarına göre işler: Google (policies.google.com/privacy), RevenueCat (revenuecat.com/privacy).",
          "Google'ın, hizmetlerini kullanan uygulamalardan gelen bilgileri nasıl kullandığını policies.google.com/technologies/partner-sites adresinden, reklam kişiselleştirme tercihlerinizi adssettings.google.com adresinden inceleyebilirsiniz.",
        ],
      },
      {
        h: "Hukuki dayanaklar",
        li: [
          "Kişiselleştirilmiş reklam ve reklam kimliği (IDFA) kullanımı: açık rızanız (ATT izni ve Avrupa'da Google onay penceresi). Rızanızı istediğiniz zaman geri alabilirsiniz.",
          "Kişiselleştirilmemiş reklam, analitik ve çökme raporları: Uygulamayı ücretsiz sunmak, iyileştirmek ve güvenli çalıştırmak yönündeki meşru menfaatimiz.",
          "Satın alma doğrulama ve geri yükleme: sizinle yaptığımız sözleşmenin ifası.",
        ],
      },
      {
        h: "Takip ve reklam tercihleriniz",
        li: [
          "Takip iznini istediğiniz zaman iOS Ayarlar › Gizlilik ve Güvenlik › Takip bölümünden değiştirebilirsiniz.",
          "Avrupa'daki kullanıcılar reklam onayını Uygulama içinde Ayarlar › Gizlilik Seçenekleri'nden güncelleyebilir.",
          "Reklamları Kaldır satın alımı ile tüm reklamlar kapanır.",
        ],
      },
      {
        h: "Verilerin saklanması ve güvenliği",
        p: [
          "Analitik ve çökme verileri anonim kimliklerle ilişkilendirilir ve ilgili hizmetin saklama sürelerine göre tutulur. Veriler, hizmet sağlayıcıların altyapısında şifreli bağlantılarla aktarılır ve yurt dışındaki sunucularda işlenebilir.",
        ],
      },
      {
        h: "Çocuklar",
        p: [
          "Uygulama 13 yaş altındaki çocuklara yönelik değildir ve bu yaştaki çocuklardan bilerek kişisel veri toplamayız.",
        ],
      },
      {
        h: "Haklarınız",
        p: [
          `KVKK ve GDPR kapsamındaki erişim, düzeltme, silme ve itiraz haklarınızı kullanmak için ${mail} adresine yazabilirsiniz. Anonim kimlikler doğrudan size bağlı olmadığından, talebinizde cihazınızı tanımlamamıza yardımcı olacak bilgileri (ör. satın alma tarihi) paylaşmanız gerekebilir.`,
        ],
      },
      {
        h: "Değişiklikler ve iletişim",
        p: [
          `Bu politikayı güncelleyebiliriz; güncel sürüm her zaman bu sayfada yer alır. Sorularınız için: ${mail}`,
        ],
      },
    ],
  },
  en: {
    title: "Holes Privacy Policy",
    intro: `Effective date: ${HOLES_POLICY_DATE.en}. This policy explains what data the Holes mobile game ("the App"), developed by Yozapps, processes and why.`,
    sections: [
      {
        h: "Summary",
        li: [
          "No account is required; we never ask for your name, email or phone number.",
          "Your game progress and settings are stored only on your device.",
          "Your device's advertising identifier (IDFA) is used for ad personalization only if you allow App Tracking Transparency (ATT).",
          "Payments are processed by Apple; we never see your card details.",
          "We do not sell your data or share it with data brokers.",
        ],
      },
      {
        h: "Who we are",
        p: [
          `The App is developed and published by Yozapps (yozapps.com), an independent mobile app studio, which is the data controller for the data described in this policy. Contact: ${mail}`,
        ],
      },
      {
        h: "Data stored on your device",
        p: [
          "Level progress, diamond balance, owned and selected ball styles, and your language, sound, haptics, notification and one-hand preferences are stored locally on your device and are deleted when you delete the App.",
        ],
      },
      {
        h: "Third-party services and the data they collect",
        li: [
          "Google Firebase Analytics: in-app usage events (e.g. screen views, level start/finish), device model, OS version, language, approximate location (country/city level from IP) and a random, anonymous identifier generated by the App. Purpose: improving the game and its balance.",
          "Google Firebase Crashlytics: crash reports, error logs and device/version information. Purpose: finding and fixing bugs.",
          "Google Firebase Remote Config and Installations: an installation identifier used to update game settings remotely.",
          "Google Firebase Cloud Messaging: if you allow notifications, a device push token used to deliver them.",
          "Google AdMob: device information, IP address and ad interactions to serve ads; with ATT permission, the advertising identifier (IDFA) for personalized ads. In the EEA, UK and Switzerland your ad consent is collected through Google's consent form (UMP).",
          "RevenueCat: an anonymous user identifier and purchase history (product, date, price) to validate and restore in-app purchases. Payments are processed by Apple.",
        ],
        p: [
          "These services process data under their own privacy policies: Google (policies.google.com/privacy), RevenueCat (revenuecat.com/privacy).",
          "Learn how Google uses information from apps that use its services at policies.google.com/technologies/partner-sites and manage ad personalization at adssettings.google.com.",
        ],
      },
      {
        h: "Legal bases",
        li: [
          "Personalized ads and use of the advertising identifier (IDFA): your consent (ATT permission and, in Europe, Google's consent form). You can withdraw it at any time.",
          "Non-personalized ads, analytics and crash reporting: our legitimate interest in offering the App for free, improving it and keeping it running reliably.",
          "Purchase validation and restoring purchases: performance of our contract with you.",
        ],
      },
      {
        h: "Tracking and ad choices",
        li: [
          "You can change tracking permission at any time in iOS Settings › Privacy & Security › Tracking.",
          "Users in Europe can update their ad consent in the App under Settings › Privacy Options.",
          "The Remove Ads purchase turns off all ads.",
        ],
      },
      {
        h: "Retention and security",
        p: [
          "Analytics and crash data are linked to anonymous identifiers and kept according to each provider's retention periods. Data is transferred over encrypted connections and may be processed on servers outside your country.",
        ],
      },
      {
        h: "Children",
        p: [
          "The App is not directed to children under 13 and we do not knowingly collect personal data from them.",
        ],
      },
      {
        h: "Your rights",
        p: [
          `To exercise your rights of access, correction, deletion or objection under GDPR and similar laws, contact ${mail}. Because identifiers are anonymous, you may need to share details that help us identify your device (e.g. a purchase date).`,
        ],
      },
      {
        h: "Changes and contact",
        p: [
          `We may update this policy; the current version is always available on this page. Questions: ${mail}`,
        ],
      },
    ],
  },
};

export const holesSupport: { tr: LegalDoc; en: LegalDoc } = {
  tr: {
    title: "Holes Destek",
    intro: `Bir sorun mu yaşıyorsunuz ya da öneriniz mi var? Aşağıdaki sık sorulan sorulara göz atın veya bize ${mail} adresinden yazın. Genellikle 2 iş günü içinde yanıt veririz.`,
    sections: [
      {
        h: "Satın alımlarımı nasıl geri yüklerim?",
        p: [
          "Mağaza ekranının altındaki \"Satın Alımları Geri Yükle\" butonuna dokunun. Reklamları Kaldır satın alımı aynı Apple hesabıyla giriş yaptığınız tüm cihazlarda geri yüklenir. Elmas paketleri tüketilebilir ürünlerdir ve geri yüklenmez.",
        ],
      },
      {
        h: "Satın aldığım elmaslar görünmüyor",
        p: [
          "Uygulamayı tamamen kapatıp yeniden açın ve internet bağlantınızı kontrol edin. Sorun sürerse satın alma tarihini ve Apple'dan gelen makbuzdaki sipariş numarasını bize gönderin.",
        ],
      },
      {
        h: "Reklamlar ve gizlilik",
        p: [
          "Reklamları Kaldır satın alımı tüm reklamları kapatır. Takip iznini iOS Ayarlar › Gizlilik ve Güvenlik › Takip'ten, Avrupa'daysanız reklam onayınızı uygulama içinde Ayarlar › Gizlilik Seçenekleri'nden değiştirebilirsiniz.",
        ],
      },
      {
        h: "İade",
        p: [
          "Uygulama içi satın alımları Apple işlediği için iade talepleri reportaproblem.apple.com üzerinden yapılır.",
        ],
      },
      {
        h: "Kontroller ve tek el modu",
        p: [
          "Ayarlar › Tek El Modu'ndan joystick, ters joystick veya jiroskop kontrolünü seçebilirsiniz. Jiroskop modunda telefonu rahat tuttuğunuz açı otomatik olarak nötr kabul edilir.",
        ],
      },
      {
        h: "Bize ulaşın",
        p: [`E-posta: ${mail}`, "Lütfen cihaz modelinizi, iOS sürümünüzü ve sorunu kısaca belirtin."],
      },
    ],
  },
  en: {
    title: "Holes Support",
    intro: `Having trouble or have a suggestion? Check the FAQ below or email us at ${mail}. We usually reply within 2 business days.`,
    sections: [
      {
        h: "How do I restore my purchases?",
        p: [
          "Tap \"Restore Purchases\" at the bottom of the Store screen. Remove Ads is restored on every device signed in with the same Apple Account. Diamond packs are consumable and cannot be restored.",
        ],
      },
      {
        h: "My purchased diamonds are missing",
        p: [
          "Fully close and reopen the app and check your internet connection. If the problem continues, send us the purchase date and the order ID from your Apple receipt.",
        ],
      },
      {
        h: "Ads and privacy",
        p: [
          "The Remove Ads purchase turns off all ads. You can change tracking permission in iOS Settings › Privacy & Security › Tracking and, in Europe, your ad consent in the app under Settings › Privacy Options.",
        ],
      },
      {
        h: "Refunds",
        p: [
          "In-app purchases are processed by Apple, so refund requests are handled at reportaproblem.apple.com.",
        ],
      },
      {
        h: "Controls and one-hand mode",
        p: [
          "Choose joystick, inverted joystick or gyroscope controls in Settings › One-Hand Mode. In gyroscope mode, the angle you comfortably hold your phone at is treated as neutral.",
        ],
      },
      {
        h: "Contact us",
        p: [`Email: ${mail}`, "Please include your device model, iOS version and a short description of the issue."],
      },
    ],
  },
};
