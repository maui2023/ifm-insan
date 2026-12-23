# Pelan Migrasi Storan Pelayar → Cloudflare D1 (IFM)

> **Status Semasa:** Mod Mockup (**local browser storage sahaja** — `sessionStorage` & `localStorage`).
> **Fasa Seterusnya:** Pelaksanaan Cloudflare Workers + D1 **selepas semakan mockup selesai**.

Dokumen ini memetakan semua aliran muktamad **Master Document Register (7 Disember 2026)** kepada skema pangkalan data **Cloudflare D1**, kawalan pelayan, dan pengasingan data antara **Team IFM** dan **Team FPD**.

---

## 1. Register Dokumen Muktamad (Rujukan Aktif)

| Kod | Dokumen | Versi |
|---|---|---|
| SD-01 | Halaman Utama | V1.0 |
| SD-02 | Penerangan IFM | V1.2 |
| SD-03 | Data Asas | V1.4 |
| SD-04 | Panduan Menjawab | V1.4 FINAL |
| SD-05 | Field Pattern Detector | V1.1 FINAL |
| SD-06 | Panduan Team IFM & Team FPD | V4.2 |
| SD-07 | Laporan Awal Fungsi (LAF) | V1.4 |
| SD-08 | Penilaian Majikan & Organisasi | V3.4 |
| SD-09 | Panduan Pemprosesan DSI | V1.4 |
| SD-10 | Decision Support Instrument (DSI) | V1.3 |

---

## 2. Pemetaan Storan Mockup Semasa → Jadual D1

| Storan Mockup (`browser`) | Jadual D1 (Cadangan) | Catatan |
|---|---|---|
| `sessionStorage.ifm_lang` | Kekal di klien / `sessions.lang` | Pilihan bahasa aktif (`ms`, `en`, `zh-Hans`) |
| `sessionStorage.ifm_privacy_consent` | `consent_records` | Versi notis, cap masa, status persetujuan (tidak boleh dipintas pada pelayan) |
| `sessionStorage.ifm_participant` | `participants` | Data peribadi (`full_name`, `birth_year`, `age_at_reg`, `phone`, `email`) — **disimpan di zon Team IFM sahaja** |
| `sessionStorage.ifm_fpd_state` / `ifm_mock_fpd_v1` | `fpd_sessions` + `fpd_responses` | 30 item tetap (`FPD1-Q01`..`FPD3-Q10`), `YES` / `NO` / `NO_RESPONSE` berasingan, dikunci kekal selepas pengesahan |
| `localStorage.ifm_mock_records_v1` | `laf_records` + `pathway_selections` + `assessments` + `assessment_methods` + `assessment_responses` + `dsi_reports` | Mengasingkan rekod asal & pembetulan berpaut (`parent_record_id`) |
| `localStorage.ifm_mock_audit_v1` | `audit_logs` | Log *append-only* (tiada `UPDATE` / `DELETE`) |

---

## 3. Cadangan Skema SQL D1 (`schema.sql`)

