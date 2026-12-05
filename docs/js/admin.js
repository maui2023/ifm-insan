(function () {
  'use strict';

  var AUTH_SESSION_KEY = 'ifm_admin_mock_auth';
  var DEFAULT_USER = 'admin';
  var DEFAULT_PASS = 'admin';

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
        sd09: { methods: [], evaluatorName: '', notes: '', locked: false, lockedAt: null },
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
        sd09: { methods: [], evaluatorName: '', notes: '', locked: false, lockedAt: null },
        lafViewedAt: null
      }
    ]
  };

  var selectedRecordId = null;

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
      return '<span class="badge badge-ready">Sedia untuk LAF</span>';
    }
    if (evalRes.status === 'PENDING_NUMERIC') {
      return '<span class="badge badge-pending">Menunggu Petunjuk Angka</span>';
    }
    if (evalRes.status === 'INCOMPLETE') {
      return '<span class="badge badge-incomplete">Respons Belum Lengkap</span>';
    }
    if (evalRes.status === 'CONDITION_C') {
      return '<span class="badge badge-danger">Keadaan C (Sekatan)</span>';
    }
    return '<span class="badge badge-danger">Ralat Pemprosesan</span>';
  }

  function formatConditionBadge(evalRes) {
    if (evalRes.condition === 'A') return '<span class="badge badge-navy">Keadaan A</span>';
    if (evalRes.condition === 'B') return '<span class="badge badge-gold">Keadaan B</span>';
    if (evalRes.condition === 'C') return '<span class="badge badge-danger">Keadaan C</span>';
    if (evalRes.condition === 'ERROR') return '<span class="badge badge-danger">Ralat</span>';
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
          ? '<span class="badge badge-ready">LOCKED</span>'
          : '<span class="badge badge-pending">Belum Kunci</span>';
        var routeLabel = (r.routeSelection && r.routeSelection.confirmed)
          ? '<span class="badge badge-navy">Laluan ' + r.routeSelection.route + '</span>'
          : '—';
        var reprocessTag = r.isReprocessed11A ? ' <span class="badge badge-gold">11A</span>' : '';

        html += '<tr>' +
          '<td><strong>' + escapeHtml(p.participantId || '-') + '</strong>' + reprocessTag + '<br><span style="font-size:0.75rem;color:var(--text-muted);">' + escapeHtml(r.recordId) + '</span></td>' +
          '<td>' + escapeHtml(p.fullName || '-') + '</td>' +
          '<td>' + formatStatusBadge(ev) + '</td>' +
          '<td>' + formatConditionBadge(ev) + '</td>' +
          '<td>' + numericLabel + '</td>' +
          '<td>' + routeLabel + '</td>' +
          '<td><button type="button" class="btn btn-primary btn-sm btn-open-record" data-record-id="' + escapeHtml(r.recordId) + '">Urus / LAF</button></td>' +
          '</tr>';
      }
      tbody.innerHTML = html || '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);">Tiada rekod sepadan dengan penapis.</td></tr>';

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
    document.getElementById('detail-subheading').textContent =
      'ID Rekod: ' + record.recordId +
      (record.parentRecordId ? ' | Pautan 11A daripada: ' + record.parentRecordId : '') +
      ' | Bahasa pilihan: ' + (record.lang || 'ms');

    // Status Banner
    var banner = document.getElementById('detail-status-banner');
    if (ev.status === 'READY') {
      banner.className = 'alert-box alert-success';
      banner.textContent = 'Status: Sedia untuk Analisis & LAF (Keadaan ' + ev.condition + '). Semua 20 respons sah dan Petunjuk Angka telah dikunci.';
    } else if (ev.status === 'PENDING_NUMERIC') {
      banner.className = 'alert-box alert-warn';
      banner.textContent = 'Status: Menunggu Petunjuk Angka. 20 respons lengkap, sila kunci Petunjuk Angka melalui Simulator Team Pengasas di bawah.';
    } else if (ev.status === 'CONDITION_C') {
      banner.className = 'alert-box alert-error';
      banner.textContent = 'KEADAAN C (SEKATAN KESELAMATAN): Kedua-dua set soalan Kecenderungan & Berstruktur menghasilkan 0 tick. Tiada LAF rasmi dan tiada laluan DSI dibenarkan.';
    } else if (ev.status === 'ERROR_STRUCTURED_ZERO') {
      banner.className = 'alert-box alert-error';
      banner.textContent = 'RALAT PEMPROSESAN: Soalan Berstruktur menghasilkan 0 tick. Analisis ditahan mengikut peraturan SD-07.';
    } else {
      banner.className = 'alert-box alert-info';
      banner.textContent = 'Status: Respons belum lengkap (Kecenderungan: ' + ev.tendency.answeredCount + '/10, Berstruktur: ' + ev.structured.answeredCount + '/10).';
    }

    // Team Pengasas Panel
    document.getElementById('tp-participant-id').textContent = p.participantId || '-';
    document.getElementById('tp-dob').textContent = p.dob || '-';
    var ni = record.numericIndicators || {};
    document.getElementById('tp-lock-status').textContent = ni.locked
      ? 'TERKUNCI (' + (ni.formulaVersion || '-') + ' @ ' + (ni.lockedAt || '-') + ')'
      : 'Belum Dikunci';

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
        if (ev.totals[d] >= 2) cat = '<span class="badge badge-ready">Fungsi Awal</span>';
        else if (ev.totals[d] === 1) cat = '<span class="badge badge-navy">Fungsi Sokongan</span>';
        else cat = '<span style="color:var(--text-muted);">Tidak dipaparkan</span>';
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
      if (record.routeSelection && record.routeSelection.confirmed) {
        routeForm.hidden = true;
        routeLockedSummary.hidden = false;
        routeLockedSummary.innerHTML =
          '<strong>Laluan Dikunci: Laluan ' + escapeHtml(record.routeSelection.route) + '</strong> ' +
          '(' + escapeHtml(record.routeSelection.confirmedAt) + '). ' +
          (record.routeSelection.route === 'A'
            ? 'Akses SD-09 hingga SD-11 ditutup bagi rekod ini.'
            : record.routeSelection.route === 'C' && !policy.lafAllowed
              ? 'LAF dikunci sehingga penilaian SD-09 dimuktamadkan.'
              : 'LAF tersedia untuk paparan dan cetakan.');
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

    // SD-09 Placeholder
    var sd09Box = document.getElementById('sd09-placeholder-box');
    if (policy.sd09Allowed) {
      sd09Box.hidden = false;
      var sd09 = record.sd09 || {};
      var methodCbs = document.querySelectorAll('.sd09-method-cb');
      for (var m = 0; m < methodCbs.length; m++) {
        methodCbs[m].checked = Array.isArray(sd09.methods) && sd09.methods.indexOf(methodCbs[m].value) !== -1;
        methodCbs[m].disabled = Boolean(sd09.locked);
      }
      var evalInput = document.getElementById('sd09-evaluator');
      var notesInput = document.getElementById('sd09-notes');
      evalInput.value = sd09.evaluatorName || '';
      notesInput.value = sd09.notes || '';
      evalInput.disabled = Boolean(sd09.locked);
      notesInput.disabled = Boolean(sd09.locked);
      document.getElementById('btn-save-sd09-draft').disabled = Boolean(sd09.locked);
      document.getElementById('btn-lock-sd09').disabled = Boolean(sd09.locked);
      var sd09Msg = document.getElementById('sd09-locked-msg');
      if (sd09.locked) {
        sd09Msg.hidden = false;
        sd09Msg.textContent = 'Penilaian SD-09 telah dimuktamadkan & dikunci pada ' + sd09.lockedAt + '. ' +
          (policy.route === 'C' ? 'Paparan LAF kini dibuka untuk perbandingan.' : '');
      } else {
        sd09Msg.hidden = true;
      }
    } else {
      sd09Box.hidden = true;
    }

    // LAF Viewer
    renderLafViewer(record, ev, policy);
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
      blockedNotice.textContent = 'DAPATAN TIDAK DAPAT DIKESAN (Keadaan C): Tiada LAF rasmi atau laluan DSI boleh dijana bagi rekod ini.';
      sheet.hidden = true;
      printBtn.disabled = true;
      return;
    }

    if (policy.needsRouteSelection) {
      blockedNotice.hidden = false;
      blockedNotice.className = 'alert-box alert-info no-print';
      blockedNotice.textContent = 'Sila pilih dan sahkan Laluan Penggunaan LAF (A, B, atau C) di bahagian atas sebelum kandungan LAF dipaparkan.';
      sheet.hidden = true;
      printBtn.disabled = true;
      return;
    }

    if (!policy.lafAllowed) {
      blockedNotice.hidden = false;
      blockedNotice.className = 'alert-box alert-warn no-print';
      blockedNotice.textContent = 'LALUAN C (PENILAIAN BEBAS): Kandungan LAF dikunci pada sistem dan tidak boleh dipaparkan atau dicetak sehingga penilaian SD-09 dimuktamadkan dan dikunci.';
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
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);">Tiada log audit direkodkan lagi.</td></tr>';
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
        errEl.textContent = 'Nama pengguna atau kata laluan salah. (Lalai mockup: admin / admin)';
        errEl.hidden = false;
      }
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
            showToast('Data dummy berjaya dimuatkan (' + res.added + ' baharu, ' + res.updated + ' dikemas kini).');
            renderDashboard();
          } else {
            showToast(res.error || 'Gagal memuatkan data dummy.', 'error');
          }
        });
    });

    // Clear Data
    document.getElementById('btn-clear-data').addEventListener('click', function () {
      window.IFM_MOCK_STORE.clearAll('admin');
      selectedRecordId = null;
      document.getElementById('record-detail-section').hidden = true;
      showToast('Semua data mockup telah dikosongkan ke keadaan bersih.');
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
            showToast('Import JSON berjaya (' + res.added + ' baharu, ' + res.updated + ' dikemas kini).');
            renderDashboard();
          } else {
            showToast(res.error || 'Format JSON tidak sah.', 'error');
          }
        } catch (err) {
          showToast('Fail JSON rosak atau tidak sah.', 'error');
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
        showToast('Petunjuk Angka berjaya dikunci (LOCK).');
        renderDashboard();
      } else {
        showToast(res.error, 'error');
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
        showToast('Rekod baharu 11A (' + res.record.recordId + ') dijana dan dipaut kepada rekod asal.');
        renderDashboard();
      } else {
        showToast(res.error, 'error');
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
        showToast('Laluan ' + chosen.value + ' disahkan dan dikunci.');
        renderDashboard();
      } else {
        showToast(res.error, 'error');
      }
    });

    // SD-09 Placeholder
    function collectSd09Data() {
      var methods = [];
      var cbs = document.querySelectorAll('.sd09-method-cb');
      for (var i = 0; i < cbs.length; i++) {
        if (cbs[i].checked) methods.push(cbs[i].value);
      }
      return {
        methods: methods,
        evaluatorName: document.getElementById('sd09-evaluator').value,
        notes: document.getElementById('sd09-notes').value
      };
    }

    document.getElementById('btn-save-sd09-draft').addEventListener('click', function () {
      if (!selectedRecordId) return;
      var res = window.IFM_MOCK_STORE.saveSD09(selectedRecordId, collectSd09Data(), false, 'admin');
      if (res.ok) {
        showToast('Draf penilaian SD-09 disimpan.');
        renderDashboard();
      } else {
        showToast(res.error, 'error');
      }
    });

    document.getElementById('btn-lock-sd09').addEventListener('click', function () {
      if (!selectedRecordId) return;
      var res = window.IFM_MOCK_STORE.saveSD09(selectedRecordId, collectSd09Data(), true, 'admin');
      if (res.ok) {
        showToast('Penilaian SD-09 dimuktamadkan & dikunci. (Laluan C kini dibuka untuk LAF)');
        renderDashboard();
      } else {
        showToast(res.error, 'error');
      }
    });

    // LAF Language switch & Print
    document.getElementById('laf-lang-select').addEventListener('change', function () {
      if (selectedRecordId) renderDetailWorkspace();
    });

    document.getElementById('btn-print-laf').addEventListener('click', function () {
      window.print();
    });

    syncAuthView();
  });
})();
