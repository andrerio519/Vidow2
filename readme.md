# 🎥 Video Downloader Pro

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Chrome](https://img.shields.io/badge/Chrome-Compatible-green.svg)](https://www.google.com/chrome/)
[![Opera](https://img.shields.io/badge/Opera-Compatible-red.svg)](https://www.opera.com/)
[![Edge](https://img.shields.io/badge/Edge-Compatible-blue.svg)](https://www.microsoft.com/edge)

Ekstensi browser modern untuk mendeteksi dan mendownload video streaming dari halaman web dengan mudah. Mendukung berbagai format video termasuk MP4, WebM, M3U8, dan banyak lagi!

![Video Downloader Pro](https://via.placeholder.com/800x400/2563eb/ffffff?text=Video+Downloader+Pro)

## ✨ Fitur Utama

- 🔍 **Auto-Detection** - Mendeteksi video secara otomatis dari network requests
- 📹 **Multiple Formats** - Mendukung MP4, WebM, M3U8, MPD, AVI, MOV, FLV, MKV, dan lainnya
- ⚡ **Real-time Scanning** - Deteksi video secara real-time saat streaming
- 🎯 **One-Click Download** - Download video dengan sekali klik
- 📊 **Badge Counter** - Menampilkan jumlah video terdeteksi di icon
- 🎨 **Modern UI** - Interface yang clean dan mudah digunakan
- 🌐 **HLS/DASH Support** - Mendukung protokol streaming modern
- 🔒 **Privacy First** - Tidak mengumpulkan data, semua proses lokal

## 🚀 Instalasi

### Untuk Chrome / Edge / Opera / Brave

1. **Download atau Clone Repository**
   ```bash
   git clone https://github.com/yourusername/video-downloader-pro.git
   cd video-downloader-pro
   ```

2. **Buka Extension Manager**
   - **Chrome**: Navigasi ke `chrome://extensions/`
   - **Opera**: Navigasi ke `opera://extensions/`
   - **Edge**: Navigasi ke `edge://extensions/`
   - **Brave**: Navigasi ke `brave://extensions/`

3. **Aktifkan Developer Mode**
   - Toggle switch "Developer mode" di pojok kanan atas

4. **Load Unpacked Extension**
   - Klik tombol **"Load unpacked"** atau **"Load unpacked extension"**
   - Pilih folder `video-downloader-pro` yang sudah di-download
   - Ekstensi akan muncul di toolbar browser

5. **Selesai!** 🎉
   - Icon ekstensi akan muncul di toolbar
   - Siap digunakan untuk mendownload video

## 📁 Struktur File

```
video-downloader-pro/
│
├── manifest.json          # Konfigurasi ekstensi
├── background.js          # Service worker untuk deteksi video
├── content.js            # Script yang berjalan di halaman web
├── popup.html            # UI popup ekstensi
├── popup.js              # Logic untuk popup
├── README.md             # Dokumentasi (file ini)
│
└── icons/                # Icon ekstensi (buat sendiri)
    ├── icon16.png        # 16x16 pixels
    ├── icon48.png        # 48x48 pixels
    └── icon128.png       # 128x128 pixels
```

## 🎯 Cara Menggunakan

### Langkah-langkah:

1. **Buka halaman web** yang berisi video streaming
   - YouTube, Vimeo, Twitter, Instagram, dll.
   - Atau website streaming lainnya

2. **Putar video** (untuk beberapa website)
   - Beberapa video hanya terdeteksi setelah diputar
   - Ini normal karena video baru dimuat saat diputar

3. **Klik icon ekstensi** di toolbar
   - Icon akan menampilkan badge dengan jumlah video terdeteksi
   - Popup akan terbuka menampilkan daftar video

4. **Pilih video yang ingin didownload**
   - Lihat informasi: nama file, tipe, dan URL
   - Klik tombol **"Download"** pada video yang diinginkan

5. **Pilih lokasi penyimpanan**
   - Browser akan menampilkan dialog save
   - Pilih folder dan klik Save

6. **Selesai!** 🎊
   - Video akan didownload ke komputer Anda

### Screenshot Penggunaan:

```
┌─────────────────────────────┐
│  🎥 Video Downloader Pro    │
│  Deteksi & Download Video   │
├─────────────────────────────┤
│  [🔍 Scan Video] [🗑️ Clear] │
│                             │
│  Ditemukan [3] video        │
│                             │
│  ┌─────────────────────────┐│
│  │ 📹 video_1.mp4          ││
│  │ 💾 MP4 • 45.2 MB        ││
│  │ [⬇️ Download]           ││
│  └─────────────────────────┘│
│                             │
│  ┌─────────────────────────┐│
│  │ 📹 stream.m3u8          ││
│  │ 💾 HLS Stream • 128 MB  ││
│  │ [⬇️ Download]           ││
│  └─────────────────────────┘│
└─────────────────────────────┘
```

## 🎨 Membuat Icon

Ekstensi membutuhkan 3 ukuran icon. Anda bisa membuatnya dengan:

### Opsi 1: Menggunakan Tool Online
- [Canva](https://www.canva.com) - Design icon custom
- [Favicon.io](https://favicon.io) - Generate dari text atau emoji
- [RealFaviconGenerator](https://realfavicongenerator.net) - Generate multiple sizes

### Opsi 2: Menggunakan Design Software
- Adobe Photoshop
- GIMP (gratis)
- Figma (online, gratis)

### Ukuran yang Dibutuhkan:
- `icon16.png` - 16x16 pixels (toolbar)
- `icon48.png` - 48x48 pixels (extension management)
- `icon128.png` - 128x128 pixels (Chrome Web Store)

### Tips Design Icon:
- Gunakan background warna solid (misal: biru #2563eb)
- Tambahkan simbol video atau download
- Pastikan terlihat jelas di ukuran kecil
- Gunakan format PNG dengan transparency

## 🔧 Konfigurasi

### Mengubah Format Video yang Dideteksi

Edit `background.js`, cari baris:

```javascript
const videoFormats = /\.(mp4|webm|m3u8|mpd|avi|mov|flv|wmv|mkv|ts|m4v|3gp)(\?.*)?$/i;
```

Tambahkan ekstensi file baru di dalam regex tersebut.

### Mengubah Tampilan UI

Edit `popup.html` dan `popup.js` untuk mengkustomisasi interface:
- Warna tema di `<style>` section
- Layout dan struktur HTML
- Behavior dan interaksi di `popup.js`

## 📝 Format Video yang Didukung

| Format | Ekstensi | Keterangan |
|--------|----------|------------|
| MP4 | `.mp4`, `.m4v` | Format video paling umum |
| WebM | `.webm` | Format web video modern |
| HLS | `.m3u8`, `.ts` | HTTP Live Streaming (Apple) |
| DASH | `.mpd` | Dynamic Adaptive Streaming |
| AVI | `.avi` | Audio Video Interleave |
| MOV | `.mov` | QuickTime Movie |
| FLV | `.flv` | Flash Video |
| MKV | `.mkv` | Matroska Video |
| 3GP | `.3gp` | Mobile Video |

## 🛠️ Troubleshooting

### Video tidak terdeteksi?

**Solusi:**
1. Refresh halaman web dan coba lagi
2. Putar video terlebih dahulu (beberapa video baru dimuat saat diputar)
3. Klik tombol "🔍 Scan Video" di popup
4. Pastikan video bukan dalam format yang di-protect (DRM)

### Download tidak berfungsi?

**Solusi:**
1. Check permission browser untuk automatic downloads
   - Chrome: `chrome://settings/content/automaticDownloads`
   - Pastikan diset ke "Allow"
2. Periksa apakah URL video masih valid
3. Coba download ulang setelah refresh halaman

### Video stream (M3U8/MPD) tidak bisa diputar setelah download?

**Penjelasan:**
- M3U8 dan MPD adalah playlist/manifest files, bukan video utuh
- Anda perlu tools khusus untuk convert stream menjadi video

**Solusi:**
- Gunakan **FFmpeg** untuk convert:
  ```bash
  ffmpeg -i "playlist.m3u8" -c copy output.mp4
  ```
- Atau gunakan **VLC Media Player** untuk convert
- Atau gunakan tools online seperti **CloudConvert**

### Ekstensi tidak muncul setelah install?

**Solusi:**
1. Pastikan Developer Mode sudah diaktifkan
2. Periksa apakah ada error di `chrome://extensions/`
3. Pastikan semua file ada di folder yang benar
4. Coba reload ekstensi (klik icon reload)

### Badge counter tidak update?

**Solusi:**
1. Refresh halaman web
2. Tutup dan buka ulang popup ekstensi
3. Clear data ekstensi dengan tombol "🗑️ Bersihkan"

## 🔒 Privacy & Security

### Apa yang Ekstensi Ini Lakukan:
- ✅ Membaca network requests untuk mendeteksi video
- ✅ Mengakses DOM halaman untuk mencari `<video>` elements
- ✅ Menginisiasi download ke komputer Anda

### Apa yang TIDAK Dilakukan:
- ❌ Tidak mengumpulkan data pribadi
- ❌ Tidak mengirim data ke server external
- ❌ Tidak melacak aktivitas browsing Anda
- ❌ Tidak menyimpan riwayat video yang di-download

### Permissions yang Digunakan:
- `webRequest` - Untuk mendeteksi video dari network
- `downloads` - Untuk mendownload video
- `activeTab` - Untuk mengakses tab aktif
- `storage` - Untuk menyimpan pengaturan lokal
- `<all_urls>` - Untuk bekerja di semua website

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan:

1. Fork repository ini
2. Buat branch baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

### Area yang Bisa Ditingkatkan:
- [ ] Support untuk format video lebih banyak
- [ ] Batch download dengan progress bar
- [ ] Video preview sebelum download
- [ ] Integration dengan FFmpeg untuk convert stream
- [ ] Dark/Light theme toggle
- [ ] Export video list ke clipboard
- [ ] Filter video berdasarkan size/quality
- [ ] Internationalization (i18n) untuk bahasa lain

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

```
MIT License

Copyright (c) 2024 Video Downloader Pro

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 📞 Kontak & Support

- **Issues**: [GitHub Issues](https://github.com/andrerio519/Vidow2/issues)
- **Discussions**: [GitHub Discussions](https://github.com/andrerio519/Vidow2/discussions)

## 🙏 Acknowledgments

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Lucide Icons](https://lucide.dev/) untuk icon reference
- Semua kontributor yang telah membantu project ini

## ⭐ Star History

Jika ekstensi ini berguna, jangan lupa kasi ⭐ di GitHub yaa !

---

**Dibuat dengan ❤️ untuk komunitas**

*Catatan: Ekstensi ini hanya untuk tujuan edukasi dan penggunaan pribadi. Mohon hormati hak cipta dan kebijakan website yang Anda kunjungin.*