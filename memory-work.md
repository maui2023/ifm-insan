# memory-work.md - Rekod Perbincangan & Pelan Kerja

> Dokumen ini menyimpan perbincangan, idea, dan seni bina yang dipersetujui sebelum arahan execute dijalankan.

## 🗓️ Sesi Perbincangan: 2026-12-05 17:04:30

### 💬 Keperluan / Idea Pengguna:
Extract file ini dalam docs/ folder

### 📐 Analisis & Pelan Kerja AI:
Berikut adalah penilaian awal bagi permintaan anda untuk mengekstrak fail ke dalam folder `docs/` di repositori `/home/maui/github/ifm-insan`:

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian
Hasil semakan ke atas direktori projek semasa mendapati hanya [README.md](file:///home/maui/github/ifm-insan/README.md) dan folder `.git/` yang wujud. Folder `docs/` masih belum dicipta dan tiada fail sumber atau arkib (contohnya `.zip`, `.tar.gz`, `.rar`, atau dokumen lain) dikesan di dalam ruang kerja buat masa ini.

**Cadangan Struktur & Pendekatan:**
- **Lokasi Sasaran:** Wujudkan direktori `docs/` di akar repositori (`/home/maui/github/ifm-insan/docs/`).
- **Proses Pengekstrakan:**
  - Jika fail tersebut ialah arkib (`.zip`, `.tar.gz`, dsb.), ekstrak kandungannya secara terus ke `docs/` sambil mengelakkan pertindihan folder berganda (contohnya elakkan `docs/docs/...` atau folder akar arkib yang tidak diperlukan).
  - Jika fail tersebut ialah dokumen tunggal (contohnya `.pdf`, `.docx`, atau fail teks) yang perlu *diekstrak kandungannya* menjadi Markdown/aset web untuk projek *Website Insan*, kita boleh menukar dan menyusunnya mengikut struktur dokumentasi yang kemas di bawah `docs/`.
- **Integrasi Git:** Pastikan tiada fail sementara, fail sistem (`__MACOSX`, `.DS_Store`), atau fail binari bersaiz besar yang tidak diperlukan termasuk dalam repositori.

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)
- [ ] Kenal pasti lokasi sebenar dan format fail sumber yang ingin diekstrak.
- [ ] Cipta direktori `docs/` di akar repositori `/home/maui/github/ifm-insan`.
- [ ] Semak kandungan fail sumber terlebih dahulu (senarai fail/struktur folder) sebelum pengekstrakan dilakukan.
- [ ] Laksanakan pengekstrakan fail ke dalam `docs/` dengan struktur direktori yang bersih.
- [ ] Bersihkan fail sampah/artifak sistem (jika ada) dan sahkan struktur akhir folder `docs/`.

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal
- **Fail Sumber Tidak Ditemui:** Tiada fail arkib atau lampiran ditemui dalam ruang kerja `/home/maui/github/ifm-insan` setakat ini; laluan fail yang tepat diperlukan sebelum pelaksanaan.
- **Pertindihan Direktori (`Nested Folder`):** Arkib sering mengandungi satu folder induk di dalamnya — perlu disemak supaya hasil ekstrak tidak menghasilkan struktur seperti `docs/nama-folder/nama-folder/`.
- **Saiz & Jenis Fail:** Jika hasil ekstrak mengandungi fail binari besar (imej beresolusi tinggi, PDF besar, atau video), ia boleh menjejaskan prestasi Git jika dikomit terus tanpa pengurusan aset atau `.gitignore`.
- **Keselamatan Arkib (Zip Slip / Symlink):** Perlu memastikan arkib tidak mengandungi laluan relatif berbahaya (`../`) sebelum diekstrak.

---