```sql
CREATE TABLE participants (
  participant_id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  birth_year INTEGER NOT NULL CHECK (birth_year >= 1900),
  age_calendar INTEGER NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE consent_records (
  id TEXT PRIMARY KEY,
  participant_id TEXT,
  session_id TEXT NOT NULL,
  notice_version TEXT NOT NULL,
  lang TEXT NOT NULL,
  consented INTEGER NOT NULL CHECK (consented IN (0, 1)),
  consented_at TEXT NOT NULL
);

CREATE TABLE fpd_sessions (
  session_id TEXT PRIMARY KEY,
  participant_id TEXT NOT NULL,
  instrument_version TEXT NOT NULL DEFAULT 'SD-05 V1.1',
  lang TEXT NOT NULL,
  guide_confirmed_at TEXT,
  status TEXT NOT NULL, -- IN_PROGRESS | COMPLETED | LOCKED_SUBMITTED
  locked_at TEXT,
  parent_session_id TEXT,
  FOREIGN KEY (participant_id) REFERENCES participants(participant_id)
);

CREATE TABLE fpd_responses (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  set_id TEXT NOT NULL,        -- FPD1 | FPD2 | FPD3
  question_id TEXT NOT NULL,   -- FPD1-Q01 .. FPD3-Q10
  question_num INTEGER NOT NULL,
  internal_code INTEGER NOT NULL, -- Q10 -> 0
  response TEXT,               -- YES | NO | NULL (NO_RESPONSE)
  response_status TEXT NOT NULL, -- ANSWERED | NO_RESPONSE
  locked_at TEXT NOT NULL,
  UNIQUE(session_id, question_id),
  FOREIGN KEY (session_id) REFERENCES fpd_sessions(session_id)
);

CREATE TABLE fpd_results_laf (
  laf_id TEXT PRIMARY KEY,
  participant_id TEXT NOT NULL,
  session_id TEXT NOT NULL,
  formula_version TEXT NOT NULL,
  eligibility_status TEXT NOT NULL, -- CONDITION_A | CONDITION_B | CONDITION_C | PENDING | ERROR
  preliminary_json TEXT NOT NULL,   -- JSON array of SISPA codes
  supporting_json TEXT NOT NULL,    -- JSON array of SISPA codes
  locked_at TEXT NOT NULL,
  FOREIGN KEY (session_id) REFERENCES fpd_sessions(session_id)
);

CREATE TABLE pathway_selections (
  id TEXT PRIMARY KEY,
  laf_id TEXT NOT NULL,
  pathway TEXT NOT NULL CHECK (pathway IN ('A', 'B', 'C')),
  confirmed_at TEXT NOT NULL,
  confirmed_by TEXT NOT NULL,
  UNIQUE(laf_id),
  FOREIGN KEY (laf_id) REFERENCES fpd_results_laf(laf_id)
);

CREATE TABLE assessments (
  assessment_id TEXT PRIMARY KEY,
  participant_id TEXT NOT NULL,
  laf_id TEXT NOT NULL,
  instrument_version TEXT NOT NULL DEFAULT 'SD-08 V3.4',
  pathway TEXT NOT NULL CHECK (pathway IN ('B', 'C')),
  organisation_name TEXT,
  evaluator_name TEXT NOT NULL,
  evaluator_role TEXT NOT NULL,
  assessment_date TEXT NOT NULL,
  selected_methods_json TEXT NOT NULL, -- 1..4 codes: M01..M04
  excluded_methods_json TEXT NOT NULL, -- NOT_CONTINUED methods
  early_termination_agreed INTEGER NOT NULL DEFAULT 0,
  early_termination_at TEXT,
  status TEXT NOT NULL, -- INCOMPLETE | AWAITING_CONFIRMATION | LOCKED | ERROR
  locked_at TEXT,
  parent_assessment_id TEXT,
  FOREIGN KEY (laf_id) REFERENCES fpd_results_laf(laf_id)
);

CREATE TABLE assessment_responses (
  id TEXT PRIMARY KEY,
  assessment_id TEXT NOT NULL,
  method_code TEXT NOT NULL,   -- M01..M04
  indicator_num INTEGER NOT NULL CHECK (indicator_num BETWEEN 1 AND 10),
  answer TEXT NOT NULL CHECK (answer IN ('YES', 'NO', 'BD')),
  updated_at TEXT NOT NULL,
  UNIQUE(assessment_id, method_code, indicator_num),
  FOREIGN KEY (assessment_id) REFERENCES assessments(assessment_id)
);

CREATE TABLE dsi_reports (
  dsi_id TEXT PRIMARY KEY,
  assessment_id TEXT NOT NULL,
  laf_id TEXT NOT NULL,
  formula_version TEXT NOT NULL,
  eligibility_status TEXT NOT NULL, -- DSI_READY | DSI_NOT_DETECTED | PENDING | ERROR
  has_bd INTEGER NOT NULL DEFAULT 0,
  dominant_json TEXT NOT NULL,      -- SD-10 V1.3 category 1
  supporting_json TEXT NOT NULL,    -- SD-10 V1.3 category 2
  dsi_plus_requested INTEGER NOT NULL DEFAULT 0,
  locked_at TEXT NOT NULL,
  FOREIGN KEY (assessment_id) REFERENCES assessments(assessment_id)
);

CREATE TABLE audit_logs (
  id TEXT PRIMARY KEY,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  participant_id TEXT,
  actor TEXT NOT NULL,
  details TEXT,
  created_at TEXT NOT NULL
);
```

