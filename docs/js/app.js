(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'ifm_lang';
  var STORAGE_CONSENT_KEY = 'ifm_privacy_consent';
  var STORAGE_PARTICIPANT_KEY = 'ifm_participant';
  var STORAGE_GUIDE_KEY = 'ifm_guide_confirmed';
  var STORAGE_QUESTIONS_KEY = 'ifm_q_state';
  var STORAGE_CONTEXT_KEY = 'ifm_c_state';

  var NOTICE_VERSION = '1.2';
  var INSTRUMENT_VERSION = '6.1';
  var CONTEXT_VERSION = '2.1';
  var DEFAULT_LANG = 'ms';
  var SUPPORTED_LANGS = ['ms', 'en', 'zh-Hans'];
  var QUESTION_DURATION_MS = 15000;
  var CONTEXT_DURATION_MS = 25000;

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
      { id: 'guide-back-reg', base: 'mula.html' }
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
    } else if (pageType === 'context' && dict.contextPageTitle) {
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
     Muka 04: Panduan Menjawab (IFM-SD-04 V1.1)
     ======================================================================== */
  function initGuidePage() {
    var initialLang = resolveInitialLang();
    if (!getConsentRecord()) {
      window.location.replace('penerangan.html?lang=' + encodeURIComponent(initialLang));
      return;
    }
    if (!getParticipantRecord()) {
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
     Muka 05 & 06: Enjin Pemasa Tetap Bersama (IFM-SD-05 V6.1 & IFM-SD-06 V2.1)
     ======================================================================== */
  function loadTimedState(storageKey, participantId) {
    try {
      var raw = window.sessionStorage.getItem(storageKey);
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

  function saveTimedState(storageKey, state) {
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(state));
    } catch (e) {
      // Abaikan jika sessionStorage disekat
    }
  }

  function countResponseStats(responses) {
    var answered = 0;
    var skipped = 0;
    for (var i = 0; i < responses.length; i++) {
      if (responses[i].status === 'answered') {
        answered += 1;
      } else {
        skipped += 1;
      }
    }
    return { answered: answered, skipped: skipped };
  }

  function runTimedInstrument(cfg) {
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
    if (cfg.requirePart1Completed) {
      var part1State = loadTimedState(STORAGE_QUESTIONS_KEY, participant.participantId);
      if (!part1State || !part1State.completed) {
        window.location.replace('soalan.html?lang=' + encodeURIComponent(initialLang));
        return;
      }
    }

    var stageEl = document.getElementById(cfg.stageId);
    var completeEl = document.getElementById(cfg.completeId);
    var progressEl = document.getElementById(cfg.progressId);
    var numberEl = document.getElementById(cfg.numberId);
    var timerValueEl = document.getElementById('timer-value');
    var timerFillEl = document.getElementById('timer-fill');
    var timerBarEl = document.getElementById('timer-progressbar');

    var items = getDict(initialLang)[cfg.itemsKey] || [];
    var totalQuestions = items.length;

    var state = loadTimedState(cfg.storageKey, participant.participantId);
    if (!state) {
      state = {
        participantId: participant.participantId,
        instrumentVersion: cfg.instrumentVersion,
        currentIndex: 0,
        deadline: Date.now() + cfg.durationMs,
        currentChoice: null,
        responses: [],
        completed: false
      };
      saveTimedState(cfg.storageKey, state);
    }

    var timerIntervalId = null;

    function finalizeCurrentQuestion() {
      var activeItems = getDict(getActiveLang())[cfg.itemsKey] || items;
      var qObj = activeItems[state.currentIndex];
      var qId = qObj ? qObj.id : ('Q' + String(state.currentIndex + 1).padStart(2, '0'));
      var chosen = state.currentChoice;

      state.responses.push({
        questionId: qId,
        answer: chosen,
        status: chosen ? 'answered' : 'skipped',
        recordedAt: new Date().toISOString()
      });

      state.currentIndex += 1;
      state.currentChoice = null;

      if (state.currentIndex >= totalQuestions) {
        state.completed = true;
        state.deadline = null;
      } else {
        state.deadline = Date.now() + cfg.durationMs;
      }
      saveTimedState(cfg.storageKey, state);
    }

    function reconcileElapsedTime() {
      if (state.completed) return;
      var remaining = state.deadline - Date.now();
      if (remaining <= 0) {
        finalizeCurrentQuestion();
      }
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
        var stats = countResponseStats(state.responses);
        cfg.onComplete(participant, stats, totalQuestions, lang);
        return;
      }

      stageEl.hidden = false;
      completeEl.hidden = true;

      var qList = dict[cfg.itemsKey] || items;
      var qItem = qList[state.currentIndex];
      var numFormatted = String(state.currentIndex + 1).padStart(2, '0');
      var totalFormatted = String(totalQuestions).padStart(2, '0');

      progressEl.textContent = numFormatted + ' / ' + totalFormatted;
      numberEl.textContent = numFormatted;

      cfg.renderItem(qItem, dict, state.currentChoice);
      updateTimerDisplay();
    }

    function updateTimerDisplay() {
      if (state.completed) return;

      var remainingMs = Math.max(0, state.deadline - Date.now());
      if (remainingMs <= 0) {
        finalizeCurrentQuestion();
        renderView();
        return;
      }

      var secondsLeft = Math.ceil(remainingMs / 1000);
      var pct = Math.max(0, Math.min(100, (remainingMs / cfg.durationMs) * 100));
      var dict = getDict(getActiveLang());

      timerValueEl.textContent = secondsLeft + ' ' + dict.qTimerUnit;
      timerFillEl.style.width = pct.toFixed(1) + '%';
      timerBarEl.setAttribute('aria-valuenow', String(secondsLeft));

      var isUrgent = secondsLeft <= 5;
      timerValueEl.classList.toggle('is-urgent', isUrgent);
      timerFillEl.classList.toggle('is-urgent', isUrgent);
    }

    var getActiveLang = bindLanguageSwitcher(cfg.pageType, function () {
      renderView();
    });

    function selectAnswer(choice) {
      if (state.completed) return;
      if (state.deadline - Date.now() <= 0) {
        finalizeCurrentQuestion();
        renderView();
        return;
      }
      state.currentChoice = choice;
      saveTimedState(cfg.storageKey, state);
      var qList = getDict(getActiveLang())[cfg.itemsKey] || items;
      cfg.renderItem(qList[state.currentIndex], getDict(getActiveLang()), state.currentChoice);
    }

    cfg.bindChoices(selectAnswer);

    reconcileElapsedTime();
    renderView();

    if (!state.completed) {
      timerIntervalId = window.setInterval(updateTimerDisplay, 200);
    }

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && !state.completed) {
        reconcileElapsedTime();
        renderView();
      }
    });
  }

  function initQuestionsPage() {
    var textEl = document.getElementById('question-text');
    var hintEl = document.getElementById('question-hint');
    var btnYes = document.getElementById('choice-yes');
    var btnNo = document.getElementById('choice-no');
    var nextPart2Btn = document.getElementById('btn-next-part2');

    runTimedInstrument({
      pageType: 'questions',
      storageKey: STORAGE_QUESTIONS_KEY,
      instrumentVersion: INSTRUMENT_VERSION,
      durationMs: QUESTION_DURATION_MS,
      itemsKey: 'qItems',
      stageId: 'question-stage',
      completeId: 'question-complete-stage',
      progressId: 'question-progress',
      numberId: 'question-number-label',
      requirePart1Completed: false,
      renderItem: function (qItem, dict, currentChoice) {
        textEl.textContent = qItem ? qItem.text : '';
        var isYes = currentChoice === 'YES';
        var isNo = currentChoice === 'NO';
        btnYes.classList.toggle('is-selected', isYes);
        btnYes.setAttribute('aria-pressed', isYes ? 'true' : 'false');
        btnNo.classList.toggle('is-selected', isNo);
        btnNo.setAttribute('aria-pressed', isNo ? 'true' : 'false');
        hintEl.textContent = currentChoice ? dict.qSelectedHint : dict.qUnselectedHint;
      },
      bindChoices: function (selectAnswer) {
        btnYes.addEventListener('click', function () {
          selectAnswer('YES');
        });
        btnNo.addEventListener('click', function () {
          selectAnswer('NO');
        });
      },
      onComplete: function (participant, stats, totalQuestions, lang) {
        document.getElementById('done-participant-id').textContent = participant.participantId;
        document.getElementById('done-answered-count').textContent = stats.answered + ' / ' + totalQuestions;
        document.getElementById('done-skipped-count').textContent = stats.skipped + ' / ' + totalQuestions;
        if (nextPart2Btn) {
          nextPart2Btn.setAttribute('href', 'konteks.html?lang=' + encodeURIComponent(lang));
        }
      }
    });
  }

  function initContextPage() {
    var situationEl = document.getElementById('context-situation');
    var promptEl = document.getElementById('context-prompt');
    var hintEl = document.getElementById('context-hint');
    var choiceBtns = document.querySelectorAll('.choice-option[data-choice]');
    var restartBtn = document.getElementById('btn-restart-session');
    var optionKeys = ['A', 'B', 'C', 'D', 'E'];

    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        var lang = document.documentElement.lang || resolveInitialLang();
        clearAllSessionFlow();
        saveLang(lang);
        window.location.href = 'index.html';
      });
    }

    runTimedInstrument({
      pageType: 'context',
      storageKey: STORAGE_CONTEXT_KEY,
      instrumentVersion: CONTEXT_VERSION,
      durationMs: CONTEXT_DURATION_MS,
      itemsKey: 'cItems',
      stageId: 'context-stage',
      completeId: 'context-complete-stage',
      progressId: 'context-progress',
      numberId: 'context-number-label',
      requirePart1Completed: true,
      renderItem: function (cItem, dict, currentChoice) {
        situationEl.textContent = cItem ? cItem.situation : '';
        promptEl.textContent = cItem ? cItem.prompt : '';

        for (var i = 0; i < optionKeys.length; i++) {
          var key = optionKeys[i];
          var labelEl = document.getElementById('choice-label-' + key);
          if (labelEl && cItem && cItem.options) {
            labelEl.textContent = cItem.options[key] || '';
          }
        }

        for (var j = 0; j < choiceBtns.length; j++) {
          var btn = choiceBtns[j];
          var isSelected = btn.getAttribute('data-choice') === currentChoice;
          btn.classList.toggle('is-selected', isSelected);
          btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        }

        hintEl.textContent = currentChoice ? dict.cSelectedHint : dict.cUnselectedHint;
      },
      bindChoices: function (selectAnswer) {
        for (var i = 0; i < choiceBtns.length; i++) {
          choiceBtns[i].addEventListener('click', function () {
            selectAnswer(this.getAttribute('data-choice'));
          });
        }
      },
      onComplete: function (participant, stats, totalQuestions, lang) {
        var part1State = loadTimedState(STORAGE_QUESTIONS_KEY, participant.participantId);
        var part2State = loadTimedState(STORAGE_CONTEXT_KEY, participant.participantId);
        var part1Stats = part1State ? countResponseStats(part1State.responses) : { answered: 0 };
        document.getElementById('done-participant-id').textContent = participant.participantId;
        document.getElementById('done-part1-answered').textContent = part1Stats.answered + ' / ' + totalQuestions;
        document.getElementById('done-answered-count').textContent = stats.answered + ' / ' + totalQuestions;
        document.getElementById('done-skipped-count').textContent = stats.skipped + ' / ' + totalQuestions;

        var savedRecord = null;
        if (window.IFM_MOCK_STORE) {
          savedRecord = window.IFM_MOCK_STORE.saveFromParticipantFlow(
            participant,
            getConsentRecord(),
            part1State ? part1State.responses : [],
            part2State ? part2State.responses : [],
            lang
          );
        }

        var downloadBtn = document.getElementById('btn-download-json');
        if (downloadBtn) {
          downloadBtn.onclick = function () {
            if (!window.IFM_MOCK_STORE || !savedRecord) return;
            var payload = window.IFM_MOCK_STORE.exportRecordJson(savedRecord.recordId);
            if (!payload) return;
            var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url;
            a.download = (participant.participantId || 'IFM') + '_record.json';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          };
        }
      }
    });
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
      initQuestionsPage();
    } else if (page === 'context') {
      initContextPage();
    }
  });
})();