### 4. ❓ Soalan Penjelasan
Sebelum pelaksanaan dimulakan, sila sahkan perkara berikut:
1. **Di manakah lokasi atau apakah nama fail** yang anda maksudkan untuk diekstrak? (Contoh: laluan fail di komputer anda, atau adakah anda ingin memuat naik/meletakkannya di ruang kerja terlebih dahulu?)
2. **Apakah maksud "extract" dalam konteks ini?** Adakah ia mengekstrak fail arkib (`.zip`/`.tar.gz`/`.7z`) ke dalam `docs/`, atau mengekstrak teks/kandungan daripada fail dokumen (seperti PDF/DOCX) ke format Markdown dalam `docs/`?

Apabila anda telah mengesahkan maklumat di atas dan berpuas hati dengan pelan ini, anda boleh klik **'🚀 Laksana (Execute)'** atau taip `/execute` untuk memulakan pelaksanaan.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 17:17:23

### 💬 Keperluan / Idea Pengguna:
Pengguna telah memuat naik fail gambar tangkapan skrin / lukisan lakaran frontend untuk semakan atau pembinaan kod.

📁 Laluan Fail Gambar: `/home/maui/github/ifm-insan/.miqa/uploads/screenshot_20261205_170659.jpg`

💬 Arahan / Maklum Balas Pengguna:
"Nak bina website IFM insan functional mapping,Dalam konteks sumber manusia (HR) dan kerjaya, Insan Functional Mapping (atau Human Functional / Competency Mapping) ialah proses memetakan potensi, kemahiran, tingkah laku, dan peranan sebenar seseorang individu untuk disesuaikan dengan keperluan sesuatu jawatan atau organisasi. [1, 2]
Pendekatan ini bertujuan melihat “fungsi sebenar” seseorang pekerja—bukan sekadar berdasarkan sijil akademik semata-mata, tetapi bagaimana cara mereka berfikir, bertindak, dan menyumbang dalam pasukan. Di Malaysia, terdapat juga sistem dan rangka kerja khusus (seperti Insan Functional Mapping System) yang membangunkan modul ini untuk pembangunan insan berasaskan fungsi sebenar. [1, 2, 3]

Kriteria Utama yang Dinilai
Apabila pemetaan fungsi insan ini dilakukan dalam pekerjaan, empat aspek utama biasanya dilihat: [1, 2]
• Kompetensi Teras & Teknikal (Hard Skills). Kemahiran khusus, pengetahuan, dan keupayaan praktikal individu untuk melaksanakan tugas hakiki bagi jawatan tersebut. [1, 2]
• Kecenderungan Tingkah Laku & Personaliti. Cara seseorang berinteraksi, gaya komunikasi, ketahanan mental bawah tekanan, dan kesesuaian budaya kerja (contohnya melalui ujian psikometrik seperti Teori Holland atau DISC). [1, 2, 3]
• Fungsi Kognitif & Penyelesaian Masalah. Keupayaan seseorang menganalisis maklumat, membuat keputusan, merancang strategi, atau berfikir secara kreatif mengikut tuntutan peranan. [1, 2]
• Potensi & Kesesuaian Peranan (Role Fit). Mengenal pasti di mana kekuatan semula jadi individu tersebut paling menyerlah (sama ada sebagai perancang, pelaksana, pemimpin, atau penyokong pasukan). [1]

Kegunaan dalam Organisasi
• Pengambilan Pekerja (Recruitment). Memastikan calon yang diambil benar-benar mempunyai ciri yang padan dengan spesifikasi kerja, sekali gus mengurangkan risiko salah lantik (bad hire).
• Penempatan Semula & Kenaikan Pangkat. Meletakkan pekerja sedia ada di posisi yang paling tepat berdasarkan kekuatan fungsi mereka, bukan sekadar tempoh berkhidmat.
• Pembangunan Latihan (Upskilling). Mengenal pasti jurang kemahiran (skill gap) supaya latihan yang diberikan lebih bersasar dan efektif. [1, 2, 3]

Adakah anda ingin tahu tentang sistem/ujian tertentu (seperti ujian psikometrik SPA/JPA atau modul latihan tertentu), atau anda sedang merancang penilaian pekerja/kerjaya untuk pasukan anda? Beritahu konteksnya supaya saya dapat berikan panduan yang lebih terperinci.

