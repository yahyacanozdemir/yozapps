import { ONETAPJUMP_POLICY_DATE, SUPPORT_EMAIL, type LegalDoc } from "@/lib/legal";

const mail = SUPPORT_EMAIL;
const date = ONETAPJUMP_POLICY_DATE;

// ---------------------------------------------------------------------------
// One Tap Jump Gizlilik Politikası — uygulamadaki gerçek veri akışına göre yazıldı
// (oneTapJump/TapJumpKit/Sources/TJServices):
// Firebase Analytics, Crashlytics, Remote Config, Cloud Messaging,
// Firebase Anonymous Auth + Firestore (isteğe bağlı dünya sıralaması: takma ad,
// ülke, en iyi skor, top görünümü), Google AdMob (+ ATT / UMP) ve RevenueCat
// (Holes ile aynı model), cihazda kayıt.
// SDK değişirse bu metni ve App Store "App Privacy" beyanını birlikte güncelle.
// ---------------------------------------------------------------------------

export const oneTapJumpPrivacy: { tr: LegalDoc; en: LegalDoc } = {
  tr: {
    title: "One Tap Jump Gizlilik Politikası",
    intro: `Yürürlük tarihi: ${date.tr}. Bu politika, Yozapps tarafından geliştirilen One Tap Jump mobil oyununun ("Uygulama") hangi verileri neden işlediğini açıklar.`,
    sections: [
      {
        h: "Özet",
        li: [
          "Hesap oluşturmanız gerekmez; adınızı, e-postanızı veya telefon numaranızı istemeyiz.",
          "Oyun ilerlemeniz ve ayarlarınız cihazınızda saklanır.",
          "Dünya sıralamasına katılmak isteğe bağlıdır; katılırsanız yalnızca seçtiğiniz takma ad, ülke, en iyi skorunuz ve top görünümünüz diğer oyunculara gösterilir.",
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
          "En iyi skor, elmas bakiyesi, sahip olunan ve seçili top görünümleri, sıralama profiliniz ile dil, ses, titreşim ve bildirim tercihleri cihazınızda yerel olarak tutulur. Uygulamayı sildiğinizde bu veriler de silinir.",
        ],
      },
      {
        h: "Dünya sıralaması (isteğe bağlı)",
        p: [
          "Profil ekranından sıralamaya katılırsanız, Uygulama sizin için Firebase Authentication üzerinden anonim bir kullanıcı kimliği oluşturur ve Google Cloud Firestore'a şu bilgileri kaydeder: seçtiğiniz takma ad, seçtiğiniz ülke, en iyi skorunuz, sıralamada görünen top görünümü ve son güncelleme zamanı. Takma adınız, ülkeniz, skorunuz ve top görünümünüz Uygulamayı kullanan diğer oyunculara herkese açık olarak gösterilir.",
          "Gerçek adınızı veya sizi tanımlayabilecek bir bilgiyi takma ad olarak kullanmamanızı öneririz. Saldırgan veya uygunsuz takma adları kaldırma hakkımız saklıdır.",
          "Profil ekranındaki listeden ayrılma seçeneğiyle istediğiniz an sıralamadan çıkabilirsiniz; bu işlem sıralama kaydınızı ve takma adınızı sunucularımızdan kalıcı olarak siler.",
        ],
      },
      {
        h: "Üçüncü taraf hizmetler ve topladıkları veriler",
        li: [
          "Google Firebase Analytics: uygulama içi kullanım olayları (ör. ekran görüntüleme, oyun başlatma/bitirme, mağaza etkileşimleri), oyun tercihleri ve en iyi skor gibi özet bilgiler, cihaz modeli, işletim sistemi sürümü, dil, yaklaşık konum (IP'den ülke/şehir düzeyinde) ve rastgele, anonim bir kimlik. Amaç: oyunu ve dengesini iyileştirmek.",
          "Google Firebase Crashlytics: çökme raporları, hata kayıtları ve cihaz/sürüm bilgisi. Amaç: hataları bulup düzeltmek.",
          "Google Firebase Remote Config ve Installations: oyun ayarlarını uzaktan güncellemek için bir kurulum kimliği.",
          "Google Firebase Cloud Messaging: bildirimlere izin verirseniz bildirim gönderebilmek için cihaz bildirim jetonu.",
          "Google Firebase Authentication ve Cloud Firestore: yalnızca dünya sıralamasına katılırsanız, yukarıda açıklanan anonim kimlik ve sıralama verileri.",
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
          "Avrupa'daki kullanıcılar reklam onayını Uygulama içindeki gizlilik seçeneklerinden güncelleyebilir.",
          "Bildirim iznini iOS Ayarlar › Bildirimler › One Tap Jump bölümünden kapatabilirsiniz.",
          "Reklamları Kaldır satın alımı ile reklamlar kapanır.",
        ],
      },
      {
        h: "Verilerin saklanması ve güvenliği",
        p: [
          "Sıralama verileri, siz listeden ayrılana kadar saklanır. Analitik ve çökme verileri anonim kimliklerle ilişkilendirilir ve ilgili hizmetin saklama sürelerine göre tutulur. Veriler şifreli bağlantılarla aktarılır, erişim kurallarla sınırlandırılır ve hizmet sağlayıcıların yurt dışındaki sunucularında işlenebilir.",
        ],
      },
      {
        h: "Çocuklar",
        p: [
          "Uygulama 13 yaş altındaki çocuklara yönelik değildir ve bu yaştaki çocuklardan bilerek kişisel veri toplamayız. Böyle bir verinin toplandığını fark edersek sileriz.",
        ],
      },
      {
        h: "Haklarınız ve veri silme",
        p: [
          "Sıralama verilerinizi Uygulama içinden listeden ayrılarak doğrudan silebilirsiniz. Cihazdaki tüm veriler Uygulamayı sildiğinizde kaldırılır.",
          `KVKK ve GDPR kapsamındaki erişim, düzeltme, silme ve itiraz haklarınızı kullanmak için ${mail} adresine yazabilirsiniz. Anonim kimlikler doğrudan size bağlı olmadığından, talebinizde kaydınızı bulmamıza yardımcı olacak bilgileri (ör. sıralamadaki takma adınız veya satın alma tarihi) paylaşmanız gerekebilir.`,
        ],
      },
      {
        h: "Değişiklikler ve iletişim",
        p: [
          `Bu politikayı güncelleyebiliriz; güncel sürüm her zaman bu sayfada yer alır ve yürürlük tarihi yukarıda belirtilir. Sorularınız için: ${mail}`,
        ],
      },
    ],
  },
  en: {
    title: "One Tap Jump Privacy Policy",
    intro: `Effective date: ${date.en}. This policy explains what data the One Tap Jump mobile game ("the App"), developed by Yozapps, processes and why.`,
    sections: [
      {
        h: "Summary",
        li: [
          "No account is required; we never ask for your name, email or phone number.",
          "Your game progress and settings are stored on your device.",
          "Joining the world leaderboard is optional; if you join, only the nickname, country, best score and ball style you choose are shown to other players.",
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
          "Your best score, diamond balance, owned and selected ball styles, leaderboard profile, and your language, sound, haptics and notification preferences are stored locally on your device and are deleted when you delete the App.",
        ],
      },
      {
        h: "World leaderboard (optional)",
        p: [
          "If you join the leaderboard from the Profile screen, the App creates an anonymous user ID for you through Firebase Authentication and stores the following in Google Cloud Firestore: the nickname you choose, the country you choose, your best score, the ball style shown on the board and the time of the last update. Your nickname, country, score and ball style are publicly visible to other players of the App.",
          "We recommend not using your real name or anything that identifies you as a nickname. We may remove offensive or inappropriate nicknames.",
          "You can leave the board at any time from the Profile screen; doing so permanently deletes your leaderboard entry and frees your nickname on our servers.",
        ],
      },
      {
        h: "Third-party services and the data they collect",
        li: [
          "Google Firebase Analytics: in-app usage events (e.g. screen views, run start/finish, store interactions), summary values such as game preferences and best score, device model, OS version, language, approximate location (country/city level from IP) and a random, anonymous identifier. Purpose: improving the game and its balance.",
          "Google Firebase Crashlytics: crash reports, error logs and device/version information. Purpose: finding and fixing bugs.",
          "Google Firebase Remote Config and Installations: an installation identifier used to update game settings remotely.",
          "Google Firebase Cloud Messaging: if you allow notifications, a device push token used to deliver them.",
          "Google Firebase Authentication and Cloud Firestore: only if you join the world leaderboard, the anonymous ID and leaderboard data described above.",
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
          "Users in Europe can update their ad consent from the privacy options in the App.",
          "You can turn off notifications in iOS Settings › Notifications › One Tap Jump.",
          "The Remove Ads purchase turns off ads.",
        ],
      },
      {
        h: "Retention and security",
        p: [
          "Leaderboard data is kept until you leave the board. Analytics and crash data are linked to anonymous identifiers and kept according to each provider's retention periods. Data is transferred over encrypted connections, access is restricted by security rules, and it may be processed on providers' servers outside your country.",
        ],
      },
      {
        h: "Children",
        p: [
          "The App is not directed to children under 13 and we do not knowingly collect personal data from them. If we learn that such data was collected, we will delete it.",
        ],
      },
      {
        h: "Your rights and data deletion",
        p: [
          "You can delete your leaderboard data directly in the App by leaving the board. All on-device data is removed when you delete the App.",
          `To exercise your rights of access, correction, deletion or objection under GDPR and similar laws, contact ${mail}. Because identifiers are anonymous, you may need to share details that help us find your record (e.g. your leaderboard nickname or a purchase date).`,
        ],
      },
      {
        h: "Changes and contact",
        p: [
          `We may update this policy; the current version is always available on this page with its effective date shown above. Questions: ${mail}`,
        ],
      },
    ],
  },
};

