(function () {
  'use strict';

  var STORAGE_KEY = 'ifm_lang';
  var DEFAULT_LANG = 'ms';
  var SUPPORTED_LANGS = ['ms', 'en', 'zh-Hans'];

  function normalizeLang(lang) {
    if (!lang) return null;
    if (SUPPORTED_LANGS.indexOf(lang) !== -1) return lang;
    return null;
  }

  function getSavedLang() {
    try {
      return normalizeLang(window.sessionStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, lang);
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

  function applyTranslations(lang) {
    var dict = window.IFM_I18N && window.IFM_I18N[lang];
    if (!dict) return;

    document.documentElement.lang = lang;
    if (dict.pageTitle) {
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

  function initLandingPage() {
    var buttons = document.querySelectorAll('.btn-lang[data-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var chosen = normalizeLang(this.getAttribute('data-lang')) || DEFAULT_LANG;
        saveLang(chosen);
        window.location.href = 'penerangan.html?lang=' + encodeURIComponent(chosen);
      });
    }
  }

  function initContentPage() {
    var activeLang = resolveInitialLang();
    saveLang(activeLang);
    applyTranslations(activeLang);

    var switchButtons = document.querySelectorAll('.lang-switch-btn[data-lang]');
    for (var i = 0; i < switchButtons.length; i++) {
      switchButtons[i].addEventListener('click', function () {
        var nextLang = normalizeLang(this.getAttribute('data-lang')) || DEFAULT_LANG;
        saveLang(nextLang);
        syncUrlLang(nextLang);
        applyTranslations(nextLang);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body ? document.body.getAttribute('data-page') : '';
    if (page === 'landing') {
      initLandingPage();
    } else if (page === 'content') {
      initContentPage();
    }
  });
})();
