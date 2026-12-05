# memory-work.md — Ringkasan Status & Piawaian IFM

> Dokumen ini dimampatkan untuk menjimatkan token bagi sesi pembangunan seterusnya.

## Status Projek Semasa
- **Repositori:** `/home/maui/github/ifm-insan` (GitHub Pages di `docs/`)
- **Bahasa:** 3 bahasa — Melayu (`ms`, lalai), English (`en`), Cina Ringkas (`zh-Hans`). Kekal melalui `sessionStorage` (`ifm_lang`) & `?lang=`.
- **Tema & UI:** Light-Only (`color-scheme: light`, tiada *dark mode*), editorial korporat (*anti-AI slop*, *mobile-first*).
  - Palet: Putih (`#FFFFFF`), Permukaan (`#F8F9FB`), Navy (`#132B54`), Champagne Gold (`#B89B5E`), Crimson (`#C8232C`).
  - Identiti: **INSAN FUNCTIONAL MAPPING (IFM)** sahaja (tiada `Sdn. Bhd.`, `SISPA`, `Bakat`, atau formula `FPD`).

## Aliran Halaman (`docs/`)
1. `index.html` (**Muka 01 — `IFM-SD-01`):** Logo rasmi (`assets/logo-ifm.jpg`), tagline, pemilih 3 bahasa.
2. `penerangan.html` (**Muka 02 — `IFM-SD-02 V1.2`):** Penerangan rasmi 4 perenggan, motto, Notis Privasi + pautan `notis-privasi.html`, kotak semak persetujuan (tidak ditanda lalai), butang `TERUSKAN` dikunci sehingga ditanda.
3. `mula.html` (**Muka 03 — `IFM-SD-03 V1.2`):** Pendaftaran Individu / Data Asas (Nama Penuh*, Tarikh Lahir* `DD/MM/YYYY`, Nombor Telefon* `+60`, E-mel pilihan; jana ID unik peserta; anti-bypass persetujuan Muka 02).
4. `panduan.html` (**Muka 04 — `IFM-SD-04 V1.1`):** Panduan Menjawab (3 bahasa), pemakluman had masa **25 saat setiap soalan**, kotak pengesahan membaca panduan, anti-bypass Data Asas Muka 03.
5. `soalan.html` (**Muka 05 — `IFM-SD-05 V6.1`):** 10 Soalan Kecenderungan (`Q01`–`Q10`, susunan tetap) satu per satu (*step-by-step*), anti-bypass pengesahan Muka 04.

## Peraturan Enjin Soalan 25 Saat (Muka 05)
- **Tingkap Masa Tetap 25s:** Setiap soalan mempunyai pemasa undur 25 saat (`deadline = Date.now() + 25000`).
- **Tukar Jawapan dalam 25s:** Memilih jawapan menyimpan pilihan aktif semasa tanpa terus melompat; pengguna boleh menukar jawapan sehingga masa 25s tamat, kemudian sistem beralih automatik ke soalan seterusnya.
- **Auto-Skip:** Jika 25s tamat tanpa pilihan, soalan direkodkan sebagai `skipped` (`timeout`) dan terus ke soalan seterusnya.
- **Anti-Cheat Refresh:** `currentIndex`, `deadline`, dan jawapan disimpan dalam `sessionStorage`. Jika *refresh* berlaku, baki masa (`deadline - Date.now()`) diteruskan; jika `<= 0`, soalan dimuktamadkan dan beralih ke soalan seterusnya.
- **Tukar Bahasa:** Menukar bahasa di Muka 05 mengemas kini teks tanpa menetapkan semula pemasa atau memadam pilihan semasa.

## Fail Sokongan
- `docs/css/style.css` — Gaya editorial *Light-Only* responsif.
- `docs/js/i18n.js` — Kamus terjemahan rasmi 3 bahasa (`ms`, `en`, `zh-Hans`).
- `docs/js/app.js` — Logik navigasi, anti-bypass, validasi Data Asas, dan enjin pemasa 25s.
- `docs/assets/` — `logo-ifm.jpg` & dokumen spesifikasi `IFM-SD-02` hingga `IFM-SD-05`.
## 🗓️ Sesi Perbincangan: 2026-12-05 18:20:11

### 💬 Keperluan / Idea Pengguna:
/execute

### 📐 Analisis & Pelan Kerja AI:
Pelan ini telah dilaksanakan pada 2026-12-05 18:20:11

---

