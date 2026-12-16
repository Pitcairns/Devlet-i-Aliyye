# Devlet-i Aliyye

**Osmanlı’dan Cumhuriyet’e interaktif tarih atlası ve sanal müze**

İstanbul’un silüeti 1452’den 1600’e nasıl değişti? Cumhuriyet’in ilanını 1923 tarihli kanunun hangi satırında okuyabiliriz? Devlet-i Aliyye’de aynı dönemi bir harita, bir insanın hayatı ve bir arşiv belgesi üzerinden inceleyebilirsiniz.

![Haliç’ten görülen İstanbul kıyıları, surları ve kubbeleri](dist/city/1.webp)

*İstanbul 360° · Haliç’ten tarihî yarımadaya bakış, 1600 yılı için hazırlanan temsili panorama.*

[Hızlı başlangıç](#hızlı-başlangıç) · [Gezi rotaları](#gezi-rotaları) · [Geliştirme](#geliştirme) · [Kaynaklar ve kullanım hakları](#kaynaklar-ve-kullanım-hakları)

## Hızlı başlangıç

Python 3 ile siteyi ek paket kurmadan gezebilirsiniz. [ZIP dosyasını indirin](https://github.com/Pitcairns/Devlet-i-Aliyye/archive/refs/heads/main.zip), arşivi açın ve `package.json` dosyasının bulunduğu klasörde terminali başlatın. Git kullanıyorsanız aşağıdaki üç komutu sırayla çalıştırın. ZIP indirdiyseniz yalnızca son komutu çalıştırın.

```bash
git clone https://github.com/Pitcairns/Devlet-i-Aliyye.git
cd Devlet-i-Aliyye
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Windows’ta son komutta `python3` yerine `py` kullanabilirsiniz. Terminali açık tutup [ana sayfaya](http://127.0.0.1:4173/) gidin. Sayfayı kaydırarak veya yön tuşlarıyla sekiz ana bölüm arasında gezinin. **Keşfet** menüsünden tüm koleksiyonlara ulaşabilirsiniz.

> Aşağıdaki ziyaret bağlantıları bilgisayarınızda çalışan siteyi açar. Statik önizlemede ilerlemeniz tarayıcıda saklanır. Hesap eşitleme, çevrimiçi karşılaşmalar ve ortak puan tablosu için sunucu gerekir.

## Gezi rotaları

### 1. İstanbul’u aynı noktadan üç kez görün

[İstanbul 360°](http://127.0.0.1:4173/?bolum=city) içinde **Süleymaniye** düğmesini seçin. **1453 öncesi ve sonrası** görünümünde ayırıcı çizgiyi kaydırarak 1452 ile 1600’ü karşılaştırın. Ardından **Osmanlı ve bugün** seçeneğine geçin. Aynı kıyı şeridinde hangi yapıların ve köprülerin belirdiğine bakın.

### 2. Bir kanunu kendi sayfasından okuyun

[Dijital devlet arşivinde](http://127.0.0.1:4173/?bolum=records) **Cumhuriyet’in kuruluşu** kategorisini seçin. [1923 tarihli metinde](http://127.0.0.1:4173/?bolum=records&belge=law) “Türkiye Devletinin şekli Hükümeti, Cumhuriyettir” ifadesini büyüteçle bulun. Satır açıklamalarını izleyerek 1921 metninden hangi ifadelerin korunduğunu inceleyin.

### 3. Atatürk’ün hayatını belgelerle izleyin

[Selânik’te bir çocuk](http://127.0.0.1:4173/?bolum=ataturk&konu=hayati&yazi=selanik) yazısında **Dinle** düğmesini deneyin. [Haritada](http://127.0.0.1:4173/?bolum=ataturk&konu=rota) 16 durak arasında ilerleyin. Son olarak [Soyadı Kanunu’nu](http://127.0.0.1:4173/?bolum=ataturk&konu=belgeler&sayfa=5) açıp **İki kanunu karşılaştır** düğmesiyle Haziran ve Kasım 1934’te kabul edilen iki ayrı kanunu yan yana okuyun.

Atatürk koleksiyonunda 26 yazı, 20 tarihî fotoğraf ve 11 belge kaydı bulunur. Hayatı bölümünün ilk üç Türkçe yazısı ElevenLabs ile önceden seslendirildi. Diğer yazılarda sesli okuma, tarayıcının ve cihazın sunduğu seslere bağlıdır. Piyano eşliğinin ses düzeyini ayrıca ayarlayabilirsiniz.

## Koleksiyonlar ve atölyeler

<p align="center">
  <img src="dist/payitaht.webp" width="32%" alt="Padişahlar bölümünün temsili saray ve şehir tasviri">
  <img src="dist/tile.webp" width="32%" alt="Kültür ve Sanat bölümünde bir çini ustasının temsili tasviri">
  <img src="dist/meclis.webp" width="32%" alt="Millî Mücadele bölümünün temsili Meclis tasviri">
</p>

| Bölüm | Neler yapabilirsiniz? |
| --- | --- |
| [Tarih şeridi](http://127.0.0.1:4173/?bolum=chrono) ve [Padişahlar](http://127.0.0.1:4173/?bolum=rulers) | 1299–1938 arasındaki 215 olayı dönemlere göre süzün. 36 padişahın icraatlarını ilgili olaylarla birlikte okuyun. |
| [Sanal müze](http://127.0.0.1:4173/?bolum=hall) | Sergi salonlarında gezin, İznik testisi gibi eserleri üç boyutlu inceleyin ve sesli rehberi dinleyin. |
| [Dijital devlet arşivi](http://127.0.0.1:4173/?bolum=records) | 49 kayıt içinde diplomatik yazışmaları, antlaşmaları, basılı eserleri ve eski şehir fotoğraflarını araştırın. |
| [Osmanlıca atölyesi](http://127.0.0.1:4173/?bolum=script) | Harflerin başta, ortada ve sonda aldığı biçimleri öğrenin. Sözlük ve okuma alıştırmalarıyla pratik yapın. |
| [Tarih kütüphanesi](http://127.0.0.1:4173/?bolum=books) | Seyahatnâme, Nutuk ve Târîh-i Naîmâ’dan seçilen metinlerde arama yapın. |
| [Tarih oyunları](http://127.0.0.1:4173/?bolum=gamehub) | Sadrazam olarak kararlar alın, kervan ticaretini yönetin veya bir şehir kurun. |

Arayüz Türkçe ve İngilizce içerik sunar. Almanca, Arapça, Fransızca, İspanyolca ve Japonca seçeneklerinde otomatik çeviri kullanılır. Bazı metinler ve ses kayıtları özgün dilinde kalır.

## Geliştirme

Node.js 22 veya 24 ve npm ile depo kökünde çalışın. Statik önizleme açıksa önce `Ctrl+C` ile durdurun. İki yöntem de varsayılan olarak `4173` numaralı bağlantı noktasını kullanır.

```bash
npm ci
npm run dev
```

`npm run dev` önce projeyi derler, ardından yerel Cloudflare Workers ortamını Wrangler ile başlatır. Farklı bir bağlantı noktası için `npm run dev -- --port 4300` kullanın.

| Dosya veya klasör | İşlevi |
| --- | --- |
| [dist/index.html](dist/index.html) ve [dist/app.js](dist/app.js) | Ana sayfa, bölüm geçişleri ve gezinme |
| [dist/new/paths.js](dist/new/paths.js) | Keşfet menüsü ve `?bolum=` bağlantıları |
| [dist/ata/](dist/ata/) | Atatürk yazıları, fotoğraf künyeleri, belgeler ve ses oynatıcısı |
| [src/gallery.js](src/gallery.js) | Three.js ile oluşturulan müze ve 3B sahnelerin giriş noktası |
| [src/build.mjs](src/build.mjs) | Tarayıcı dosyalarını ve Worker çıktısını hazırlayan derleme adımı |
| [src/server.mjs](src/server.mjs), [db/](db/) ve [drizzle/](drizzle/) | Profil, sıralama, karşılaşmalar ve D1 veritabanı şeması |

**Bu projede `dist/` kaynak dosyaları da içerir.** Klasörü silmeyin. `npm run build`, `src/gallery.js` üzerinden `dist/museum.js` dosyasını üretir. Yayın çıktıları `dist/client/` ve `dist/server/` altına yazılır. Değişiklikleri kaynak dosyalarda yapıp yeniden derleyin.

### Sunucu ve yayınlama

Statik barındırma için `npm run build` sonrasında `dist/client/` içeriğini kullanın. GitHub Pages statik bölümleri sunabilir. `/api/profile`, `/api/rank` ve `/api/match` uçları için ayrıca bir Worker ve D1 veritabanı gerekir.

[Wrangler yapılandırmasındaki](wrangler.jsonc) veritabanı kimliği örnektir. Yerel D1 tablolarını hazırlamak için `npm ci` sonrasında aşağıdaki komutu çalıştırın.

```bash
npx wrangler d1 migrations apply divan --local
```

> [!IMPORTANT]
> Sunucu, kullanıcı kimliğini barındırma ortamının sağladığı `oai-authenticated-user-id` başlığından okur. Başka bir ortamda API’yi internete açmadan önce güvenilir bir kimlik doğrulama katmanı kurun. İstemciden gelen bu başlığı doğrudan kabul etmeyin. Yerel veritabanını kurmak tek başına kullanıcı oturumu oluşturmaz.

## Kaynaklar ve kullanım hakları

İstanbul panoramaları, bazı portreler ve sahne çizimleri temsili görselleştirmelerdir. Arşiv belgeleri ve tarihî fotoğraflar kendi kaynak kayıtlarıyla sunulur. Simülasyonlarda görülen sonuçlar, oyuncunun kararlarına göre hesaplanan eğitim senaryolarıdır.

- **Tarih ve arşiv** · [Atatürk kaynakçası](dist/ata/refs.js) · [Fotoğraf ve kanun künyeleri](dist/ata/sources.js) · [Belge kayıtları](dist/documents/data.js) · [Ek arşiv kaynakları](dist/inside/sources.js)
- **3B içerik** · [Müze modelleri ve üreticileri](dist/divan/models/credits.json) · [Hazine dairesi](dist/vault/sources.txt) · [Coğrafi veriler](dist/worlds/credits.txt)
- **Yazılım ve yazı tipleri** · [Three.js](dist/three-license.txt) · [Cormorant Garamond](dist/cormorant-garamond-license.txt) · [Manrope](dist/manrope-license.txt) · [Amiri](dist/new/amiri-license.txt)

Depoda proje genelini kapsayan bir lisans bulunmuyor. Bir görseli, modeli veya ses kaydını yeniden kullanmadan önce o eserin lisansını ve atıf koşullarını kontrol edin.

## Katkıda bulunma

Tarihî bir düzeltme için [yeni bir konu açın](https://github.com/Pitcairns/Devlet-i-Aliyye/issues/new). İlgili bölümün adını, mevcut ifadeyi, önerdiğiniz düzeltmeyi ve mümkünse kaynağın sayfa numarasını ekleyin. Teknik hatalarda tarayıcı adını ve hatayı yeniden oluşturan adımları paylaşın.
