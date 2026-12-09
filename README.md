# Ezgi Kemer Alp · My Data Portfolio

Bu klasör 14 projelik, Türkçe ve İngilizce 3D portfolyonun tam site dosyalarını içerir.
Site HTML, CSS, JavaScript, Canvas ve WebGL ile çalışır. Derleme, Node.js veya API anahtarı gerekmez.

## Windows'ta yerelde açma

ZIP'i çıkar. Dosyaların bulunduğu klasörü VS Code'da aç.
Python yüklüyse terminalde aşağıdaki komutu çalıştır:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Tarayıcıda http://127.0.0.1:8000/ adresini aç. Sunucuyu durdurmak için Ctrl+C kullan.
Yerel HTTP sunucusu, tarayıcının WebGL modellerini dosyadan yükleyebilmesini sağlar.

## GitHub Pages ile yayımlama

1. GitHub'da public bir site reposu oluştur. Önerilen repo adı: ezgikemerr.github.io.
2. ZIP'i çıkar ve içindeki dosyaları repoya yükle. index.html ve assets/ repoda en üst seviyede olmalı. .nojekyll dosyasını da ekle.
3. Repo içinde Settings → Pages bölümünü aç.
4. Source olarak Deploy from a branch seç. Branch: main. Folder: / (root). Save düğmesine bas.
5. Yayın tamamlanınca Settings → Pages üzerinden site adresini aç. Repo adı ezgikemerr.github.io ise adres https://ezgikemerr.github.io/ olur.

## İçeriği düzenleme

- garden.js — iki dilli proje kartları, proje sırası, Hakkımda ve bağlantılar
- journey.js — kaydırma, bahçe sahneleri ve havadaki çiçekler
- models.js — WebGL model görüntüleme
- style.css ve journey.css — görünüm ve mobil yerleşim
- assets/ — çiçek modelleri, görseller ve simge yazı tipi

Güncellemeleri GitHub'a yüklediğinde Pages yeni sürümü yayımlar.
