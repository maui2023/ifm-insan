(function (root) {
  'use strict';

  var RECORDS_KEY = 'ifm_mock_records_v1';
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
        methods: [],
        evaluatorName: '',
        notes: '',
        locked: false,
        lockedAt: null
      },
      lafViewedAt: null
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
    if (idx === -1) return { ok: false, error: 'Rekod tidak ditemui.' };

    var record = records[idx];
    if (record.numericIndicators && record.numericIndicators.locked) {
      return { ok: false, error: 'Petunjuk Angka sudah dikunci (LOCK). Gunakan aliran 11A untuk pembetulan.' };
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
    if (idx === -1) return { ok: false, error: 'Rekod asal tidak ditemui.' };

    var orig = records[idx];
    if (!newDob || !/^\d{4}-\d{2}-\d{2}$/.test(newDob)) {
      return { ok: false, error: 'Format tarikh lahir tidak sah (YYYY-MM-DD).' };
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
    newRecord.sd09 = { methods: [], evaluatorName: '', notes: '', locked: false, lockedAt: null };
    newRecord.lafViewedAt = null;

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
      return { ok: false, error: 'Laluan tidak sah.' };
    }
    var records = getRecords();
    var idx = findRecordIndex(records, recordId);
    if (idx === -1) return { ok: false, error: 'Rekod tidak ditemui.' };

    var record = records[idx];
    if (record.routeSelection && record.routeSelection.confirmed) {
      return {
        ok: false,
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

  /**
   * Save or lock SD-09 Employer Assessment (Placeholder for PDF 09).
   */
  function saveSD09(recordId, sd09Data, lockNow, actor) {
    var records = getRecords();
    var idx = findRecordIndex(records, recordId);
    if (idx === -1) return { ok: false, error: 'Rekod tidak ditemui.' };

    var record = records[idx];
    if (record.sd09 && record.sd09.locked) {
      return { ok: false, error: 'Penilaian SD-09 sudah dimuktamadkan dan dikunci.' };
    }

    var methods = Array.isArray(sd09Data.methods) ? sd09Data.methods : [];
    if (lockNow && (methods.length < 1 || methods.length > 2)) {
      return { ok: false, error: 'Sila pilih minimum 1 dan maksimum 2 kaedah penilaian (SD-08).' };
    }

    var ts = nowIso();
    record.sd09 = {
      methods: methods,
      evaluatorName: (sd09Data.evaluatorName || '').trim(),
      notes: (sd09Data.notes || '').trim(),
      locked: Boolean(lockNow),
      lockedAt: lockNow ? ts : null
    };
    record.updatedAt = ts;

    records[idx] = record;
    saveRecords(records);
    appendAudit(
      lockNow ? 'SD09_LOCKED' : 'SD09_DRAFT_SAVED',
      record.recordId,
      record.participant.participantId,
      actor || 'admin',
      'Kaedah: ' + (methods.join(', ') || '-')
    );

    return { ok: true, record: clone(record) };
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
      return { ok: false, error: 'Format JSON tidak sah.' };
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
      return { ok: false, error: 'Struktur JSON tidak mengandungi rekod IFM yang sah.' };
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
    lockNumericIndicators: lockNumericIndicators,
    reprocessBirthDate11A: reprocessBirthDate11A,
    confirmRoute: confirmRoute,
    saveSD09: saveSD09,
    markLafViewed: markLafViewed,
    exportRecordJson: exportRecordJson,
    exportAllJson: exportAllJson,
    importJsonData: importJsonData,
    loadDummyData: loadDummyData,
    clearAll: clearAll
  };
})(typeof window !== 'undefined' ? window : globalThis);