export const oneTapJumpSupport: { tr: LegalDoc; en: LegalDoc } = {
  tr: {
    title: "One Tap Jump Destek",
    intro: `Bir sorun mu yaşıyorsunuz ya da öneriniz mi var? Aşağıdaki sık sorulan sorulara göz atın veya bize ${mail} adresinden yazın. Genellikle 2 iş günü içinde yanıt veririz.`,
    sections: [
      {
        h: "Nasıl oynanır?",
        p: [
          "Ekrana basılı tutarak nişan alın, bırakarak zıplayın. Olabildiğince yükseğe tırmanın ve en iyi skorunuzu geliştirin.",
        ],
      },
      {
        h: "Dünya sıralaması",
        p: [
          "Profil ekranından bir takma ad ve ülke seçerek sıralamaya katılabilirsiniz. Aynı ekrandaki ayrılma seçeneğiyle istediğiniz an listeden çıkabilirsiniz; kaydınız ve takma adınız sunucularımızdan silinir. Gerçek adınızı takma ad olarak kullanmamanızı öneririz.",
        ],
      },
      {
        h: "Reklamları Kaldır satın alımım görünmüyor",
        p: [
          "Reklamları Kaldır satın alımı Apple hesabınıza bağlıdır. Uygulamayı yeniden yükledikten veya yeni bir cihaza geçtikten sonra görünmüyorsa aynı Apple hesabıyla giriş yaptığınızdan emin olun; sorun sürerse satın alma tarihini ve Apple makbuzundaki sipariş numarasını bize gönderin. Elmas paketleri tüketilebilir ürünlerdir ve geri yüklenmez.",
        ],
      },
      {
        h: "Reklamlar ve gizlilik",
        p: [
          "Takip iznini iOS Ayarlar › Gizlilik ve Güvenlik › Takip bölümünden değiştirebilirsiniz. Toplanan veriler hakkında ayrıntılar Gizlilik Politikası'nda yer alır.",
        ],
      },
      {
        h: "İade",
        p: [
          "Uygulama içi satın alımları Apple işlediği için iade talepleri reportaproblem.apple.com üzerinden yapılır.",
        ],
      },
      {
        h: "Bize ulaşın",
        p: [`E-posta: ${mail}`, "Lütfen cihaz modelinizi, iOS sürümünüzü ve sorunu kısaca belirtin."],
      },
    ],
  },
  en: {
    title: "One Tap Jump Support",
    intro: `Having trouble or have a suggestion? Check the FAQ below or email us at ${mail}. We usually reply within 2 business days.`,
    sections: [
      {
        h: "How do I play?",
        p: [
          "Hold the screen to aim and release to leap. Climb as high as you can and beat your best score.",
        ],
      },
      {
        h: "World leaderboard",
        p: [
          "Join the leaderboard from the Profile screen by choosing a nickname and country. You can leave at any time from the same screen; your entry and nickname are deleted from our servers. We recommend not using your real name as a nickname.",
        ],
      },
      {
        h: "My Remove Ads purchase is missing",
        p: [
          "Remove Ads is tied to your Apple Account. If it is missing after reinstalling or switching devices, make sure you are signed in with the same Apple Account; if the problem continues, send us the purchase date and the order ID from your Apple receipt. Diamond packs are consumable and cannot be restored.",
        ],
      },
      {
        h: "Ads and privacy",
        p: [
          "You can change tracking permission in iOS Settings › Privacy & Security › Tracking. See the Privacy Policy for details on the data we collect.",
        ],
      },
      {
        h: "Refunds",
        p: [
          "In-app purchases are processed by Apple, so refund requests are handled at reportaproblem.apple.com.",
        ],
      },
      {
        h: "Contact us",
        p: [`Email: ${mail}`, "Please include your device model, iOS version and a short description of the issue."],
      },
    ],
  },
};
