# ONE

ONE mobil uygulamasının ilk görsel prototipi (Expo / React Native).

## Çalıştırma

```bash
npm install
npx expo start
```

Telefonda **Expo Go** uygulamasıyla QR kodu okutun. Tarayıcıda önizleme için `npm run web`.

## İçerik

- Açılış: Koyu ekranda harf harf beliren animasyonlu **ONE** yazısı, ardından ana ekrana yumuşak geçiş.
- Ana ekran: Alttan biraz yukarıda, 5 eşit butonlu yüzen panel (Ana sayfa, Ekle, Koleksiyon, Keşfet, Ben).
- Koyu tema, beyaz/gri simgeler, kayan seçim göstergesi, yuvarlatılmış köşeler.

Veritabanı, yapay zekâ, üyelik veya harici servis içermez.

## Yapı

```
App.tsx                       Açılış → ana ekran akışı, sekme geçişleri
src/components/SplashIntro.tsx Açılış animasyonu
src/components/TabBar.tsx      Alt panel ve 5 buton
src/screens/TabScreen.tsx      Sekme ekranları (yer tutucu)
src/theme/colors.ts            Renk paleti
```
