# Staj ve İş İlanı Panosu

Web Teknolojileri dersi kapsamında geliştirilen bu proje; staj ve iş ilanlarını JSON veri kaynağından dinamik olarak listeleyen, alan ve anahtar kelimeye göre filtreleme sunan, seçilen ilanları tarayıcı belleğinde (`localStorage`) saklayan ve doğrulamalı başvuru formu içeren tek sayfalık bir web uygulamasıdır.

## Canlı Önizleme ve Depo

- **Canlı Uygulama (GitHub Pages):** https://sevvalcn.github.io/webtek-ilan-panosu/
- **Kaynak Kod Deposu:** https://github.com/Sevvalcn/webtek-ilan-panosu

## Özellikler

- **Anlamsal HTML5 İskeleti:** Erişilebilirlik kurallarına uygun `<header>`, `<nav>`, `<main>`, `<section>` ve `<footer>` yapısı, `role="status"` durum bildirimleri ve etiketli (`<label>`) form denetimleri.
- **Dinamik İlan Listeleme (`fetch` API):** `ilanlar.json` dosyasından asenkron olarak okunan 10 adet staj ve iş ilanı; yükleniyor, boş, hata ve veri durumlarına göre kullanıcıya bildirilir.
- **Alan Süzgeci ve Canlı Arama:** İlanlar çalışma alanına (`Ön yüz`, `Arka uç`, `Veri`, `Sistem`) ve pozisyon/firma adına göre büyük-küçük harf duyarsız olarak eşzamanlı filtrelenir.
- **Başvuracaklarım Listesi (`localStorage`):** Kullanıcıların ilgilendiği ilanları listeye ekleyip çıkarabilmesini ve sayfa yenilense dahi seçimlerinin korunmasını sağlar.
- **Doğrulamalı Başvuru Formu:** E-posta, URL ve `05` ile başlayan 11 haneli cep telefonu biçimi için özel doğrulama (`setCustomValidity`) kuralları içerir; sayfa yenilenmeden geri bildirim verir.
- **Duyarlı (Responsive) Tasarım ve Özel Tema:** CSS değişkenleri (`--ton: 70`) ile türetilen renk paleti ve ekran genişliğine göre 1, 2 ve 3 sütuna uyarlanan CSS Grid ızgara yapısı.

## Proje Dosya Yapısı

```text
webtek-ilan-panosu/
├── index.html      # Ana sayfa iskeleti, filtreler, listeler ve başvuru formu
├── stil.css        # CSS değişkenleri (--ton: 70), tema ve duyarlı ızgara stilleri
├── app.js          # JSON veri okuma, filtreleme ve localStorage yönetimi
├── form.js         # Başvuru formu doğrulama ve gönderim kontrolü
├── ilanlar.json    # Staj ve iş ilanlarını barındıran veri dosyası
└── README.md       # Proje dokümantasyonu
```

## Yerel Ortamda Çalıştırma

Uygulama `fetch` API ile `ilanlar.json` dosyasını okuduğu için yerel bir sunucu üzerinden çalıştırılmalıdır:

1. Depoyu bilgisayarınıza klonlayın:
   ```bash
   git clone https://github.com/Sevvalcn/webtek-ilan-panosu.git
   ```
2. Proje klasörünü **Visual Studio Code** ile açın.
3. **Live Server** eklentisi ile `index.html` dosyasını tarayıcıda başlatın.

## Yapay Zeka Kullanımı

Bu projenin geliştirme sürecinde yapay zekâdan adım adım kod yapısını netleştirme, CSS/JS kurgularını gözden geçirme, `README.md` taslağı oluşturma ve Git komutları ile tarayıcı/terminal uyarılarını yorumlama aşamalarında destek alındı. Eklenen tüm kodlar ve ekran çıktıları incelenerek anlaşıldı, tarayıcıda test edildi ve ortaya çıkan değişikliklerin sorumluluğu üstlenildi