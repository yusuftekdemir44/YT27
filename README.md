# YT27 – Futbol Lig Başkanı

Mobil uyumlu, GitHub Pages üzerinde çalışan başlangıç futbol yönetim simülasyonu.

## Kurulum
1. ZIP'i aç.
2. İçindeki `index.html`, `style.css`, `app.js`, `data/` klasörünü GitHub deposunun kök dizinine yükle.
3. GitHub → Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
4. Yayınlanan Pages bağlantısını aç.

## Bu sürümde çalışanlar
- 2026/27 için TFF'nin yayımladığı 18 Süper Lig ve 20 1. Lig kulübü isimleri
- Lig puan tabloları ve hafta simülasyonu (basitleştirilmiş rastgele skor motoru)
- Kulüp bütçesi ve borç düzenleme
- Kaynakta listelenen örnek FC 27 reytingli oyuncu kayıtları
- Basit otomatik transfer turu
- Tarayıcıda yerel kayıt, JSON dışa/içe aktarma

## Veri doğruluğu notu
Bu paket, tam kadro veritabanı değildir. `data/database.json` içindeki oyuncu listesi, arama sonucunda görülebilen 20 örnek oyuncuyla sınırlıdır. 1. Lig ve diğer kulüplerin eksiksiz oyuncu kadroları bu pakete eklenmemiştir. Reytingler topluluk veri tabanından alınan referanslardır; EA'nın resmî lisanslı veri aktarımı değildir. Piyasa değerleri de başlangıç için gösterge niteliğindedir; Transfermarkt'ın doğrulanmış oyuncu bazlı değerlerinin tamamı olarak sunulmaz. Kulüp başlangıç bütçeleri ve borçları örnek varsayımlardır ve oyunda düzenlenebilir.

## Önemli teknik sınırlar
- Oyun verileri bu tarayıcıda saklanır; cihazlar arasında otomatik senkronizasyon yoktur.
- Simülasyon motoru ilk prototiptir; fikstür/maç motoru, sözleşme, maaş, sakatlık, kart, altyapı, kupa ve terfi/düşme sistemleri sonraki geliştirme aşamasındadır.
- Tüm dosyalar statik web uygulamasıdır; sunucu veya çevrimiçi çok oyunculu özellik içermez.

## Kaynaklar
- TFF 2026/27 resmî A takım listeleri: https://www.tff.org/default.aspx?2707pg=7&ftxtID=51360&pageID=204
- FC 27 Türkiye Süper Lig oyuncu reytingleri (topluluk veri sayfası): https://eafc27.wiki/leagues/turkey-super-lig/
- Transfermarkt Süper Lig 2026/27 katılımcıları/kadro değerleri: https://www.transfermarkt.com.tr/super-lig/teilnehmer/pokalwettbewerb/TR1/saison_id/2026