---

## 4. Kontrak API Cloudflare Worker (Cadangan)

### Zon Peserta (Awam dengan Token Sesi)
- `POST /api/consent` — Rekod persetujuan Muka 02 (`SD-02 V1.2`)
- `POST /api/participants` — Semak persetujuan pelayan, validasi `birth_year`, jana `participant_id` & `session_id` (**tiada penghantaran ke Team FPD**)
- `POST /api/fpd/:sessionId/guide-confirm` — Sahkan panduan Muka 04 (`SD-04 V1.4`)
- `POST /api/fpd/:sessionId/answer` — Simpan & kunci 1 respons (`YES`/`NO`/`NO_RESPONSE`), kuatkuasa susunan tetap & pemasa `60s` pada pelayan
- `POST /api/fpd/:sessionId/submit` — Kunci sesi selepas FPD 3 & sediakan payload nyah-identiti `SD-06 V4.2`

### Zon Team IFM ↔ Team FPD (Akses Terhad)
- `POST /api/fpd-exchange/sd06` — Payload nyah-identiti peserta (tiada `full_name`, `birth_year`, `age_calendar`, `phone`, `email`)
- `POST /api/fpd-exchange/laf-result` — Terima dapatan SISPA terkunci daripada Team FPD
- `POST /api/fpd-exchange/sd09` — Payload nyah-identiti penilaian `SD-08 V3.4` (tiada PII peserta/penilai; hanya kaedah diteruskan)
- `POST /api/fpd-exchange/dsi-result` — Terima dapatan DSI terkunci (`DOMINANT` & `SUPPORTING`, `has_bd`, kelayakan)

### Zon Admin, Penilai & Portal Majikan (RBAC)
- `POST /api/laf/:lafId/pathway` — Kunci pilihan laluan `A` / `B` / `C` (`B` tidak boleh ditukar ke `C` selepas LAF dibuka)
- `GET /api/laf/:lafId` — **Sekat keras pada pelayan** bagi Laluan `C` sehingga `assessments.status = 'LOCKED'` (termasuk muat turun & API)
- `POST /api/assessments/:id/responses` — Simpan draf SD-08 (`M01`–`M04`, pindaan dibenarkan sebelum penguncian)
- `POST /api/assessments/:id/lock` — Kunci penuh atau penamatan awal dengan persetujuan eksplisit (min 1 kaedah lengkap)
- `GET /api/majikan/reports` — Hanya pulangkan kod rujukan anonim, jawapan `SD-08` terkunci & keputusan `DSI` (`SD-10 V1.3`) tanpa sebarang PII atau LAF

---

## 5. Urutan Pelaksanaan Selepas Semakan Mockup

1. Sahkan semua aliran mockup (`SD-01`–`SD-10`) bersama Team IFM & Team FPD.
2. Muktamadkan **Notis Privasi Penuh** sebelum mengumpul data peserta sebenar.
3. Cipta projek Cloudflare Workers + pangkalan data D1 (`wrangler d1 create ifm-db`).
4. Jalankan `schema.sql` dan bina endpoint API dengan pengesahan token/RBAC.
5. Gantikan lapisan `sessionStorage` / `localStorage` dalam `app.js`, `mock-store.js`, `admin.js`, dan `majikan.js` kepada `fetch('/api/...')` di belakang flag konfigurasi `STORAGE_MODE = 'local' | 'd1'`.
6. Jalankan ujian penerimaan: pintasan Muka 02/03/04, pemasa & `NO_RESPONSE`, sekatan Laluan `C` pada pelayan, penamatan awal `SD-08` (1–4 kaedah), `DSI_NOT_DETECTED`, dan penyahidentitian `/majikan`.
