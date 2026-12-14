# FitTrack – Fiziksel Aktivite Takip Uygulaması

Mobil Programlama laboratuvar projesi. React Native, JavaScript ve Expo Router ile hazırlanmıştır. Firebase Authentication ve Cloud Firestore kullanır. Laboratuvar föyündeki klasör yapısı, veri modeli, pastel tema ve Marck Script / Andika fontları korunmuştur.

## Windows / Expo Go (SDK 58)

1. ZIP'i çıkarın. VS Code'da **fittrack** klasörünü açın.
2. VS Code terminalinde Node.js (önerilen güncel LTS, Node 22 veya üzeri) ve npm kurulu olduğunu kontrol edin.

    ```powershell
    node -v
    npm -v
    npm ci
    ```

3. Firebase'i aşağıdaki adımlarla yapılandırın. **Bu işlem yapılmadan uygulamada giriş/kayıt çalışmaz.**
4. Başlatın:

    ```powershell
    npx expo start --go --clear
    ```

5. Telefon ve bilgisayarı aynı Wi-Fi ağına bağlayın. SDK 58 destekleyen Expo Go ile QR kodunu okutun. Windows güvenlik duvarı sorarsa özel ağ için izin verin.
6. İhtiyaç halinde `npx expo-doctor` çalıştırın. Paket sürümü uyumsuzluğu varsa `npx expo install --fix`. LAN çalışmıyorsa Expo'nun sunduğu tunnel seçeneğini deneyin.

## Firebase bağlantısı

1. [Firebase Console](https://console.firebase.google.com/) üzerinden yeni bir proje oluşturun (örn. fittrack-leyla).
2. Project Overview > Web uygulaması (</>) ekleyin, uygulamaya FitTrack adını verin ve Web SDK yapılandırmasındaki altı alanı alın.
3. Authentication > Sign-in method > Email/Password yöntemini etkinleştirin.
4. Firestore Database > Create database ile veritabanı oluşturun. Rules sekmesine bu projedeki **firestore.rules** dosyasının tamamını yapıştırın, Publish'e basın. Test modu kurallarıyla bırakmayın.
5. PowerShell'de `Copy-Item .env.example .env` komutunu çalıştırın. .env içindeki değerleri doldurun:

    ```env
    EXPO_PUBLIC_FIREBASE_API_KEY=Firebase_apiKey
    EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=Firebase_authDomain
    EXPO_PUBLIC_FIREBASE_PROJECT_ID=Firebase_projectId
    EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=Firebase_storageBucket
    EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=Firebase_messagingSenderId
    EXPO_PUBLIC_FIREBASE_APP_ID=Firebase_appId
    ```

   Alternatif olarak föydeki gibi config/firebase.js içindeki örnek değerler doğrudan değiştirilebilir. Sunucu yönetici anahtarı veya gerçek kullanıcı şifresi kullanmayın. Expo'yu yeniden başlatın.

Firebase yapılandırması bir istemci yapılandırmasıdır; erişimi güvenlik kuralları denetler. .env Git'e eklenmez. Öğretim amaçlı rozet sistemi istemci tarafında hesaplanır.

## Temel özellikler

- Kullanıcı kaydı, oturum açma ve kapatma, şifre sıfırlama, kalıcı oturum.
- Dashboard, günlük hedef ve toplamlar.
- Yürüyüş, koşu ve bisiklet; başlat/duraklat/devam/bitir; manuel aktivite.
- Ön plan GPS takibi, Haversine mesafesi, hız hesabı, segmentli rota haritası.
- Pedometer (desteklenmeyen cihazlarda manuel giriş), Accelerometer ve Gyroscope.
- Aktivite geçmişi: filtreleme, rota görüntüleme, düzenleme ve silme.
- Günlük, haftalık ve aylık istatistikler.
- Altı otomatik başarı rozeti, profil ve hedef ayarları.
- Yerel hatırlatıcı, test, hedef ve rozet bildirimleri.

## İki ek geliştirme

1. **Aktivite paylaşımı:** Geçmiş ekranındaki Aktiviteyi Paylaş düğmesi React Native Share API ile aktivite özetini açar. GPS koordinatları ve kullanıcı kimliği paylaşılmaz.
2. **Kişisel rekorlar:** Ana Sayfa > Kişisel Rekorlarım. En uzun süre, en uzak mesafe, en yüksek günlük toplam adım ve en uzun ardışık aktivite serisi hesaplanır. Firestore'da ek koleksiyon gerekmez.

## Klasörler ve veri modeli

- app/: Expo Router ekranları ve navigasyon.
- components/: ortak UI, hedef göstergesi ve rota.
- config/: Firebase yapılandırması.
- constants/: tema ve rozet tanımları.
- context/: kimlik doğrulama ve oturum.
- hooks/: Firestore gerçek zamanlı dinleme ve aktivite takibi.
- services/: Firestore CRUD ve yerel bildirimler.
- utils/: hesaplamalar, rekorlar ve paylaşım metni.
- tests/: otomatik hesaplama ve gizlilik testleri.

Firestore: users/{uid}, users/{uid}/activities/{activityId}, users/{uid}/achievements/{badgeId}. Aktivite dokümanları type, steps, stepSource, duration, distance, distanceSource, calories, speed, date, goalAtSave, route, createdAt alanlarını içerir.

## Test ve teslim

`npm test` ile hesaplamaları test edin. TEST_KONTROL_LISTESI.md dosyasındaki gerçek cihaz testlerini tamamlayın. YAPAY_ZEKA_KULLANIM_RAPORU.md taslağını kendi gerçekleştirdiğiniz değişiklikler ve gerçek testler ile tamamlayın.

Firebase bağlantısı ve fiziksel cihaz sensörleri bu kaynak paketi hazırlanırken doğrulanmadı. GPS yalnızca ön planda çalışır; adım sayar Expo Go/cihaz desteğine bağlıdır. Mesafe ve kalori tahminidir. Yerel bildirimler için cihaz izni gerekir.

## GitHub teslimi

GitHub'da fittrack isimli boş bir repository oluşturun. Ardından proje klasöründe:

```powershell
git init
git add .
git commit -m "FitTrack mobile activity tracker"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADI/fittrack.git
git push -u origin main
```

Google Classroom'daki teslim formuna bağlantıyı ve istenen ekran görüntülerini ekleyin. Gerçek e-posta, kişisel GPS verisi ve gerçek şifreleri paylaşmayın.