Buat dalam docs/ folder website utama dalam 3 bahasa iaitu Melayu (default), english dan cina"

Tugasan Utama:
1. Sila kaji dan teliti fail gambar tersebut dengan menggunakan alatan pembacaan fail anda (read_file).
2. Analisis susun atur visual, elemen UI/UX, reka bentuk, warna, atau kesilapan yang dinyatakan oleh pengguna.
3. Laksanakan pengubahsuaian kod frontend (HTML/CSS/JS/komponen) di dalam direktori projek ini supaya memenuhi reka bentuk dalam gambar dan arahan pengguna.

### 📐 Analisis & Pelan Kerja AI:
Berdasarkan semakan ke atas lakaran spesifikasi [screenshot_20261205_170659.jpg](file:///home/maui/github/ifm-insan/.miqa/uploads/screenshot_20261205_170659.jpg) (`IFM-SD-01 | Versi 1.0`) dan keperluan projek yang anda nyatakan, berikut ialah cadangan seni bina dan pelan tindakan untuk membina laman web **Insan Functional Mapping (IFM)** di dalam folder `docs/`.

---

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian

Hasil analisis imej `IFM-SD-01` menunjukkan keperluan aliran dua peringkat yang ringkas, responsif, dan mesra GitHub Pages (`docs/`):

* **Identiti Visual & Warna:**
  * **Palet Warna:** Latar **Putih** (`#FFFFFF`), **Navy** (sekitar `#162B4D` untuk pengepala, teks utama dan butang), dan **Champagne Gold** (sekitar `#B89B5E` untuk garisan aksen dan perincian halus).
  * **Tipografi:** Menyokong paparan aksara Latin dan Cina Ringkas (`zh-Hans`) dengan kemas (contohnya gabungan *system-ui* / Google Fonts seperti *Inter* + *Noto Sans SC*).
  * **Pematuhan Identiti:** Paparkan **INSAN FUNCTIONAL MAPPING** sahaja; elakkan sebarang paparan **"Sdn. Bhd."**, tiada borang pengumpulan data peribadi, dan tiada formula FPD/sulit.

* **Cadangan Struktur Fail (`docs/`):**
  ```text
  docs/
  ├── index.html          # Muka 01: Halaman utama & pemilihan bahasa (IFM-SD-01)
  ├── penerangan.html     # Muka 02: Penerangan lengkap IFM (3 bahasa, default BM)
  ├── css/
  │   └── style.css       # Gaya responsif (telefon, tablet, komputer)
  ├── js/
  │   ├── i18n.js         # Kamus terjemahan BM (ms), English (en), Cina Ringkas (zh-Hans)
  │   └── app.js          # Logik simpanan bahasa sesi (sessionStorage) & navigasi terus
  └── assets/
      └── logo-ifm.*      # Fail logo rasmi IFM (apabila dibekalkan)
  ```

* **Aliran Pengguna & Bahasa:**
  1. **Muka 01 (`docs/index.html`):** Memaparkan **Logo Rasmi IFM**, tagline *"Applied & Empirical Human Function Framework"*, tajuk tiga bahasa (*"PILIH BAHASA / Select Language / 选择语言"*), serta 3 butang penuh (*BAHASA MELAYU*, *ENGLISH*, *简体中文*). Tiada butang "MULA" tambahan.
  2. **Navigasi Terus ke Muka 02:** Klik mana-mana butang bahasa akan menyimpan pilihan bahasa (`ms`, `en`, atau `zh-Hans`) dalam `sessionStorage` (serta parameter URL `?lang=...`) dan terus membuka Muka 02.
  3. **Muka 02 (`docs/penerangan.html`):** Memaparkan kandungan teras IFM dalam bahasa pilihan (lalai: **Bahasa Melayu** sekiranya dibuka secara terus):
     * Pengenalan *Insan Functional Mapping* (pemetaan fungsi sebenar individu melebihi sijil akademik).
     * **4 Kriteria Utama yang Dinilai:** Kompetensi Teras & Teknikal (*Hard Skills*), Kecenderungan Tingkah Laku & Personaliti (*Teori Holland / DISC*), Fungsi Kognitif & Penyelesaian Masalah, dan Potensi & Kesesuaian Peranan (*Role Fit*).
     * **3 Kegunaan dalam Organisasi:** Pengambilan Pekerja (*Recruitment*), Penempatan Semula & Kenaikan Pangkat, dan Pembangunan Latihan (*Upskilling*).
     * Penukar bahasa (*language switcher*) di bar navigasi untuk mengekalkan kesinambungan bahasa sepanjang sesi.

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)

