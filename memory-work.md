# memory-work.md - Rekod Perbincangan & Pelan Kerja

> Dokumen ini menyimpan perbincangan, idea, dan seni bina yang dipersetujui sebelum arahan execute dijalankan.

## 🗓️ Sesi Perbincangan: 2026-12-05 19:21:35

### 💬 Keperluan / Idea Pengguna:
Sila rujuk PDF master untuk persediaan awal melengkapkan produk. Bina dashboard admin dengan panduan rujukan team (PDF 07) masukkan guide ini supaya mudah team admin dan pengurusan. Untuk hasil laporan sila rujuk PDF 08 sebagai guide. Bagi pihak majikan saya akan sediankan PDF 09 nanti.

### 📐 Analisis & Pelan Kerja AI:
Berikut adalah penilaian seni bina dan pelan tindakan awal berdasarkan penelitian terhadap struktur kod semasa di [docs/](file:///home/maui/github/ifm-insan/docs) serta rujukan rasmi dalam [IFM_Master_Document_Register_FINAL.pdf](file:///home/maui/github/ifm-insan/docs/assets/IFM_Master_Document_Register_FINAL.pdf), [IFM-SD-07_Panduan_Team_IFM_V3.1.pdf](file:///home/maui/github/ifm-insan/docs/assets/IFM-SD-07_Panduan_Team_IFM_V3.1.pdf), dan [IFM-SD-08_Laporan_Awal_Fungsi_V1.1_FINAL.pdf](file:///home/maui/github/ifm-insan/docs/assets/IFM-SD-08_Laporan_Awal_Fungsi_V1.1_FINAL.pdf).

---

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian

**Status Semasa:**
Aplikasi sedia ada (`SD-01` hingga `SD-06`) ialah tapak statik HTML/CSS/JS di [app.js](file:///home/maui/github/ifm-insan/docs/js/app.js) dan [i18n.js](file:///home/maui/github/ifm-insan/docs/js/i18n.js) yang menyimpan semua keadaan peserta dalam `sessionStorage` pelayar. Tiada pelayan (backend), pangkalan data, penguncian rekod (*server-side LOCK*), atau modul Admin/Laporan lagi.

**Cadangan Seni Bina Sasaran (Sedia untuk SD-07, SD-08 & Bakal SD-09):**
1. **Pemisahan Lapisan Frontend & Backend (API + DB):**
   - Kekalkan frontend peserta di [docs/](file:///home/maui/github/ifm-insan/docs), tetapi sambungkan pemuktamadan respons (`SD-03`, `SD-05`, `SD-06`) ke **API Pelayan** supaya penguncian (*LOCK*), pengiraan pemetaan, dan log audit dikawal sepenuhnya di pelayan (bukan di pelayar).
2. **Enjin Pemetaan & Penguncian Teras (Mengikut PDF 07):**
   - **Modul Pengasingan Team Pengasas:** Titik akhir (*endpoint*) khusus untuk menghantar hanya `ID Peserta` + `tarikh lahir`, dan menerima `Petunjuk Angka` terkunci (`SK`, `IK`, `SH`, `PS`, `AF`), `versi formula`, dan `masa penguncian`. Disembunyikan daripada peserta/petugas sehingga 20 respons lengkap dikunci.
   - **Enjin Kiraan SISPA:** Pemetaan automatik 10 soalan Kecenderungan (2 `YA` = 1 tick) dan 10 soalan Berstruktur (2–10 pilihan = 1 tick), pengagregatan 3 sumber (2–3 tick → *Fungsi Awal*; 1 tick → *Fungsi Sokongan*; 0 tick → tidak dipaparkan), serta pengendalian automatik **Keadaan A, B, dan C** (sekatan keselamatan jika kedua-dua set soalan 0 tick).
3. **Dashboard Admin & Pengurusan + Panduan Rujukan Team (PDF 07):**
   - **Panel Operasi & Pemantauan:** Senarai peserta, status transaksi (`Respons belum lengkap`, `Menunggu Petunjuk Angka`, `Sedia untuk Analisis`, `Keadaan C / Ralat`), kawalan *re-processing* tarikh lahir yang terpaut kepada rekod asal, dan **Log Audit** lengkap.
   - **Hab Panduan Team IFM (Terbina dalam Dashboard):** Halaman/laci rujukan interaktif dalam Dashboard Admin yang memaparkan carta aliran 5 peringkat, jadual kod SISPA, matriks pemetaan Kecenderungan & Berstruktur, peraturan *LOCK*, serta SOP pengendalian Keadaan A/B/C daripada PDF 07 supaya team admin dan pengurusan mempunyai rujukan pantas di tempat kerja.
4. **Modul Laporan Awal Fungsi (LAF) & Kawalan Laluan A/B/C (Mengikut PDF 08):**
   - **Gerbang Pilihan Laluan (Gatekeeper):** Sebelum LAF dipaparkan, pengguna mesti memilih dan mengesahkan Laluan **A** (LAF Sahaja — tutup `SD-09`–`SD-11`), **B** (LAF & Penilaian Lanjut), atau **C** (Penilaian Bebas — LAF dikunci pada API dan hanya dibuka selepas penilaian `SD-09` dikunci).
   - **Penjana PDF A4 Tiga Bahasa (BM / EN / CN):** Paparan & muat turun LAF 1 halaman yang mematuhi senarai putih/hitam PDF 08 secara ketat (tiada skor mentah, tick, tarikh lahir, carta radar, atau tafsiran AI bebas; hanya teks standard SISPA yang diluluskan).
5. **Titik Sambungan Sedia Ada untuk PDF 09 (`SD-09`):**
   - Reka bentuk skema data `assessment_routes` dan `employer_assessments` sejak awal supaya apabila **PDF 09** disediakan nanti, modul penilaian majikan (Temu Duga, Semakan Rekod, Simulasi Tugasan, Pemerhatian Lapangan) boleh terus dipasang ke dalam Laluan B dan C.

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)

- [ ] **Fasa 1 — Penyediaan Asas Backend, Skema Data & Keselamatan**
  - [ ] Sediakan struktur projek pelayan (API + pangkalan data relasional untuk `participants`, `responses`, `numeric_indicators`, `laf_reports`, `audit_logs`, dan `route_selections`).
  - [ ] Laksanakan kawalan akses berasaskan peranan (RBAC) bagi membezakan Peserta, Team IFM (Admin/Pengurusan), dan antara muka Team Pengasas.
  - [ ] Sambungkan aliran peserta sedia ada di [app.js](file:///home/maui/github/ifm-insan/docs/js/app.js) untuk menghantar data persetujuan, Data Asas, dan 20 respons ke pelayan (dengan sokongan sambung semula sesi belum lengkap).

- [ ] **Fasa 2 — Enjin Pemetaan SISPA, Kawalan LOCK & Integrasi Angka (PDF 07)**
  - [ ] Bina enjin pemetaan Kecenderungan (`SD-05` V6.1) dan Berstruktur (`SD-06` V2.1) di pelayan beserta ujian unit bagi setiap dimensi (`SK`, `IK`, `SH`, `PS`, `AF`).
  - [ ] Bina aliran pertukaran data Team Pengasas (`ID Peserta` + `tarikh lahir` sahaja keluar; `Petunjuk Angka` terkunci masuk) dengan penguncian pelayan (*server-side LOCK*), anti-pendua, dan aliran pembetulan tarikh lahir (`11A`).
  - [ ] Laksanakan logik analisis perbandingan 3 sumber dan penapisan **Keadaan A, B, dan C** (sekatan rasmi bagi ralat Berstruktur 0 tick atau Keadaan C).

- [ ] **Fasa 3 — Dashboard Admin & Panduan Team Terbina (PDF 07)**
  - [ ] Bangunkan antaramuka Dashboard Admin: senarai rekod peserta, penapis status operasi, paparan jejak audit, dan kawalan pengurusan pembetulan rekod.
  - [ ] Integrasikan seksyen **Panduan Rujukan Team IFM (PDF 07)** secara terus di dalam Dashboard Admin (aliran operasi 5 peringkat, kamus kod SISPA, matriks pemetaan, dan SOP pengecualian Keadaan A/B/C).

- [ ] **Fasa 4 — Modul Laporan Awal Fungsi (LAF) & Gerbang Laluan A/B/C (PDF 08)**
  - [ ] Bina antara muka pemilihan & pengesahan **Laluan A / B / C** beserta penguncian laluan pada pelayan (termasuk sekatan ketat API/muat turun LAF bagi Laluan C sebelum `SD-09` dikunci).
  - [ ] Bina templat paparan web & eksport **PDF A4 (1 halaman)** untuk LAF dalam 3 bahasa (`BM`, `EN`, `zh-Hans`) menggunakan teks standard SISPA yang diluluskan dalam PDF 08.
  - [ ] Sediakan *placeholder* / antaramuka penyambung untuk **PDF 09 (`SD-09` Penilaian Majikan)** bagi Laluan B & C.

- [ ] **Fasa 5 — Ujian Penerimaan (UAT) & Semakan Syarat Master Register**
  - [ ] Jalankan kes ujian penerimaan daripada PDF 07 & PDF 08 (Laluan A/B/C, Keadaan A/B/C, cubaan pintas API Laluan C, pembetulan tarikh lahir tanpa menimpa LAF asal).
  - [ ] Semak pematuhan 5 syarat Master Document Register sebelum penggunaan data peserta sebenar.

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal

1. **Peralihan daripada Tapak Statik (`docs/`) ke Sistem Berpelayan:**
   - Repositori kini hanya mengandungi fail statik (sesuai untuk GitHub Pages). Untuk menguatkuasakan **LOCK pada pelayan**, pengasingan data `Petunjuk Angka`, dan sekatan API Laluan C seperti yang diwajibkan oleh PDF 07 & 08, kita **mesti** mempunyai komponen backend + pangkalan data. Logik ini tidak selamat jika diletakkan di JavaScript pelayar.
2. **Integrasi Team Pengasas (Simulasi vs Sebenar):**
   - Buat masa ini, integrasi penghantaran `ID Peserta` + `tarikh lahir` kepada sistem Team Pengasas perlu dibina melalui antara muka (*adapter*) yang jelas supaya ia boleh dijalankan dengan **simulator/mock terkawal** semasa pembangunan dan ditukar kepada API sebenar Team Pengasas kelak.
3. **Ketepatan Teks Standard Tiga Bahasa (`BM`, `EN`, `CN`):**
   - PDF 08 melarang sebarang tafsiran bebas atau pengubahsuaian teks standard SISPA pada LAF. Semua terjemahan standard untuk LAF (`BM`, `EN`, `zh-Hans`) perlu diekstrak tepat daripada PDF 08 (halaman 07–13) ke dalam [i18n.js](file:///home/maui/github/ifm-insan/docs/js/i18n.js) / templat laporan.
4. **Kerahsiaan Data dalam LAF:**
   - Pastikan API yang membekalkan data ke paparan LAF **tidak** menghantar medan larangan (seperti tarikh lahir, skor mentah, tick, atau Petunjuk Angka) dalam respons JSON, walaupun tidak dipaparkan pada UI.

---

### 4. ❓ Soalan Penjelasan Sebelum Pelaksanaan

Bagi memastikan pelaksanaan Fasa 1–4 menepati persekitaran pilihan anda, sila maklumkan:
1. **Stack Backend & Pangkalan Data Pilihan:** Adakah anda lebih selesa menggunakan **Node.js (Express/Fastify) + PostgreSQL/SQLite**, **Python (FastAPI) + SQLite/PostgreSQL**, atau persekitaran cloud tertentu (seperti Firebase / Supabase)?
2. **Mod Team Pengasas Buat Masa Ini:** Untuk pembangunan awal sebelum integrasi sebenar, adakah kita patut sediakan **simulator/endpoint input manual admin** bagi `Petunjuk Angka` terkunci supaya aliran penuh (dari `mula.html` → `soalan` → `konteks` → `LAF`) boleh diuji secara *end-to-end*?
3. **Akses Dashboard Admin:** Adakah log masuk Admin buat fasa rintis ini memadai dengan pengesahan asas (emel/kata laluan sesi pelayan) sebelum integrasi identiti organisasi?

---

Apabila anda berpuas hati dengan pelan seni bina ini dan bersedia untuk mula membina kod, anda boleh klik **'🚀 Laksana (Execute)'** atau taip **`/execute`**.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 19:25:01

### 💬 Keperluan / Idea Pengguna:
Ini hanyalah mockup sistem bukan sebenar, tidak perlu backend, simpan dalam browser cache saja sebagai rujukan (boleh download as json dan upload di /admin - default user pass admin/admin) tukar semula pastikan ini hanya mockup sistem untuk lihat hasil flow

### 📐 Analisis & Pelan Kerja AI:
Terima kasih atas penjelasan tersebut. Seni bina telah disemak semula sepenuhnya kepada **Mod Mockup / Prototaip Statik (100% Client-Side)** tanpa sebarang pelayan (*backend*) atau pangkalan data, khusus untuk mensimulasikan dan melihat hasil aliran penuh (*end-to-end flow*) daripada peserta hingga ke Dashboard Admin dan Laporan Awal Fungsi (LAF).

---

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian

**Pendekatan Baharu (100% Statik di [docs/](file:///home/maui/github/ifm-insan/docs)):**
Semua logik aplikasi, storan sementara, simulasi penguncian (*LOCK*), enjin pemetaan SISPA, dan modul Admin akan berjalan terus dalam pelayar web (*browser*) dan kekal serasi dengan GitHub Pages atau fail statik tempatan.

1. **Lapisan Storan Cache Pelayar (`localStorage` + `sessionStorage`) & Pertukaran JSON:**
   - **Storan Berterusan (`localStorage`):** Menyimpan daftar rekod peserta, 20 respons (`SD-05` & `SD-06`), `Petunjuk Angka` simulasi, status `LOCK`, pilihan Laluan `A/B/C`, draf `SD-09` (*placeholder*), dan **Log Audit** simulasi supaya data kekal walaupun tab ditutup atau bertukar antara halaman peserta dan `/admin`.
   - **Muat Turun & Muat Naik JSON:**
     - Pada akhir aliran peserta (selepas [konteks.html](file:///home/maui/github/ifm-insan/docs/konteks.html) dimuktamadkan), peserta/penguji boleh **memuat turun fail `.json`** rekod transaksi tersebut.
     - Di halaman `/admin`, pentadbir boleh **memuat naik (Upload JSON)** fail peserta tersebut (atau eksport/import keseluruhan pangkalan data mockup `.json` untuk tujuan ujian dan perkongsian).
2. **Laluan `/admin` & Log Masuk Mockup (`docs/admin/index.html`):**
   - Menggunakan struktur folder `docs/admin/index.html` supaya laluan `/admin` boleh dicapai terus pada pelayan statik/GitHub Pages.
   - Dilindungi skrin log masuk mockup dengan kelayakan lalai **`admin` / `admin`** (disimpan dalam `sessionStorage` sebagai sesi simulasi, disertakan label amaran *"Mod Mockup / Simulasi"*).
3. **Enjin Simulasi Pemetaan SISPA & Team Pengasas (Mengikut [IFM-SD-07_Panduan_Team_IFM_V3.1.pdf](file:///home/maui/github/ifm-insan/docs/assets/IFM-SD-07_Panduan_Team_IFM_V3.1.pdf)):**
   - **Kiraan Client-Side (`docs/js/sispa-engine.js`):** Melaksanakan pemetaan 10 soalan Kecenderungan (2 `YA` = 1 tick) dan 10 soalan Berstruktur (2–10 pilihan = 1 tick) serta pengagregatan 3 sumber (2–3 tick → *Fungsi Awal*; 1 tick → *Fungsi Sokongan*).
   - **Simulator Team Pengasas di `/admin`:** Membolehkan admin menjana/memasukkan `Petunjuk Angka` (`SK`, `IK`, `SH`, `PS`, `AF`) secara simulasi berdasarkan `ID Peserta` + `tarikh lahir`, mengaktifkan status `LOCK`, menguji aliran pembetulan tarikh lahir (`11A`), serta menguji **Keadaan A, B, dan C** (termasuk sekatan paparan LAF bagi Keadaan C).
4. **Hab Panduan Rujukan Team IFM (Terbina dalam `/admin`):**
   - Tab/laci rujukan interaktif di dalam Dashboard Admin yang meringkaskan carta aliran 5 peringkat, kamus kod SISPA (`SK`, `IK`, `SH`, `PS`, `AF`), matriks pemetaan, peraturan `LOCK`, dan SOP Keadaan A/B/C daripada PDF 07 untuk rujukan pantas team admin dan pengurusan.
5. **Modul Laporan Awal Fungsi (LAF) & Kawalan Laluan A/B/C (Mengikut [IFM-SD-08_Laporan_Awal_Fungsi_V1.1_FINAL.pdf](file:///home/maui/github/ifm-insan/docs/assets/IFM-SD-08_Laporan_Awal_Fungsi_V1.1_FINAL.pdf)):**
   - **Gerbang Pilihan Laluan (A / B / C):** Mengunci pilihan laluan pada rekod `localStorage`. Bagi **Laluan C (Penilaian Bebas)**, akses LAF disekat sehingga penilaian majikan (`SD-09` simulasi) ditandakan selesai/terkunci.
   - **Paparan & Cetak PDF A4 (1 Halaman) Tiga Bahasa:** Mematuhi senarai putih/hitam PDF 08 (tiada tarikh lahir, skor mentah, tick, atau carta radar; hanya teks standard SISPA dalam `BM`, `EN`, `zh-Hans`) dengan sokongan `@media print` A4 untuk simpanan PDF terus dari pelayar.
   - **Ruang Sambungan (`Placeholder`) PDF 09 (`SD-09`):** Sedia dengan borang simulasi ringkas untuk Laluan B & C supaya aliran penuh boleh diuji sebelum spesifikasi rasmi PDF 09 dimasukkan nanti.

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)

- [ ] **Fasa 1 — Lapisan Storan Mockup, Eksport/Import JSON & Integrasi Aliran Peserta**
  - [ ] Bina modul storan bersama (`docs/js/mock-store.js`) menggunakan `localStorage` untuk menyimpan rekod peserta, respons, status transaksi, dan Log Audit simulasi.
  - [ ] Kemas kini [app.js](file:///home/maui/github/ifm-insan/docs/js/app.js) supaya rekod lengkap peserta (`SD-01` hingga `SD-06`) disimpan automatik ke `localStorage` dan menyediakan skrin ringkasan akhir dengan butang **Muat Turun JSON** (untuk dimuat naik di `/admin`).

- [ ] **Fasa 2 — Enjin Pemetaan SISPA & Simulasi Penguncian (PDF 07)**
  - [ ] Bina `docs/js/sispa-engine.js` bagi kiraan automatik Kecenderungan (`SD-05`), Berstruktur (`SD-06`), penggabungan 3 sumber, dan penentuan **Keadaan A / B / C**.
  - [ ] Bina logik simulasi `LOCK`, anti-pendua, pembetulan tarikh lahir (`11A` yang terpaut kepada rekod asal), dan penjanaan/input manual `Petunjuk Angka` Team Pengasas.

- [ ] **Fasa 3 — Dashboard `/admin`, Log Masuk Mockup & Panduan Team IFM**
  - [ ] Bina halaman `docs/admin/index.html` (serta gaya khusus di [style.css](file:///home/maui/github/ifm-insan/docs/css/style.css) atau `docs/css/admin.css`) dengan skrin log masuk lalai **`admin` / `admin`** dan lencana amaran *"Mod Mockup"*.
  - [ ] Laksanakan pengurusan rekod di `/admin`: **Upload JSON** (rekod individu atau *backup* penuh), **Download JSON**, jadual senarai peserta mengikut status, simulator Team Pengasas, kawalan pembetulan `11A`, dan paparan **Log Audit**.
  - [ ] Integrasikan tab **Panduan Rujukan Team IFM (PDF 07)** secara terus dalam `/admin` (aliran 5 peringkat, jadual kod SISPA, matriks pemetaan, peraturan `LOCK`, SOP Keadaan A/B/C).

- [ ] **Fasa 4 — Modul Laporan Awal Fungsi (LAF), Laluan A/B/C & Placeholder PDF 09 (PDF 08)**
  - [ ] Bina gerbang pemilihan & penguncian **Laluan A / B / C** serta *placeholder* borang simulasi **SD-09 (Penilaian Majikan)** bagi membuka kunci LAF untuk Laluan C.
  - [ ] Bina templat **LAF A4 (1 Halaman)** dalam `BM`, `EN`, dan `zh-Hans` (berpandukan [i18n.js](file:///home/maui/github/ifm-insan/docs/js/i18n.js) dan teks standard PDF 08) beserta CSS `@media print` untuk muat turun/cetak PDF A4 yang kemas.

- [ ] **Fasa 5 — Pengesahan Aliran End-to-End (UAT Mockup)**
  - [ ] Uji aliran lengkap: Peserta (`mula.html` → `konteks.html`) → Muat Turun JSON → Log masuk `/admin` (`admin`/`admin`) → Muat Naik JSON → Simulasi Petunjuk Angka → Pilih Laluan A/B/C → Jana & Cetak LAF A4.
  - [ ] Uji kes pengecualian: Keadaan C (sekatan LAF), Laluan C (LAF terkunci sebelum `SD-09`), dan pembetulan tarikh lahir `11A`.

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal

1. **Had & Sifat `localStorage` Pelayar:**
   - Data hanya wujud pada pelayar dan peranti yang sama (*origin-bound*). Jika pengguna membuka pautan pada pelayar lain atau mod *Incognito*, data perlu dipindahkan menggunakan fungsi **Download JSON → Upload JSON** di `/admin`.
2. **Keselamatan Log Masuk Mockup (`admin` / `admin`):**
   - Pengesahan di JavaScript pelayar adalah semata-mata untuk simulasi UX aliran kerja dan **tidak selamat untuk data peserta sebenar**. Sepanduk jelas *"SIMULASI / MOCKUP SAHAJA"* perlu dipaparkan pada `/admin` dan cetakan LAF (jika dikehendaki) bagi mengelakkan kekeliruan dengan sistem produksi.
3. **Konsistensi Cetakan PDF A4 Merentas Pelayar:**
   - Tanpa penjana PDF di pelayan, eksport PDF A4 1 halaman bergantung pada `@media print` CSS (`@page { size: A4; margin: 12mm; }`). Reka letak LAF perlu dikawal ketat supaya tidak melimpah ke halaman kedua.
4. **Laluan `/admin` pada Pelayan Statik:**
   - Menggunakan `docs/admin/index.html` membolehkan URL `/admin` berfungsi secara semula jadi di GitHub Pages dan pelayan web standard; namun jika dibuka terus melalui protokol `file://`, pautan navigasi perlu menggunakan laluan relatif yang betul.

---

### 4. ❓ Soalan Penjelasan Sebelum Pelaksanaan

Sebelum kita memulakan pelaksanaan kod, sila sahkan dua perkara kecil ini:
1. **Data Sampel Pra-Muat (*Seed Data*):** Adakah anda mahu `/admin` mempunyai butang *"Muat Data Sampel Demo"* (contohnya 3–4 peserta dummy untuk Keadaan A, B, C dan Laluan A, B, C) supaya anda boleh terus melihat hasil aliran tanpa perlu mengisi 20 soalan setiap kali menguji?
2. **Penanda *"MOCKUP"* pada Cetakan LAF:** Untuk paparan dan cetakan PDF A4 LAF nanti, adakah anda mahu ia bersih sepenuhnya mengikut rupa rasmi PDF 08, atau diletakkan watermark/nota kecil *"MOCKUP / DRAF SIMULASI"* di penjuru halaman?

---

Apabila anda berpuas hati dengan pelan mockup ini dan bersedia untuk mula membina kod, sila klik **'🚀 Laksana (Execute)'** atau taip **`/execute`**.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 19:30:22

### 💬 Keperluan / Idea Pengguna:
Jawapan:
1. Ya buat data dummy.json dimana mungkin admin click load dummy terus masuk. Kemungkinan admin mahu cuba secara real oleh pemikirannya jadi default adalah data bersih/kosong.
2. Letak Mockup dimana mudah tanpa ganggu kesukan coding set print

### 📐 Analisis & Pelan Kerja AI:
Keputusan anda diterima dan pelan seni bina mockup kini telah dimuktamadkan. Berikut ialah rumusan seni bina akhir sebelum pelaksanaan kod bermula:

---

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian

Seni bina **100% Client-Side Mockup** di dalam folder [docs/](file:///home/maui/github/ifm-insan/docs) akan dibina dengan pengemaskinian berikut:

1. **Keadaan Lalai Bersih & Fail `dummy.json` Atas Permintaan:**
   - **Permulaan Kosong:** Apabila `/admin` dibuka buat kali pertama (atau selepas data dikosongkan), storan `localStorage` bermula dalam keadaan **bersih/kosong** supaya penguji boleh mencuba aliran sebenar dari [mula.html](file:///home/maui/github/ifm-insan/docs/mula.html) → [konteks.html](file:///home/maui/github/ifm-insan/docs/konteks.html) → muat turun JSON → muat naik di `/admin`.
   - **Butang "Muat Data Dummy":** Fail `dummy.json` (mengandungi 3–4 rekod sampel merangkumi Keadaan A/B/C, Laluan A/B/C, dan contoh pembetulan `11A`) akan disediakan. Admin boleh menekan butang **"Muat Data Dummy"** untuk mengisi data ujian serta-merta, serta butang **"Kosongkan Data"** untuk kembali ke keadaan bersih.
2. **Penanda `MOCKUP` Tanpa Mengganggu Susun Atur Cetakan A4:**
   - Pada paparan dan cetakan **Laporan Awal Fungsi (LAF)**, penanda ringkas `MOCKUP / SIMULASI` akan diletakkan secara *non-intrusive* menggunakan CSS `position: absolute` pada penjuru margin halaman (atau sebaris dalam teks footer sedia ada).
   - Cara ini mengekalkan aliran kotak (*flow*), ketinggian, dan tetapan `@page { size: A4; }` supaya cetakan kekal kemas dalam **1 halaman** tanpa perlu mengira semula ruang grid.
3. **Aliran Data & Modul Bersepadu:**
   - **Storan Bersama (`mock-store.js`):** Mengurus `localStorage` (daftar peserta, respons `SD-01`–`SD-06`, status `LOCK`, Laluan `A/B/C`, draf `SD-09`, Log Audit) serta fungsi eksport/import `.json`.
   - **Enjin SISPA (`sispa-engine.js`):** Kiraan automatik `SD-05` (Kecenderungan), `SD-06` (Berstruktur), pengagregatan 3 sumber, penentuan Keadaan A/B/C, dan logik pembetulan tarikh lahir `11A`.
   - **Dashboard `/admin` (`docs/admin/index.html`):** Log masuk mockup (`admin` / `admin`), pengurusan Upload/Download JSON, kawalan Data Dummy, Simulator `Petunjuk Angka` Team Pengasas, tab **Panduan Rujukan Team IFM**, gerbang Laluan A/B/C, *placeholder* `SD-09`, dan paparan/cetak LAF 3 bahasa (`BM`, `EN`, `zh-Hans`).

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)

- [ ] **Fasa 1 — Lapisan Storan Mockup, Eksport/Import JSON & Integrasi Aliran Peserta**
  - [ ] Bina `docs/js/mock-store.js` berasaskan `localStorage` (keadaan lalai kosong) untuk menyimpan rekod peserta, status transaksi, dan Log Audit simulasi.
  - [ ] Kemas kini [app.js](file:///home/maui/github/ifm-insan/docs/js/app.js) supaya pengesahan akhir di [konteks.html](file:///home/maui/github/ifm-insan/docs/konteks.html) menyimpan rekod ke `localStorage` dan memaparkan butang **Muat Turun JSON**.

- [ ] **Fasa 2 — Enjin Pemetaan SISPA & Simulasi Penguncian**
  - [ ] Bina `docs/js/sispa-engine.js` bagi kiraan automatik `SD-05`, `SD-06`, penggabungan 3 sumber, dan penentuan **Keadaan A / B / C**.
  - [ ] Laksanakan logik simulasi `LOCK`, anti-pendua, pembetulan tarikh lahir `11A` (terpaut pada rekod asal), dan pemetaan `Petunjuk Angka` (`SK`, `IK`, `SH`, `PS`, `AF`).

- [ ] **Fasa 3 — Dashboard `/admin`, `dummy.json` & Panduan Team IFM**
  - [ ] Sediakan fail `docs/admin/dummy.json` dengan set data sampel lengkap pelbagai senario.
  - [ ] Bina `docs/admin/index.html` (dan gaya sokongan dalam [style.css](file:///home/maui/github/ifm-insan/docs/css/style.css) atau `docs/css/admin.css`) dengan skrin log masuk lalai **`admin` / `admin`** dan lencana amaran *"Mod Mockup"*.
  - [ ] Laksanakan fungsi **Muat Data Dummy**, **Kosongkan Data**, **Upload JSON**, **Download JSON**, simulator Team Pengasas, kawalan `11A`, paparan **Log Audit**, dan tab **Panduan Rujukan Team IFM**.

- [ ] **Fasa 4 — Modul Laporan Awal Fungsi (LAF), Laluan A/B/C & Placeholder `SD-09`**
  - [ ] Bina gerbang pemilihan & penguncian **Laluan A / B / C** serta borang simulasi *placeholder* **SD-09 (Penilaian Majikan)** untuk membuka kunci LAF bagi Laluan C.
  - [ ] Bina templat **LAF A4 (1 Halaman)** dalam `BM`, `EN`, dan `zh-Hans` (menggunakan teks standard melalui [i18n.js](file:///home/maui/github/ifm-insan/docs/js/i18n.js)) dengan `@media print` A4 dan label `MOCKUP` di penjuru/footer tanpa mengganggu susun atur cetakan.

- [ ] **Fasa 5 — Ujian Penerimaan End-to-End (UAT Mockup)**
  - [ ] Uji aliran bersih (tanpa dummy): [mula.html](file:///home/maui/github/ifm-insan/docs/mula.html) → [konteks.html](file:///home/maui/github/ifm-insan/docs/konteks.html) → Muat Turun JSON → `/admin` (`admin`/`admin`) → Upload JSON → Simulasi Petunjuk Angka → Laluan A/B/C → Cetak LAF A4.
  - [ ] Uji aliran pantas menggunakan butang **Muat Data Dummy** untuk menyemak Keadaan C (LAF disekat), Laluan C (LAF terkunci sebelum `SD-09`), dan pembetulan `11A`.

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal

1. **Pemuatan `dummy.json` Melalui Protokol `file://` vs Pelayan Statik:**
   - Jika halaman `/admin` dibuka terus secara tempatan melalui `file:///...`, pelayar moden lazimnya menyekat `fetch('dummy.json')` atas dasar keselamatan CORS. Sebagai langkah selamat, fungsi **Muat Data Dummy** akan cuba `fetch('dummy.json')` terlebih dahulu dan mempunyai *fallback* data dummy yang sama di dalam skrip JS supaya ia tetap berfungsi sama ada di GitHub Pages, pelayan tempatan, mahupun `file://`.
2. **Keselamatan Log Masuk & Storan Tempatan:**
   - Log masuk `admin` / `admin` dan `localStorage` hanyalah simulasi UX untuk menguji aliran kerja; ia tidak sesuai untuk data peserta sebenar.
3. **Kawalan Cetakan A4 (1 Halaman):**
   - Penanda `MOCKUP` akan dipastikan menggunakan `position: absolute` atau diasingkan daripada aliran blok kandungan utama supaya ketinggian LAF tidak teranjak ke halaman kedua semasa *Print to PDF*.

---

### 4. ❓ Soalan Penjelasan

Semua keperluan seni bina sudah jelas dan lengkap. Tiada soalan tambahan diperlukan buat masa ini.

Apabila anda bersedia untuk saya mula menjana fail dan kod mengikut pelan di atas, sila klik **'🚀 Laksana (Execute)'** atau taip **`/execute`**.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 19:44:54

### 💬 Keperluan / Idea Pengguna:
/execute

### 📐 Analisis & Pelan Kerja AI:
Pelan ini telah dilaksanakan pada 2026-12-05 19:44:54

---

