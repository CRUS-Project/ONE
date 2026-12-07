# ONE

ONE mobil uygulamasının ilk görsel prototipi (Expo / React Native).

## Çalıştırma

```bash
npm install
npx expo start
```

Telefonda **Expo Go** uygulamasıyla QR kodu okutun. Tarayıcıda önizleme için `npm run web`.

## İçerik

- Açılış: Beyaz ekranda renk geçişli (turkuaz, mavi, mor, pembe) harfleri sırayla beliren **ONE** yazısı, ardından ana ekrana yumuşak geçiş.
- Ana ekran: Alttan biraz yukarıda, 5 eşit butonlu yüzen panel (Ana sayfa, Ekle, Koleksiyon, Keşfet, Ben).
- Açık tema, beyaz panel ve zarif gölge, kayan seçim göstergesi, yuvarlatılmış köşeler.

Veritabanı, yapay zekâ, üyelik veya harici servis içermez.

## Yapı

```
App.tsx                       Açılış → ana ekran akışı, sekme geçişleri
src/components/SplashIntro.tsx Açılış animasyonu
src/components/TabBar.tsx      Alt panel ve 5 buton
src/components/GradientText    Renk geçişli yazı (mobil ve web)
src/screens/TabScreen.tsx      Sekme ekranları (yer tutucu)
src/theme/colors.ts            Renk paleti
```