- [ ] Sediakan struktur folder `docs/`, `docs/css/`, `docs/js/`, dan `docs/assets/`.
- [ ] Bangunkan `docs/css/style.css` dengan tema Putih, Navy, dan Champagne Gold serta susun atur responsif (mudah alih, tablet, dan desktop).
- [ ] Bangunkan `docs/index.html` (Muka 01) mengikut lakaran `IFM-SD-01` (logo/ruang logo, tagline, tajuk 3 bahasa, 3 butang bahasa tanpa butang MULA tambahan).
- [ ] Bangunkan `docs/js/i18n.js` dan `docs/js/app.js` untuk mengurus terjemahan lengkap 3 bahasa (`ms` sebagai default, `en`, `zh-Hans`) dan penyimpanan pilihan bahasa sepanjang sesi.
- [ ] Bangunkan `docs/penerangan.html` (Muka 02) yang memaparkan penerangan IFM, 4 kriteria penilaian, dan 3 kegunaan organisasi secara dinamik mengikut bahasa terpilih.
- [ ] Lakukan semakan penerimaan: uji ketiga-tiga butang bahasa, paparan aksara Cina Ringkas (`简体中文`), kesinambungan sesi, responsif skrin, dan pastikan tiada teks `Sdn. Bhd.` atau formula sulit/data peribadi.

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal

