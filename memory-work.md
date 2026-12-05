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

## 🗓️ Sesi Perbincangan: 2026-12-05 20:10:55

### 💬 Keperluan / Idea Pengguna:
PDF 09,10 & 11 sudah dimasukkan sebagai final touch.  Untuk /majikan default majikan/123456
Bina pages pastikan sync dan sesuai semak master PDF

### 📐 Analisis & Pelan Kerja AI:
Berdasarkan semakan terhadap dokumen rasmi baharu di [docs/assets/](file:///home/maui/github/ifm-insan/docs/assets) (`IFM_Master_Document_Register_FINAL.pdf`, `SD-09 V3.1`, `SD-10 V1.2`, `SD-11 V1.1`) serta struktur kod mockup sedia ada di [docs/admin/](file:///home/maui/github/ifm-insan/docs/admin) dan [docs/js/](file:///home/maui/github/ifm-insan/docs/js), berikut ialah cadangan seni bina dan pelan tindakan untuk menyelaraskan aliran penuh **SD-08 → SD-09 → SD-10 → SD-11** serta portal **`/majikan`**.

---

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian

1. **Portal Khusus `/majikan` (`docs/majikan/index.html`) dengan Log Masuk `majikan` / `123456`:**
   - Asingkan antara **Team IFM (`/admin`)** dan **Penilai Organisasi (`/majikan`)** mengikut peranan dalam `SD-09`, `SD-10`, dan `SD-11`:
     - **`/majikan` (Penilaian Organisasi — `SD-09 V3.1`):** Log masuk lalai **`majikan` / `123456`** (dengan lencana *"Mod Mockup"*). Hanya memaparkan peserta yang berada pada **Laluan B atau C** (dan bukan Keadaan C `SD-07`), tanpa mendedahkan `Petunjuk Angka`, skor mentah, atau keputusan LAF (terutama bagi **Laluan C — Penilaian Bebas**).
     - **`/admin` (Team IFM — `SD-07`, `SD-08`, `SD-10`, `SD-11`):** Mengurus penguncian transaksi, pemilihan Laluan A/B/C, semakan **Analisis Perbandingan (`SD-10 V1.2`)**, dan penjanaan/cetakan **Decision Support Instrument (`SD-11 V1.1`)** serta **LAF (`SD-08`)**.
   - **Sinkronisasi Data (`/majikan` ↔ `/admin`):**
     - Kedua-dua halaman berkongsi modul storan yang sama ([mock-store.js](file:///home/maui/github/ifm-insan/docs/js/mock-store.js)) melalui `localStorage` pada pelayar yang sama **serta** menyokong aliran **Eksport / Import JSON** (supaya penilaian `SD-09` yang dilengkapkan di `/majikan` boleh dimuat naik ke `/admin` jika diuji pada pelayar/peranti berbeza).

2. **Penggantian Placeholder `SD-09` dengan Instrumen Rasmi `SD-09 V3.1` (`BM`, `EN`, `zh-Hans`):**
   - Maklumat asas penilaian: **Tarikh Penilaian (Wajib)**, Nama Penilai, dan **Nama Organisasi (Pilihan)** *(mengikut `SD-11`, jika kosong keseluruhan medan organisasi disembunyikan dalam laporan DSI)*.
   - Pemilihan **1 hingga 2 kaedah** daripada 4 kaedah standard (`M01` Temu Duga, `M02` Semakan Rekod & Pengalaman, `M03` Simulasi Tugasan, `M04` Pemerhatian Lapangan), termasuk sokongan status *"Kaedah tidak diteruskan"* jika penilai memilih 2 kaedah tetapi hanya melengkapkan 1 kaedah.
   - Borang **10 indikator (`01/10`–`10/10`)** bagi setiap kaedah dengan 3 pilihan jawapan rasmi: **`YA`**, **`TIDAK`**, dan **`BELUM DAPAT DINILAI` (`BD`)**, yang dipetakan secara berpasangan kepada 5 dimensi SISPA (`SK`, `IK`, `SH`, `PS`, `AF`), serta penguncian muktamad (`LOCK SD-09`).

3. **Enjin Analisis Perbandingan (`SD-10 V1.2`) dalam [sispa-engine.js](file:///home/maui/github/ifm-insan/docs/js/sispa-engine.js):**
   - Menilai pasangan indikator `SD-09` setiap kaedah (`YA + YA = 1`, `YA + TIDAK / TIDAK + TIDAK = 0`, ada `BD = BD — Belum lengkap dinilai`).
   - Menggabungkan sumber **LAF (1 sumber)** + **Kaedah 1** (+ **Kaedah 2** jika diteruskan) mengikut matriks `SD-10`:
     - **`2/2` (1 kaedah) atau `3/3` (2 kaedah):** **Fungsi Dominan**
     - **`2/3` (2 kaedah):** **Fungsi Sokongan**
     - **`1` (organisasi sahaja):** **Fungsi yang Boleh Dibangunkan**
     - **`1` (LAF sahaja):** Kekal dalam LAF/rekod dalaman sahaja (tidak dimasukkan ke dalam 3 kategori utama DSI).
   - Menguatkuasakan syarat kelayakan DSI: Laluan B atau C, LAF sah & dimuktamadkan, sekurang-kurangnya 1 kaedah `SD-09` lengkap & dikunci, dan **sekurang-kurangnya 1 tick organisasi (`1`)** — jika tiada tick organisasi, **DSI tidak dikeluarkan**.

4. **Penjana & Cetakan A4 Decision Support Instrument (`SD-11 V1.1`):**
   - Templat laporan DSI dalam 3 bahasa (`BM`, `EN`, `zh-Hans`) dengan `@media print` A4 (keutamaan 1 halaman; tambah halaman jika perlu) serta penanda `MOCKUP / SIMULASI` yang tidak mengganggu susun atur cetakan.
   - Mematuhi peraturan paparan `SD-11`: memaparkan ID/Nama peserta, tarikh laporan, organisasi *(jika diisi sahaja)*, kaedah dilaksanakan, laluan B/C, 3 kategori fungsi mengikut susunan standard SISPA (tiada fungsi berulang, `"Tidak dikesan"` jika kosong), penerangan standard SISPA (teks sama dengan `SD-08`), panduan penggunaan, dan notis keterbatasan jika ada `BD` — serta menyembunyikan data larangan (tarikh lahir, skor/tick, peratusan, ranking, `Petunjuk Angka`, ulasan bebas).

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)

- [ ] **Fasa 1 — Kemas Kini Storan Bersama & Enjin `SD-09` / `SD-10` / `SD-11`**
  - [ ] Kemas kini [mock-store.js](file:///home/maui/github/ifm-insan/docs/js/mock-store.js) untuk menyokong struktur data penuh `SD-09 V3.1` (kaedah `M01`–`M04`, 10 indikator per kaedah, status kaedah tidak diteruskan, organisasi pilihan, tarikh penilaian wajib, kunci `SD-09`), log audit `/majikan`, serta keserasian eksport/import JSON.
  - [ ] Kemas kini [sispa-engine.js](file:///home/maui/github/ifm-insan/docs/js/sispa-engine.js) untuk menambah kiraan pasangan indikator `SD-09`, matriks perbandingan `SD-10 V1.2` (1 kaedah & 2 kaedah), semakan kelayakan DSI (`>= 1` tick organisasi), dan klasifikasi 3 kategori `SD-11`.
  - [ ] Kemas kini [dummy.json](file:///home/maui/github/ifm-insan/docs/admin/dummy.json) (dan *fallback* di [admin.js](file:///home/maui/github/ifm-insan/docs/js/admin.js)) supaya data sampel merangkumi rekod siap `SD-09` dan rekod sedia dinilai oleh `/majikan`.

- [ ] **Fasa 2 — Pembinaan Portal `/majikan` (`docs/majikan/index.html`)**
  - [ ] Bina `docs/majikan/index.html` dan `docs/js/majikan.js` (berkongsi gaya dengan [style.css](file:///home/maui/github/ifm-insan/docs/css/style.css) / [admin.css](file:///home/maui/github/ifm-insan/docs/css/admin.css)) dengan skrin log masuk lalai **`majikan` / `123456`** dan penanda *"Mod Mockup"*.
  - [ ] Laksanakan senarai peserta yang layak dinilai (Laluan B & C), borang `SD-09 V3.1` lengkap dalam 3 bahasa (`BM`, `EN`, `zh-Hans`), fungsi **Simpan Draf**, **Tamatkan 1 Kaedah**, **Kunci Penilaian (`LOCK`)**, serta butang **Upload / Download JSON** untuk sinkronisasi manual jika berlainan pelayar.

- [ ] **Fasa 3 — Integrasi `SD-10` & `SD-11` (DSI) di `/admin`**
  - [ ] Kemas kini [docs/admin/index.html](file:///home/maui/github/ifm-insan/docs/admin/index.html), [admin.js](file:///home/maui/github/ifm-insan/docs/js/admin.js), dan [laf-i18n.js](file:///home/maui/github/ifm-insan/docs/js/laf-i18n.js) (atau tambah modul teks `SD-09`/`SD-11`) untuk menggantikan placeholder `SD-09` dengan paparan status `SD-09` sebenar (dan pilihan pengisian/semakan dalaman).
  - [ ] Tambah paparan **Analisis Perbandingan (`SD-10`)** untuk Team IFM (termasuk status `BD` dan kelayakan DSI) serta tab/panel rujukan ringkas `SD-10` & `SD-11`.
  - [ ] Bina templat paparan dan cetakan PDF A4 **Decision Support Instrument (`SD-11`)** dalam `BM`, `EN`, dan `zh-Hans` mengikut semua peraturan paparan & larangan `SD-11 V1.1`.

- [ ] **Fasa 4 — Pengesahan Aliran End-to-End & Semakan Silang Master PDF**
  - [ ] Uji aliran penuh: Peserta (`mula.html` → `konteks.html`) → `/admin` (pilih Laluan B / C) → `/majikan` (`majikan`/`123456`, isi & kunci `SD-09`) → `/admin` (semak `SD-10` → jana & cetak **LAF `SD-08`** dan **DSI `SD-11`**).
  - [ ] Sahkan kes khas: Laluan C (LAF terkunci sebelum `SD-09` dikunci), tiada tick organisasi (DSI disekat), 2 kaedah dipilih tetapi 1 ditamatkan, dan organisasi dikosongkan (medan disembunyikan pada DSI).

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal

1. **Had Sinkronisasi `localStorage` Antara `/majikan` dan `/admin`:**
   - Di bawah domain/asal (*origin*) yang sama, `localStorage` tersinkronisasi secara automatik antara `/majikan` dan `/admin`. Namun, jika penguji membuka `/majikan` di pelayar berbeza atau mod *Incognito*, fungsi **Download JSON → Upload JSON** perlu disediakan di kedua-dua portal `/majikan` dan `/admin`.
2. **Kerahsiaan Penilaian Bebas (Laluan C) pada UI `/majikan`:**
   - Mengikut `SD-08` dan `SD-09`, penilai organisasi bagi Laluan C tidak boleh melihat keputusan LAF peserta sebelum penilaian `SD-09` dimuktamadkan. Oleh itu, UI `/majikan` mesti menyembunyikan sepenuhnya skor, `Petunjuk Angka`, dan keputusan LAF.
3. **Ketepatan Pemetaan 10 Indikator `SD-09` ke 5 Dimensi SISPA:**
   - Dalam `SD-09 V3.1`, item `01`–`10` dipetakan secara berpasangan kepada `SK`, `PS`, `IK`, `AF`, dan `SH` (merujuk semakan kod item seperti `PS01`/`PS02` di dalam PDF `SD-09`). Pemetaan tepat setiap nombor item `01/10` hingga `10/10` kepada kod dimensi akan disemak baris demi baris daripada `SD-09 V3.1` sebelum kod ditulis.

---

### 4. ❓ Soalan Penjelasan

1. **Akses `SD-09` di `/admin`:** Adakah `/admin` hanya perlu **melihat status/keputusan `SD-09`** yang telah diisi dari `/majikan`, atau anda juga mahu `/admin` kekal mempunyai keupayaan mengisi/menyunting `SD-09` secara terus untuk tujuan ujian pantas?
2. **Penyiaran Halaman Utama:** Adakah pautan ke `/majikan` perlu ditambah pada footer/navigasi halaman utama (`index.html` atau `/admin`), atau diakses terus melalui URL `/majikan` sahaja seperti `/admin`?

---

Apabila anda bersetuju dengan pelan ini dan bersedia untuk pelaksanaan kod, sila klik **'🚀 Laksana (Execute)'** atau taip **`/execute`**.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 20:22:41

### 💬 Keperluan / Idea Pengguna:
Jawapan:
1. /admin mengisi /majikan hanya melihat tanpa tahu pemilik hanya keputusan dan jawapan.
2. Tidak perlu ada pautan rahsiakan mereka perlu tahu /admin atau /majikan

### 📐 Analisis & Pelan Kerja AI:
Terima kasih atas pengesahan tersebut. Perubahan peranan ini menjadikan pemisahan tanggungjawab antara **Team IFM (`/admin`)** dan **Majikan (`/majikan`)** lebih jelas dan terkawal dari segi privasi peserta.

Berikut ialah pelan seni bina yang telah dikemas kini mengikut jawapan anda:

---

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian

1. **`/admin` Sebagai Pusat Pengisian & Operasi Penuh (`SD-07` → `SD-11`):**
   - [docs/admin/index.html](file:///home/maui/github/ifm-insan/docs/admin/index.html) dan [docs/js/admin.js](file:///home/maui/github/ifm-insan/docs/js/admin.js) menjadi satu-satunya portal yang **mengisi, menyunting, dan mengunci instrumen `SD-09 V3.1`** (menggantikan borang *placeholder* sedia ada), di samping mengurus `SD-07` (Penguncian Transaksi), `SD-08` (LAF), **`SD-10 V1.2`** (Analisis Perbandingan), dan **`SD-11 V1.1`** (Penjanaan & Cetakan DSI A4).
   - Data penuh yang telah dikunci boleh dieksport sebagai JSON atau disinkronkan terus melalui `localStorage` ([mock-store.js](file:///home/maui/github/ifm-insan/docs/js/mock-store.js)).

2. **`/majikan` Sebagai Portal Baca Sahaja & Tanpa Identiti Pemilik (`docs/majikan/index.html`):**
   - **Akses Log Masuk:** Log masuk lalai **`majikan` / `123456`** (dengan lencana *"Mod Mockup"*).
   - **Sifat Baca Sahaja (*Read-Only*):** Tiada sebarang fungsi pengisian, suntingan, atau penguncian data.
   - **Penyahidentitian Pemilik (*Blinded View*):** Semua maklumat pengenalan peserta/pemilik (**Nama, No. IC/ID peribadi, e-mel, telefon, tarikh lahir, alamat**) disembunyikan sepenuhnya. Rekod hanya dikenal pasti melalui kod rujukan anonim (contohnya `Rekod #1`, `Kod Rujukan Penilaian`).
   - **Skop Paparan Terhad:** Hanya memaparkan:
     - **Jawapan `SD-09`:** Kaedah yang dijalankan (`M01`–`M04`), tarikh penilaian, dan jawapan 10 indikator (`YA` / `TIDAK` / `BD`).
     - **Keputusan:** Ringkasan keputusan fungsi daripada matriks `SD-10` / `SD-11` (**Fungsi Dominan**, **Fungsi Sokongan**, **Fungsi yang Boleh Dibangunkan**, penerangan standard SISPA, dan status kelayakan DSI / notis `BD`).
     - Data dalaman seperti `Petunjuk Angka`, skor mentah, peratusan, dan paparan LAF `SD-08` tidak didedahkan di `/majikan`.
   - **Sinkronisasi Merentas Pelayar:** Menyediakan butang **Muat Naik JSON** (yang dieksport dari `/admin`) di `/majikan` sebagai sandaran jika `/majikan` dibuka pada pelayar atau mod *Incognito* berbeza.

3. **Laluan Terus Tanpa Pautan Terbuka:**
   - Tiada pautan ke `/admin` atau `/majikan` akan ditambah pada [index.html](file:///home/maui/github/ifm-insan/docs/index.html), [mula.html](file:///home/maui/github/ifm-insan/docs/mula.html), [konteks.html](file:///home/maui/github/ifm-insan/docs/konteks.html), mahupun pautan silang antara kedua-dua portal. Pengguna perlu menaip laluan `/admin` atau `/majikan` secara terus.

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)

- [ ] **Fasa 1 — Kemas Kini Storan Bersama & Enjin `SD-09` / `SD-10` / `SD-11`**
  - [ ] Kemas kini [mock-store.js](file:///home/maui/github/ifm-insan/docs/js/mock-store.js) untuk struktur data penuh `SD-09 V3.1` (kaedah `M01`–`M04`, 10 indikator per kaedah dengan nilai `YA`/`TIDAK`/`BD`, status kaedah tidak diteruskan, tarikh penilaian wajib, organisasi pilihan, kunci `SD-09`), serta fungsi projeksi data anonim (*sanitized view*) untuk `/majikan`.
  - [ ] Kemas kini [sispa-engine.js](file:///home/maui/github/ifm-insan/docs/js/sispa-engine.js) untuk pengiraan pasangan indikator `SD-09`, matriks perbandingan `SD-10 V1.2` (1 kaedah & 2 kaedah), semakan syarat kelayakan DSI (`>= 1` tick organisasi), dan klasifikasi 3 kategori `SD-11`.
  - [ ] Kemas kini [dummy.json](file:///home/maui/github/ifm-insan/docs/admin/dummy.json) (dan *fallback* di [admin.js](file:///home/maui/github/ifm-insan/docs/js/admin.js)) dengan rekod sampel yang merangkumi penilaian `SD-09` lengkap serta kes pinggir (`BD`, tiada tick organisasi, 1 kaedah ditamatkan).

- [ ] **Fasa 2 — Integrasi `SD-09 V3.1`, `SD-10` & `SD-11` (DSI) di `/admin`**
  - [ ] Gantikan borang *placeholder* `SD-09` dalam [docs/admin/index.html](file:///home/maui/github/ifm-insan/docs/admin/index.html) dan [admin.js](file:///home/maui/github/ifm-insan/docs/js/admin.js) dengan borang rasmi `SD-09 V3.1` (`BM`, `EN`, `zh-Hans`) termasuk pemilihan 1–2 kaedah, simpan draf, tamatkan kaedah kedua, dan kunci `SD-09`.
  - [ ] Tambah paparan **Analisis Perbandingan (`SD-10`)** untuk Team IFM serta pematuhan sekatan Laluan C (LAF terkunci sebelum `SD-09` dikunci).
  - [ ] Bina templat paparan dan cetakan PDF A4 **Decision Support Instrument (`SD-11 V1.1`)** dalam 3 bahasa mengikut semua peraturan paparan & larangan Master PDF (organisasi disembunyikan jika kosong, tiada fungsi berulang, `"Tidak dikesan"` jika kosong, notis keterbatasan `BD`, tiada data larangan).

- [ ] **Fasa 3 — Pembinaan Portal Baca Sahaja `/majikan`**
  - [ ] Bina `docs/majikan/index.html` dan `docs/js/majikan.js` (berkongsi gaya dengan [style.css](file:///home/maui/github/ifm-insan/docs/css/style.css) / [admin.css](file:///home/maui/github/ifm-insan/docs/css/admin.css)) dengan log masuk lalai **`majikan` / `123456`**.
  - [ ] Paparkan senarai rekod yang telah dinilai secara **tanpa identiti pemilik** (*read-only*), memaparkan **jawapan `SD-09`** dan **keputusan fungsi / status `SD-11`**, serta sokongan **Muat Naik JSON** untuk sinkronisasi manual.
  - [ ] Pastikan tiada pautan ke `/admin` atau `/majikan` diletakkan di mana-mana halaman awam.

- [ ] **Fasa 4 — Pengesahan Aliran End-to-End & Semakan Silang Master PDF**
  - [ ] Uji aliran penuh: `/admin` (`admin`/`admin` — muat/isi peserta → pilih Laluan B/C → isi & kunci `SD-09` → semak `SD-10` → cetak LAF `SD-08` & DSI `SD-11`) → `/majikan` (`majikan`/`123456` — sahkan hanya jawapan & keputusan dipaparkan tanpa identiti pemilik).
  - [ ] Sahkan pematuhan teks & logik dengan PDF `SD-09 V3.1`, `SD-10 V1.2`, `SD-11 V1.1`, dan `IFM_Master_Document_Register_FINAL.pdf`.

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal

1. **Kawalan Kebocoran Identiti Pemilik di `/majikan`:**
   - Fungsi penapisan data di [mock-store.js](file:///home/maui/github/ifm-insan/docs/js/mock-store.js) perlu menghasilkan objek khusus (*read-only anonymized DTO*) untuk `/majikan` supaya medan seperti `nama`, `ic`, `emel`, `telefon`, `tarikhLahir`, `petunjukAngka`, dan `laf` tidak dirender langsung ke DOM `/majikan`.
2. **Pemetaan Tepat 10 Indikator `SD-09 V3.1` ke 5 Dimensi SISPA:**
   - Sebelum menulis kod enjin [sispa-engine.js](file:///home/maui/github/ifm-insan/docs/js/sispa-engine.js), pemetaan tepat nombor item `01/10`–`10/10` kepada `SK`, `IK`, `SH`, `PS`, dan `AF` akan disemak terus daripada dokumen `SD-09 V3.1` dan `SD-10 V1.2` di `docs/assets/`.
3. **Sinkronisasi `localStorage` Merentas Pelayar:**
   - Pada pelayar dan domain yang sama, perubahan di `/admin` akan terus kelihatan di `/majikan`. Untuk ujian pada pelayar berasingan, butang **Eksport JSON** di `/admin` dan **Muat Naik JSON** di `/majikan` memastikan aliran tetap berjalan lancar.

---

### 4. ❓ Soalan Penjelasan

Semua keperluan kini jelas dan lengkap. Tiada soalan tambahan diperlukan sebelum pelaksanaan.

Apabila anda bersedia untuk saya mula menjana dan mengemas kini kod mengikut pelan di atas, sila klik **'🚀 Laksana (Execute)'** atau taip **`/execute`**.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 20:28:37

### 💬 Keperluan / Idea Pengguna:
/execute

### 📐 Analisis & Pelan Kerja AI:
Pelan ini telah dilaksanakan pada 2026-12-05 20:28:37

---

## 🗓️ Sesi Perbincangan: 2026-12-05 20:58:21

### 💬 Keperluan / Idea Pengguna:
Pengguna telah memuat naik fail gambar tangkapan skrin / lukisan lakaran frontend untuk semakan atau pembinaan kod.

📁 Laluan Fail Gambar: `/home/maui/github/ifm-insan/.miqa/uploads/screenshot_20261205_205636.jpg`

💬 Arahan / Maklum Balas Pengguna:
"Alih bahasa gagal tukar kesemuanya. Sila semak semula dan pastikan ia menukar kesemua termasuk cetakkan bila tukar ke English atau Chinese. Baiki"

Tugasan Utama:
1. Sila kaji dan teliti fail gambar tersebut dengan menggunakan alatan pembacaan fail anda (read_file).
2. Analisis susun atur visual, elemen UI/UX, reka bentuk, warna, atau kesilapan yang dinyatakan oleh pengguna.
3. Laksanakan pengubahsuaian kod frontend (HTML/CSS/JS/komponen) di dalam direktori projek ini supaya memenuhi reka bentuk dalam gambar dan arahan pengguna.

### 📐 Analisis & Pelan Kerja AI:
Berikut ialah analisis berdasarkan tangkapan skrin yang dimuat naik ([screenshot_20261205_205636.jpg](file:///home/maui/github/ifm-insan/.miqa/uploads/screenshot_20261205_205636.jpg)) serta semakan kod sumber semasa bagi portal `/majikan` dan `/admin`.

---

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian

1. **Punca Masalah Alih Bahasa pada Tangkapan Skrin (`/majikan` & Cetakan):**
   - Pada tangkapan skrin mod cetakan **中文（简体） (`zh-Hans`)**, bahagian kad kategori DSI (`结构与稳定性`, `支持功能`, `使用指南`) dan baris indikator `SD-09` telah bertukar kepada Bahasa Cina, **tetapi** elemen berikut masih kekal dalam Bahasa Melayu kerana ditulis secara statik (*hardcoded*):
     - Tajuk seksyen `Jawapan Penilaian SD-09 (Baca Sahaja)` dalam [docs/majikan/index.html](file:///home/maui/github/ifm-insan/docs/majikan/index.html#L132).
     - Pengepala jadual `Kod`, `Indikator (SD-09 V3.1)`, dan `Jawapan` dalam [docs/js/majikan.js](file:///home/maui/github/ifm-insan/docs/js/majikan.js#L225).
   - Selain itu, keseluruhan teks statik UI dalam [docs/majikan/index.html](file:///home/maui/github/ifm-insan/docs/majikan/index.html) (bar atas, skrin log masuk, jadual senarai anonim, lencana status `DSI Sedia` / `Terhad (BD)`, butang `Lihat Keputusan` / `Cetak Paparan`) juga belum dihubungkan kepada kamus terjemahan (`ms`, `en`, `zh-Hans`).
   - Pada mod cetakan `/majikan`, `.panel-header` mempunyai kelas `no-print`, menyebabkan muka surat 1 cetakan terus bermula dengan kotak *Fungsi Dominan* tanpa pengepala dokumen cetakan (Kod Rujukan Anonim, Tarikh Penilaian, Laluan Penilaian).

2. **Semakan Penuh Alih Bahasa pada `/admin` (Termasuk Cetakan LAF `SD-08` & DSI `SD-11`):**
   - Pada templat cetakan A4 LAF ([docs/admin/index.html](file:///home/maui/github/ifm-insan/docs/admin/index.html#L413)) dan DSI ([docs/admin/index.html](file:///home/maui/github/ifm-insan/docs/admin/index.html#L489)), cop `MOCKUP / SIMULASI` masih *hardcoded* dalam Bahasa Melayu walaupun `en` atau `zh-Hans` dipilih.
   - Mesej sekatan LAF dalam [docs/js/admin.js](file:///home/maui/github/ifm-insan/docs/js/admin.js#L890-L914) serta beberapa label UI sekitar `SD-09`, `SD-10`, `SD-11`, dan panel `/admin` masih *hardcoded* dalam Bahasa Melayu.
   - Atribut `<html lang="...">` tidak dikemas kini mengikut bahasa aktif, sedangkan ia penting untuk pemaparan fon dan *line-wrapping* cetakan PDF (`ms`, `en`, `zh-CN`).

3. **Cadangan Seni Bina:**
   - Wujudkan kamus UI berpusat 3 bahasa (`ms`, `en`, `zh-Hans`) dalam [docs/js/dsi-i18n.js](file:///home/maui/github/ifm-insan/docs/js/dsi-i18n.js) (atau modul `portal-i18n.js` bersepadu) merangkumi **semua** teks UI `/majikan`, pengepala jadual `SD-09`, status/lencana, teks skrin log masuk, mesej ralat/toast, serta label cetakan (termasuk cop `MOCKUP / SIMULASI` pada LAF & DSI).
   - Tambah blok pengepala cetakan khusus (`print-only`) dalam `#majikan-detail-section` supaya cetakan `/majikan` mempunyai tajuk, kod rujukan anonim, organisasi (jika ada), tarikh, dan laluan penilaian dalam bahasa yang dipilih.
   - Kemas kini `document.documentElement.lang` secara dinamik setiap kali bahasa ditukar.

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)

- [ ] **Fasa 1 — Lengkapkan Kamus Terjemahan 3 Bahasa (`ms`, `en`, `zh-Hans`)**
  - [ ] Tambah kunci terjemahan lengkap untuk portal `/majikan` (skrin log masuk, bar navigasi, penerangan mod baca sahaja, jadual senarai, lencana status, butang, tajuk `Jawapan Penilaian SD-09 (Baca Sahaja)`, pengepala jadual `Kod | Indikator (SD-09 V3.1) | Jawapan`, dan mesej ralat/toast) dalam [dsi-i18n.js](file:///home/maui/github/ifm-insan/docs/js/dsi-i18n.js).
  - [ ] Tambah terjemahan cop `MOCKUP / SIMULASI` (`MOCKUP / SIMULATION`, `模拟 / 测试版本`), notis sekatan LAF, dan label UI operasi `/admin` dalam [dsi-i18n.js](file:///home/maui/github/ifm-insan/docs/js/dsi-i18n.js) / [laf-i18n.js](file:///home/maui/github/ifm-insan/docs/js/laf-i18n.js).

- [ ] **Fasa 2 — Kemas Kini Alih Bahasa Menyeluruh & Cetakan `/majikan`**
  - [ ] Tambah atribut `data-i18n` pada semua elemen teks statik dalam [docs/majikan/index.html](file:///home/maui/github/ifm-insan/docs/majikan/index.html) serta blok pengepala dokumen cetakan (`print-only`) di atas `#majikan-decision-box`.
  - [ ] Kemas kini [docs/js/majikan.js](file:///home/maui/github/ifm-insan/docs/js/majikan.js) supaya fungsi penukaran bahasa menterjemah 100% DOM (skrin log masuk, senarai, butiran, jadual `SD-09`, dan cetakan), menyimpan pilihan bahasa pengguna, dan mengemas kini `<html lang>`.

- [ ] **Fasa 3 — Kemas Kini Alih Bahasa & Cetakan `/admin`**
  - [ ] Kemas kini [docs/admin/index.html](file:///home/maui/github/ifm-insan/docs/admin/index.html) dan [docs/js/admin.js](file:///home/maui/github/ifm-insan/docs/js/admin.js) supaya menukar `laf-mockup-stamp` dan `dsi-mockup-stamp` mengikut bahasa LAF/DSI yang dipilih.
  - [ ] Pastikan semua teks sekitar pengisian `SD-09`, perbandingan `SD-10`, notis sekatan LAF/DSI, dan penukar bahasa `/admin` bertukar sepenuhnya ke `English` dan `中文（简体）` termasuk semasa pratonton cetak PDF A4.

- [ ] **Fasa 4 — Pengesahan Visual & Pratonton Cetakan (BM / EN / zh-Hans)**
  - [ ] Uji pertukaran bahasa antara `ms`, `en`, dan `zh-Hans` di `/majikan` dan `/admin` serta semak pratonton cetakan (`window.print()`) untuk memastikan tiada lagi teks Bahasa Melayu yang tertinggal.

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal

1. **Ketepatan Istilah Rasmi `SD-08`, `SD-09`, `SD-10`, dan `SD-11`:**
   - Bagi kandungan dokumen rasmi (LAF, SD-09, DSI), istilah sedia ada dalam [laf-i18n.js](file:///home/maui/github/ifm-insan/docs/js/laf-i18n.js) dan [dsi-i18n.js](file:///home/maui/github/ifm-insan/docs/js/dsi-i18n.js) akan dikekalkan selaras dengan Master PDF; hanya teks UI/pengepala jadual yang tertinggal akan diselaraskan mengikut gaya istilah tersebut.
2. **Keutamaan CSS Cetakan (`@media print`):**
   - Penambahan pengepala cetakan pada `/majikan` perlu diuji supaya tidak memanjangkan susun atur secara berlebihan atau menjejaskan gaya cetakan A4 LAF & DSI sedia ada dalam [admin.css](file:///home/maui/github/ifm-insan/docs/css/admin.css).

---

### 4. ❓ Soalan Penjelasan

1. Untuk portal `/admin`, adakah anda mahu **penukar bahasa global** ditambah pada bar atas `/admin` (seperti `/majikan`) supaya keseluruhan antara muka `/admin` turut bertukar ke English / Chinese, atau cukup sekadar memastikan borang `SD-09` serta cetakan LAF (`SD-08`) & DSI (`SD-11`) bertukar sepenuhnya? *(Jika tiada perubahan diminta, saya akan menyelaraskan keseluruhan cetakan serta elemen UI utama agar tiada teks bercampur bahasa).*

Apabila anda bersetuju dengan pelan ini dan bersedia untuk pelaksanaan kod, sila klik **'🚀 Laksana (Execute)'** atau taip **`/execute`**.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 21:03:12

### 💬 Keperluan / Idea Pengguna:
Jawapan: 
1. Ya wajib tukar

### 📐 Analisis & Pelan Kerja AI:
Baik, keputusan telah disahkan — **penukaran bahasa global wajib disokong sepenuhnya** di kedua-dua portal **`/majikan`** dan **`/admin`** (termasuk skrin log masuk, keseluruhan antara muka operasi, serta semua paparan cetakan).

Berikut ialah pelan seni bina dan tindakan yang dimuktamadkan sebelum pelaksanaan kod:

---

### 1. 💡 Penilaian Seni Bina & Cadangan Penyelesaian

1. **Penyatuan Kamus Terjemahan 3 Bahasa (`ms`, `en`, `zh-Hans`):**
   - Menambah kamus UI menyeluruh (atau modul `portal-i18n.js` / peluasan dalam [dsi-i18n.js](file:///home/maui/github/ifm-insan/docs/js/dsi-i18n.js) dan [laf-i18n.js](file:///home/maui/github/ifm-insan/docs/js/laf-i18n.js)) yang merangkumi semua teks statik & dinamik bagi `/majikan` dan `/admin`.
   - Mengemas kini `document.documentElement.lang` secara automatik (`ms`, `en`, `zh-CN`) setiap kali bahasa ditukar supaya fon dan pemecahan baris cetakan PDF berfungsi tepat.

2. **Penukaran Bahasa Global di `/admin` (`admin-lang-select`):**
   - Menambah pemilih bahasa global (`Bahasa Melayu (BM)` / `English (EN)` / `中文（简体）`) pada skrin log masuk dan bar atas `.admin-toolbar` dalam [docs/admin/index.html](file:///home/maui/github/ifm-insan/docs/admin/index.html#L64-L72), serta menyelaraskan pemilih bahasa dokumen (`SD-09`, `LAF SD-08`, `DSI SD-11`) supaya mengikut bahasa global secara lalai (namun masih boleh dilaras jika perlu).
   - Menterjemah 100% elemen statik DOM melalui `data-i18n` serta semua teks dinamik dalam [admin.js](file:///home/maui/github/ifm-insan/docs/js/admin.js) (jadual rekod peserta, tab `Operasi`, `SD-09`, `SD-10`, `LAF`, `DSI`, mesej toast, notis sekatan Laluan C, dan cop `MOCKUP / SIMULASI` pada cetakan LAF & DSI).

3. **Penukaran Bahasa & Cetakan Lengkap di `/majikan`:**
   - Menghubungkan keseluruhan teks statik dalam [docs/majikan/index.html](file:///home/maui/github/ifm-insan/docs/majikan/index.html) (riben amaran, skrin log masuk, bar navigasi, kotak info baca sahaja, tajuk `Jawapan Penilaian SD-09 (Baca Sahaja)`) dan jadual dinamik dalam [majikan.js](file:///home/maui/github/ifm-insan/docs/js/majikan.js) (`Kod`, `Indikator (SD-09 V3.1)`, `Jawapan`, lencana status, dan mesej toast) kepada kamus 3 bahasa.
   - Menambah pengepala dokumen khusus mod cetakan (`print-only`) dalam `#majikan-detail-section` supaya hasil cetakan `/majikan` memaparkan tajuk rasmi, kod rujukan anonim, organisasi (jika ada), tarikh, dan laluan penilaian dalam bahasa aktif.

---

### 2. 📋 Pelan Tindakan Bertahap (Action Plan)

- [ ] **Fasa 1 — Kamus Terjemahan 3 Bahasa Bersepadu (`ms`, `en`, `zh-Hans`)**
  - [ ] Lengkapkan kunci terjemahan untuk semua teks UI, label jadual, lencana status, notis sekatan, mesej toast/ralat, dan cop cetakan (`MOCKUP / SIMULASI`) bagi `/majikan` dan `/admin` dalam [dsi-i18n.js](file:///home/maui/github/ifm-insan/docs/js/dsi-i18n.js) (atau modul bersama `portal-i18n.js`) serta [laf-i18n.js](file:///home/maui/github/ifm-insan/docs/js/laf-i18n.js).

- [ ] **Fasa 2 — Alih Bahasa Penuh & Pengepala Cetakan `/majikan`**
  - [ ] Tambah atribut `data-i18n` pada semua teks statik dalam [docs/majikan/index.html](file:///home/maui/github/ifm-insan/docs/majikan/index.html) serta tambah blok pengepala cetakan (`print-only`) di atas `#majikan-decision-box`.
  - [ ] Kemas kini [majikan.js](file:///home/maui/github/ifm-insan/docs/js/majikan.js) supaya penukaran bahasa menterjemah 100% DOM (skrin log masuk, jadual senarai, butiran, jadual `SD-09`, dan cetakan), menyimpan pilihan bahasa (`localStorage`), dan mengemas kini `<html lang>`.

- [ ] **Fasa 3 — Penukar Bahasa Global & Alih Bahasa Penuh `/admin`**
  - [ ] Tambah pemilih bahasa global pada skrin log masuk dan `.admin-toolbar` serta atribut `data-i18n` pada semua teks statik dalam [docs/admin/index.html](file:///home/maui/github/ifm-insan/docs/admin/index.html).
  - [ ] Kemas kini [admin.js](file:///home/maui/github/ifm-insan/docs/js/admin.js) supaya semua jadual, borang, modal, mesej toast, notis sekatan LAF, `SD-09`, `SD-10`, dan templat cetakan A4 LAF (`SD-08`) & DSI (`SD-11`) (termasuk `laf-mockup-stamp` dan `dsi-mockup-stamp`) bertukar sepenuhnya ke `BM`, `EN`, dan `zh-Hans`.

- [ ] **Fasa 4 — Pengesahan Silang Bahasa & Pratonton Cetakan**
  - [ ] Semak kesemua paparan skrin dan cetakan (`window.print()`) pada `/majikan` dan `/admin` dalam ketiga-tiga bahasa (`ms`, `en`, `zh-Hans`) untuk memastikan tiada teks Bahasa Melayu yang tertinggal apabila bertukar ke English atau Chinese.

---

### 3. ⚠️ Pertimbangan / Risiko Teknikal

1. **Konsistensi Istilah Rasmi PDF:**
   - Istilah rasmi sedia ada bagi `SD-08` ([laf-i18n.js](file:///home/maui/github/ifm-insan/docs/js/laf-i18n.js)), `SD-09`, `SD-10`, dan `SD-11` ([dsi-i18n.js](file:///home/maui/github/ifm-insan/docs/js/dsi-i18n.js)) akan dikekalkan tanpa mengubah maksud dokumen rasmi; hanya teks UI operasi dan pengepala jadual yang belum diterjemah akan diselaraskan.
2. **Susun Atur Cetakan A4 (`@media print`):**
   - Penambahan pengepala cetakan pada `/majikan` dan perubahan panjang teks apabila bertukar ke Bahasa Inggeris atau Bahasa Cina akan disemak dalam [admin.css](file:///home/maui/github/ifm-insan/docs/css/admin.css) supaya tidak memecahkan susun atur muka surat cetakan LAF dan DSI.

---

### 4. ❓ Soalan Penjelasan

Semua keperluan kini lengkap dan jelas. Tiada soalan tambahan diperlukan sebelum pelaksanaan.

Apabila anda bersedia untuk saya mula melaksanakan perubahan kod mengikut pelan di atas, sila klik **'🚀 Laksana (Execute)'** atau taip **`/execute`**.

---

## 🗓️ Sesi Perbincangan: 2026-12-05 21:09:05

### 💬 Keperluan / Idea Pengguna:
/execute

### 📐 Analisis & Pelan Kerja AI:
Pelan ini telah dilaksanakan pada 2026-12-05 21:09:05

---

