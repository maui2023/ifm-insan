(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'ifm_lang';
  var STORAGE_CONSENT_KEY = 'ifm_privacy_consent';
  var STORAGE_PARTICIPANT_KEY = 'ifm_participant';
  var STORAGE_GUIDE_KEY = 'ifm_guide_confirmed';
  var STORAGE_FPD_KEY = 'ifm_fpd_state';
  var STORAGE_SUBMIT_KEY = 'ifm_fpd_submitted';
  var STORAGE_QUESTIONS_KEY = 'ifm_q_state';
  var STORAGE_CONTEXT_KEY = 'ifm_c_state';

  var NOTICE_VERSION = '1.2';
  var FPD_VERSION = 'SD-05 V1.1';
  var EXCHANGE_VERSION = 'SD-06 V4.2';
  var DEFAULT_LANG = 'ms';
  var SUPPORTED_LANGS = ['ms', 'en', 'zh-Hans'];
  var FPD_DURATION_MS = 60000;
  var ADVANCE_GUARD_MS = 200;

  function normalizeLang(lang) {
    if (!lang) return null;
    if (SUPPORTED_LANGS.indexOf(lang) !== -1) return lang;
    return null;
  }

  function getSavedLang() {
    try {
      return normalizeLang(window.sessionStorage.getItem(STORAGE_LANG_KEY));
    } catch (e) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.sessionStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (e) {
      // Abaikan jika sessionStorage disekat oleh pelayar
    }
  }

  function getQueryLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      return normalizeLang(params.get('lang'));
    } catch (e) {
      return null;
    }
  }

  function resolveInitialLang() {
    return getQueryLang() || getSavedLang() || DEFAULT_LANG;
  }

  function getDict(lang) {
    return (window.IFM_I18N && window.IFM_I18N[lang]) || (window.IFM_I18N && window.IFM_I18N[DEFAULT_LANG]) || {};
  }

  function getConsentRecord() {
    try {
      var raw = window.sessionStorage.getItem(STORAGE_CONSENT_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (
        parsed &&
        parsed.consented === true &&
        parsed.noticeVersion === NOTICE_VERSION &&
        typeof parsed.timestamp === 'string' &&
        parsed.timestamp.length > 0
      ) {
        return parsed;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function saveConsentRecord(lang) {
    var record = {
      noticeVersion: NOTICE_VERSION,
      consented: true,
      timestamp: new Date().toISOString(),
      lang: lang
    };
    try {
      window.sessionStorage.setItem(STORAGE_CONSENT_KEY, JSON.stringify(record));
    } catch (e) {
      // Abaikan jika sessionStorage disekat oleh pelayar
    }
    return record;
  }

  function clearConsentRecord() {
    try {
      window.sessionStorage.removeItem(STORAGE_CONSENT_KEY);
    } catch (e) {
      // Abaikan jika sessionStorage disekat oleh pelayar
    }
  }

  function getParticipantRecord() {
    try {
      var raw = window.sessionStorage.getItem(STORAGE_PARTICIPANT_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.participantId && parsed.fullName && parsed.phone) {
        if (parsed.birthYear && isValidBirthYear(String(parsed.birthYear))) {
          return parsed;
        }
        if (parsed.dobParts && parsed.dobParts.year && isValidBirthYear(String(parsed.dobParts.year))) {
          parsed.birthYear = String(parsed.dobParts.year);
          parsed.age = calculateCalendarAge(parsed.birthYear);
          return parsed;
        }
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function saveParticipantRecord(record) {
    try {
      window.sessionStorage.setItem(STORAGE_PARTICIPANT_KEY, JSON.stringify(record));
    } catch (e) {
      // Abaikan jika sessionStorage disekat
    }
  }

  function getGuideConfirmed() {
    try {
      return window.sessionStorage.getItem(STORAGE_GUIDE_KEY) === 'true';
    } catch (e) {
      return false;
    }
  }

  function setGuideConfirmed(value) {
    try {
      if (value) {
        window.sessionStorage.setItem(STORAGE_GUIDE_KEY, 'true');
      } else {
        window.sessionStorage.removeItem(STORAGE_GUIDE_KEY);
      }
    } catch (e) {
      // Abaikan jika sessionStorage disekat
    }
  }

  function clearAllSessionFlow() {
    try {
      window.sessionStorage.removeItem(STORAGE_CONSENT_KEY);
      window.sessionStorage.removeItem(STORAGE_PARTICIPANT_KEY);
      window.sessionStorage.removeItem(STORAGE_GUIDE_KEY);
      window.sessionStorage.removeItem(STORAGE_FPD_KEY);
      window.sessionStorage.removeItem(STORAGE_SUBMIT_KEY);
      window.sessionStorage.removeItem(STORAGE_QUESTIONS_KEY);
      window.sessionStorage.removeItem(STORAGE_CONTEXT_KEY);
    } catch (e) {
      // Abaikan jika sessionStorage disekat
    }
  }

  function syncUrlLang(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.toString());
    } catch (e) {
      // Abaikan jika history API tidak disokong
    }
  }

  function syncContextualLinks(lang) {
    var encoded = encodeURIComponent(lang);
    var links = [
      { id: 'full-privacy-link', base: 'notis-privasi.html' },
      { id: 'privacy-back-link', base: 'penerangan.html' },
      { id: 'privacy-back-btn', base: 'penerangan.html' },
      { id: 'start-back-overview', base: 'penerangan.html' },
      { id: 'guide-back-reg', base: 'mula.html' },
      { id: 'btn-to-submit', base: 'konteks.html' }
    ];

    for (var i = 0; i < links.length; i++) {
      var el = document.getElementById(links[i].id);
      if (el) {
        el.setAttribute('href', links[i].base + '?lang=' + encoded);
      }
    }
  }

  function applyTranslations(lang, pageType) {
    var dict = getDict(lang);

    document.documentElement.lang = lang;

    if (pageType === 'privacy' && dict.privacyPageTitle) {
      document.title = dict.privacyPageTitle;
    } else if (pageType === 'start' && dict.startPageTitle) {
      document.title = dict.startPageTitle;
    } else if (pageType === 'guide' && dict.guidePageTitle) {
      document.title = dict.guidePageTitle;
    } else if (pageType === 'questions' && dict.questionsPageTitle) {
      document.title = dict.questionsPageTitle;
    } else if ((pageType === 'context' || pageType === 'submit') && dict.contextPageTitle) {
      document.title = dict.contextPageTitle;
    } else if (dict.pageTitle) {
      document.title = dict.pageTitle;
    }

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    var placeholderNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var p = 0; p < placeholderNodes.length; p++) {
      var pKey = placeholderNodes[p].getAttribute('data-i18n-placeholder');
      if (Object.prototype.hasOwnProperty.call(dict, pKey)) {
        placeholderNodes[p].setAttribute('placeholder', dict[pKey]);
      }
    }

    var switchButtons = document.querySelectorAll('.lang-switch-btn[data-lang]');
    for (var j = 0; j < switchButtons.length; j++) {
      var btnLang = switchButtons[j].getAttribute('data-lang');
      switchButtons[j].setAttribute('aria-pressed', btnLang === lang ? 'true' : 'false');
    }

    syncContextualLinks(lang);
  }

  function bindLanguageSwitcher(pageType, onSwitch) {
    var activeLang = resolveInitialLang();
    saveLang(activeLang);
    applyTranslations(activeLang, pageType);

    var switchButtons = document.querySelectorAll('.lang-switch-btn[data-lang]');
    for (var i = 0; i < switchButtons.length; i++) {
      switchButtons[i].addEventListener('click', function () {
        var nextLang = normalizeLang(this.getAttribute('data-lang')) || DEFAULT_LANG;
        activeLang = nextLang;
        saveLang(nextLang);
        syncUrlLang(nextLang);
        applyTranslations(nextLang, pageType);
        if (typeof onSwitch === 'function') {
          onSwitch(nextLang);
        }
      });
    }

    return function () {
      return activeLang;
    };
  }

  /* ========================================================================
     Muka 01: Halaman Utama (IFM-SD-01)
     ======================================================================== */
  function initLandingPage() {
    var buttons = document.querySelectorAll('.btn-lang[data-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var chosen = normalizeLang(this.getAttribute('data-lang')) || DEFAULT_LANG;
        clearAllSessionFlow();
        saveLang(chosen);
        window.location.href = 'penerangan.html?lang=' + encodeURIComponent(chosen);
      });
    }
  }

  /* ========================================================================
     Muka 02: Penerangan & Persetujuan Privasi (IFM-SD-02 V1.2)
     ======================================================================== */
  function initContentPage() {
    var getActiveLang = bindLanguageSwitcher('content');
    var checkbox = document.getElementById('consent-checkbox');
    var continueBtn = document.getElementById('btn-continue');

    if (!checkbox || !continueBtn) return;

    function resetConsentState() {
      checkbox.checked = false;
      continueBtn.disabled = true;
      clearConsentRecord();
    }

    resetConsentState();

    window.addEventListener('pageshow', function (event) {
      if (event.persisted) {
        resetConsentState();
      }
    });

    checkbox.addEventListener('change', function () {
      if (checkbox.checked) {
        continueBtn.disabled = false;
      } else {
        continueBtn.disabled = true;
        clearConsentRecord();
      }
    });

    continueBtn.addEventListener('click', function () {
      if (!checkbox.checked) {
        continueBtn.disabled = true;
        return;
      }
      var lang = getActiveLang();
      saveConsentRecord(lang);
      window.location.href = 'mula.html?lang=' + encodeURIComponent(lang);
    });
  }

  function initPrivacyPage() {
    bindLanguageSwitcher('privacy');
  }

  /* ========================================================================
     Muka 03: Data Asas / Pendaftaran Individu (IFM-SD-03 V1.4)
     ======================================================================== */
  function generateParticipantId() {
    var now = new Date();
    var yyyy = String(now.getFullYear());
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    var rand = Math.random().toString(36).substring(2, 8).toUpperCase();
    return 'IFM-' + yyyy + mm + dd + '-' + rand;
  }

  function isValidBirthYear(yearStr) {
    if (!/^\d{4}$/.test(yearStr)) {
      return false;
    }
    var year = parseInt(yearStr, 10);
    var currentYear = new Date().getFullYear();
    return year >= 1900 && year <= currentYear;
  }

  function calculateCalendarAge(yearStr) {
    if (!isValidBirthYear(yearStr)) {
      return null;
    }
    return new Date().getFullYear() - parseInt(yearStr, 10);
  }

  function isValidPhone(numberStr) {
    var digits = numberStr.replace(/[\s\-().]/g, '');
    return /^\d{7,15}$/.test(digits);
  }

  function isValidEmail(emailStr) {
    if (!emailStr) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
  }

  function initStartPage() {
    var initialLang = resolveInitialLang();
    if (!getConsentRecord()) {
      window.location.replace('penerangan.html?lang=' + encodeURIComponent(initialLang));
      return;
    }

    var form = document.getElementById('registration-form');
    var nameInput = document.getElementById('reg-name');
    var birthYearInput = document.getElementById('reg-birth-year');
    var ageDisplay = document.getElementById('reg-age');
    var phoneCodeSelect = document.getElementById('reg-phone-code');
    var phoneInput = document.getElementById('reg-phone');
    var emailInput = document.getElementById('reg-email');
    var continueBtn = document.getElementById('btn-reg-continue');

    var errName = document.getElementById('err-name');
    var errBirthYear = document.getElementById('err-birth-year');
    var errPhone = document.getElementById('err-phone');
    var errEmail = document.getElementById('err-email');

    var touched = { name: false, birthYear: false, phone: false, email: false };

    function updateAgeDisplay(yearVal) {
      if (!ageDisplay) return null;
      var age = calculateCalendarAge(yearVal);
      if (age === null) {
        ageDisplay.textContent = '\u2014';
        ageDisplay.classList.remove('has-value');
      } else {
        ageDisplay.textContent = String(age);
        ageDisplay.classList.add('has-value');
      }
      return age;
    }

    var existing = getParticipantRecord();
    if (existing) {
      nameInput.value = existing.fullName || '';
      if (existing.birthYear) {
        birthYearInput.value = String(existing.birthYear);
      } else if (existing.dobParts && existing.dobParts.year) {
        birthYearInput.value = String(existing.dobParts.year);
      }
      if (existing.phoneCode) phoneCodeSelect.value = existing.phoneCode;
      phoneInput.value = existing.phoneLocal || '';
      emailInput.value = existing.email || '';
    }

    function setError(el, show, msg) {
      if (!el) return;
      if (show && msg) {
        el.textContent = msg;
        el.hidden = false;
      } else {
        el.textContent = '';
        el.hidden = true;
      }
    }

    function validateAll(forceShowErrors) {
      var dict = getDict(getActiveLang());
      var consentOk = Boolean(getConsentRecord());

      var nameVal = nameInput.value.trim();
      var nameOk = nameVal.length > 0;

      var yearVal = birthYearInput.value.trim();
      var birthYearOk = isValidBirthYear(yearVal);
      updateAgeDisplay(yearVal);

      var phoneVal = phoneInput.value.trim();
      var phoneOk = isValidPhone(phoneVal);

      var emailVal = emailInput.value.trim();
      var emailOk = isValidEmail(emailVal);

      setError(errName, (forceShowErrors || touched.name) && !nameOk, dict.regErrName);
      setError(errBirthYear, (forceShowErrors || touched.birthYear) && !birthYearOk, dict.regErrBirthYear);
      setError(errPhone, (forceShowErrors || touched.phone) && !phoneOk, dict.regErrPhone);
      setError(errEmail, (forceShowErrors || touched.email) && !emailOk, dict.regErrEmail);

      var allValid = consentOk && nameOk && birthYearOk && phoneOk && emailOk;
      continueBtn.disabled = !allValid;
      return allValid;
    }

    var getActiveLang = bindLanguageSwitcher('start', function () {
      validateAll(false);
    });

    nameInput.addEventListener('input', function () {
      touched.name = true;
      validateAll(false);
    });

    birthYearInput.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '').slice(0, 4);
      touched.birthYear = true;
      validateAll(false);
    });

    phoneInput.addEventListener('input', function () {
      touched.phone = true;
      validateAll(false);
    });

    emailInput.addEventListener('input', function () {
      touched.email = true;
      validateAll(false);
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!getConsentRecord()) {
        window.location.replace('penerangan.html?lang=' + encodeURIComponent(getActiveLang()));
        return;
      }
      if (!validateAll(true)) {
        return;
      }

      var yearVal = birthYearInput.value.trim();
      var computedAge = calculateCalendarAge(yearVal);
      var prev = getParticipantRecord();
      var participantId = (prev && prev.participantId) ? prev.participantId : generateParticipantId();

      // Tiada penghantaran kepada Team FPD pada peringkat pendaftaran (IFM-SD-03 V1.4)
      saveParticipantRecord({
        participantId: participantId,
        fullName: nameInput.value.trim(),
        birthYear: yearVal,
        age: computedAge,
        phoneCode: phoneCodeSelect.value,
        phoneLocal: phoneInput.value.trim(),
        phone: phoneCodeSelect.value + phoneInput.value.trim().replace(/[\s\-().]/g, ''),
        email: emailInput.value.trim() || '',
        updatedAt: new Date().toISOString()
      });

      window.location.href = 'panduan.html?lang=' + encodeURIComponent(getActiveLang());
    });

    validateAll(false);

    window.addEventListener('pageshow', function () {
      if (!getConsentRecord()) {
        window.location.replace('penerangan.html?lang=' + encodeURIComponent(resolveInitialLang()));
      } else {
        validateAll(false);
      }
    });
  }

  /* ========================================================================
     Muka 04: Panduan Menjawab (IFM-SD-04 V1.4)
     ======================================================================== */
  function generateSessionId() {
    var rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return 'S-' + rand;
  }

  function loadFpdState(participantId) {
    try {
      var raw = window.sessionStorage.getItem(STORAGE_FPD_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.participantId === participantId && Array.isArray(parsed.responses)) {
        return parsed;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function saveFpdState(state) {
    try {
      window.sessionStorage.setItem(STORAGE_FPD_KEY, JSON.stringify(state));
    } catch (e) {
      // Abaikan jika sessionStorage disekat
    }
  }

  function loadSubmittedRecord(participantId, sessionId) {
    try {
      var raw = window.sessionStorage.getItem(STORAGE_SUBMIT_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (
        parsed &&
        parsed.teamFpdPayload &&
        parsed.teamFpdPayload.participantId === participantId &&
        parsed.teamFpdPayload.sessionId === sessionId
      ) {
        return parsed;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function saveSubmittedRecord(record) {
    try {
      window.sessionStorage.setItem(STORAGE_SUBMIT_KEY, JSON.stringify(record));
    } catch (e) {
      // Abaikan jika sessionStorage disekat
    }
  }

  function computeFpdStats(responses) {
    var answered = 0;
    var noResponse = 0;
    var bySet = {
      FPD1: { answered: 0, noResponse: 0, total: 10 },
      FPD2: { answered: 0, noResponse: 0, total: 10 },
      FPD3: { answered: 0, noResponse: 0, total: 10 }
    };
    for (var i = 0; i < responses.length; i++) {
      var r = responses[i];
      var bucket = bySet[r.setId];
      if (r.answer === 'YES' || r.answer === 'NO') {
        answered += 1;
        if (bucket) bucket.answered += 1;
      } else {
        noResponse += 1;
        if (bucket) bucket.noResponse += 1;
      }
    }
    return { answered: answered, noResponse: noResponse, bySet: bySet };
  }

  /**
   * Bina payload nyah-identiti mengikut IFM-SD-05 V1.1 & IFM-SD-06 V4.2.
   * TIADA nama, tahun kelahiran, umur, nombor telefon atau e-mel disertakan.
   */
  function buildTeamFpdPayload(state, lockedAtIso) {
    var yesBySet = { FPD1: [], FPD2: [], FPD3: [] };
    var noResponses = [];

    for (var i = 0; i < state.responses.length; i++) {
      var r = state.responses[i];
      if (r.answer === 'YES') {
        if (!yesBySet[r.setId]) yesBySet[r.setId] = [];
        yesBySet[r.setId].push({
          question: r.num,
          questionId: r.questionId,
          internalCode: r.code
        });
      } else if (r.status === 'NO_RESPONSE') {
        noResponses.push({
          set: r.setId,
          question: r.num,
          questionId: r.questionId
        });
      }
    }

    return {
      participantId: state.participantId,
      sessionId: state.sessionId,
      instrumentVersion: FPD_VERSION,
      exchangeSpecVersion: EXCHANGE_VERSION,
      status: 'LOCKED_SUBMITTED',
      lockedAt: lockedAtIso,
      yesBySet: yesBySet,
      noResponses: noResponses,
      controlNote: 'TIADA RESPONS dihantar secara berasingan sebagai metadata kawalan, bukan TIDAK atau input formula.'
    };
  }

  function formatTeamFpdPreview(payload, dict) {
    var noneTxt = dict.subNoneText || 'Tiada';
    var yesTok = dict.subYesToken || 'YA';
    var noRespHdr = dict.subNoRespHeader || 'TIADA RESPONS';
    var qWord = dict.subQuestionWord || 'soalan';

    function fmtSet(label, list) {
      if (!list || list.length === 0) return label + ': ' + noneTxt;
      var parts = [];
      for (var i = 0; i < list.length; i++) {
        parts.push(String(list[i].question) + ' ' + yesTok);
      }
      return label + ': ' + parts.join(' | ');
    }

    var noRespLine = noneTxt;
    if (payload.noResponses && payload.noResponses.length > 0) {
      var nrParts = [];
      for (var j = 0; j < payload.noResponses.length; j++) {
        var nr = payload.noResponses[j];
        var setLbl = nr.set.replace('FPD', 'FPD ');
        nrParts.push(setLbl + ' \u00b7 ' + qWord + ' ' + nr.question);
      }
      noRespLine = nrParts.join(' | ');
    }

    return [
      'ID PESERTA: ' + payload.participantId + ' | SESI: ' + payload.sessionId + ' | ' + payload.instrumentVersion,
      fmtSet('FPD 1', payload.yesBySet.FPD1),
      fmtSet('FPD 2', payload.yesBySet.FPD2),
      fmtSet('FPD 3', payload.yesBySet.FPD3),
      noRespHdr + ': ' + noRespLine
    ].join('\n');
  }

  function initGuidePage() {
    var initialLang = resolveInitialLang();
    if (!getConsentRecord()) {
      window.location.replace('penerangan.html?lang=' + encodeURIComponent(initialLang));
      return;
    }
    var participant = getParticipantRecord();
    if (!participant) {
      window.location.replace('mula.html?lang=' + encodeURIComponent(initialLang));
      return;
    }

    var getActiveLang = bindLanguageSwitcher('guide');
    var checkbox = document.getElementById('guide-confirm-checkbox');
    var startBtn = document.getElementById('btn-guide-start');

    if (!checkbox || !startBtn) return;

    function resetGuideState() {
      checkbox.checked = false;
      startBtn.disabled = true;
      setGuideConfirmed(false);
    }

    resetGuideState();

    window.addEventListener('pageshow', function (event) {
      if (!getConsentRecord()) {
        window.location.replace('penerangan.html?lang=' + encodeURIComponent(resolveInitialLang()));
        return;
      }
      if (!getParticipantRecord()) {
        window.location.replace('mula.html?lang=' + encodeURIComponent(resolveInitialLang()));
        return;
      }
      if (event.persisted) {
        resetGuideState();
      }
    });

    checkbox.addEventListener('change', function () {
      startBtn.disabled = !checkbox.checked;
    });

    startBtn.addEventListener('click', function () {
      if (!checkbox.checked) {
        startBtn.disabled = true;
        return;
      }
      setGuideConfirmed(true);
      var lang = getActiveLang();
      window.location.href = 'soalan.html?lang=' + encodeURIComponent(lang);
    });
  }

  /* ========================================================================
     Muka 05: Field Pattern Detector — FPD 1 / 2 / 3 (IFM-SD-05 V1.1)
     30 soalan tetap, 60s/soalan, Auto-Next, tiada kembali atau pindaan.
     ======================================================================== */
  function initFpdPage() {
    var initialLang = resolveInitialLang();
    if (!getConsentRecord()) {
      window.location.replace('penerangan.html?lang=' + encodeURIComponent(initialLang));
      return;
    }
    var participant = getParticipantRecord();
    if (!participant) {
      window.location.replace('mula.html?lang=' + encodeURIComponent(initialLang));
      return;
    }
    if (!getGuideConfirmed()) {
      window.location.replace('panduan.html?lang=' + encodeURIComponent(initialLang));
      return;
    }
    if (!window.IFM_FPD_ITEMS) return;

    var totalItems = window.IFM_FPD_ITEMS.TOTAL_ITEMS;
    var itemsPerSet = window.IFM_FPD_ITEMS.ITEMS_PER_SET;
    var durationMs = window.IFM_FPD_ITEMS.DURATION_MS || FPD_DURATION_MS;

    var stageEl = document.getElementById('fpd-stage');
    var completeEl = document.getElementById('fpd-complete-stage');
    var eyebrowEl = document.getElementById('fpd-set-eyebrow');
    var setTitleEl = document.getElementById('fpd-set-title');
    var setProgressEl = document.getElementById('fpd-set-progress');
    var overallProgressEl = document.getElementById('fpd-overall-progress');
    var itemNumberEl = document.getElementById('fpd-item-number');
    var itemIdEl = document.getElementById('fpd-item-id');
    var questionTextEl = document.getElementById('fpd-question-text');
    var guideYesTextEl = document.getElementById('fpd-guide-yes-text');
    var guideNoTextEl = document.getElementById('fpd-guide-no-text');
    var timerValueEl = document.getElementById('timer-value');
    var timerFillEl = document.getElementById('timer-fill');
    var timerBarEl = document.getElementById('timer-progressbar');
    var btnYes = document.getElementById('choice-yes');
    var btnNo = document.getElementById('choice-no');
    var toSubmitBtn = document.getElementById('btn-to-submit');
    var pillEls = {
      FPD1: document.getElementById('fpd-pill-FPD1'),
      FPD2: document.getElementById('fpd-pill-FPD2'),
      FPD3: document.getElementById('fpd-pill-FPD3')
    };

    var state = loadFpdState(participant.participantId);
    if (!state) {
      state = {
        participantId: participant.participantId,
        sessionId: generateSessionId(),
        instrumentVersion: FPD_VERSION,
        language: initialLang,
        currentIndex: 0,
        deadline: null,
        responses: [],
        completed: false
      };
      saveFpdState(state);
    }

    var timerIntervalId = null;
    var isAdvancing = false;

    function getActiveItems() {
      return window.IFM_FPD_ITEMS.getFlatItems(getActiveLang());
    }

    function updatePills(activeSetId, activeSetIndex) {
      var order = ['FPD1', 'FPD2', 'FPD3'];
      for (var i = 0; i < order.length; i++) {
        var id = order[i];
        var el = pillEls[id];
        if (!el) continue;
        el.classList.toggle('is-active', !state.completed && id === activeSetId);
        el.classList.toggle('is-done', state.completed || i < activeSetIndex);
      }
    }

    function lockAndAdvance(choice) {
      if (state.completed || isAdvancing) return;
      isAdvancing = true;

      var items = getActiveItems();
      var item = items[state.currentIndex];
      var isAnswered = choice === 'YES' || choice === 'NO';

      state.responses.push({
        setId: item.setId,
        setLabel: item.setLabel,
        questionId: item.id,
        num: item.num,
        code: item.code,
        answer: isAnswered ? choice : null,
        status: isAnswered ? 'ANSWERED' : 'NO_RESPONSE',
        lang: getActiveLang(),
        lockedAt: new Date().toISOString()
      });

      state.currentIndex += 1;
      if (state.currentIndex >= totalItems) {
        state.completed = true;
        state.deadline = null;
      } else {
        state.deadline = Date.now() + durationMs;
      }
      saveFpdState(state);

      renderView();
      window.setTimeout(function () {
        isAdvancing = false;
      }, ADVANCE_GUARD_MS);
    }

    function updateTimerDisplay() {
      if (state.completed) return;
      if (!state.deadline) {
        state.deadline = Date.now() + durationMs;
        saveFpdState(state);
      }
      var remainingMs = Math.max(0, state.deadline - Date.now());
      if (remainingMs <= 0) {
        lockAndAdvance(null);
        return;
      }

      var secondsLeft = Math.ceil(remainingMs / 1000);
      var pct = Math.max(0, Math.min(100, (remainingMs / durationMs) * 100));
      var dict = getDict(getActiveLang());

      timerValueEl.textContent = secondsLeft + ' ' + dict.qTimerUnit;
      timerFillEl.style.width = pct.toFixed(1) + '%';
      timerBarEl.setAttribute('aria-valuenow', String(secondsLeft));

      var isUrgent = secondsLeft <= 10;
      timerValueEl.classList.toggle('is-urgent', isUrgent);
      timerFillEl.classList.toggle('is-urgent', isUrgent);
    }

    function renderView() {
      var lang = getActiveLang();
      var dict = getDict(lang);

      if (state.completed) {
        if (timerIntervalId) {
          window.clearInterval(timerIntervalId);
          timerIntervalId = null;
        }
        stageEl.hidden = true;
        completeEl.hidden = false;
        updatePills(null, 3);

        var stats = computeFpdStats(state.responses);
        document.getElementById('done-participant-id').textContent = state.participantId;
        document.getElementById('done-session-id').textContent = state.sessionId;
        document.getElementById('done-answered-count').textContent = stats.answered + ' / ' + totalItems;
        document.getElementById('done-noresp-count').textContent = stats.noResponse + ' / ' + totalItems;
        if (toSubmitBtn) {
          toSubmitBtn.setAttribute('href', 'konteks.html?lang=' + encodeURIComponent(lang));
        }
        return;
      }

      stageEl.hidden = false;
      completeEl.hidden = true;

      var items = getActiveItems();
      var item = items[state.currentIndex];
      var setNumStr = String(item.num).padStart(2, '0');
      var globalNumStr = String(state.currentIndex + 1).padStart(2, '0');
      var pagePrefix = lang === 'en' ? 'PAGE 05' : (lang === 'zh-Hans' ? '第 05 页' : 'MUKA 05');

      eyebrowEl.textContent = pagePrefix + ' \u2022 ' + item.setLabel;
      setTitleEl.textContent = item.setLabel;
      setProgressEl.textContent = setNumStr + ' / ' + String(itemsPerSet).padStart(2, '0');
      overallProgressEl.textContent = globalNumStr + ' / ' + String(totalItems).padStart(2, '0');
      itemNumberEl.textContent = setNumStr;
      itemIdEl.textContent = item.id;
      questionTextEl.textContent = item.text;
      guideYesTextEl.textContent = item.yesGuide;
      guideNoTextEl.textContent = item.noGuide;

      // Pastikan tiada jawapan pratanda dan kedua-dua butang sama saiz/warna
      btnYes.classList.remove('is-selected');
      btnYes.setAttribute('aria-pressed', 'false');
      btnNo.classList.remove('is-selected');
      btnNo.setAttribute('aria-pressed', 'false');

      updatePills(item.setId, item.setIndex);

      // Pemasa bermula selepas soalan dan panduan dipaparkan sepenuhnya
      if (!state.deadline) {
        state.deadline = Date.now() + durationMs;
        saveFpdState(state);
      }
      updateTimerDisplay();
    }

    var getActiveLang = bindLanguageSwitcher('questions', function (nextLang) {
      state.language = nextLang;
      saveFpdState(state);
      renderView();
    });

    btnYes.addEventListener('click', function () {
      if (state.completed || isAdvancing) return;
      lockAndAdvance('YES');
    });

    btnNo.addEventListener('click', function () {
      if (state.completed || isAdvancing) return;
      lockAndAdvance('NO');
    });

    // Selaraskan masa jika halaman dimuat semula
    if (!state.completed && state.deadline && Date.now() >= state.deadline) {
      lockAndAdvance(null);
    } else {
      renderView();
    }

    if (!state.completed) {
      timerIntervalId = window.setInterval(updateTimerDisplay, 200);
    }

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && !state.completed && state.deadline && Date.now() >= state.deadline) {
        lockAndAdvance(null);
      }
    });
  }

  /* ========================================================================
     Muka 06: Pengesahan & Penghantaran Respons (IFM-SD-06 V4.2)
     ======================================================================== */
  function initSubmitPage() {
    var initialLang = resolveInitialLang();
    if (!getConsentRecord()) {
      window.location.replace('penerangan.html?lang=' + encodeURIComponent(initialLang));
      return;
    }
    var participant = getParticipantRecord();
    if (!participant) {
      window.location.replace('mula.html?lang=' + encodeURIComponent(initialLang));
      return;
    }
    if (!getGuideConfirmed()) {
      window.location.replace('panduan.html?lang=' + encodeURIComponent(initialLang));
      return;
    }

    var fpdState = loadFpdState(participant.participantId);
    if (!fpdState || !fpdState.completed || fpdState.responses.length < 30) {
      window.location.replace('soalan.html?lang=' + encodeURIComponent(initialLang));
      return;
    }

    var confirmStage = document.getElementById('submit-confirm-stage');
    var doneStage = document.getElementById('submit-done-stage');
    var confirmCheckbox = document.getElementById('submit-confirm-checkbox');
    var submitBtn = document.getElementById('btn-submit-lock');
    var downloadBtn = document.getElementById('btn-download-fpd-json');
    var restartBtn = document.getElementById('btn-restart-session');
    var previewEl = document.getElementById('fpd-payload-preview');

    var submitted = loadSubmittedRecord(participant.participantId, fpdState.sessionId);

    function formatSetStatus(setStats, dict) {
      var fmt = dict.subSetStatusFmt || '{answered} / {total} dijawab ({noresp} tiada respons)';
      return fmt
        .replace('{answered}', String(setStats.answered))
        .replace('{total}', String(setStats.total))
        .replace('{noresp}', String(setStats.noResponse));
    }

    function renderView() {
      var lang = getActiveLang();
      var dict = getDict(lang);
      var stats = computeFpdStats(fpdState.responses);

      if (submitted && submitted.teamFpdPayload) {
        confirmStage.hidden = true;
        doneStage.hidden = false;

        var payload = submitted.teamFpdPayload;
        document.getElementById('done-participant-id').textContent = payload.participantId;
        document.getElementById('done-session-id').textContent = payload.sessionId;
        document.getElementById('done-locked-at').textContent = payload.lockedAt;
        document.getElementById('done-answered-count').textContent = stats.answered + ' / 30';
        document.getElementById('done-noresp-count').textContent = stats.noResponse + ' / 30';

        if (previewEl) {
          previewEl.textContent = formatTeamFpdPreview(payload, dict);
        }
        return;
      }

      confirmStage.hidden = false;
      doneStage.hidden = true;

      document.getElementById('sub-participant-id').textContent = fpdState.participantId;
      document.getElementById('sub-session-id').textContent = fpdState.sessionId;
      document.getElementById('sub-instrument-version').textContent = fpdState.instrumentVersion;
      document.getElementById('sub-set-FPD1').textContent = formatSetStatus(stats.bySet.FPD1, dict);
      document.getElementById('sub-set-FPD2').textContent = formatSetStatus(stats.bySet.FPD2, dict);
      document.getElementById('sub-set-FPD3').textContent = formatSetStatus(stats.bySet.FPD3, dict);
      document.getElementById('sub-total-noresp').textContent = stats.noResponse + ' / 30';
    }

    var getActiveLang = bindLanguageSwitcher('submit', function () {
      renderView();
    });

    if (confirmCheckbox && submitBtn) {
      confirmCheckbox.checked = false;
      submitBtn.disabled = true;

      confirmCheckbox.addEventListener('change', function () {
        submitBtn.disabled = !confirmCheckbox.checked;
      });

      submitBtn.addEventListener('click', function () {
        if (!confirmCheckbox.checked || submitted) {
          submitBtn.disabled = true;
          return;
        }
        var lockedAt = new Date().toISOString();
        var teamFpdPayload = buildTeamFpdPayload(fpdState, lockedAt);

        submitted = {
          teamFpdPayload: teamFpdPayload,
          consent: getConsentRecord(),
          lang: getActiveLang(),
          lockedAt: lockedAt
        };
        saveSubmittedRecord(submitted);

        if (window.IFM_MOCK_STORE && typeof window.IFM_MOCK_STORE.saveFpdSubmission === 'function') {
          window.IFM_MOCK_STORE.saveFpdSubmission({
            participant: participant,
            consent: getConsentRecord(),
            teamFpdPayload: teamFpdPayload,
            responses: fpdState.responses,
            lang: getActiveLang()
          });
        }

        renderView();
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', function () {
        if (!submitted || !submitted.teamFpdPayload) return;
        // Muat turun payload nyah-identiti Team FPD sahaja (tiada PII mengikut SD-06 V4.2)
        var blob = new Blob([JSON.stringify(submitted.teamFpdPayload, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = submitted.teamFpdPayload.participantId + '_' + submitted.teamFpdPayload.sessionId + '_SD06.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        var lang = document.documentElement.lang || resolveInitialLang();
        clearAllSessionFlow();
        saveLang(lang);
        window.location.href = 'index.html';
      });
    }

    renderView();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body ? document.body.getAttribute('data-page') : '';
    if (page === 'landing') {
      initLandingPage();
    } else if (page === 'content') {
      initContentPage();
    } else if (page === 'privacy') {
      initPrivacyPage();
    } else if (page === 'start') {
      initStartPage();
    } else if (page === 'guide') {
      initGuidePage();
    } else if (page === 'questions') {
      initFpdPage();
    } else if (page === 'submit' || page === 'context') {
      initSubmitPage();
    }
  });
})();