* **Fail Logo Rasmi Belum Wujud:** Semakan di ruang kerja mendapati tiada fail imej logo IFM lagi (hanya [README.md](file:///home/maui/github/ifm-insan/README.md) dan [memory-work.md](file:///home/maui/github/ifm-insan/memory-work.md)). Mengikut garis panduan dalam gambar (*"Logo rasmi IFM (bukan logo rekaan semula)"*), kita perlu meletakkan ruang pemegang (*placeholder*) yang kemas terlebih dahulu jika fail logo rasmi belum dimuat naik.
* **Ketepatan Terjemahan Bahasa Inggeris & Cina Ringkas (`zh-Hans`):** Istilah teknikal HR seperti *Insan Functional Mapping*, *Hard Skills*, *Teori Holland / DISC*, dan *Role Fit* perlu diterjemahkan secara konsisten dan profesional dalam ketiga-tiga bahasa.
* **Kesinambungan Sesi & Pautan Terus:** Penggunaan `sessionStorage` bersama parameter URL (`?lang=ms|en|zh-Hans`) memastikan pengguna yang berkongsi pautan Muka 02 masih mendapat bahasa yang betul, manakala akses terus tanpa parameter akan memaparkan **Bahasa Melayu** secara lalai (*default*).

---

### 4. ❓ Soalan Penjelasan

Sebelum pelaksanaan dimulakan, sila sahkan perkara berikut:
1. **Logo Rasmi IFM:** Adakah anda ingin memuat naik fail logo rasmi IFM sekarang (contohnya `.png` / `.svg`), atau adakah anda mahu saya sediakan ruang pemegang (*placeholder*) sementara di `docs/assets/` untuk digantikan kemudian?
2. **Kandungan Muka 02:** Adakah kandungan Muka 02 memadai dengan teks penerangan IFM yang anda berikan (pengenalan, 4 kriteria utama, 3 kegunaan organisasi), atau adakah terdapat bahagian tambahan seperti hubungi kami / pautan rujukan lain (tanpa pengumpulan data peribadi)?

Apabila anda berpuas hati dengan pelan ini dan bersedia untuk menjana kod di dalam `docs/`, sila klik **'🚀 Laksana (Execute)'** atau taip `/execute`.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 17:19:58

### 💬 Keperluan / Idea Pengguna:
Pengguna telah memuat naik fail gambar tangkapan skrin / lukisan lakaran frontend untuk semakan atau pembinaan kod.

📁 Laluan Fail Gambar: `/home/maui/github/ifm-insan/.miqa/uploads/screenshot_20261205_171900.jpg`

💬 Arahan / Maklum Balas Pengguna:
"Ini adalah logo IFM, pastikan website ini mesra mobile dan tidak design AI Slop (no dark mode)"

Tugasan Utama:
1. Sila kaji dan teliti fail gambar tersebut dengan menggunakan alatan pembacaan fail anda (read_file).
2. Analisis susun atur visual, elemen UI/UX, reka bentuk, warna, atau kesilapan yang dinyatakan oleh pengguna.
3. Laksanakan pengubahsuaian kod frontend (HTML/CSS/JS/komponen) di dalam direktori projek ini supaya memenuhi reka bentuk dalam gambar dan arahan pengguna.

### 📐 Analisis & Pelan Kerja AI:
Berdasarkan semakan ke atas imej logo rasmi yang dimuat naik ([screenshot_20261205_171900.jpg](file:///home/maui/github/ifm-insan/.miqa/uploads/screenshot_20261205_171900.jpg)) serta maklum balas anda, berikut ialah kemas kini seni bina dan pelan pelaksanaan untuk laman web **IFM — Insan Functional Mapping** di dalam folder `docs/`:

---

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian

* **Analisis Logo Rasmi IFM:**
  * Logo memaparkan tipografi condong tebal **IFM®** berwarna **Navy Gelap** (sekitar `#132B54`) dengan lengkungan *swoosh* berwarna **Merah Crimson** (sekitar `#C8232C`) di bahagian kiri-atas, serta teks **INSAN FUNCTIONAL MAPPING** di bawahnya di atas latar putih bersih (tiada teks *Sdn. Bhd.*).
  * Imej ini akan disalin terus ke `docs/assets/logo-ifm.jpg` (dipotong kemas tanpa mengubah reka bentuk asal) supaya identiti rasmi kekal tepat.

* **Prinsip Reka Bentuk "Anti-AI Slop" & Tanpa Mod Gelap (*Light-Only*):**
  * **Tema Cerah Sahaja (*No Dark Mode*):** Memaksa skema cerah (`color-scheme: light`) menggunakan latar **Putih** (`#FFFFFF`) dan permukaan sekunder **Putih Lembut** (`#F8F9FB`), teks **Navy Gelap** (`#132B54`), serta aksen halus **Merah Crimson Logo** (`#C8232C`) dan **Champagne Gold** (`#B89B5E`) secara terkawal.
  * **Gaya Editorial Korporat / Institusi:** Mengelakkan klise reka bentuk AI seperti *gradient* ungu/biru generik, *glassmorphism*, bayang-bayang tebal (*heavy drop shadows*), ikon hiasan berlebihan, atau animasi melantun. Sebaliknya, susun atur menggunakan **ruang putih yang luas, garisan pemisah halus (*hairline borders*), tipografi berstruktur, dan hierarki kandungan yang jelas**.

* **Keutamaan Mesra Mudah Alih (*Mobile-First*):**
  * **Muka 01 (`docs/index.html`):** Susun atur satu lajur berpusat yang muat kemas pada skrin telefon (`360px` ke atas) tanpa perlu skrol melintang, dengan butang bahasa bersaiz sasaran sentuh selesa (`min-height: 52px`, jarak antara butang mencukupi).
  * **Muka 02 (`docs/penerangan.html`):** Pengepala melekit (*sticky header*) yang ringkas dengan logo kecil dan penukar bahasa (`BM | EN | 中文`) yang mudah ditekan dengan ibu jari pada telefon pintar, serta kad/bahagian 4 Kriteria dan 3 Kegunaan Organisasi yang bertindan kemas secara menegak pada mudah alih dan bergrid bersih pada desktop.

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)

- [ ] Sediakan struktur direktori `docs/`, `docs/css/`, `docs/js/`, dan `docs/assets/`.
- [ ] Salin dan sediakan aset logo rasmi IFM daripada `.miqa/uploads/screenshot_20261205_171900.jpg` ke `docs/assets/logo-ifm.jpg`.
- [ ] Bangunkan `docs/css/style.css` berteraskan gaya editorial cerah (*no dark mode*, tiada elemen *AI slop*), responsif *mobile-first*, dan menyokong fon Latin serta Cina Ringkas (`zh-Hans`).
- [ ] Bangunkan `docs/index.html` (Muka 01) mengikut lakaran `IFM-SD-01` dengan logo rasmi IFM, tagline *"Applied & Empirical Human Function Framework"*, tajuk 3 bahasa, dan 3 butang bahasa penuh (*BAHASA MELAYU*, *ENGLISH*, *简体中文*).
- [ ] Bangunkan `docs/js/i18n.js` dan `docs/js/app.js` dengan **Bahasa Melayu sebagai lalai (*default*)**, sokongan penuh Bahasa Inggeris & Cina Ringkas (`zh-Hans`), serta kesinambungan bahasa melalui `sessionStorage` dan parameter `?lang=`.
- [ ] Bangunkan `docs/penerangan.html` (Muka 02) yang memaparkan pengenalan IFM, **4 Kriteria Utama yang Dinilai**, dan **3 Kegunaan dalam Organisasi** secara kemas dan mesra mudah alih.
- [ ] Uji paparan pada saiz skrin mudah alih (`375px`), tablet (`768px`), dan desktop (`1280px`), serta sahkan tiada teks *Sdn. Bhd.*, tiada borang data peribadi, dan tiada formula sulit.

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal

* **Latar Belakang Fail Logo (`.jpg`):** Oleh kerana fail logo yang dimuat naik berformat `.jpg` dengan latar putih, latar belakang halaman dan bekas logo perlu dikekalkan **Putih Tulen (`#FFFFFF`)** supaya logo kelihatan sebati tanpa kotak warna yang ketara.
* **Keseimbangan Aksara Cina Ringkas (`简体中文`) pada Skrin Kecil:** Panjang teks bagi tiga bahasa berbeza ketara; reka bentuk CSS perlu menggunakan tinggi fleksibel (`min-height`, bukan `height` tetap) supaya teks tidak terpotong pada telefon pintar.

---

### 4. ❓ Soalan Penjelasan

Setakat ini logo rasmi, keperluan bahasa (Melayu lalai, Inggeris, Cina Ringkas), keutamaan *mobile-first*, dan larangan *dark mode* sudah jelas. Hanya satu pengesahan ringkas jika ada:
* **Adakah kandungan Muka 02** perlu kekal ringkas dengan pengenalan IFM, 4 Kriteria Utama, dan 3 Kegunaan Organisasi seperti dalam teks yang anda berikan sebelum ini?

Apabila anda berpuas hati dengan pelan ini, anda boleh klik **'🚀 Laksana (Execute)'** atau taip `/execute` untuk saya mula membina keseluruhan kod di dalam folder `docs/`.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 17:23:08

### 💬 Keperluan / Idea Pengguna:
/execute

### 📐 Analisis & Pelan Kerja AI:
Pelan ini telah dilaksanakan pada 2026-12-05 17:23:08

---

## 🗓️ Sesi Perbincangan: 2026-12-05 17:39:50

### 💬 Keperluan / Idea Pengguna:
Semak file dalam ni termasuk pdf dan mari bina pages terusnya

### 📐 Analisis & Pelan Kerja AI:
Semakan ke atas fail projek sedia ada termasuk dokumen spesifikasi rasmi [IFM-SD-02_Penerangan_IFM_V1.2.pdf](file:///home/maui/github/ifm-insan/docs/assets/IFM-SD-02_Penerangan_IFM_V1.2.pdf) telah selesai.

Didapati fail [index.html](file:///home/maui/github/ifm-insan/docs/index.html) (Muka 01) dan [logo-ifm.jpg](file:///home/maui/github/ifm-insan/docs/assets/logo-ifm.jpg) sudah tersedia, namun [penerangan.html](file:///home/maui/github/ifm-insan/docs/penerangan.html), [i18n.js](file:///home/maui/github/ifm-insan/docs/js/i18n.js), dan [app.js](file:///home/maui/github/ifm-insan/docs/js/app.js) **perlu diselaraskan semula** kerana masih menggunakan kandungan draf lama dan belum memenuhi spesifikasi `IFM-SD-02 Versi 1.2`.

---

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian

Berdasarkan penelitian terhadap **IFM-SD-02 (Versi 1.2)** (Halaman 01–04), berikut ialah seni bina yang dicadangkan untuk `docs/`:

* **Penyelarasan Muka 02 (`docs/penerangan.html`) Mengikut PDF:**
  * **Kandungan Tepat Tanpa Pindaan (Halaman 01–03):** Menggantikan teks HR generik dengan teks rasmi 3 bahasa (`ms`, `en`, `zh-Hans`) daripada PDF:
    * Kotak identiti: **INSAN FUNCTIONAL MAPPING (IFM)** dan *Applied & Empirical Human Function Framework* (kekal dalam Bahasa Inggeris).
    * 4 perenggan penerangan rasmi IFM.
    * Prinsip & motto teras (*DIPERHATI • DIUJI • DIULANG* / *Kita Tidak Menilai, Kita Memahami.* dan padanan EN/ZH).
  * **Seksyen Notis Privasi & Kawalan Persetujuan:**
    * Garisan pemisah *Champagne Gold* (`#B89B5E`).
    * Ringkasan **Notis Privasi** serta pautan **Baca Notis Privasi Penuh** dalam bahasa aktif (boleh dibuka sebagai halaman khusus `docs/notis-privasi.html` atau dialog aksesibel dengan penanda versi `v1.2`).
    * Kotak semak (*checkbox*) persetujuan **tidak ditanda secara lalai**.
  * **Navigasi & Kawalan Butang:**
    * Butang **KEMBALI / BACK / 返回** → kembali ke `index.html`.
    * Butang **TERUSKAN / CONTINUE / 继续** → **dikunci (`disabled`) secara lalai** sehingga persetujuan ditanda, dan **dikunci semula** sekiranya tanda dibatalkan.
    * Menuju ke Muka 03 (cth. `pendaftaran.html?lang=...` atau halaman pemegang tempat Muka 03 yang menyemak status persetujuan bagi menghalang pintasan terus Muka 02).

* **Pematuhan Identiti & Reka Bentuk:**
  * Kekal **Light-Only** (tiada *dark mode*), latar putih (`#FFFFFF`), Navy (`#132B54`), Champagne Gold (`#B89B5E`), mesra mudah alih (*mobile-first*), dan bebas elemen *AI slop*.
  * Tiada paparan `SISPA`, `Bakat`, `Sdn. Bhd.`, formula `FPD`, pemarkahan, atau kaedah rumusan.

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)

- [ ] Kemas kini `docs/js/i18n.js` dengan teks rasmi **IFM-SD-02 Versi 1.2** (Halaman 01–03) tanpa pindaan untuk `ms`, `en`, dan `zh-Hans`, termasuk label privasi, motto, dan butang navigasi.
- [ ] Bina semula struktur `docs/penerangan.html` (Muka 02) supaya menepati susun atur `IFM-SD-02`: logo rasmi, kotak tajuk IFM, 4 perenggan penerangan, motto, garisan *champagne gold*, ringkasan Notis Privasi, pautan Notis Privasi Penuh, kotak semak persetujuan, serta butang `KEMBALI` dan `TERUSKAN`.
- [ ] Sediakan `docs/notis-privasi.html` (paparan Notis Privasi Penuh 3 bahasa dengan penanda draf/versi 1.2 sebelum dimuktamadkan pemilik data sebenar) serta halaman pengesahan laluan Muka 03 (`docs/mula.html` atau `docs/pendaftaran.html` — mengikut pengesahan anda) untuk menguji sekatan pintasan (*anti-bypass*).
- [ ] Kemas kini `docs/js/app.js` untuk mengurus logik kunci/buka butang `TERUSKAN`, penyimpanan rekod persetujuan sementara (`version: 1.2`, `timestamp`, `lang`, `consented`) dalam `sessionStorage`, dan pengekalan bahasa aktif merentas halaman.
- [ ] Kemas kini `docs/css/style.css` bagi menggayakan kad tajuk IFM, seksyen Notis Privasi, keadaan `disabled` butang `TERUSKAN`, dan susun atur dua butang responsif pada telefon pintar dan komputer.
- [ ] Lakukan ujian penerimaan penuh mengikut Bahagian 04 PDF: 3 bahasa & aksara Cina Ringkas, paparan telefon & komputer, pautan notis penuh, kotak semak kosong/ditanda/dibatalkan, percubaan memintas Muka 02, dan pengekalan bahasa aktif.

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal

* **Semakan Persetujuan pada Pelayan vs. GitHub Pages (`docs/`):** PDF mengarahkan *"Semak persetujuan pada pelayan, bukan hanya antara muka. Simpan rekod versi notis, masa dan persetujuan secara terkawal."* Memandangkan `docs/` ialah hos statik (GitHub Pages), logik klien akan menyediakan struktur payload rekod persetujuan (`versi 1.2`, `timestamp`, `lang`) secara terkawal dan bersedia disambungkan kepada API pelayan sebenar apabila backend Muka 03 dibangunkan.
* **Kebergantungan Notis Privasi Penuh:** Seperti dinyatakan pada Bahagian 05 PDF, butiran pemilik/pengawal data sebenar, saluran hubungan, tempoh simpanan, dan hak pengguna perlu dimuktamadkan sebelum pelancaran data sebenar (buat masa ini disediakan draf/struktur simulasi yang jelas).

---

### 4. ❓ Soalan Penjelasan

Sebelum pelaksanaan kod dimulakan, sila sahkan dua perkara ringkas ini:
1. **Destinasi Butang `TERUSKAN` (Muka 03):** Adakah anda mahu saya sediakan halaman pemegang tempat (*placeholder*) Muka 03 (contohnya `docs/mula.html` atau `docs/pendaftaran.html`) sekadar untuk mengesahkan aliran bahasa aktif dan ujian halangan pintasan Muka 02 (*anti-bypass*), atau cukup sekadar Muka 01, Muka 02, dan Notis Privasi Penuh buat masa ini?
2. **Pautan `Baca Notis Privasi Penuh`:** Adakah anda lebih suka ia dibuka sebagai halaman berasingan (`docs/notis-privasi.html`) atau tetingkap modal (*pop-up*) pada Muka 02?

Apabila anda bersedia untuk saya melaksanakan perubahan pada folder `docs/`, sila klik **'🚀 Laksana (Execute)'** atau taip `/execute`.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 17:42:27

### 💬 Keperluan / Idea Pengguna:
/execute

### 📐 Analisis & Pelan Kerja AI:
Pelan ini telah dilaksanakan pada 2026-12-05 17:42:27

---

