(function () {
  'use strict';

  var AUTH_SESSION_KEY = 'ifm_majikan_mock_auth';
  var LANG_STORAGE_KEY = 'ifm_majikan_lang';
  var DEFAULT_USER = 'majikan';
  var DEFAULT_PASS = '123456';

  var selectedAnonCode = null;
  var currentLang = window.IFM_PORTAL_I18N.getSavedLang(LANG_STORAGE_KEY, 'ms');

  function t(key, vars) {
    return window.IFM_PORTAL_I18N.t(currentLang, key, vars);
  }

  function isLoggedIn() {
    try {
      return window.sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
    } catch (e) {
      return false;
    }
  }

  function setLoggedIn(val) {
    try {
      if (val) {
        window.sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
      } else {
        window.sessionStorage.removeItem(AUTH_SESSION_KEY);
      }
    } catch (e) {
      // ignore
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg, type) {
    var el = document.getElementById('majikan-toast');
    if (!el) return;
    el.className = 'alert-box no-print ' + (type === 'error' ? 'alert-error' : 'alert-success');
    el.textContent = msg;
    el.hidden = false;
    window.clearTimeout(el._timer);
    el._timer = window.setTimeout(function () {
      el.hidden = true;
    }, 4500);
  }

  function syncLanguageSelectors(lang) {
    var loginSel = document.getElementById('majikan-login-lang-select');
    var portalSel = document.getElementById('majikan-lang-select');
    if (loginSel) loginSel.value = lang;
    if (portalSel) portalSel.value = lang;
  }

  function applyLanguage(lang) {
    currentLang = lang || 'ms';
    window.IFM_PORTAL_I18N.saveLang(LANG_STORAGE_KEY, currentLang);
    window.IFM_PORTAL_I18N.applyHtmlLang(currentLang);
    document.title = t('majikan.pageTitle');
    syncLanguageSelectors(currentLang);
    window.IFM_PORTAL_I18N.translateDom(currentLang, document);

    var errEl = document.getElementById('majikan-login-error');
    if (errEl && !errEl.hidden) {
      errEl.textContent = t('majikan.loginError');
    }

    if (isLoggedIn()) {
      renderPortal();
    }
  }

  function renderPortal() {
    var list = window.IFM_MOCK_STORE.getAnonymizedRecordsForEmployer();
    var sd09Dict = (window.IFM_DSI_I18N[currentLang] || window.IFM_DSI_I18N.ms).sd09;

    document.getElementById('majikan-count-label').textContent = t('majikan.countLabel', { n: list.length });

    var emptyBox = document.getElementById('majikan-empty-box');
    var tableWrap = document.getElementById('majikan-table-wrap');
    var tbody = document.getElementById('majikan-tbody');

    if (list.length === 0) {
      emptyBox.hidden = false;
      tableWrap.hidden = true;
      tbody.innerHTML = '';
      document.getElementById('majikan-detail-section').hidden = true;
      return;
    }

    emptyBox.hidden = true;
    tableWrap.hidden = false;

    var html = '';
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var methodNames = item.sd09.selectedMethods.map(function (c) {
        var mr = item.sd09.methodResponses[c] || {};
        var suffix = mr.status === 'NOT_CONTINUED' ? ' (' + sd09Dict.statusLabels.NOT_CONTINUED + ')' : '';
        return (sd09Dict.methods[c] || c) + suffix;
      }).join(', ');

      var statusBadge = item.dsiSummary.eligible
        ? '<span class="badge badge-ready">' + escapeHtml(t('majikan.badgeDsiReady')) + '</span>' +
          (item.dsiSummary.hasBD ? ' <span class="badge badge-pending">' + escapeHtml(t('majikan.badgeLimitedBd')) + '</span>' : '')
        : '<span class="badge badge-danger">' + escapeHtml(t('majikan.badgeDsiNotDetected')) + '</span>';

      html += '<tr>' +
        '<td><strong>' + escapeHtml(item.anonCode) + '</strong></td>' +
        '<td>' + escapeHtml(item.sd09.organisationName || '—') + '</td>' +
        '<td>' + escapeHtml(item.sd09.assessmentDate || '—') + '</td>' +
        '<td>' + escapeHtml(methodNames) + '</td>' +
        '<td>' + statusBadge + '</td>' +
        '<td><button type="button" class="btn btn-primary btn-sm btn-view-anon" data-anon="' + escapeHtml(item.anonCode) + '">' + escapeHtml(t('majikan.btnViewDecision')) + '</button></td>' +
        '</tr>';
    }
    tbody.innerHTML = html;

    var btns = tbody.querySelectorAll('.btn-view-anon');
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', function () {
        selectedAnonCode = this.getAttribute('data-anon');
        renderDetail(list);
      });
    }

    if (selectedAnonCode) {
      renderDetail(list);
    }
  }

  function renderCategoryBlock(heading, def, dimCodes, lafDict, notDetectedText) {
    var cardsHtml = '';
    if (!dimCodes || dimCodes.length === 0) {
      cardsHtml = '<p class="laf-empty-val">' + escapeHtml(notDetectedText) + '</p>';
    } else {
      for (var i = 0; i < dimCodes.length; i++) {
        var info = lafDict.dimensions[dimCodes[i]];
        if (!info) continue;
        cardsHtml += '<div class="laf-dim-item">' +
          '<p class="laf-dim-title">' + escapeHtml(info.name) + '</p>' +
          '<p class="laf-dim-desc">' + escapeHtml(info.desc) + '</p>' +
          '</div>';
      }
    }
    return '<div class="laf-section-box">' +
      '<h4 class="laf-section-heading">' + escapeHtml(heading) + '</h4>' +
      '<p style="font-size:0.82rem;color:var(--text-muted);margin:0 0 6px;">' + escapeHtml(def) + '</p>' +
      cardsHtml +
      '</div>';
  }

  function renderDetail(list) {
    var section = document.getElementById('majikan-detail-section');
    var item = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].anonCode === selectedAnonCode) {
        item = list[i];
        break;
      }
    }
    if (!item) {
      selectedAnonCode = null;
      section.hidden = true;
      return;
    }

    section.hidden = false;
    var lafDict = window.IFM_LAF_I18N[currentLang] || window.IFM_LAF_I18N.ms;
    var bundle = window.IFM_DSI_I18N[currentLang] || window.IFM_DSI_I18N.ms;
    var sd09Dict = bundle.sd09;
    var dsiDict = bundle.dsi;

    var subText =
      (item.sd09.organisationName ? (dsiDict.orgNameLabel + ': ' + item.sd09.organisationName + ' | ') : '') +
      sd09Dict.assessmentDate + ': ' + (item.sd09.assessmentDate || '-') +
      ' | ' + (item.route === 'C' ? dsiDict.pathwayC : dsiDict.pathwayB);

    document.getElementById('majikan-detail-title').textContent = t('majikan.detailTitleFmt', { code: item.anonCode });
    document.getElementById('majikan-detail-sub').textContent = subText;

    // Print-only header
    document.getElementById('majikan-print-title').textContent = t('majikan.printHeaderTitle');
    document.getElementById('majikan-print-stamp').textContent = t('common.mockupStamp');
    document.getElementById('majikan-print-meta').textContent =
      t('majikan.printRefLabel') + ': ' + item.anonCode + '  |  ' + subText;

    // Decision Box
    var decBox = document.getElementById('majikan-decision-box');
    var dsi = item.dsiSummary;
    if (!dsi.eligible) {
      decBox.innerHTML = '<div class="dsi-status-card">' +
        '<h3>' + escapeHtml(dsiDict.notDetectedTitle) + '</h3>' +
        '<p>' + escapeHtml(dsiDict.notDetectedBody) + '</p>' +
        '</div>';
    } else {
      // SD-10 V1.3: strictly 2 categories (DOMINANT & SUPPORTING) in fixed SISPA order
      var dimsOrder = window.IFM_SISPA ? window.IFM_SISPA.DIMENSIONS : ['SK', 'IK', 'SH', 'PS', 'AF'];
      var mergedSupporting = dimsOrder.filter(function (dim) {
        return dsi.dominant.indexOf(dim) === -1 &&
          (dsi.supporting.indexOf(dim) !== -1 || (dsi.developable && dsi.developable.indexOf(dim) !== -1));
      });
      var html = '';
      html += renderCategoryBlock(dsiDict.categories.DOMINANT.heading, dsiDict.categories.DOMINANT.def, dsi.dominant, lafDict, dsiDict.notDetected);
      html += renderCategoryBlock(dsiDict.categories.SUPPORTING.heading, dsiDict.categories.SUPPORTING.def, mergedSupporting, lafDict, dsiDict.notDetected);
      if (dsi.hasBD) {
        html += '<div class="dsi-notice-box">' +
          '<strong>' + escapeHtml(dsiDict.bdNoticeHeading) + '</strong>' +
          '<span>' + escapeHtml(dsiDict.bdNoticeBody) + '</span>' +
          '</div>';
      }
      html += '<div class="laf-guideline-box" style="margin-top:12px;">' +
        '<h4 class="laf-section-heading">' + escapeHtml(dsiDict.usageHeading) + '</h4>' +
        '<p>' + escapeHtml(dsiDict.usagePara1) + '</p>' +
        '<p>' + escapeHtml(dsiDict.usagePara2) + '</p>' +
        '</div>' +
        '<div class="laf-guideline-box" style="margin-top:10px;">' +
        '<h4 class="laf-section-heading">' + escapeHtml(dsiDict.dsiPlusHeading) + '</h4>' +
        '<p>' + escapeHtml(dsiDict.dsiPlusBody) + '</p>' +
        '</div>';
      decBox.innerHTML = html;
    }

    // Answers Box (Read-Only)
    var ansBox = document.getElementById('majikan-answers-container');
    var ansHtml = '';
    var ansLabelMap = {
      YES: '<span class="badge badge-ready">' + escapeHtml(sd09Dict.optYes) + '</span>',
      NO: '<span class="badge badge-danger">' + escapeHtml(sd09Dict.optNo) + '</span>',
      BD: '<span class="badge badge-pending">' + escapeHtml(sd09Dict.optBd) + '</span>'
    };

    var thCode = escapeHtml(t('majikan.ansThCode'));
    var thIndicator = escapeHtml(t('majikan.ansThIndicator'));
    var thAnswer = escapeHtml(t('majikan.ansThAnswer'));

    for (var m = 0; m < item.sd09.selectedMethods.length; m++) {
      var mCode = item.sd09.selectedMethods[m];
      var mr = item.sd09.methodResponses[mCode] || {};
      var mTitle = sd09Dict.methods[mCode] || mCode;

      if (mr.status === 'NOT_CONTINUED') {
        ansHtml += '<div class="alert-box alert-warn" style="margin-bottom:12px;">' +
          '<strong>' + escapeHtml(mTitle) + '</strong> — ' + escapeHtml(sd09Dict.statusLabels.NOT_CONTINUED) +
          '</div>';
        continue;
      }

      var rows = '';
      var arr = Array.isArray(mr.answers) ? mr.answers : [];
      for (var q = 0; q < 10; q++) {
        var qNum = (q + 1 < 10 ? '0' : '') + (q + 1) + '/10';
        var val = arr[q] || '-';
        rows += '<tr>' +
          '<td style="width:70px;"><strong>' + qNum + '</strong></td>' +
          '<td>' + escapeHtml(sd09Dict.indicators[q]) + '</td>' +
          '<td style="width:170px;">' + (ansLabelMap[val] || escapeHtml(val)) + '</td>' +
          '</tr>';
      }

      ansHtml += '<div style="margin-bottom:16px;">' +
        '<h4 style="margin:0 0 8px;color:var(--navy);font-size:0.94rem;">' + escapeHtml(mTitle) + '</h4>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>' + thCode + '</th><th>' + thIndicator + '</th><th>' + thAnswer + '</th></tr></thead><tbody>' +
        rows +
        '</tbody></table></div>' +
        '</div>';
    }
    ansBox.innerHTML = ansHtml;
  }

  function syncAuthView() {
    var loginStage = document.getElementById('majikan-login-stage');
    var portalStage = document.getElementById('majikan-portal-stage');
    if (isLoggedIn()) {
      loginStage.hidden = true;
      portalStage.hidden = false;
      renderPortal();
    } else {
      loginStage.hidden = false;
      portalStage.hidden = true;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('majikan-login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var user = document.getElementById('majikan-username').value.trim();
      var pass = document.getElementById('majikan-password').value;
      var errEl = document.getElementById('majikan-login-error');
      if (user === DEFAULT_USER && pass === DEFAULT_PASS) {
        errEl.hidden = true;
        setLoggedIn(true);
        syncAuthView();
      } else {
        errEl.textContent = t('majikan.loginError');
        errEl.hidden = false;
      }
    });

    document.getElementById('btn-majikan-logout').addEventListener('click', function () {
      setLoggedIn(false);
      selectedAnonCode = null;
      syncAuthView();
    });

    document.getElementById('majikan-login-lang-select').addEventListener('change', function () {
      applyLanguage(this.value);
    });

    document.getElementById('majikan-lang-select').addEventListener('change', function () {
      applyLanguage(this.value);
    });

    document.getElementById('btn-majikan-refresh').addEventListener('click', renderPortal);
    document.getElementById('btn-majikan-close').addEventListener('click', function () {
      selectedAnonCode = null;
      document.getElementById('majikan-detail-section').hidden = true;
    });
    document.getElementById('btn-majikan-print').addEventListener('click', function () {
      window.print();
    });

    var uploadInput = document.getElementById('input-majikan-upload-json');
    document.getElementById('btn-majikan-upload-json').addEventListener('click', function () {
      uploadInput.value = '';
      uploadInput.click();
    });
    uploadInput.addEventListener('change', function () {
      var file = this.files && this.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(String(reader.result || ''));
          var res = window.IFM_MOCK_STORE.importJsonData(parsed, 'majikan_import');
          if (res.ok) {
            showToast(t('common.importSuccess', { added: res.added, updated: res.updated }));
            renderPortal();
          } else {
            showToast(window.IFM_PORTAL_I18N.translateError(currentLang, res, 'common.importInvalidFormat'), 'error');
          }
        } catch (err) {
          showToast(t('common.importCorrupt'), 'error');
        }
      };
      reader.readAsText(file);
    });

    applyLanguage(currentLang);
    syncAuthView();
  });
})();
