# Lintu AI Yol Haritası — Sıfırdan Yapay Zeka Modeli Geliştirme & İleri Matematik Üssü (v4)

Üniversite başındaki ("her şeyin temeli"), bütçesi sıfıra yakın 5 gencin yapay zeka teknolojisini temelden kavraması, sıfırdan kendi dil modelini geliştirme sürecini çözmesi ve liseden araştırma düzeyine kadar ileri matematiği sistemli biçimde inşa etmesi için **Lintu marka tasarımıyla** hazırlanmış **%100 kaynaklı, seviye ve takvim odaklı, etkileşimli** web rehberidir.

- **Canlı GitHub Pages Adresi:** [https://yusufemir4.github.io/ai-sifirdan-yol-haritasi/](https://yusufemir4.github.io/ai-sifirdan-yol-haritasi/)
- **Yerel Kullanım:** Build aracı veya sunucu gerektirmez; `index.html` dosyasını tarayıcıda (`file://` üzerinden bile) doğrudan açabilirsiniz.

## v4 ile Gelen Yenilikler (İleri Matematik Üssü)

- **6. Sekme — İleri Matematik Üssü (Lise → Araştırma):** `M0`–`M8` arası 9 aşama ve 36 konu (`mt-0-1`..`mt-8-4`). Her aşamada ön koşullar, TAÜ & Almanca köprüsü, yapay zeka ve mühendislik karşılıkları, **"Neyi OKUMA?"** uyarı kutusu, altın standart doğrulanmış kaynaklar, pratik hedefler, anlama testleri ve aşama bitirme projesi.
- **Kişisel Matematik Planlayıcı:** Haftalık çalışma temposu (4–35 saat/hafta veya `prep` / `ambitious` / `beast` hazır tempoları), başlangıç/hedef aşama ve başlangıç tarihine göre toplam saat, hafta/ay süresi, tahmini bitiş tarihi ve haftalık **Teori (%30) / Aktif Problem (%55) / Tekrar (%15)** dağılımı.
- **Anti-Çöp Kaynak Filtresi, 4 Adımlı Çalışma Protokolü & Sokratik Matematik Koçu:** Verimsiz kaynak tuzaklarından korunma kuralları ve kopyalanabilir Sokratik Matematik Koçu sistem istemi.
- **TAÜ & Almanca Matematik Terimleri Sözlüğü:** Türk-Alman Üniversitesi bağlamına özel çalışma ipuçları ve canlı aramalı Almanca–Türkçe–İngilizce matematik terimleri tablosu.
- **Tam Entegre İlerleme & Sync:** İşaretlenen matematik konuları günlük 52 haftalık ısı haritasına otomatik işlenir, `LINTU3-...` Sync koduna geriye dönük uyumlu bitmask olarak eklenir ve Obsidian `.md` dışa aktarımına dahil edilir.

## v3 Çekirdek Özellikleri (Korunanlar)

- **Ferah Aydınlık Varsayılan Lintu Teması:** Göz yormayan sabah gökyüzü ve nane tonlarında (`#f4f9fb`) aydınlık varsayılan tema; tek tıkla koyu temaya (`data-theme="dark"`) geçiş.
- **6 Seviyeli Müfredat (24 Konu):** Seviye 0'dan (algoritma, Python, Linux/Git, Sokratik AI) Seviye 5'e (değerlendirme, kuantizasyon, vLLM sunum, çok modlu ve açık yayın) kadar net ön koşullar, pratik görevler ve **"Nerede İşe Yarar?"** gerçek mühendislik kutuları.
- **12 Aylık Yıllık, Aylık & Kişisel İlerleyiş Takvimi (48 Hafta + 52 Haftalık Isı Haritası):** 4 çeyreklik (`Ç1–Ç4`) kuş bakışı yıllık plan; başlangıç ayı seçicisi, 5 kişilik ekip odakları, günlük giriş/çalışma serisi ve haftalık görev kontrolü.
- **Zahmetsiz İlerleme & Kısa Sync Kodu (`LINTU3-...`):** `localStorage` + arka planda `IndexedDB` ile çift sessiz otomatik kayıt; cihazlar arası taşıma için kısa `LINTU3-...` kodu / `?sync=` bağlantısı, Obsidian `.md` ve JSON dışa aktarım.
- **7 Sekmeli Yapı:** `Başlangıç`, `Seviyeler`, `Takvim`, `Tarih & Olay Örgüsü`, `Araçlar` (VRAM & Chinchilla/FLOPs hesaplayıcıları, ücretsiz GPU merdiveni, bilimsel AI koçluğu, 5 kişilik ekip planı), `Kütüphane & Denetim` ve `İleri Matematik Üssü`.

## Teknik İçerik ve Doğrulama

- **84 Doğrulanmış Akademik Makale** + **140+ Ders, Kitap, Blog & Repo** + **7 Sıfır-Bütçe GPU/Hibe Kaynağı** + **9 Aşamalı İleri Matematik Müfredatı** (`data.js`, `lintu-extras.js`, `v3-curriculum.js`, `v4-math.js`).
- **GPU VRAM (`16N bayt`) & Chinchilla (`C ≈ 6ND`) Hesaplayıcıları** (`TinyStories 10M`, `GPT-2 124M`, `Llama 1B`, `Qwen 7B QLoRA` ön ayarlarıyla).
- **Yazar & Kurum Nitelik Karnesi:** Hakemli dergi dışındaki kaynakların yazar geçmişi ve kısıtları denetlenmiştir.
- **Not:** Veri etiği, telif ve KVKK/GDPR süreçleri sonraki faza bırakılmıştır; halka açık model/veri yayını öncesinde ayrıca ele alınmalıdır.

## Dosya Yapısı

- `index.html` — 7 sekmeli ana uygulama, İlerleme & Yedek modalı ve Lintu Maskot Turu
- `styles.css` — Aydınlık varsayılan Lintu CSS tokenları, koyu tema, seviye/takvim/matematik ve baskı stilleri
- `data.js` — 84 makale, 82 kronolojik dönüm noktası, 10 altyapı modülü ve doğrulanmış kaynaklar
- `lintu-extras.js` — 7 günlük başlangıç planı, 28 terimlik sözlük, 7 perdelik olay örgüsü
- `v3-curriculum.js` — 6 seviye (24 konu), 12 aylık / 48 haftalık takvim ve "Nerede İşe Yarar?" eşlemeleri
- `v4-math.js` — 9 aşamalı (36 konu) İleri Matematik Üssü müfredatı, Anti-Çöp kuralları, 4 adımlı çalışma protokolü, Sokratik Matematik Koçu istemi ve TAÜ Almanca terimler sözlüğü
- `app.js` — Durum yönetimi, `localStorage` + `IndexedDB` oto-kayıt, `LINTU3-` Sync kodu, VRAM/Chinchilla hesaplayıcıları ve İleri Matematik Üssü + Kişisel Planlayıcı mantığı
- `assets/brand/` — Lintu marka logoları ve maskot görselleri (`logo-full.png`, `mark.png`, `mascot-head.png`, `mascot.png`)
- `.nojekyll` — GitHub Pages statik sunum yapılandırması
