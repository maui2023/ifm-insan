(function () {
  'use strict';

  var AUTH_SESSION_KEY = 'ifm_admin_mock_auth';
  var LANG_STORAGE_KEY = 'ifm_admin_lang';
  var DEFAULT_USER = 'admin';
  var DEFAULT_PASS = 'admin';

  var currentLang = window.IFM_PORTAL_I18N.getSavedLang(LANG_STORAGE_KEY, 'ms');

  function t(key, vars) {
    return window.IFM_PORTAL_I18N.t(currentLang, key, vars);
  }

  function syncLanguageSelectors(lang) {
    var ids = ['admin-login-lang-select', 'admin-lang-select', 'sd09-lang-select', 'laf-lang-select', 'dsi-lang-select'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) el.value = lang;
    }
  }

  function applyLanguage(lang, syncSubSelects) {
    currentLang = lang || 'ms';
    window.IFM_PORTAL_I18N.saveLang(LANG_STORAGE_KEY, currentLang);
    window.IFM_PORTAL_I18N.applyHtmlLang(currentLang);
    document.title = t('admin.pageTitle');

    var loginSel = document.getElementById('admin-login-lang-select');
    var adminSel = document.getElementById('admin-lang-select');
    if (loginSel) loginSel.value = currentLang;
    if (adminSel) adminSel.value = currentLang;
    if (syncSubSelects) {
      syncLanguageSelectors(currentLang);
    }

    window.IFM_PORTAL_I18N.translateDom(currentLang, document);

    var guideEl = document.getElementById('guide-grid-container');
    if (guideEl) {
      guideEl.innerHTML = t('admin.guideHtml');
    }

    var errEl = document.getElementById('login-error');
    if (errEl && !errEl.hidden) {
      errEl.textContent = t('admin.loginError');
    }

    if (isLoggedIn()) {
      renderDashboard();
    }
  }

  var FALLBACK_DUMMY = {
    ifmMockupExportVersion: '1.0-mockup',
    exportType: 'dummy_seed',
    records: [
      {
        recordId: 'REC-DUMMY-001',
        schemaVersion: '1.0-mockup',
        createdAt: '2026-12-03T08:30:00.000Z',
        updatedAt: '2026-12-03T08:45:00.000Z',
        parentRecordId: null,
        isReprocessed11A: false,
        reprocessReason: null,
        participant: {
          participantId: 'IFM00001',
          fullName: 'AHMAD BIN ABDULLAH',
          dob: '1992-05-14',
          dobParts: { day: '14', month: '05', year: '1992' },
          phoneCode: '+60',
          phoneLocal: '123456789',
          phone: '+60123456789',
          email: 'ahmad.dummy@example.com'
        },
        consent: { noticeVersion: '1.2', consented: true, timestamp: '2026-12-03T08:28:00.000Z', lang: 'ms' },
        lang: 'ms',
        tendencyResponses: ['YES', 'NO', 'YES', 'NO', 'NO', 'YES', 'NO', 'YES', 'NO', 'NO'],
        contextResponses: ['A', 'A', 'D', 'B', 'A', 'D', 'B', 'A', 'E', 'B'],
        responsesLocked: true,
        responsesLockedAt: '2026-12-03T08:40:00.000Z',
        numericIndicators: {
          locked: true,
          ticks: { SK: 1, IK: 1, SH: 0, PS: 0, AF: 0 },
          formulaVersion: 'FPD-SIM-V1.0',
          lockedAt: '2026-12-03T08:32:00.000Z',
          lockedBy: 'Team Pengasas (Simulasi)'
        },
        routeSelection: { confirmed: false, route: null, confirmedAt: null, confirmedBy: null },
        sd09: { methods: [], evaluatorName: '', notes: '', locked: false, lockedAt: null },
        lafViewedAt: null
      },
      {
        recordId: 'REC-DUMMY-002',
        schemaVersion: '1.0-mockup',
        createdAt: '2026-12-03T09:10:00.000Z',
        updatedAt: '2026-12-03T09:25:00.000Z',
        parentRecordId: null,
        isReprocessed11A: false,
        reprocessReason: null,
        participant: {
          participantId: 'IFM00002',
          fullName: 'SITI NURHALIZA BINTI HASSAN',
          dob: '1995-11-22',
          dobParts: { day: '22', month: '11', year: '1995' },
          phoneCode: '+60',
          phoneLocal: '198765432',
          phone: '+60198765432',
          email: 'siti.dummy@example.com'
        },
        consent: { noticeVersion: '1.2', consented: true, timestamp: '2026-12-03T09:08:00.000Z', lang: 'ms' },
        lang: 'ms',
        tendencyResponses: ['YES', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO'],
        contextResponses: ['A', 'A', 'E', 'A', 'C', 'A', 'C', 'A', 'A', 'B'],
        responsesLocked: true,
        responsesLockedAt: '2026-12-03T09:20:00.000Z',
        numericIndicators: {
          locked: true,
          ticks: { SK: 0, IK: 0, SH: 0, PS: 0, AF: 1 },
          formulaVersion: 'FPD-SIM-V1.0',
          lockedAt: '2026-12-03T09:12:00.000Z',
          lockedBy: 'Team Pengasas (Simulasi)'
        },
        routeSelection: { confirmed: true, route: 'C', confirmedAt: '2026-12-03T09:24:00.000Z', confirmedBy: 'admin' },
        sd09: {
          instrumentVersion: '3.1',
          organisationName: 'ABC INDUSTRIES SDN. BHD.',
          evaluatorName: 'En. Razak bin Othman',
          evaluatorRole: 'Pengurus Sumber Manusia',
          assessmentDate: '2026-12-03',
          selectedMethods: ['M01', 'M04'],
          methodResponses: {
            M01: { status: 'COMPLETED', answers: ['YES', 'BD', 'YES', 'NO', 'YES', 'YES', 'YES', 'YES', 'NO', 'YES'], confirmed: true, completedAt: '2026-12-03T09:40:00.000Z' },
            M04: { status: 'COMPLETED', answers: ['YES', 'BD', 'YES', 'NO', 'NO', 'YES', 'NO', 'YES', 'NO', 'YES'], confirmed: true, completedAt: '2026-12-03T09:50:00.000Z' }
          },
          earlyTermination: { agreed: false, agreedAt: null, agreedBy: null, excludedMethod: null },
          locked: true,
          lockedAt: '2026-12-03T09:52:00.000Z',
          lockedBy: 'admin'
        },
        lafViewedAt: null
      },
      {
        recordId: 'REC-DUMMY-003',
        schemaVersion: '1.0-mockup',
        createdAt: '2026-12-03T10:00:00.000Z',
        updatedAt: '2026-12-03T10:10:00.000Z',
        parentRecordId: null,
        isReprocessed11A: false,
        reprocessReason: null,
        participant: {
          participantId: 'IFM00003',
          fullName: 'TAN WEI MING',
          dob: '1989-02-08',
          dobParts: { day: '08', month: '02', year: '1989' },
          phoneCode: '+60',
          phoneLocal: '167788990',
          phone: '+60167788990',
          email: 'weiming.dummy@example.com'
        },
        consent: { noticeVersion: '1.2', consented: true, timestamp: '2026-12-03T09:58:00.000Z', lang: 'zh-Hans' },
        lang: 'zh-Hans',
        tendencyResponses: ['NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO'],
        contextResponses: ['INVALID', 'INVALID', 'INVALID', 'INVALID', 'INVALID', 'INVALID', 'INVALID', 'INVALID', 'INVALID', 'INVALID'],
        responsesLocked: true,
        responsesLockedAt: '2026-12-03T10:10:00.000Z',
        numericIndicators: {
          locked: true,
          ticks: { SK: 1, IK: 0, SH: 1, PS: 0, AF: 0 },
          formulaVersion: 'FPD-SIM-V1.0',
          lockedAt: '2026-12-03T10:02:00.000Z',
          lockedBy: 'Team Pengasas (Simulasi)'
        },
        routeSelection: { confirmed: false, route: null, confirmedAt: null, confirmedBy: null },
        sd09: { methods: [], evaluatorName: '', notes: '', locked: false, lockedAt: null },
        lafViewedAt: null
      },
      {
        recordId: 'REC-DUMMY-004',
        schemaVersion: '1.0-mockup',
        createdAt: '2026-12-03T11:00:00.000Z',
        updatedAt: '2026-12-03T11:15:00.000Z',
        parentRecordId: null,
        isReprocessed11A: false,
        reprocessReason: null,
        participant: {
          participantId: 'IFM00004',
          fullName: 'KAVITHA A/P SUBRAMANIAM',
          dob: '1994-07-19',
          dobParts: { day: '19', month: '07', year: '1994' },
          phoneCode: '+60',
          phoneLocal: '172233445',
          phone: '+60172233445',
          email: 'kavitha.dummy@example.com'
        },
        consent: { noticeVersion: '1.2', consented: true, timestamp: '2026-12-03T10:58:00.000Z', lang: 'en' },
        lang: 'en',
        tendencyResponses: ['YES', 'NO', 'YES', 'YES', 'NO', 'YES', 'NO', 'YES', 'YES', 'NO'],
        contextResponses: ['A', 'C', 'A', 'C', 'E', 'B', 'E', 'D', 'A', 'C'],
        responsesLocked: true,
        responsesLockedAt: '2026-12-03T11:15:00.000Z',
        numericIndicators: {
          locked: false,
          ticks: { SK: 0, IK: 0, SH: 0, PS: 0, AF: 0 },
          formulaVersion: null,
          lockedAt: null,
          lockedBy: null
        },
        routeSelection: { confirmed: false, route: null, confirmedAt: null, confirmedBy: null },
        sd09: { instrumentVersion: '3.1', organisationName: '', evaluatorName: '', evaluatorRole: '', assessmentDate: '', selectedMethods: [], methodResponses: {}, earlyTermination: { agreed: false, agreedAt: null, agreedBy: null, excludedMethod: null }, locked: false, lockedAt: null, lockedBy: null },
        lafViewedAt: null
      },
      {
        recordId: 'REC-DUMMY-005',
        schemaVersion: '1.0-mockup',
        createdAt: '2026-12-04T09:00:00.000Z',
        updatedAt: '2026-12-04T09:45:00.000Z',
        parentRecordId: null,
        isReprocessed11A: false,
        reprocessReason: null,
        participant: {
          participantId: 'IFM00005',
          fullName: 'NURUL HUDA BINTI ZAINAL',
          dob: '1993-08-11',
          dobParts: { day: '11', month: '08', year: '1993' },
          phoneCode: '+60',
          phoneLocal: '135544332',
          phone: '+60135544332',
          email: 'nurul.dummy@example.com'
        },
        consent: { noticeVersion: '1.2', consented: true, timestamp: '2026-12-04T08:58:00.000Z', lang: 'ms' },
        lang: 'ms',
        tendencyResponses: ['YES', 'NO', 'YES', 'NO', 'NO', 'YES', 'NO', 'YES', 'NO', 'NO'],
        contextResponses: ['A', 'A', 'D', 'B', 'A', 'D', 'B', 'A', 'E', 'B'],
        responsesLocked: true,
        responsesLockedAt: '2026-12-04T09:10:00.000Z',
        numericIndicators: {
          locked: true,
          ticks: { SK: 1, IK: 1, SH: 0, PS: 0, AF: 0 },
          formulaVersion: 'FPD-SIM-V1.0',
          lockedAt: '2026-12-04T09:05:00.000Z',
          lockedBy: 'Team Pengasas (Simulasi)'
        },
        routeSelection: { confirmed: true, route: 'B', confirmedAt: '2026-12-04T09:15:00.000Z', confirmedBy: 'admin' },
        sd09: {
          instrumentVersion: '3.1',
          organisationName: '',
          evaluatorName: 'Pn. Faridah',
          evaluatorRole: 'Penyelia Operasi',
          assessmentDate: '2026-12-04',
          selectedMethods: ['M01', 'M02'],
          methodResponses: {
            M01: { status: 'COMPLETED', answers: ['NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO', 'NO'], confirmed: true, completedAt: '2026-12-04T09:30:00.000Z' },
            M02: { status: 'NOT_CONTINUED', answers: [], confirmed: false, completedAt: null }
          },
          earlyTermination: { agreed: true, agreedAt: '2026-12-04T09:45:00.000Z', agreedBy: 'admin', excludedMethod: 'M02' },
          locked: true,
          lockedAt: '2026-12-04T09:45:00.000Z',
          lockedBy: 'admin'
        },
        lafViewedAt: null
      }
    ]
  };

  var selectedRecordId = null;
  var activeSd09Method = null;
  var workingSd09 = null;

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

  function showToast(msg, type) {
    var el = document.getElementById('admin-toast');
    if (!el) return;
    el.className = 'alert-box no-print ' + (type === 'error' ? 'alert-error' : 'alert-success');
    el.textContent = msg;
    el.hidden = false;
    window.clearTimeout(el._timer);
    el._timer = window.setTimeout(function () {
      el.hidden = true;
    }, 4500);
  }

  function downloadJsonFile(obj, filename) {
    var blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function formatStatusBadge(evalRes) {
    if (evalRes.status === 'READY') {
      return '<span class="badge badge-ready">' + escapeHtml(t('admin.badgeReady')) + '</span>';
    }
    if (evalRes.status === 'PENDING_NUMERIC') {
      return '<span class="badge badge-pending">' + escapeHtml(t('admin.badgePendingNumeric')) + '</span>';
    }
    if (evalRes.status === 'INCOMPLETE') {
      return '<span class="badge badge-incomplete">' + escapeHtml(t('admin.badgeIncomplete')) + '</span>';
    }
    if (evalRes.status === 'CONDITION_C') {
      return '<span class="badge badge-danger">' + escapeHtml(t('admin.badgeCondCFull')) + '</span>';
    }
    return '<span class="badge badge-danger">' + escapeHtml(t('admin.badgeErrorFull')) + '</span>';
  }

  function formatConditionBadge(evalRes) {
    if (evalRes.condition === 'A') return '<span class="badge badge-navy">' + escapeHtml(t('admin.badgeCondA')) + '</span>';
    if (evalRes.condition === 'B') return '<span class="badge badge-gold">' + escapeHtml(t('admin.badgeCondB')) + '</span>';
    if (evalRes.condition === 'C') return '<span class="badge badge-danger">' + escapeHtml(t('admin.badgeCondC')) + '</span>';
    if (evalRes.condition === 'ERROR') return '<span class="badge badge-danger">' + escapeHtml(t('admin.badgeError')) + '</span>';
    return '—';
  }

  function renderDashboard() {
    var records = window.IFM_MOCK_STORE.getRecords();
    var filterVal = document.getElementById('filter-status').value;

    var readyCount = 0;
    var pendingNumericCount = 0;
    var blockedCount = 0;

    var evaluated = records.map(function (rec) {
      var ev = window.IFM_SISPA.evaluateRecord(rec);
      if (ev.status === 'READY') readyCount++;
      else if (ev.status === 'PENDING_NUMERIC') pendingNumericCount++;
      else blockedCount++;
      return { record: rec, evalRes: ev };
    });

    document.getElementById('kpi-total').textContent = String(records.length);
    document.getElementById('kpi-ready').textContent = String(readyCount);
    document.getElementById('kpi-pending-numeric').textContent = String(pendingNumericCount);
    document.getElementById('kpi-blocked').textContent = String(blockedCount);

    var filtered = evaluated.filter(function (item) {
      if (filterVal === 'ALL') return true;
      if (filterVal === 'READY') return item.evalRes.status === 'READY';
      if (filterVal === 'PENDING_NUMERIC') return item.evalRes.status === 'PENDING_NUMERIC';
      if (filterVal === 'INCOMPLETE') return item.evalRes.status === 'INCOMPLETE';
      if (filterVal === 'BLOCKED') return item.evalRes.status === 'CONDITION_C' || item.evalRes.status === 'ERROR_STRUCTURED_ZERO';
      return true;
    });

    var emptyBox = document.getElementById('empty-state-box');
    var tableWrap = document.getElementById('records-table-wrap');
    var tbody = document.getElementById('records-tbody');

    if (records.length === 0) {
      emptyBox.hidden = false;
      tableWrap.hidden = true;
      tbody.innerHTML = '';
    } else {
      emptyBox.hidden = true;
      tableWrap.hidden = false;
      var html = '';
      for (var i = 0; i < filtered.length; i++) {
        var r = filtered[i].record;
        var ev = filtered[i].evalRes;
        var p = r.participant || {};
        var numericLabel = (r.numericIndicators && r.numericIndicators.locked)
          ? '<span class="badge badge-ready">' + escapeHtml(t('admin.badgeLocked')) + '</span>'
          : '<span class="badge badge-pending">' + escapeHtml(t('admin.badgeNotLocked')) + '</span>';
        var routeLabel = (r.routeSelection && r.routeSelection.confirmed)
          ? '<span class="badge badge-navy">' + escapeHtml(t('admin.badgeRoute', { route: r.routeSelection.route })) + '</span>'
          : '—';
        var reprocessTag = r.isReprocessed11A ? ' <span class="badge badge-gold">11A</span>' : '';

        html += '<tr>' +
          '<td><strong>' + escapeHtml(p.participantId || '-') + '</strong>' + reprocessTag + '<br><span style="font-size:0.75rem;color:var(--text-muted);">' + escapeHtml(r.recordId) + '</span></td>' +
          '<td>' + escapeHtml(p.fullName || '-') + '</td>' +
          '<td>' + formatStatusBadge(ev) + '</td>' +
          '<td>' + formatConditionBadge(ev) + '</td>' +
          '<td>' + numericLabel + '</td>' +
          '<td>' + routeLabel + '</td>' +
          '<td><button type="button" class="btn btn-primary btn-sm btn-open-record" data-record-id="' + escapeHtml(r.recordId) + '">' + escapeHtml(t('admin.btnOpenRecord')) + '</button></td>' +
          '</tr>';
      }
      tbody.innerHTML = html || '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);">' + escapeHtml(t('admin.noMatchingRecords')) + '</td></tr>';

      var btns = tbody.querySelectorAll('.btn-open-record');
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener('click', function () {
          selectedRecordId = this.getAttribute('data-record-id');
          renderDetailWorkspace();
        });
      }
    }

    renderAuditLog();
    if (selectedRecordId) {
      renderDetailWorkspace();
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderDetailWorkspace() {
    var section = document.getElementById('record-detail-section');
    if (!selectedRecordId) {
      section.hidden = true;
      return;
    }

    var record = window.IFM_MOCK_STORE.getRecordById(selectedRecordId);
    if (!record) {
      selectedRecordId = null;
      section.hidden = true;
      return;
    }

    section.hidden = false;
    var ev = window.IFM_SISPA.evaluateRecord(record);
    var policy = window.IFM_SISPA.getAccessPolicy(record, ev);
    var p = record.participant || {};

    document.getElementById('detail-heading').textContent = (p.fullName || '-') + ' (' + (p.participantId || '-') + ')';
    var parentText = record.parentRecordId
      ? t('admin.detailSubParentFmt', { parentId: record.parentRecordId })
      : '';
    document.getElementById('detail-subheading').textContent = t('admin.detailSubFmt', {
      id: record.recordId,
      parent: parentText,
      lang: record.lang || 'ms'
    });

    // Status Banner
    var banner = document.getElementById('detail-status-banner');
    if (ev.status === 'READY') {
      banner.className = 'alert-box alert-success';
      banner.textContent = t('admin.bannerReady', { cond: ev.condition });
    } else if (ev.status === 'PENDING_NUMERIC') {
      banner.className = 'alert-box alert-warn';
      banner.textContent = t('admin.bannerPendingNumeric');
    } else if (ev.status === 'CONDITION_C') {
      banner.className = 'alert-box alert-error';
      banner.textContent = t('admin.bannerCondC');
    } else if (ev.status === 'ERROR_STRUCTURED_ZERO') {
      banner.className = 'alert-box alert-error';
      banner.textContent = t('admin.bannerErrorZero');
    } else {
      banner.className = 'alert-box alert-info';
      banner.textContent = t('admin.bannerIncomplete', {
        t: ev.tendency.answeredCount,
        s: ev.structured.answeredCount
      });
    }

    // Team Pengasas Panel
    document.getElementById('tp-participant-id').textContent = p.participantId || '-';
    document.getElementById('tp-dob').textContent = p.dob || (p.birthYear ? String(p.birthYear) + (typeof p.age === 'number' ? ' (' + p.age + ')' : '') : '-');
    var ni = record.numericIndicators || {};
    document.getElementById('tp-lock-status').textContent = ni.locked
      ? t('admin.tpLockedVal', { ver: ni.formulaVersion || '-', at: ni.lockedAt || '-' })
      : t('admin.tpUnlockedVal');

    var tpInputArea = document.getElementById('tp-input-area');
    var tp11aArea = document.getElementById('tp-11a-area');
    if (ni.locked) {
      tpInputArea.hidden = true;
      tp11aArea.hidden = false;
      document.getElementById('c11a-dob').value = p.dob || '';
    } else {
      tpInputArea.hidden = false;
      tp11aArea.hidden = true;
    }

    // 3-Source Matrix (Admin Only)
    var matrixBody = document.getElementById('matrix-tbody');
    var dims = window.IFM_SISPA.DIMENSIONS;
    var matrixHtml = '';
    for (var i = 0; i < dims.length; i++) {
      var d = dims[i];
      var aVal = ni.locked ? ev.numericTicks[d] : '—';
      var tVal = ev.tendency.ticks[d];
      var sVal = ev.structured.ticks[d];
      var sumVal = ev.status === 'READY' ? ev.totals[d] : '—';
      var cat = '—';
      if (ev.status === 'READY') {
        if (ev.totals[d] >= 2) cat = '<span class="badge badge-ready">' + escapeHtml(t('admin.mCatPrelim')) + '</span>';
        else if (ev.totals[d] === 1) cat = '<span class="badge badge-navy">' + escapeHtml(t('admin.mCatSupport')) + '</span>';
        else cat = '<span style="color:var(--text-muted);">' + escapeHtml(t('admin.mCatHidden')) + '</span>';
      }
      matrixHtml += '<tr>' +
        '<td><strong>' + d + '</strong></td>' +
        '<td>' + aVal + '</td>' +
        '<td>' + tVal + '</td>' +
        '<td>' + sVal + '</td>' +
        '<td><strong>' + sumVal + '</strong></td>' +
        '<td>' + cat + '</td>' +
        '</tr>';
    }
    matrixBody.innerHTML = matrixHtml;

    // Route Gatekeeper
    var routeBox = document.getElementById('route-gatekeeper-box');
    var routeForm = document.getElementById('route-selection-form');
    var routeLockedSummary = document.getElementById('route-locked-summary');

    if (ev.lafEligible) {
      routeBox.hidden = false;
      var lafRouteDict = (window.IFM_LAF_I18N[currentLang] || window.IFM_LAF_I18N.ms).routes;
      document.getElementById('route-opt-a-title').textContent = lafRouteDict.options.A.title;
      document.getElementById('route-opt-a-desc').textContent = lafRouteDict.options.A.desc;
      document.getElementById('route-opt-b-title').textContent = lafRouteDict.options.B.title;
      document.getElementById('route-opt-b-desc').textContent = lafRouteDict.options.B.desc;
      document.getElementById('route-opt-c-title').textContent = lafRouteDict.options.C.title;
      document.getElementById('route-opt-c-desc').textContent = lafRouteDict.options.C.desc;
      document.getElementById('route-confirm-label').textContent = lafRouteDict.confirmLabel;
      document.getElementById('btn-confirm-route').textContent = lafRouteDict.confirmBtn;

      if (record.routeSelection && record.routeSelection.confirmed) {
        routeForm.hidden = true;
        routeLockedSummary.hidden = false;
        routeLockedSummary.innerHTML =
          '<strong>' + escapeHtml(t('admin.routeLockedTitle', { route: record.routeSelection.route })) + '</strong> ' +
          '(' + escapeHtml(record.routeSelection.confirmedAt) + '). ' +
          escapeHtml(record.routeSelection.route === 'A'
            ? t('admin.routeLockedA')
            : record.routeSelection.route === 'C' && !policy.lafAllowed
              ? t('admin.routeLockedCWait')
              : t('admin.routeLockedOpen'));
      } else {
        routeForm.hidden = false;
        routeLockedSummary.hidden = true;
        var radios = document.querySelectorAll('input[name="laf-route"]');
        for (var r = 0; r < radios.length; r++) radios[r].checked = false;
        var cards = document.querySelectorAll('.route-card');
        for (var c = 0; c < cards.length; c++) cards[c].classList.remove('is-selected');
        document.getElementById('route-confirm-cb').checked = false;
        document.getElementById('btn-confirm-route').disabled = true;
      }
    } else {
      routeBox.hidden = true;
    }

    // SD-08 FINAL V3.4 Module & Comparative Matrix (SD-09 V1.4)
    renderSd09Module(record, ev, policy);
    renderSd10Matrix(record, ev, policy);

    // LAF & DSI Viewers
    renderLafViewer(record, ev, policy);
    renderDsiViewer(record, ev, policy);
  }

  function cloneSd09(raw) {
    var s = raw && typeof raw === 'object' ? JSON.parse(JSON.stringify(raw)) : {};
    return {
      instrumentVersion: s.instrumentVersion || 'SD-08 V3.4',
      organisationName: s.organisationName || '',
      evaluatorName: s.evaluatorName || '',
      evaluatorRole: s.evaluatorRole || '',
      assessmentDate: s.assessmentDate || '',
      selectedMethods: Array.isArray(s.selectedMethods) ? s.selectedMethods.slice() : [],
      methodResponses: s.methodResponses && typeof s.methodResponses === 'object' ? s.methodResponses : {},
      earlyTermination: s.earlyTermination || { agreed: false, agreedAt: null, agreedBy: null, excludedMethod: null, excludedMethods: [] },
      locked: Boolean(s.locked),
      lockedAt: s.lockedAt || null,
      lockedBy: s.lockedBy || null
    };
  }

  function renderSd09Module(record, ev, policy) {
    var sd09Box = document.getElementById('sd09-module-box');
    if (!policy.sd09Allowed) {
      sd09Box.hidden = true;
      workingSd09 = null;
      activeSd09Method = null;
      return;
    }

    sd09Box.hidden = false;
    workingSd09 = cloneSd09(record.sd09);

    var lang = document.getElementById('sd09-lang-select').value || record.lang || 'ms';
    var dict = (window.IFM_DSI_I18N[lang] || window.IFM_DSI_I18N.ms).sd09;
    var isLocked = Boolean(workingSd09.locked);

    document.getElementById('sd09-sec-a-title').textContent = dict.secA;
    document.getElementById('sd09-lbl-org').textContent = dict.orgName;
    document.getElementById('sd09-lbl-date').textContent = dict.assessmentDate;
    document.getElementById('sd09-lbl-eval').textContent = dict.evaluatorName;
    document.getElementById('sd09-lbl-role').textContent = dict.evaluatorRole;
    document.getElementById('sd09-sec-b-title').textContent = dict.secB;
    document.getElementById('sd09-sec-b-hint').textContent = dict.secBHint;

    var orgEl = document.getElementById('sd09-org');
    var dateEl = document.getElementById('sd09-date');
    var evalEl = document.getElementById('sd09-evaluator');
    var roleEl = document.getElementById('sd09-role');

    orgEl.value = workingSd09.organisationName;
    dateEl.value = workingSd09.assessmentDate;
    evalEl.value = workingSd09.evaluatorName;
    roleEl.value = workingSd09.evaluatorRole;

    orgEl.disabled = isLocked;
    dateEl.disabled = isLocked;
    evalEl.disabled = isLocked;
    roleEl.disabled = isLocked;

    var methodCbs = document.querySelectorAll('.sd09-method-cb');
    for (var m = 0; m < methodCbs.length; m++) {
      var code = methodCbs[m].value;
      methodCbs[m].checked = workingSd09.selectedMethods.indexOf(code) !== -1;
      methodCbs[m].disabled = isLocked;
      var lblSpan = document.querySelector('[data-method-label="' + code + '"]');
      if (lblSpan) lblSpan.textContent = dict.methods[code] || code;
    }

    renderSd09IndicatorsArea(dict);

    var sd09Msg = document.getElementById('sd09-locked-msg');
    var fpdPreviewWrap = document.getElementById('sd08-fpd-preview-wrap');
    var fpdPreviewEl = document.getElementById('sd08-fpd-preview');
    if (isLocked) {
      sd09Msg.hidden = false;
      sd09Msg.textContent = dict.statusLabels.LOCKED + ' (' + (workingSd09.lockedAt || '-') + '). ' +
        (policy.route === 'C' ? t('admin.sd09RouteCUnlocked') : '');
      if (fpdPreviewWrap && fpdPreviewEl && window.IFM_MOCK_STORE && typeof window.IFM_MOCK_STORE.formatTeamFpdSd08Preview === 'function') {
        fpdPreviewWrap.hidden = false;
        fpdPreviewEl.textContent = window.IFM_MOCK_STORE.formatTeamFpdSd08Preview(record);
      }
    } else {
      sd09Msg.hidden = true;
      if (fpdPreviewWrap) fpdPreviewWrap.hidden = true;
    }
  }

  function renderSd09IndicatorsArea(dict) {
    var wrap = document.getElementById('sd09-indicators-wrap');
    var termBox = document.getElementById('sd09-terminate-box');
    if (!workingSd09 || workingSd09.selectedMethods.length === 0) {
      wrap.hidden = true;
      termBox.hidden = true;
      return;
    }

    wrap.hidden = false;
    var selected = workingSd09.selectedMethods;
    if (!activeSd09Method || selected.indexOf(activeSd09Method) === -1) {
      activeSd09Method = selected[0];
    }

    var isGlobalLocked = Boolean(workingSd09.locked);
    var tabsEl = document.getElementById('sd09-method-tabs');
    var tabsHtml = '';
    var completedCount = 0;

    for (var i = 0; i < selected.length; i++) {
      var mCode = selected[i];
      var mr = workingSd09.methodResponses[mCode] || {};
      var st = mr.status || 'IN_PROGRESS';
      if (st === 'COMPLETED') completedCount++;
      var badge = st === 'COMPLETED' ? ' ✓' : (st === 'NOT_CONTINUED' ? ' (' + t('admin.sd09MethodNotContinued') + ')' : '');
      tabsHtml += '<button type="button" class="sd09-method-tab' + (mCode === activeSd09Method ? ' is-active' : '') +
        '" data-mcode="' + escapeHtml(mCode) + '">' + escapeHtml((dict.methods[mCode] || mCode) + badge) + '</button>';
    }
    tabsEl.innerHTML = tabsHtml;

    var tabBtns = tabsEl.querySelectorAll('.sd09-method-tab');
    for (var t = 0; t < tabBtns.length; t++) {
      tabBtns[t].addEventListener('click', function () {
        activeSd09Method = this.getAttribute('data-mcode');
        var lang = document.getElementById('sd09-lang-select').value || 'ms';
        var d = (window.IFM_DSI_I18N[lang] || window.IFM_DSI_I18N.ms).sd09;
        renderSd09IndicatorsArea(d);
      });
    }

    var activeResp = workingSd09.methodResponses[activeSd09Method] || { status: 'IN_PROGRESS', answers: [], confirmed: false };
    var activeStatus = activeResp.status || 'IN_PROGRESS';
    var isMethodLocked = isGlobalLocked || activeStatus === 'COMPLETED' || activeStatus === 'NOT_CONTINUED';

    var statusEl = document.getElementById('sd09-active-method-status');
    if (activeStatus === 'COMPLETED') {
      statusEl.className = 'alert-box alert-success';
      statusEl.textContent = (dict.methods[activeSd09Method] || activeSd09Method) + ' — ' + dict.statusLabels.LOCKED;
    } else if (activeStatus === 'NOT_CONTINUED') {
      statusEl.className = 'alert-box alert-warn';
      statusEl.textContent = (dict.methods[activeSd09Method] || activeSd09Method) + ' — ' + dict.statusLabels.NOT_CONTINUED;
    } else {
      var comp = window.IFM_SISPA.computeSd09Method(activeResp.answers || []);
      statusEl.className = 'alert-box alert-info';
      statusEl.textContent = (dict.methods[activeSd09Method] || activeSd09Method) + ' — ' + comp.answeredCount + '/10';
    }

    var listEl = document.getElementById('sd09-indicator-list');
    if (activeStatus === 'NOT_CONTINUED') {
      listEl.innerHTML = '';
      document.getElementById('sd09-method-confirm-wrap').hidden = true;
    } else {
      document.getElementById('sd09-method-confirm-wrap').hidden = false;
      var ansArr = Array.isArray(activeResp.answers) ? activeResp.answers : [];
      var rowsHtml = '';
      for (var q = 0; q < 10; q++) {
        var qNum = (q + 1 < 10 ? '0' : '') + (q + 1) + '/10';
        var curVal = ansArr[q] || '';
        rowsHtml += '<div class="sd09-indicator-row">' +
          '<p class="sd09-indicator-q">' + qNum + ' — ' + escapeHtml(dict.indicators[q]) + '</p>' +
          '<div class="sd09-indicator-opts">' +
            '<label class="sd09-opt-pill"><input type="radio" name="sd09-q-' + q + '" value="YES"' + (curVal === 'YES' ? ' checked' : '') + (isMethodLocked ? ' disabled' : '') + '> ' + escapeHtml(dict.optYes) + '</label>' +
            '<label class="sd09-opt-pill"><input type="radio" name="sd09-q-' + q + '" value="NO"' + (curVal === 'NO' ? ' checked' : '') + (isMethodLocked ? ' disabled' : '') + '> ' + escapeHtml(dict.optNo) + '</label>' +
            '<label class="sd09-opt-pill"><input type="radio" name="sd09-q-' + q + '" value="BD"' + (curVal === 'BD' ? ' checked' : '') + (isMethodLocked ? ' disabled' : '') + '> ' + escapeHtml(dict.optBd) + '</label>' +
          '</div>' +
          '</div>';
      }
      listEl.innerHTML = rowsHtml;

      var radios = listEl.querySelectorAll('input[type="radio"]');
      for (var r = 0; r < radios.length; r++) {
        radios[r].addEventListener('change', function () {
          var qIdx = parseInt(this.name.replace('sd09-q-', ''), 10);
          if (!workingSd09.methodResponses[activeSd09Method]) {
            workingSd09.methodResponses[activeSd09Method] = { status: 'IN_PROGRESS', answers: new Array(10).fill(null), confirmed: false };
          }
          if (!Array.isArray(workingSd09.methodResponses[activeSd09Method].answers)) {
            workingSd09.methodResponses[activeSd09Method].answers = new Array(10).fill(null);
          }
          workingSd09.methodResponses[activeSd09Method].answers[qIdx] = this.value;
        });
      }
    }

    var confirmCb = document.getElementById('sd09-method-confirm-cb');
    confirmCb.checked = Boolean(activeResp.confirmed);
    confirmCb.disabled = isMethodLocked;
    document.getElementById('sd09-method-confirm-lbl').textContent = dict.confirmMethodLabel;

    document.getElementById('btn-save-sd09-draft').disabled = isGlobalLocked;
    document.getElementById('btn-complete-sd09-method').disabled = isMethodLocked;
    document.getElementById('btn-lock-sd09').disabled = isGlobalLocked || completedCount === 0;

    // Section C: Early Termination Consent (if >= 2 methods selected, >= 1 completed, and still incomplete methods remain)
    if (!isGlobalLocked && selected.length >= 2 && completedCount >= 1 && completedCount < selected.length) {
      termBox.hidden = false;
      document.getElementById('sd09-sec-c-title').textContent = dict.secCTitle;
      document.getElementById('sd09-sec-c-desc').textContent = dict.secCDesc1 + ' ' + dict.secCDesc2;
      document.getElementById('sd09-sec-c-agree').textContent = dict.secCAgree;
      var agreeCb = document.getElementById('sd09-terminate-agree-cb');
      agreeCb.checked = false;
      document.getElementById('btn-terminate-sd09').disabled = true;
    } else {
      termBox.hidden = true;
    }
  }

  function renderSd10Matrix(record, ev, policy) {
    var box = document.getElementById('sd10-matrix-box');
    if (!policy.sd09Allowed) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    var cmp = window.IFM_SISPA.evaluateComparison(record, ev);
    var summaryEl = document.getElementById('sd10-status-summary');

    var statusTextMap = t('admin.sd10StatusMap');
    summaryEl.textContent = t('admin.sd10StatusPrefix') + (statusTextMap[cmp.statusCode] || cmp.statusCode);

    var tbody = document.getElementById('sd10-tbody');
    var dims = window.IFM_SISPA.DIMENSIONS;
    var lafMap = {};
    for (var p = 0; p < ev.preliminary.length; p++) lafMap[ev.preliminary[p]] = 1;
    for (var s = 0; s < ev.supporting.length; s++) lafMap[ev.supporting[s]] = 1;

    var catText = t('admin.sd10CatMap');
    var catLabel = {
      DOMINANT: '<span class="badge badge-ready">' + escapeHtml(catText.DOMINANT) + '</span>',
      SUPPORTING: '<span class="badge badge-navy">' + escapeHtml(catText.SUPPORTING) + '</span>',
      DEVELOPABLE: '<span class="badge badge-gold">' + escapeHtml(catText.DEVELOPABLE) + '</span>',
      UNSUPPORTED: '<span style="color:var(--text-muted);">' + escapeHtml(catText.UNSUPPORTED) + '</span>',
      INCOMPLETE_BD: '<span class="badge badge-pending">' + escapeHtml(catText.INCOMPLETE_BD) + '</span>',
      NONE: '<span style="color:var(--text-muted);">' + escapeHtml(catText.NONE) + '</span>'
    };

    var html = '';
    for (var i = 0; i < dims.length; i++) {
      var d = dims[i];
      var det = cmp.dimensions && cmp.dimensions[d] ? cmp.dimensions[d] : null;
      var lafBit = lafMap[d] ? 1 : 0;
      var k1 = det ? det.k1 : '—';
      var k2 = '—';
      if (det && Array.isArray(det.statuses) && det.statuses.length >= 2) {
        k2 = det.statuses.slice(1).join(' / ');
      } else if (det && det.k2 !== null && det.k2 !== undefined) {
        k2 = det.k2;
      }
      var cat = det ? (catLabel[det.category] || det.category) : '—';
      var had = det && det.limited ? '<span class="badge badge-pending">' + escapeHtml(t('admin.sd10LimitedBadge')) + '</span>' : '—';
      html += '<tr>' +
        '<td><strong>' + d + '</strong></td>' +
        '<td>' + lafBit + '</td>' +
        '<td>' + k1 + '</td>' +
        '<td>' + k2 + '</td>' +
        '<td>' + cat + '</td>' +
        '<td>' + had + '</td>' +
        '</tr>';
    }
    tbody.innerHTML = html;
  }

  function renderDsiViewer(record, ev, policy) {
    var panel = document.getElementById('dsi-viewer-panel');
    var blockedNotice = document.getElementById('dsi-blocked-notice');
    var sheet = document.getElementById('dsi-sheet');
    var printBtn = document.getElementById('btn-print-dsi');

    if (!policy.sd09Allowed) {
      panel.hidden = true;
      return;
    }

    panel.hidden = false;
    var cmp = window.IFM_SISPA.evaluateComparison(record, ev);
    var lang = document.getElementById('dsi-lang-select').value || record.lang || 'ms';
    var lafDict = window.IFM_LAF_I18N[lang] || window.IFM_LAF_I18N.ms;
    var dsiDict = (window.IFM_DSI_I18N[lang] || window.IFM_DSI_I18N.ms).dsi;

    if (!cmp.eligible) {
      sheet.hidden = true;
      printBtn.disabled = true;
      blockedNotice.hidden = false;
      if (cmp.statusCode === 'DSI_NOT_DETECTED') {
        blockedNotice.className = 'dsi-status-card no-print';
        blockedNotice.innerHTML = '<h3>' + escapeHtml(dsiDict.notDetectedTitle) + '</h3><p>' + escapeHtml(dsiDict.notDetectedBody) + '</p>';
      } else if (cmp.statusCode === 'AWAITING_CONFIRMATION') {
        blockedNotice.className = 'alert-box alert-warn no-print';
        blockedNotice.textContent = dsiDict.statusAwaiting;
      } else if (cmp.statusCode === 'ASSESSMENT_INCOMPLETE') {
        blockedNotice.className = 'alert-box alert-info no-print';
        blockedNotice.textContent = dsiDict.statusIncomplete;
      } else {
        blockedNotice.className = 'alert-box alert-error no-print';
        blockedNotice.textContent = dsiDict.statusClosed;
      }
      return;
    }

    blockedNotice.hidden = true;
    sheet.hidden = false;
    printBtn.disabled = false;

    document.getElementById('dsi-fw-name').textContent = dsiDict.frameworkHeader;
    document.getElementById('dsi-fw-sub').textContent = dsiDict.frameworkSub;
    document.getElementById('dsi-doc-title').textContent = dsiDict.docTitle;
    var dsiStamp = document.getElementById('dsi-mockup-stamp');
    if (dsiStamp) dsiStamp.textContent = window.IFM_PORTAL_I18N.t(lang, 'common.mockupStamp');

    var p = record.participant || {};
    var sd09 = record.sd09 || {};
    var sd09Dict = (window.IFM_DSI_I18N[lang] || window.IFM_DSI_I18N.ms).sd09;
    var dateStr = formatReportDate(sd09.lockedAt || record.updatedAt, lang);
    var methodNames = cmp.continuedMethods.map(function (c) { return sd09Dict.methods[c] || c; }).join(' • ');
    var pathwayText = cmp.route === 'C' ? dsiDict.pathwayC : dsiDict.pathwayB;

    var metaHtml = '<div><strong>' + escapeHtml(dsiDict.participantNameLabel) + ':</strong> ' + escapeHtml(p.fullName || '-') + '</div>';
    if (sd09.organisationName && sd09.organisationName.trim()) {
      metaHtml += '<div><strong>' + escapeHtml(dsiDict.orgNameLabel) + ':</strong> ' + escapeHtml(sd09.organisationName.trim()) + '</div>';
    }
    metaHtml += '<div>' + escapeHtml(dsiDict.participantIdLabel) + ': ' + escapeHtml(p.participantId || '-') + '  |  ' +
      escapeHtml(dsiDict.reportDateLabel) + ': ' + escapeHtml(dateStr) + '</div>' +
      '<div>' + escapeHtml(dsiDict.methodsLabel) + ' (' + cmp.continuedMethods.length + '): ' + escapeHtml(methodNames) + '</div>' +
      '<div>' + escapeHtml(pathwayText) + '</div>';
    document.getElementById('dsi-meta-row').innerHTML = metaHtml;

    document.getElementById('dsi-dom-heading').textContent = dsiDict.categories.DOMINANT.heading;
    document.getElementById('dsi-dom-def').textContent = dsiDict.categories.DOMINANT.def;
    renderDsiDimensionCards('dsi-dom-list', cmp.dominant, lafDict, dsiDict.notDetected);

    // SD-10 V1.3 uses strictly 2 categories: DOMINANT & SUPPORTING (fixed SISPA order, no duplicates)
    var mergedSupporting = window.IFM_SISPA.DIMENSIONS.filter(function (dim) {
      return cmp.dominant.indexOf(dim) === -1 &&
        (cmp.supporting.indexOf(dim) !== -1 || (cmp.developable && cmp.developable.indexOf(dim) !== -1));
    });
    document.getElementById('dsi-sup-heading').textContent = dsiDict.categories.SUPPORTING.heading;
    document.getElementById('dsi-sup-def').textContent = dsiDict.categories.SUPPORTING.def;
    renderDsiDimensionCards('dsi-sup-list', mergedSupporting, lafDict, dsiDict.notDetected);

    var bdBox = document.getElementById('dsi-bd-notice');
    if (cmp.hasBD) {
      bdBox.hidden = false;
      document.getElementById('dsi-bd-heading').textContent = dsiDict.bdNoticeHeading;
      document.getElementById('dsi-bd-body').textContent = dsiDict.bdNoticeBody;
    } else {
      bdBox.hidden = true;
    }

    document.getElementById('dsi-usage-heading').textContent = dsiDict.usageHeading;
    document.getElementById('dsi-usage-1').textContent = dsiDict.usagePara1;
    document.getElementById('dsi-usage-2').textContent = dsiDict.usagePara2;

    var plusHeading = document.getElementById('dsi-plus-heading');
    var plusBody = document.getElementById('dsi-plus-body');
    if (plusHeading && plusBody) {
      plusHeading.textContent = dsiDict.dsiPlusHeading;
      plusBody.textContent = dsiDict.dsiPlusBody;
    }

    document.getElementById('dsi-motto-top').textContent = dsiDict.mottoTop;
    document.getElementById('dsi-motto-bottom').textContent = dsiDict.mottoBottom;
    document.getElementById('dsi-footer-meta').textContent = dsiDict.footerMeta;

    if (!record.dsiViewedAt) {
      window.IFM_MOCK_STORE.markDsiViewed(record.recordId, 'admin');
    }
  }

  function renderDsiDimensionCards(containerId, dimCodes, lafDict, notDetectedText) {
    var container = document.getElementById(containerId);
    if (!dimCodes || dimCodes.length === 0) {
      container.innerHTML = '<p class="laf-empty-val">' + escapeHtml(notDetectedText) + '</p>';
      return;
    }
    var html = '';
    for (var i = 0; i < dimCodes.length; i++) {
      var code = dimCodes[i];
      var info = lafDict.dimensions[code];
      if (!info) continue;
      html += '<div class="laf-dim-item">' +
        '<p class="laf-dim-title">' + escapeHtml(info.name) + '</p>' +
        '<p class="laf-dim-desc">' + escapeHtml(info.desc) + '</p>' +
        '</div>';
    }
    container.innerHTML = html;
  }

  function renderLafViewer(record, ev, policy) {
    var panel = document.getElementById('laf-viewer-panel');
    var blockedNotice = document.getElementById('laf-blocked-notice');
    var sheet = document.getElementById('laf-sheet');
    var printBtn = document.getElementById('btn-print-laf');

    if (!ev.lafEligible && ev.status !== 'CONDITION_C') {
      panel.hidden = true;
      return;
    }

    panel.hidden = false;

    if (ev.status === 'CONDITION_C') {
      blockedNotice.hidden = false;
      blockedNotice.className = 'alert-box alert-error no-print';
      blockedNotice.textContent = t('admin.lafBlockedCondC');
      sheet.hidden = true;
      printBtn.disabled = true;
      return;
    }

    if (policy.needsRouteSelection) {
      blockedNotice.hidden = false;
      blockedNotice.className = 'alert-box alert-info no-print';
      blockedNotice.textContent = t('admin.lafBlockedNeedsRoute');
      sheet.hidden = true;
      printBtn.disabled = true;
      return;
    }

    if (!policy.lafAllowed) {
      blockedNotice.hidden = false;
      blockedNotice.className = 'alert-box alert-warn no-print';
      blockedNotice.textContent = t('admin.lafBlockedRouteC');
      sheet.hidden = true;
      printBtn.disabled = true;
      return;
    }

    // Allowed! Render 1-Page A4 LAF
    blockedNotice.hidden = true;
    sheet.hidden = false;
    printBtn.disabled = false;

    var langSelect = document.getElementById('laf-lang-select');
    var lang = langSelect.value || record.lang || 'ms';
    var dict = window.IFM_LAF_I18N[lang] || window.IFM_LAF_I18N.ms;
    var lafStamp = document.getElementById('laf-mockup-stamp');
    if (lafStamp) lafStamp.textContent = window.IFM_PORTAL_I18N.t(lang, 'common.mockupStamp');

    document.getElementById('laf-fw-name').textContent = dict.frameworkHeader;
    document.getElementById('laf-fw-sub').textContent = dict.frameworkSub;
    document.getElementById('laf-doc-title').textContent = dict.reportTitle;

    var p = record.participant || {};
    var dateStr = formatReportDate(record.updatedAt || record.createdAt, lang);
    document.getElementById('laf-meta-row').textContent =
      dict.participantNameLabel + ': ' + (p.fullName || '-') + '  |  ' +
      dict.participantIdLabel + ': ' + (p.participantId || '-') + '  |  ' +
      dict.reportDateLabel + ': ' + dateStr;

    document.getElementById('laf-prelim-heading').textContent = dict.preliminaryHeading;
    document.getElementById('laf-support-heading').textContent = dict.supportingHeading;

    renderDimensionCards('laf-prelim-list', ev.preliminary, dict);
    renderDimensionCards('laf-support-list', ev.supporting, dict);

    document.getElementById('laf-usage-heading').textContent = dict.usageHeading;
    document.getElementById('laf-usage-1').textContent = dict.usagePara1;
    document.getElementById('laf-usage-2').textContent = dict.usagePara2;

    document.getElementById('laf-next-heading').textContent = dict.nextStepsHeading;
    document.getElementById('laf-next-intro').textContent = dict.nextStepsIntro;

    var methodsUl = document.getElementById('laf-next-methods');
    methodsUl.innerHTML = dict.methods.map(function (m) {
      return '<li>' + escapeHtml(m) + '</li>';
    }).join('');

    document.getElementById('laf-next-body1').textContent = dict.nextStepsBody1;
    document.getElementById('laf-next-body2').textContent = dict.nextStepsBody2;

    var routeANote = document.getElementById('laf-route-a-note');
    if (policy.route === 'A') {
      routeANote.hidden = false;
      routeANote.textContent = dict.routeANote;
    } else {
      routeANote.hidden = true;
    }

    document.getElementById('laf-motto-top').textContent = dict.mottoTop;
    document.getElementById('laf-motto-bottom').textContent = dict.mottoBottom;
    document.getElementById('laf-footer-meta').textContent = dict.footerMeta;

    if (!record.lafViewedAt) {
      window.IFM_MOCK_STORE.markLafViewed(record.recordId, 'admin');
    }
  }

  function renderDimensionCards(containerId, dimCodes, dict) {
    var container = document.getElementById(containerId);
    if (!dimCodes || dimCodes.length === 0) {
      container.innerHTML = '<p class="laf-empty-val">' + escapeHtml(dict.notDetected) + '</p>';
      return;
    }
    var html = '';
    for (var i = 0; i < dimCodes.length; i++) {
      var code = dimCodes[i];
      var info = dict.dimensions[code];
      if (!info) continue;
      html += '<div class="laf-dim-item">' +
        '<p class="laf-dim-title">' + escapeHtml(info.name) + '</p>' +
        '<p class="laf-dim-desc">' + escapeHtml(info.desc) + '</p>' +
        '</div>';
    }
    container.innerHTML = html;
  }

  function formatReportDate(isoStr, lang) {
    var d = isoStr ? new Date(isoStr) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    try {
      var locale = lang === 'en' ? 'en-GB' : lang === 'zh-Hans' ? 'zh-CN' : 'ms-MY';
      return d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      return d.toISOString().slice(0, 10);
    }
  }

  function renderAuditLog() {
    var logs = window.IFM_MOCK_STORE.getAuditLogs();
    var tbody = document.getElementById('audit-tbody');
    if (!tbody) return;
    if (logs.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);">' + escapeHtml(t('admin.auditEmpty')) + '</td></tr>';
      return;
    }
    var html = '';
    for (var i = 0; i < logs.length; i++) {
      var l = logs[i];
      html += '<tr>' +
        '<td style="white-space:nowrap;font-size:0.78rem;">' + escapeHtml(l.timestamp) + '</td>' +
        '<td><strong>' + escapeHtml(l.action) + '</strong></td>' +
        '<td style="font-size:0.78rem;">' + escapeHtml(l.recordId) + '</td>' +
        '<td>' + escapeHtml(l.participantId) + '</td>' +
        '<td>' + escapeHtml(l.actor) + '</td>' +
        '<td>' + escapeHtml(l.details) + '</td>' +
        '</tr>';
    }
    tbody.innerHTML = html;
  }

  function switchTab(tabName) {
    var tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].classList.toggle('is-active', tabBtns[i].getAttribute('data-tab') === tabName);
    }
    document.getElementById('tab-operations').hidden = tabName !== 'operations';
    document.getElementById('tab-guide').hidden = tabName !== 'guide';
    document.getElementById('tab-audit').hidden = tabName !== 'audit';
  }

  function syncAuthView() {
    var loginStage = document.getElementById('admin-login-stage');
    var dashStage = document.getElementById('admin-dashboard-stage');
    if (isLoggedIn()) {
      loginStage.hidden = true;
      dashStage.hidden = false;
      renderDashboard();
    } else {
      loginStage.hidden = false;
      dashStage.hidden = true;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Login form
    var loginForm = document.getElementById('admin-login-form');
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var user = document.getElementById('login-username').value.trim();
      var pass = document.getElementById('login-password').value;
      var errEl = document.getElementById('login-error');
      if (user === DEFAULT_USER && pass === DEFAULT_PASS) {
        errEl.hidden = true;
        setLoggedIn(true);
        syncAuthView();
      } else {
        errEl.textContent = t('admin.loginError');
        errEl.hidden = false;
      }
    });

    // Global Language Switchers
    document.getElementById('admin-login-lang-select').addEventListener('change', function () {
      applyLanguage(this.value, true);
    });
    document.getElementById('admin-lang-select').addEventListener('change', function () {
      applyLanguage(this.value, true);
    });

    // Logout
    document.getElementById('btn-logout').addEventListener('click', function () {
      setLoggedIn(false);
      selectedRecordId = null;
      syncAuthView();
    });

    // Tabs
    var tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].addEventListener('click', function () {
        switchTab(this.getAttribute('data-tab'));
      });
    }

    // Filter
    document.getElementById('filter-status').addEventListener('change', renderDashboard);

    // Close detail
    document.getElementById('btn-close-detail').addEventListener('click', function () {
      selectedRecordId = null;
      document.getElementById('record-detail-section').hidden = true;
    });

    // Load Dummy Data (fetch dummy.json with fallback for file://)
    document.getElementById('btn-load-dummy').addEventListener('click', function () {
      fetch('dummy.json')
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .catch(function () {
          return FALLBACK_DUMMY;
        })
        .then(function (payload) {
          var res = window.IFM_MOCK_STORE.loadDummyData(payload, 'admin');
          if (res.ok) {
            showToast(t('admin.toastDummyLoaded', { added: res.added, updated: res.updated }));
            renderDashboard();
          } else {
            showToast(window.IFM_PORTAL_I18N.translateError(currentLang, res, 'admin.toastDummyFailed'), 'error');
          }
        });
    });

    // Clear Data
    document.getElementById('btn-clear-data').addEventListener('click', function () {
      window.IFM_MOCK_STORE.clearAll('admin');
      selectedRecordId = null;
      document.getElementById('record-detail-section').hidden = true;
      showToast(t('admin.toastCleared'));
      renderDashboard();
    });

    // Upload JSON
    var uploadInput = document.getElementById('input-upload-json');
    document.getElementById('btn-upload-json').addEventListener('click', function () {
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
          var res = window.IFM_MOCK_STORE.importJsonData(parsed, 'admin');
          if (res.ok) {
            showToast(t('common.importSuccess', { added: res.added, updated: res.updated }));
            renderDashboard();
          } else {
            showToast(window.IFM_PORTAL_I18N.translateError(currentLang, res, 'common.importInvalidFormat'), 'error');
          }
        } catch (err) {
          showToast(t('common.importCorrupt'), 'error');
        }
      };
      reader.readAsText(file);
    });

    // Download All JSON
    document.getElementById('btn-download-all-json').addEventListener('click', function () {
      var all = window.IFM_MOCK_STORE.exportAllJson();
      downloadJsonFile(all, 'ifm_mockup_backup_' + new Date().toISOString().slice(0, 10) + '.json');
    });

    // Download Single Record JSON
    document.getElementById('btn-download-single-json').addEventListener('click', function () {
      if (!selectedRecordId) return;
      var data = window.IFM_MOCK_STORE.exportRecordJson(selectedRecordId);
      if (data) {
        downloadJsonFile(data, (data.record.participant.participantId || selectedRecordId) + '_record.json');
      }
    });

    // Team Pengasas Lock Numeric Indicators
    document.getElementById('btn-lock-numeric').addEventListener('click', function () {
      if (!selectedRecordId) return;
      var ticks = {};
      var cbs = document.querySelectorAll('.tp-tick-cb');
      for (var i = 0; i < cbs.length; i++) {
        ticks[cbs[i].getAttribute('data-dim')] = cbs[i].checked ? 1 : 0;
      }
      var formula = document.getElementById('tp-formula-version').value.trim() || 'FPD-SIM-V1.0';
      var res = window.IFM_MOCK_STORE.lockNumericIndicators(selectedRecordId, ticks, formula, 'Team Pengasas (Simulasi)');
      if (res.ok) {
        showToast(t('admin.toastNumericLocked'));
        renderDashboard();
      } else {
        showToast(window.IFM_PORTAL_I18N.translateError(currentLang, res), 'error');
      }
    });

    // 11A Birth Date Reprocess
    document.getElementById('btn-reprocess-11a').addEventListener('click', function () {
      if (!selectedRecordId) return;
      var newDob = document.getElementById('c11a-dob').value;
      var ticks = {};
      var cbs = document.querySelectorAll('.c11a-tick-cb');
      for (var i = 0; i < cbs.length; i++) {
        ticks[cbs[i].getAttribute('data-dim')] = cbs[i].checked ? 1 : 0;
      }
      var res = window.IFM_MOCK_STORE.reprocessBirthDate11A(
        selectedRecordId,
        newDob,
        ticks,
        'FPD-SIM-V1.0',
        'Pembetulan Tarikh Lahir (11A)',
        'admin'
      );
      if (res.ok) {
        selectedRecordId = res.record.recordId;
        showToast(t('admin.toast11aSuccess', { id: res.record.recordId }));
        renderDashboard();
      } else {
        showToast(window.IFM_PORTAL_I18N.translateError(currentLang, res), 'error');
      }
    });

    // Route selection UI
    function updateRouteConfirmButton() {
      var chosen = document.querySelector('input[name="laf-route"]:checked');
      var checked = document.getElementById('route-confirm-cb').checked;
      document.getElementById('btn-confirm-route').disabled = !(chosen && checked);
    }

    var routeRadios = document.querySelectorAll('input[name="laf-route"]');
    for (var rr = 0; rr < routeRadios.length; rr++) {
      routeRadios[rr].addEventListener('change', function () {
        var cards = document.querySelectorAll('.route-card');
        for (var c = 0; c < cards.length; c++) {
          cards[c].classList.toggle('is-selected', cards[c].getAttribute('data-route') === this.value);
        }
        updateRouteConfirmButton();
      });
    }
    document.getElementById('route-confirm-cb').addEventListener('change', updateRouteConfirmButton);

    document.getElementById('btn-confirm-route').addEventListener('click', function () {
      if (!selectedRecordId) return;
      var chosen = document.querySelector('input[name="laf-route"]:checked');
      if (!chosen) return;
      var res = window.IFM_MOCK_STORE.confirmRoute(selectedRecordId, chosen.value, 'admin');
      if (res.ok) {
        showToast(t('admin.toastRouteConfirmed', { route: chosen.value }));
        renderDashboard();
      } else {
        showToast(window.IFM_PORTAL_I18N.translateError(currentLang, res), 'error');
      }
    });

    // SD-08 FINAL V3.4 Handlers
    function syncWorkingSd09Header() {
      if (!workingSd09) return;
      workingSd09.organisationName = document.getElementById('sd09-org').value;
      workingSd09.assessmentDate = document.getElementById('sd09-date').value;
      workingSd09.evaluatorName = document.getElementById('sd09-evaluator').value;
      workingSd09.evaluatorRole = document.getElementById('sd09-role').value;
      if (activeSd09Method && workingSd09.methodResponses[activeSd09Method]) {
        workingSd09.methodResponses[activeSd09Method].confirmed = document.getElementById('sd09-method-confirm-cb').checked;
      }
    }

    document.getElementById('sd09-lang-select').addEventListener('change', function () {
      if (selectedRecordId) renderDetailWorkspace();
    });

    var methodCbs = document.querySelectorAll('.sd09-method-cb');
    for (var mc = 0; mc < methodCbs.length; mc++) {
      methodCbs[mc].addEventListener('change', function () {
        if (!workingSd09 || workingSd09.locked) return;
        syncWorkingSd09Header();
        var checked = [];
        var allCbs = document.querySelectorAll('.sd09-method-cb');
        for (var k = 0; k < allCbs.length; k++) {
          if (allCbs[k].checked) checked.push(allCbs[k].value);
        }
        if (checked.length > 4) {
          this.checked = false;
          showToast(t('admin.toastMax2Methods'), 'error');
          return;
        }
        workingSd09.selectedMethods = checked;
        if (checked.length > 0 && checked.indexOf(activeSd09Method) === -1) {
          activeSd09Method = checked[0];
        }
        var lang = document.getElementById('sd09-lang-select').value || 'ms';
        var dict = (window.IFM_DSI_I18N[lang] || window.IFM_DSI_I18N.ms).sd09;
        renderSd09IndicatorsArea(dict);
      });
    }

    document.getElementById('sd09-method-confirm-cb').addEventListener('change', function () {
      if (!workingSd09 || !activeSd09Method) return;
      if (!workingSd09.methodResponses[activeSd09Method]) {
        workingSd09.methodResponses[activeSd09Method] = { status: 'IN_PROGRESS', answers: new Array(10).fill(null), confirmed: false };
      }
      workingSd09.methodResponses[activeSd09Method].confirmed = this.checked;
    });

    document.getElementById('sd09-terminate-agree-cb').addEventListener('change', function () {
      document.getElementById('btn-terminate-sd09').disabled = !this.checked;
    });

    document.getElementById('btn-save-sd09-draft').addEventListener('click', function () {
      if (!selectedRecordId || !workingSd09) return;
      syncWorkingSd09Header();
      var res = window.IFM_MOCK_STORE.saveSD09(selectedRecordId, workingSd09, { action: 'SAVE_DRAFT' }, 'admin');
      if (res.ok) {
        showToast(t('admin.toastSd09DraftSaved'));
        renderDashboard();
      } else {
        showToast(window.IFM_PORTAL_I18N.translateError(currentLang, res), 'error');
      }
    });

    document.getElementById('btn-complete-sd09-method').addEventListener('click', function () {
      if (!selectedRecordId || !workingSd09 || !activeSd09Method) return;
      syncWorkingSd09Header();
      var res = window.IFM_MOCK_STORE.saveSD09(
        selectedRecordId,
        workingSd09,
        { action: 'COMPLETE_METHOD', methodCode: activeSd09Method, autoLockIfComplete: false },
        'admin'
      );
      if (res.ok) {
        showToast(t('admin.toastSd09MethodDone', { method: activeSd09Method }));
        renderDashboard();
      } else {
        showToast(window.IFM_PORTAL_I18N.translateError(currentLang, res), 'error');
      }
    });

    document.getElementById('btn-terminate-sd09').addEventListener('click', function () {
      if (!selectedRecordId || !workingSd09) return;
      syncWorkingSd09Header();
      var agreed = document.getElementById('sd09-terminate-agree-cb').checked;
      var res = window.IFM_MOCK_STORE.saveSD09(
        selectedRecordId,
        workingSd09,
        { action: 'TERMINATE_ONE_METHOD', agreed: agreed },
        'admin'
      );
      if (res.ok) {
        showToast(t('admin.toastSd09Terminated'));
        renderDashboard();
      } else {
        showToast(window.IFM_PORTAL_I18N.translateError(currentLang, res), 'error');
      }
    });

    document.getElementById('btn-lock-sd09').addEventListener('click', function () {
      if (!selectedRecordId || !workingSd09) return;
      syncWorkingSd09Header();
      var res = window.IFM_MOCK_STORE.saveSD09(selectedRecordId, workingSd09, { action: 'LOCK_ALL' }, 'admin');
      if (res.ok) {
        showToast(t('admin.toastSd09Locked'));
        renderDashboard();
      } else {
        showToast(window.IFM_PORTAL_I18N.translateError(currentLang, res), 'error');
      }
    });

    // LAF & DSI Language switch & Print Isolation
    document.getElementById('laf-lang-select').addEventListener('change', function () {
      if (selectedRecordId) renderDetailWorkspace();
    });

    document.getElementById('dsi-lang-select').addEventListener('change', function () {
      if (selectedRecordId) renderDetailWorkspace();
    });

    document.getElementById('btn-print-laf').addEventListener('click', function () {
      document.body.classList.remove('print-target-dsi');
      document.body.classList.add('print-target-laf');
      window.print();
    });

    document.getElementById('btn-print-dsi').addEventListener('click', function () {
      document.body.classList.remove('print-target-laf');
      document.body.classList.add('print-target-dsi');
      window.print();
    });

    applyLanguage(currentLang, true);
    syncAuthView();
  });
})();
