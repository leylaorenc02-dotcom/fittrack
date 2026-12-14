# Yapay zekâ kullanım raporu – FitTrack

Araç: ChatGPT. Bu rapor, yapay zekâ desteğiyle gerçekleştirilen kaynak kod hazırlığının teknik kaydıdır. Öğrencinin yaptığı bağımsız değişiklikler ve cihaz testleri teslimden önce öğrenci tarafından doldurulmalıdır.

## Özellik 1 – Aktivite paylaşımı
- Kullanılan istek: “hoca bizden bir proje istiyor yap” (üç ders belgesi bağlamında).
- Ek kütüphane: Yok; React Native'in Share API'si.
- Dosyalar: app/(main)/gecmis.js, utils/shareActivity.js.
- İşleyiş: aktivitePaylasimMetni aktivitenin türünü, tarihini, süresini, adımını, mesafesini ve hızını metne çevirir. paylas fonksiyonu sistem paylaşım arayüzünü açar.
- Karşılaşılan konu: GPS verisi kişiseldir.
- Çözüm: Koordinatlar ve kullanıcı UID değeri özet alanları arasına alınmadı.
- Otomatik test: Paylaşım metninin koordinat ve UID içermediği doğrulandı.
- Öğrencinin yaptığı değişiklikler: [Doldurulacak]
- Gerçek cihaz test sonucu: [Doldurulacak]
- İncelenecek kavramlar: Share API, async/await, hata kontrolü, kişisel veri minimizasyonu.

## Özellik 2 – Kişisel rekorlar
- Kullanılan istek: Aynı proje isteği ve laboratuvar föyü Adım 42, Görev 3.
- Ek kütüphane: Yok.
- Dosyalar: app/(main)/rekorlar.js, app/(main)/dashboard.js, app/(main)/_layout.js, utils/records.js.
- İşleyiş: useActivities ile gelen kayıtları rekorlariHesapla fonksiyonu değerlendirir; günlük adımlar toplanır, en uzak ve en uzun aktiviteler seçilir ve ardışık gün serisi çıkarılır.
- Karşılaşılan konu: Bir güne ait birden çok aktivite ve ay/yıl değişimleri.
- Çözüm: Map ile tarih bazında toplama, sıralama ve UTC gün farkı kullanıldı. Firestore veri modeli değiştirilmedi.
- Otomatik test: Aynı gün toplama, yıl geçişi, kesintili seri ve boş kayıt hesaplaması doğrulandı.
- Öğrencinin yaptığı değişiklikler: [Doldurulacak]
- Gerçek cihaz test sonucu: [Doldurulacak]
- İncelenecek kavramlar: Map, tarih işlemleri, Expo Router, hook'lar, Firestore verisinden türetilen durum.
## Gerçek Cihaz Testi ve Hata Çözümü

Uygulama Android cihazda Expo Go SDK 58 ile test edildi.
Firebase kullanıcı kaydı, giriş, aktivite kaydı,
Firestore veri aktarımı ve rozet sistemi doğrulandı.

Bildirim kanalının oluşturulması sırasında
NullPointerException hatasıyla karşılaşıldı.
Özel bildirim kanalı oluşturulamadığında varsayılan
bildirim kanalının kullanılmasını sağlayan hata
kontrolü eklendi ve bildirim testi başarılı oldu.