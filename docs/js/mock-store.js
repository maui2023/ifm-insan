(function (root) {
  'use strict';

  var RECORDS_KEY = 'ifm_mock_records_v1';
  var FPD_SUBMISSIONS_KEY = 'ifm_mock_fpd_v1';
  var AUDIT_KEY = 'ifm_mock_audit_v1';
  var SCHEMA_VERSION = '1.0-mockup';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function generateRecordId() {
    var rand = Math.floor(1000 + Math.random() * 9000);
    return 'REC-' + Date.now().toString(36).toUpperCase() + '-' + rand;
  }

  function readStorage(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return clone(fallback);
      var parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : clone(fallback);
    } catch (e) {
      return clone(fallback);
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getRecords() {
    var list = readStorage(RECORDS_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveRecords(list) {
    return writeStorage(RECORDS_KEY, Array.isArray(list) ? list : []);
  }

  function getAuditLogs() {
    var logs = readStorage(AUDIT_KEY, []);
    return Array.isArray(logs) ? logs : [];
  }

  function appendAudit(action, recordId, participantId, actor, details) {
    var logs = getAuditLogs();
    logs.unshift({
      id: 'AUD-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(100 + Math.random() * 900),
      timestamp: nowIso(),
      action: action,
      recordId: recordId || '-',
      participantId: participantId || '-',
      actor: actor || 'system',
      details: details || ''
    });
    if (logs.length > 500) {
      logs = logs.slice(0, 500);
    }
    writeStorage(AUDIT_KEY, logs);
    return logs[0];
  }

  function findRecordIndex(records, recordId) {
    for (var i = 0; i < records.length; i++) {
      if (records[i].recordId === recordId) return i;
    }
    return -1;
  }

  function getRecordById(recordId) {
    var records = getRecords();
    var idx = findRecordIndex(records, recordId);
    return idx !== -1 ? clone(records[idx]) : null;
  }

  function findLatestByParticipantId(records, participantId) {
    for (var i = 0; i < records.length; i++) {
      if (records[i].participant && records[i].participant.participantId === participantId && !records[i].isReprocessed11A) {
        return i;
      }
    }
    return -1;
  }

  /**
   * Save or update a participant's submission from the frontend flow (SD-01..SD-06).
   */
  function saveFromParticipantFlow(participant, consent, tendencyResponses, contextResponses, lang) {
    if (!participant || !participant.participantId) return null;

    var records = getRecords();
    var idx = findLatestByParticipantId(records, participant.participantId);
    var timestamp = nowIso();

    var qArr = Array.isArray(tendencyResponses) ? tendencyResponses.slice(0, 10) : [];
    var cArr = Array.isArray(contextResponses) ? contextResponses.slice(0, 10) : [];

    var qComplete = qArr.length === 10 && qArr.every(function (v) { return v === 'YES' || v === 'NO'; });
    var cComplete = cArr.length === 10 && cArr.every(function (v) { return ['A', 'B', 'C', 'D', 'E'].indexOf(v) !== -1; });
    var responsesLocked = qComplete && cComplete;

    if (idx !== -1 && records[idx].responsesLocked) {
      // Anti-overwrite: locked original responses cannot be overwritten directly (SD-07 Rule 11)
      return clone(records[idx]);
    }

    var record = idx !== -1 ? records[idx] : {
      recordId: generateRecordId(),
      schemaVersion: SCHEMA_VERSION,
      createdAt: timestamp,
      parentRecordId: null,
      isReprocessed11A: false,
      reprocessReason: null,
      participant: {},
      consent: consent || null,
      lang: lang || 'ms',
      instrumentVersions: {
        notice: '1.2',
        dataAsas: '1.2',
        tendency: '6.1',
        context: '2.1',
        panduanTeam: '3.1',
        laf: '1.1'
      },
      tendencyResponses: [],
      contextResponses: [],
      responsesLocked: false,
      responsesLockedAt: null,
      numericIndicators: {
        locked: false,
        ticks: { SK: 0, IK: 0, SH: 0, PS: 0, AF: 0 },
        formulaVersion: null,
        lockedAt: null,
        lockedBy: null
      },
      routeSelection: {
        confirmed: false,
        route: null,
        confirmedAt: null,
        confirmedBy: null
      },
      sd09: {
        instrumentVersion: '3.1',
        organisationName: '',
        evaluatorName: '',
        evaluatorRole: '',
        assessmentDate: '',
        selectedMethods: [],
        methodResponses: {},
        earlyTermination: {
          agreed: false,
          agreedAt: null,
          agreedBy: null,
          excludedMethod: null
        },
        locked: false,
        lockedAt: null,
        lockedBy: null
      },
      lafViewedAt: null,
      dsiViewedAt: null
    };

    record.participant = clone(participant);
    record.consent = consent ? clone(consent) : record.consent;
    record.lang = lang || record.lang;
    record.tendencyResponses = qArr;
    record.contextResponses = cArr;
    record.updatedAt = timestamp;

    if (responsesLocked) {
      record.responsesLocked = true;
      record.responsesLockedAt = timestamp;
    }

    if (idx !== -1) {
      records[idx] = record;
    } else {
      records.unshift(record);
    }

    saveRecords(records);
    appendAudit(
      responsesLocked ? 'PARTICIPANT_RESPONSES_LOCKED' : 'PARTICIPANT_SAVED',
      record.recordId,
      participant.participantId,
      'participant',
      responsesLocked ? '20 respons lengkap dikunci' : 'Simpanan draf / separa'
    );

    return clone(record);
  }

  /**
   * Team Pengasas simulator: lock Numeric Indicators (SK, IK, SH, PS, AF).
   */
  function lockNumericIndicators(recordId, ticks, formulaVersion, actor) {
    var records = getRecords();
    var idx = findRecordIndex(records, recordId);
    if (idx === -1) return { ok: false, errorCode: 'RECORD_NOT_FOUND', error: 'Rekod tidak ditemui.' };

    var record = records[idx];
    if (record.numericIndicators && record.numericIndicators.locked) {
      return { ok: false, errorCode: 'NUMERIC_ALREADY_LOCKED', error: 'Petunjuk Angka sudah dikunci (LOCK). Gunakan aliran 11A untuk pembetulan.' };
    }

    var ts = nowIso();
    record.numericIndicators = {
      locked: true,
      ticks: {
        SK: ticks && ticks.SK ? 1 : 0,
        IK: ticks && ticks.IK ? 1 : 0,
        SH: ticks && ticks.SH ? 1 : 0,
        PS: ticks && ticks.PS ? 1 : 0,
        AF: ticks && ticks.AF ? 1 : 0
      },
      formulaVersion: formulaVersion || 'FPD-SIM-V1.0',
      lockedAt: ts,
      lockedBy: actor || 'Team Pengasas (Simulasi)'
    };
    record.updatedAt = ts;

    records[idx] = record;
    saveRecords(records);
    appendAudit(
      'NUMERIC_INDICATORS_LOCKED',
      record.recordId,
      record.participant.participantId,
      actor || 'admin',
      'Formula: ' + record.numericIndicators.formulaVersion
    );

    return { ok: true, record: clone(record) };
  }

  /**
   * Rule 11A (SD-07 V3.1): Birth date correction creates a new linked transaction record,
   * preserving original record and original LAF untouched.
   */
  function reprocessBirthDate11A(recordId, newDob, newTicks, formulaVersion, reason, actor) {
    var records = getRecords();
    var idx = findRecordIndex(records, recordId);
    if (idx === -1) return { ok: false, errorCode: 'ORIGIN_RECORD_NOT_FOUND', error: 'Rekod asal tidak ditemui.' };

    var orig = records[idx];
    if (!newDob || !/^\d{4}-\d{2}-\d{2}$/.test(newDob)) {
      return { ok: false, errorCode: 'INVALID_DOB_FORMAT', error: 'Format tarikh lahir tidak sah (YYYY-MM-DD).' };
    }

    var ts = nowIso();
    var parts = newDob.split('-');
    var newRecord = clone(orig);
    newRecord.recordId = generateRecordId();
    newRecord.parentRecordId = orig.recordId;
    newRecord.isReprocessed11A = true;
    newRecord.reprocessReason = reason || 'Pembetulan Tarikh Lahir (11A)';
    newRecord.createdAt = ts;
    newRecord.updatedAt = ts;
    newRecord.participant.dob = newDob;
    newRecord.participant.dobParts = { year: parts[0], month: parts[1], day: parts[2] };
    newRecord.numericIndicators = {
      locked: true,
      ticks: {
        SK: newTicks && newTicks.SK ? 1 : 0,
        IK: newTicks && newTicks.IK ? 1 : 0,
        SH: newTicks && newTicks.SH ? 1 : 0,
        PS: newTicks && newTicks.PS ? 1 : 0,
        AF: newTicks && newTicks.AF ? 1 : 0
      },
      formulaVersion: formulaVersion || 'FPD-SIM-V1.0',
      lockedAt: ts,
      lockedBy: actor || 'Team Pengasas (Simulasi 11A)'
    };
    // Reset route & SD-09 & LAF view for the new linked transaction
    newRecord.routeSelection = { confirmed: false, route: null, confirmedAt: null, confirmedBy: null };
    newRecord.sd09 = {
      instrumentVersion: '3.1',
      organisationName: '',
      evaluatorName: '',
      evaluatorRole: '',
      assessmentDate: '',
      selectedMethods: [],
      methodResponses: {},
      earlyTermination: { agreed: false, agreedAt: null, agreedBy: null, excludedMethod: null },
      locked: false,
      lockedAt: null,
      lockedBy: null
    };
    newRecord.lafViewedAt = null;
    newRecord.dsiViewedAt = null;

    records.unshift(newRecord);
    saveRecords(records);
    appendAudit(
      'REPROCESS_11A_CREATED',
      newRecord.recordId,
      newRecord.participant.participantId,
      actor || 'admin',
      'Dipaut kepada ' + orig.recordId + ' | Tarikh lahir baharu: ' + newDob
    );

    return { ok: true, record: clone(newRecord) };
  }

  /**
   * Confirm & lock LAF pathway (A, B, or C) per IFM-SD-08 V1.1 page 04.
   */
  function confirmRoute(recordId, route, actor) {
    if (['A', 'B', 'C'].indexOf(route) === -1) {
      return { ok: false, errorCode: 'INVALID_ROUTE', error: 'Laluan tidak sah.' };
    }
    var records = getRecords();
    var idx = findRecordIndex(records, recordId);
    if (idx === -1) return { ok: false, errorCode: 'RECORD_NOT_FOUND', error: 'Rekod tidak ditemui.' };

    var record = records[idx];
    if (record.routeSelection && record.routeSelection.confirmed) {
      return {
        ok: false,
        errorCode: 'ROUTE_ALREADY_LOCKED',
        errorVars: { route: record.routeSelection.route },
        error: 'Pilihan laluan sudah dikunci (' + record.routeSelection.route + ') dan tidak boleh ditukar bagi rekod asal.'
      };
    }

    var ts = nowIso();
    record.routeSelection = {
      confirmed: true,
      route: route,
      confirmedAt: ts,
      confirmedBy: actor || 'admin'
    };
    record.updatedAt = ts;

    records[idx] = record;
    saveRecords(records);
    appendAudit(
      'ROUTE_CONFIRMED_' + route,
      record.recordId,
      record.participant.participantId,
      actor || 'admin',
      'Laluan ' + route + ' disahkan dan dikunci'
    );

    return { ok: true, record: clone(record) };
  }

  function normalizeSd09(raw) {
    var s = raw && typeof raw === 'object' ? clone(raw) : {};
    var selected = Array.isArray(s.selectedMethods)
      ? s.selectedMethods
      : (Array.isArray(s.methods) ? s.methods : []);
    return {
      instrumentVersion: s.instrumentVersion || 'SD-08 V3.4',
      organisationName: (s.organisationName || '').trim(),
      evaluatorName: (s.evaluatorName || '').trim(),
      evaluatorRole: (s.evaluatorRole || '').trim(),
      assessmentDate: (s.assessmentDate || '').trim(),
      selectedMethods: selected.filter(function (m) {
        return ['M01', 'M02', 'M03', 'M04'].indexOf(m) !== -1;
      }).slice(0, 4),
      methodResponses: s.methodResponses && typeof s.methodResponses === 'object' ? s.methodResponses : {},
      earlyTermination: s.earlyTermination && typeof s.earlyTermination === 'object' ? s.earlyTermination : {
        agreed: false,
        agreedAt: null,
        agreedBy: null,
        excludedMethod: null,
        excludedMethods: []
      },
      locked: Boolean(s.locked),
      lockedAt: s.lockedAt || null,
      lockedBy: s.lockedBy || null
    };
  }

  /**
   * Build de-identified Team IFM -> Team FPD payload for SD-08 V3.4 / SD-09 V1.4.
   * Excludes participant PII and assessor identity.
   */
  function buildTeamFpdSd08Payload(record) {
    if (!record || !record.sd09 || !record.sd09.locked) return null;
    var s = record.sd09;
    var route = record.routeSelection && record.routeSelection.route ? record.routeSelection.route : null;
    var selected = Array.isArray(s.selectedMethods) ? s.selectedMethods : [];
    var methods = [];
    var excluded = [];
    var methodLabels = {
      M01: 'Temu Duga',
      M02: 'Semakan Rekod & Pengalaman',
      M03: 'Simulasi Tugasan',
      M04: 'Pemerhatian Lapangan'
    };

    for (var i = 0; i < selected.length; i++) {
      var code = selected[i];
      var mr = s.methodResponses && s.methodResponses[code] ? s.methodResponses[code] : null;
      if (!mr || mr.status === 'NOT_CONTINUED') {
        excluded.push(code);
        continue;
      }
      var ans = Array.isArray(mr.answers) ? mr.answers : [];
      var yesList = [];
      var bdList = [];
      for (var q = 0; q < ans.length; q++) {
        if (ans[q] === 'YES') yesList.push(q + 1);
        else if (ans[q] === 'BD') bdList.push(q + 1);
      }
      methods.push({
        code: code,
        label: methodLabels[code] || code,
        yesIndicators: yesList,
        bdIndicators: bdList
      });
    }

    return {
      participantId: record.participant && record.participant.participantId ? record.participant.participantId : '-',
      lafSessionId: (record.consent && record.consent.sessionId) || record.recordId || '-',
      assessmentId: record.recordId || '-',
      instrumentVersion: 'SD-08 V3.4',
      exchangeSpecVersion: 'SD-09 V1.4',
      route: route,
      continuedMethods: methods.map(function (m) { return m.code; }),
      excludedMethods: excluded,
      methods: methods,
      status: 'LOCKED_SUBMITTED',
      lockedAt: s.lockedAt || null
    };
  }

  function formatTeamFpdSd08Preview(record) {
    var p = buildTeamFpdSd08Payload(record);
    if (!p) return '';
    var lines = [
      'ID: ' + p.participantId + ' | Sesi LAF: ' + p.lafSessionId + ' | Penilaian: ' + p.assessmentId + ' | ' + p.instrumentVersion + ' | Laluan ' + (p.route || '-')
    ];
    for (var i = 0; i < p.methods.length; i++) {
      var m = p.methods[i];
      var yesStr = m.yesIndicators.length > 0 ? m.yesIndicators.join(', ') : 'Tiada';
      var bdStr = m.bdIndicators.length > 0 ? m.bdIndicators.join(', ') : 'Tiada';
      lines.push(m.code + ' \u2014 ' + m.label + ': YA ' + yesStr + ' | BD ' + bdStr);
    }
    if (p.excludedMethods.length > 0) {
      lines.push('Kaedah yang tidak diteruskan: dikecualikan (' + p.excludedMethods.join(', ') + ').');
    }
    return lines.join('\n');
  }

  /**
   * Save, complete method, terminate 2nd method, or lock SD-09 Employer Assessment (IFM-SD-09 V3.1).
   */
  function saveSD09(recordId, sd09Data, optionsOrLock, actor) {
    var records = getRecords();
    var idx = findRecordIndex(records, recordId);
    if (idx === -1) return { ok: false, errorCode: 'RECORD_NOT_FOUND', error: 'Rekod tidak ditemui.' };

    var record = records[idx];
    if (record.sd09 && record.sd09.locked) {
      return { ok: false, errorCode: 'SD09_ALREADY_LOCKED', error: 'Penilaian SD-09 sudah dimuktamadkan dan dikunci.' };
    }

    var opts = typeof optionsOrLock === 'object' && optionsOrLock !== null
      ? optionsOrLock
      : { action: optionsOrLock ? 'LOCK_ALL' : 'SAVE_DRAFT' };
    var action = opts.action || 'SAVE_DRAFT';
    var ts = nowIso();
    var nextSd09 = normalizeSd09(sd09Data);

    if (action !== 'SAVE_DRAFT') {
      if (!nextSd09.evaluatorName || !nextSd09.evaluatorRole || !nextSd09.assessmentDate) {
        return { ok: false, errorCode: 'SD09_HEADER_REQUIRED', error: 'Nama Penilai, Jawatan / Peranan Penilai, dan Tarikh Penilaian wajib diisi.' };
      }
      if (nextSd09.selectedMethods.length < 1 || nextSd09.selectedMethods.length > 4) {
        return { ok: false, errorCode: 'SD09_METHODS_COUNT', error: 'Sila pilih minimum 1 dan maksimum 4 kaedah penilaian (SD-08 V3.4).' };
      }
    }

    if (action === 'COMPLETE_METHOD') {
      var mCode = opts.methodCode;
      if (!mCode || nextSd09.selectedMethods.indexOf(mCode) === -1) {
        return { ok: false, errorCode: 'SD09_INVALID_METHOD', error: 'Kaedah penilaian tidak sah.' };
      }
      var mObj = nextSd09.methodResponses[mCode] || {};
      var ans = Array.isArray(mObj.answers) ? mObj.answers : [];
      var allAnswered = ans.length === 10 && ans.every(function (v) {
        return v === 'YES' || v === 'NO' || v === 'BD';
      });
      if (!allAnswered) {
        return { ok: false, errorCode: 'SD09_ALL_10_REQUIRED', error: 'Semua 10 indikator wajib dijawab sebelum melengkapkan kaedah ini.' };
      }
      if (!mObj.confirmed) {
        return { ok: false, errorCode: 'SD09_CONFIRM_REQUIRED', error: 'Sila tandakan pengesahan penilai bagi kaedah ini.' };
      }
      nextSd09.methodResponses[mCode] = {
        status: 'COMPLETED',
        answers: ans.slice(0, 10),
        confirmed: true,
        completedAt: ts
      };

      // Auto-lock if only 1 method was selected, or if all selected methods are now COMPLETED
      var allDone = nextSd09.selectedMethods.every(function (c) {
        return nextSd09.methodResponses[c] && nextSd09.methodResponses[c].status === 'COMPLETED';
      });
      if (allDone && opts.autoLockIfComplete) {
        nextSd09.locked = true;
        nextSd09.lockedAt = ts;
        nextSd09.lockedBy = actor || 'admin';
      }
    } else if (action === 'TERMINATE_ONE_METHOD') {
      if (nextSd09.selectedMethods.length < 2) {
        return { ok: false, errorCode: 'SD09_TERM_ONLY_2', error: 'Penamatan awal hanya terpakai apabila sekurang-kurangnya 2 kaedah dipilih.' };
      }
      var completedCodes = nextSd09.selectedMethods.filter(function (c) {
        return nextSd09.methodResponses[c] && nextSd09.methodResponses[c].status === 'COMPLETED';
      });
      if (completedCodes.length < 1 || completedCodes.length >= nextSd09.selectedMethods.length) {
        return { ok: false, errorCode: 'SD09_TERM_NEED_1_DONE', error: 'Sila lengkapkan sekurang-kurangnya 1 kaedah sebelum menamatkan kaedah yang belum lengkap.' };
      }
      if (!opts.agreed) {
        return { ok: false, errorCode: 'SD09_TERM_CONSENT_REQUIRED', error: 'Persetujuan eksplisit penamatan mesti ditanda (SD-08 V3.4 Seksyen C).' };
      }
      var excludedList = nextSd09.selectedMethods.filter(function (c) { return completedCodes.indexOf(c) === -1; });
      for (var ex = 0; ex < excludedList.length; ex++) {
        nextSd09.methodResponses[excludedList[ex]] = {
          status: 'NOT_CONTINUED',
          answers: [],
          confirmed: false,
          completedAt: null
        };
      }
      nextSd09.earlyTermination = {
        agreed: true,
        agreedAt: ts,
        agreedBy: actor || 'admin',
        excludedMethod: excludedList[0] || null,
        excludedMethods: excludedList
      };
      nextSd09.locked = true;
      nextSd09.lockedAt = ts;
      nextSd09.lockedBy = actor || 'admin';
    } else if (action === 'LOCK_ALL') {
      var continued = nextSd09.selectedMethods.filter(function (c) {
        var r = nextSd09.methodResponses[c];
        return !r || r.status !== 'NOT_CONTINUED';
      });
      if (continued.length < 1) {
        return { ok: false, errorCode: 'SD09_NEED_1_COMPLETED', error: 'Sekurang-kurangnya satu kaedah mesti dilengkapkan.' };
      }
      for (var i = 0; i < continued.length; i++) {
        var cCode = continued[i];
        var rObj = nextSd09.methodResponses[cCode];
        var ansArr = rObj && Array.isArray(rObj.answers) ? rObj.answers : [];
        var valid = ansArr.length === 10 && ansArr.every(function (v) {
          return v === 'YES' || v === 'NO' || v === 'BD';
        });
        if (!valid || !rObj.confirmed) {
          return { ok: false, errorCode: 'SD09_METHOD_NOT_READY', errorVars: { method: cCode }, error: 'Kaedah ' + cCode + ' belum lengkap atau belum disahkan.' };
        }
        rObj.status = 'COMPLETED';
        if (!rObj.completedAt) rObj.completedAt = ts;
      }
      nextSd09.locked = true;
      nextSd09.lockedAt = ts;
      nextSd09.lockedBy = actor || 'admin';
    }

    record.sd09 = nextSd09;
    record.updatedAt = ts;

    records[idx] = record;
    saveRecords(records);
    appendAudit(
      nextSd09.locked ? 'SD09_LOCKED' : (action === 'COMPLETE_METHOD' ? 'SD09_METHOD_COMPLETED' : 'SD09_DRAFT_SAVED'),
      record.recordId,
      record.participant.participantId,
      actor || 'admin',
      'Kaedah: ' + (nextSd09.selectedMethods.join(', ') || '-') +
        (nextSd09.earlyTermination && nextSd09.earlyTermination.agreed ? ' | Penamatan 1 kaedah: ' + nextSd09.earlyTermination.excludedMethod + ' tidak diteruskan' : '')
    );

    return { ok: true, record: clone(record) };
  }

  function markDsiViewed(recordId, actor) {
    var records = getRecords();
    var idx = findRecordIndex(records, recordId);
    if (idx === -1) return null;

    var record = records[idx];
    if (!record.dsiViewedAt) {
      record.dsiViewedAt = nowIso();
      records[idx] = record;
      saveRecords(records);
    }
    appendAudit(
      'DSI_ACCESSED',
      record.recordId,
      record.participant.participantId,
      actor || 'admin',
      'Paparan / cetakan DSI (SD-11) dibuka'
    );
    return clone(record);
  }

  /**
   * Read-only anonymized projection for /majikan portal.
   * Strictly strips all participant PII, numericIndicators, tendency/context responses, and LAF.
   */
  function getAnonymizedRecordsForEmployer() {
    if (!root.IFM_SISPA || typeof root.IFM_SISPA.evaluateComparison !== 'function') {
      return [];
    }
    var records = getRecords();
    var out = [];
    var counter = 1;
    for (var i = 0; i < records.length; i++) {
      var rec = records[i];
      if (!rec.sd09 || !rec.sd09.locked) continue;
      var ev = root.IFM_SISPA.evaluateRecord(rec);
      if (!ev.lafEligible) continue;
      var route = rec.routeSelection && rec.routeSelection.confirmed ? rec.routeSelection.route : null;
      if (route !== 'B' && route !== 'C') continue;

      var dsi = root.IFM_SISPA.evaluateComparison(rec, ev);
      var cleanMethods = {};
      var selected = Array.isArray(rec.sd09.selectedMethods) ? rec.sd09.selectedMethods : [];
      var srcResp = rec.sd09.methodResponses || {};
      for (var m = 0; m < selected.length; m++) {
        var code = selected[m];
        var mr = srcResp[code] || {};
        cleanMethods[code] = {
          status: mr.status || 'IN_PROGRESS',
          answers: Array.isArray(mr.answers) ? mr.answers.slice(0, 10) : [],
          completedAt: mr.completedAt || null
        };
      }

      out.push({
        anonCode: 'PENILAIAN-' + String(counter).padStart(3, '0'),
        route: route,
        sd09: {
          instrumentVersion: rec.sd09.instrumentVersion || '3.1',
          organisationName: rec.sd09.organisationName || '',
          assessmentDate: rec.sd09.assessmentDate || '',
          selectedMethods: selected.slice(),
          methodResponses: cleanMethods,
          earlyTermination: rec.sd09.earlyTermination ? {
            agreed: Boolean(rec.sd09.earlyTermination.agreed),
            excludedMethod: rec.sd09.earlyTermination.excludedMethod || null
          } : { agreed: false, excludedMethod: null },
          locked: true,
          lockedAt: rec.sd09.lockedAt || null
        },
        dsiSummary: {
          statusCode: dsi.statusCode,
          eligible: dsi.eligible,
          continuedMethods: dsi.continuedMethods.slice(),
          excludedMethod: dsi.excludedMethod,
          hasBD: dsi.hasBD,
          dominant: dsi.dominant.slice(),
          supporting: dsi.supporting.slice(),
          developable: dsi.developable.slice()
        }
      });
      counter++;
    }
    return out;
  }

  function markLafViewed(recordId, actor) {
    var records = getRecords();
    var idx = findRecordIndex(records, recordId);
    if (idx === -1) return null;

    var record = records[idx];
    if (!record.lafViewedAt) {
      record.lafViewedAt = nowIso();
      records[idx] = record;
      saveRecords(records);
    }
    appendAudit(
      'LAF_ACCESSED',
      record.recordId,
      record.participant.participantId,
      actor || 'admin',
      'Paparan / cetakan LAF dibuka'
    );
    return clone(record);
  }

  function exportRecordJson(recordId) {
    var rec = getRecordById(recordId);
    if (!rec) return null;
    return {
      ifmMockupExportVersion: SCHEMA_VERSION,
      exportType: 'single_record',
      exportedAt: nowIso(),
      record: rec
    };
  }

  function exportAllJson() {
    return {
      ifmMockupExportVersion: SCHEMA_VERSION,
      exportType: 'full_backup',
      exportedAt: nowIso(),
      records: getRecords(),
      auditLogs: getAuditLogs()
    };
  }

  function importJsonData(payload, actor) {
    if (!payload || typeof payload !== 'object') {
      return { ok: false, errorCode: 'JSON_INVALID_FORMAT', error: 'Format JSON tidak sah.' };
    }

    var records = getRecords();
    var existingIds = {};
    for (var i = 0; i < records.length; i++) {
      existingIds[records[i].recordId] = i;
    }

    var incoming = [];
    if (payload.exportType === 'single_record' && payload.record) {
      incoming = [payload.record];
    } else if (Array.isArray(payload.records)) {
      incoming = payload.records;
    } else if (payload.recordId && payload.participant) {
      incoming = [payload];
    } else {
      return { ok: false, errorCode: 'JSON_NO_VALID_RECORDS', error: 'Struktur JSON tidak mengandungi rekod IFM yang sah.' };
    }

    var added = 0;
    var updated = 0;

    for (var j = 0; j < incoming.length; j++) {
      var item = incoming[j];
      if (!item || !item.recordId || !item.participant || !item.participant.participantId) continue;

      if (Object.prototype.hasOwnProperty.call(existingIds, item.recordId)) {
        records[existingIds[item.recordId]] = clone(item);
        updated++;
      } else {
        records.unshift(clone(item));
        existingIds[item.recordId] = 0;
        added++;
      }
    }

    saveRecords(records);

    if (Array.isArray(payload.auditLogs) && payload.auditLogs.length > 0) {
      var currentLogs = getAuditLogs();
      var seenLogIds = {};
      for (var k = 0; k < currentLogs.length; k++) seenLogIds[currentLogs[k].id] = true;
      for (var m = 0; m < payload.auditLogs.length; m++) {
        if (payload.auditLogs[m] && !seenLogIds[payload.auditLogs[m].id]) {
          currentLogs.push(payload.auditLogs[m]);
        }
      }
      currentLogs.sort(function (a, b) { return (b.timestamp || '').localeCompare(a.timestamp || ''); });
      writeStorage(AUDIT_KEY, currentLogs.slice(0, 500));
    }

    appendAudit(
      'JSON_IMPORTED',
      '-',
      '-',
      actor || 'admin',
      'Import selesai: ' + added + ' baharu, ' + updated + ' dikemas kini'
    );

    return { ok: true, added: added, updated: updated };
  }

  function loadDummyData(dummyPayload, actor) {
    var result = importJsonData(dummyPayload, actor || 'admin');
    if (result.ok) {
      appendAudit('DUMMY_DATA_LOADED', '-', '-', actor || 'admin', 'Data sampel dummy dimuatkan');
    }
    return result;
  }

  function saveFpdSubmission(submission) {
    if (!submission || !submission.teamFpdPayload || !submission.teamFpdPayload.participantId) {
      return null;
    }
    var list = readStorage(FPD_SUBMISSIONS_KEY, []);
    if (!Array.isArray(list)) list = [];

    for (var i = 0; i < list.length; i++) {
      if (
        list[i] &&
        list[i].teamFpdPayload &&
        list[i].teamFpdPayload.participantId === submission.teamFpdPayload.participantId &&
        list[i].teamFpdPayload.sessionId === submission.teamFpdPayload.sessionId
      ) {
        // Anti-overwrite: locked FPD submission cannot be overwritten directly
        return clone(list[i]);
      }
    }

    var recordId = generateRecordId();
    var entry = clone(submission);
    entry.recordId = recordId;
    entry.savedAt = nowIso();

    list.unshift(entry);
    writeStorage(FPD_SUBMISSIONS_KEY, list);
    appendAudit(
      'FPD_RESPONSES_LOCKED',
      recordId,
      submission.teamFpdPayload.participantId,
      'participant',
      'SD-05 V1.1 / SD-06 V4.2 | Sesi ' + submission.teamFpdPayload.sessionId
    );
    return clone(entry);
  }

  function clearAll(actor) {
    writeStorage(RECORDS_KEY, []);
    writeStorage(AUDIT_KEY, []);
    appendAudit('STORE_CLEARED', '-', '-', actor || 'admin', 'Semua data mockup dikosongkan');
    return true;
  }

  root.IFM_MOCK_STORE = {
    SCHEMA_VERSION: SCHEMA_VERSION,
    getRecords: getRecords,
    getRecordById: getRecordById,
    getAuditLogs: getAuditLogs,
    saveFromParticipantFlow: saveFromParticipantFlow,
    saveFpdSubmission: saveFpdSubmission,
    buildTeamFpdSd08Payload: buildTeamFpdSd08Payload,
    formatTeamFpdSd08Preview: formatTeamFpdSd08Preview,
    lockNumericIndicators: lockNumericIndicators,
    reprocessBirthDate11A: reprocessBirthDate11A,
    confirmRoute: confirmRoute,
    saveSD09: saveSD09,
    markLafViewed: markLafViewed,
    markDsiViewed: markDsiViewed,
    getAnonymizedRecordsForEmployer: getAnonymizedRecordsForEmployer,
    exportRecordJson: exportRecordJson,
    exportAllJson: exportAllJson,
    importJsonData: importJsonData,
    loadDummyData: loadDummyData,
    clearAll: clearAll
  };
})(typeof window !== 'undefined' ? window : globalThis);
