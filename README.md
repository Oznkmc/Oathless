# Oathless

Valkar ordusundan kaçan şövalye Alden'in yavaş, sonu olmayan yolculuğu.
Tarayıcıda çalışan, tepeden görünüm bir piksel art oyun. Kurulum, derleme ya da resim/ses dosyası yok:
bütün çizimler ve müzik kodla üretilir.

## Oynamak

- **Kendi bilgisayarında:** `index.html` dosyasına çift tıkla.
- **İnternette:** Cloudflare Pages üzerinden (aşağıya bak).

Kayıt, oyunun açıldığı tarayıcıda tutulur (localStorage). Her oyuncunun ilerlemesi kendi tarayıcısında saklanır.

## Klasör yapısı

```
index.html              sadece tuval ve script etiketleri (yükleme sırası burada)
css/style.css
js/core/base.js         ekran, ölçekleme, rastgele sayı, gürültü
js/story/               haritanın bölgeleri ve hikâyeleri (chapters.js), uzun hikâyeler, kasaba hikâye parçaları
js/world/               yollar, köy, kasaba haritası, mevsimler, hava durumu, yol dokusu
js/gfx/                 renk paleti, sprite'lar, doğa karoları
js/audio/audio.js       ses efektleri ve prosedürel müzik
js/game/                oyun durumu ve kayıt, girdi, düşmanlar, güncelleme, hayatta kalma,
                        memory.js: Gezginin Defteri'nin hafızası (yerler, hikâyeler, günlük)
js/npc/                 köylüler, kasaba dostları, dostluk sistemi
js/events/              yol olayları, dinlenme yerleri, mesafe taşları,
                        cabin.js: Kayıkçı Wynn'in kulübesi (dostların yardımıyla onarım)
js/town/                han, meyhane oyunları, kasaba işleri, saklambaç
js/render/              dünyayı ve nesneleri çizmek
js/ui/                  ekran bilgileri (HUD), menüler, journal.js: defterin sayfaları
js/main.js              oyun döngüsü (en son yüklenir)
```

### Yeni dosya eklerken

Dosyalar modül değil, sıradan `<script>` dosyalarıdır ve hepsi aynı ortak alanı paylaşır. Bu yüzden:

1. Yeni dosyayı `index.html` içine, kullandığı tanımlardan **sonra** ekle.
   Örneğin yeni bir NPC dosyası `js/npc/friendship.js` dosyasından sonra gelmeli.
2. Bir dosya yüklenirken (fonksiyon içinde değil, dosyanın en üst seviyesinde) başka bir dosyadaki
   fonksiyonu çağıracaksa, o dosya daha önce yüklenmiş olmalı. Emin değilsen `n => fonksiyon(n)` gibi sar.

## Cloudflare Pages ile yayınlamak

1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Bu repoyu (`Oathless`) seç.
3. Ayarlar:
   - Framework preset: **None**
   - Build command: **boş bırak**
   - Build output directory: **/**
4. **Save and Deploy**. Sana `https://<proje-adı>.pages.dev` gibi bir adres verir; bu linki arkadaşına gönder.

Bundan sonra GitHub'a her gönderimde (push) site kendiliğinden güncellenir.

## Kayıtlar

Yolculuk tarayıcının hafızasında (localStorage) tutulur; kod: `js/game/saves.js`.
- Her sabah ve gün içinde her oyun saatinde kayıt alınır; sekme kapanırken de.
- Son 6 günün kaydı ayrı yedek olarak durur (Ana menü → Kayıtlar → Günlük Yedekler).
- "Yeni Yolculuk" eski yolculuğu silmez; Kayıtlar → Eski Yolculuğu Geri Getir.
- Okunamayan bir kayıt silinmez, kenara ayrılır.
- Kayıtlar → Kaydı İndir ile yolculuk bir `.json` dosyası olarak saklanır; başka bir tarayıcı ya da bilgisayarda Kayıt Yükle ile devam edilir.
- Tarayıcı verileri silinirse localStorage da silinir: arada bir kaydı indirmek en sağlam güvencedir.

## Kontroller

WASD yürü · J saldır · K atıl · E etkileşim · C kamp kur · Y ye · Q iksir · F Gezginin Defteri · M müzik ·
ESC menü · F11 veya çift tık tam ekran
