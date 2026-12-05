(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'ifm_lang';
  var STORAGE_CONSENT_KEY = 'ifm_privacy_consent';
  var NOTICE_VERSION = '1.2';
  var DEFAULT_LANG = 'ms';
  var SUPPORTED_LANGS = ['ms', 'en', 'zh-Hans'];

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
      { id: 'start-back-overview', base: 'penerangan.html' }
    ];

    for (var i = 0; i < links.length; i++) {
      var el = document.getElementById(links[i].id);
      if (el) {
        el.setAttribute('href', links[i].base + '?lang=' + encoded);
      }
    }
  }

  function applyTranslations(lang, pageType) {
    var dict = window.IFM_I18N && window.IFM_I18N[lang];
    if (!dict) return;

    document.documentElement.lang = lang;

    if (pageType === 'privacy' && dict.privacyPageTitle) {
      document.title = dict.privacyPageTitle;
    } else if (pageType === 'start' && dict.startPageTitle) {
      document.title = dict.startPageTitle;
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

  function initLandingPage() {
    var buttons = document.querySelectorAll('.btn-lang[data-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var chosen = normalizeLang(this.getAttribute('data-lang')) || DEFAULT_LANG;
        saveLang(chosen);
        clearConsentRecord();
        window.location.href = 'penerangan.html?lang=' + encodeURIComponent(chosen);
      });
    }
  }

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

  function initStartPage() {
    var initialLang = resolveInitialLang();
    var record = getConsentRecord();

    if (!record) {
      window.location.replace('penerangan.html?lang=' + encodeURIComponent(initialLang));
      return;
    }

    var recordVersionEl = document.getElementById('record-version');
    var recordLangEl = document.getElementById('record-lang');
    var recordTimeEl = document.getElementById('record-timestamp');

    function renderRecord(lang) {
      if (recordVersionEl) recordVersionEl.textContent = record.noticeVersion;
      if (recordLangEl) recordLangEl.textContent = lang;
      if (recordTimeEl) recordTimeEl.textContent = record.timestamp;
    }

    bindLanguageSwitcher('start', function (nextLang) {
      renderRecord(nextLang);
    });

    renderRecord(initialLang);

    window.addEventListener('pageshow', function () {
      if (!getConsentRecord()) {
        window.location.replace('penerangan.html?lang=' + encodeURIComponent(resolveInitialLang()));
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
    }
  });
})();
