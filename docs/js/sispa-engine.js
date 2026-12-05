(function (root) {
  'use strict';

  /**
   * Fixed SISPA dimension order per IFM-SD-08 V1.1 (page 03):
   * Struktur, Interpersonal, Strategik, Pemerhatian, Adaptif.
   */
  var DIMENSIONS = ['SK', 'IK', 'SH', 'PS', 'AF'];

  /**
   * IFM-SD-05 V6.1 (page 02 of IFM-SD-07 V3.1):
   * 10 Tendency questions (1-indexed 0..9 in array).
   * Two YES answers for the same dimension = 1 tick.
   */
  var TENDENCY_MAP = [
    'SK', // Q01
    'PS', // Q02
    'IK', // Q03
    'AF', // Q04
    'SH', // Q05
    'IK', // Q06
    'SH', // Q07
    'SK', // Q08
    'AF', // Q09
    'PS'  // Q10
  ];

  /**
   * IFM-SD-06 V2.1 (page 03 of IFM-SD-07 V3.1):
   * 10 Structured Context questions (A-E).
   * 2 to 10 selections for a dimension = 1 tick; 0 or 1 = 0 tick.
   */
  var CONTEXT_MAP = [
    { A: 'PS', B: 'SH', C: 'SK', D: 'AF', E: 'IK' }, // Q01
    { A: 'IK', B: 'SK', C: 'PS', D: 'SH', E: 'AF' }, // Q02
    { A: 'AF', B: 'PS', C: 'SH', D: 'IK', E: 'SK' }, // Q03
    { A: 'SK', B: 'IK', C: 'AF', D: 'PS', E: 'SH' }, // Q04
    { A: 'SH', B: 'AF', C: 'IK', D: 'SK', E: 'PS' }, // Q05
    { A: 'SK', B: 'PS', C: 'SH', D: 'IK', E: 'AF' }, // Q06
    { A: 'AF', B: 'SH', C: 'IK', D: 'SK', E: 'PS' }, // Q07
    { A: 'IK', B: 'AF', C: 'SK', D: 'PS', E: 'SH' }, // Q08
    { A: 'PS', B: 'SK', C: 'AF', D: 'SH', E: 'IK' }, // Q09
    { A: 'SH', B: 'IK', C: 'PS', D: 'AF', E: 'SK' }  // Q10
  ];

  function createZeroMap() {
    return { SK: 0, IK: 0, SH: 0, PS: 0, AF: 0 };
  }

  function sumMapValues(map) {
    var total = 0;
    for (var i = 0; i < DIMENSIONS.length; i++) {
      total += Number(map[DIMENSIONS[i]]) || 0;
    }
    return total;
  }

  /**
   * Compute Tendency (SD-05 V6.1) ticks and raw YES counts.
   * @param {Array<string|null>} responses Length 10 array of 'YES' | 'NO' | null
   */
  function computeTendency(responses) {
    var counts = createZeroMap();
    var ticks = createZeroMap();
    var answeredCount = 0;

    if (Array.isArray(responses)) {
      for (var i = 0; i < TENDENCY_MAP.length; i++) {
        var val = responses[i];
        if (val === 'YES' || val === 'NO') {
          answeredCount++;
          if (val === 'YES') {
            counts[TENDENCY_MAP[i]]++;
          }
        }
      }
    }

    for (var d = 0; d < DIMENSIONS.length; d++) {
      var dim = DIMENSIONS[d];
      ticks[dim] = counts[dim] >= 2 ? 1 : 0;
    }

    return {
      complete: answeredCount === TENDENCY_MAP.length,
      answeredCount: answeredCount,
      counts: counts,
      ticks: ticks,
      totalTicks: sumMapValues(ticks)
    };
  }

  /**
   * Compute Structured Context (SD-06 V2.1) ticks and raw selection counts.
   * @param {Array<string|null>} responses Length 10 array of 'A'..'E' | null
   */
  function computeStructured(responses) {
    var counts = createZeroMap();
    var ticks = createZeroMap();
    var answeredCount = 0;

    if (Array.isArray(responses)) {
      for (var i = 0; i < CONTEXT_MAP.length; i++) {
        var choice = responses[i];
        if (choice && Object.prototype.hasOwnProperty.call(CONTEXT_MAP[i], choice)) {
          answeredCount++;
          var dim = CONTEXT_MAP[i][choice];
          counts[dim]++;
        }
      }
    }

    for (var d = 0; d < DIMENSIONS.length; d++) {
      var key = DIMENSIONS[d];
      ticks[key] = counts[key] >= 2 ? 1 : 0;
    }

    return {
      complete: answeredCount === CONTEXT_MAP.length,
      answeredCount: answeredCount,
      counts: counts,
      ticks: ticks,
      totalTicks: sumMapValues(ticks)
    };
  }

  /**
   * Normalize numeric indicator ticks (0 or 1 per dimension).
   */
  function normalizeNumericTicks(numericIndicators) {
    var ticks = createZeroMap();
    if (!numericIndicators || !numericIndicators.ticks) return ticks;
    for (var i = 0; i < DIMENSIONS.length; i++) {
      var dim = DIMENSIONS[i];
      ticks[dim] = numericIndicators.ticks[dim] ? 1 : 0;
    }
    return ticks;
  }

  /**
   * Evaluate a participant record according to IFM-SD-07 V3.1 (pages 05-06)
   * and IFM-SD-08 V1.1 (page 03).
   */
  function evaluateRecord(record) {
    var qRes = record && record.tendencyResponses ? record.tendencyResponses : [];
    var cRes = record && record.contextResponses ? record.contextResponses : [];

    var tendency = computeTendency(qRes);
    var structured = computeStructured(cRes);
    var numericValid = Boolean(
      record &&
      record.numericIndicators &&
      record.numericIndicators.locked === true &&
      record.numericIndicators.ticks
    );
    var numericTicks = normalizeNumericTicks(record && record.numericIndicators);

    var all20Complete = tendency.complete && structured.complete;
    var forcedLocked = Boolean(record && record.responsesLocked === true && qRes.length === 10 && cRes.length === 10);

    // 1. Responses incomplete (unless explicitly locked as an anomaly/test record)
    if (!all20Complete && !forcedLocked) {
      return {
        status: 'INCOMPLETE',
        condition: null,
        tendency: tendency,
        structured: structured,
        numericTicks: numericTicks,
        numericValid: numericValid,
        totals: createZeroMap(),
        preliminary: [],
        supporting: [],
        hidden: DIMENSIONS.slice(),
        lafEligible: false
      };
    }

    // 3. Condition C: Both sets have 0 ticks (safety control)
    if (tendency.totalTicks === 0 && structured.totalTicks === 0) {
      return {
        status: 'CONDITION_C',
        condition: 'C',
        tendency: tendency,
        structured: structured,
        numericTicks: numericTicks,
        numericValid: numericValid,
        totals: createZeroMap(),
        preliminary: [],
        supporting: [],
        hidden: DIMENSIONS.slice(),
        lafEligible: false
      };
    }

    // 2. Complete responses, but Structured has 0 ticks (impossible with 10 valid A-E answers)
    if (structured.totalTicks === 0) {
      return {
        status: 'ERROR_STRUCTURED_ZERO',
        condition: 'ERROR',
        tendency: tendency,
        structured: structured,
        numericTicks: numericTicks,
        numericValid: numericValid,
        totals: createZeroMap(),
        preliminary: [],
        supporting: [],
        hidden: DIMENSIONS.slice(),
        lafEligible: false
      };
    }

    // 4. Numeric indicators not yet locked
    if (!numericValid) {
      return {
        status: 'PENDING_NUMERIC',
        condition: null,
        tendency: tendency,
        structured: structured,
        numericTicks: numericTicks,
        numericValid: false,
        totals: createZeroMap(),
        preliminary: [],
        supporting: [],
        hidden: DIMENSIONS.slice(),
        lafEligible: false
      };
    }

    // 5. All data complete & valid -> Aggregate 3 sources
    var totals = createZeroMap();
    var preliminary = [];
    var supporting = [];
    var hidden = [];

    for (var i = 0; i < DIMENSIONS.length; i++) {
      var dim = DIMENSIONS[i];
      var sum = numericTicks[dim] + tendency.ticks[dim] + structured.ticks[dim];
      totals[dim] = sum;
      if (sum >= 2) {
        preliminary.push(dim);
      } else if (sum === 1) {
        supporting.push(dim);
      } else {
        hidden.push(dim);
      }
    }

    var condition = preliminary.length > 0 ? 'A' : 'B';

    return {
      status: 'READY',
      condition: condition,
      tendency: tendency,
      structured: structured,
      numericTicks: numericTicks,
      numericValid: true,
      totals: totals,
      preliminary: preliminary,
      supporting: supporting,
      hidden: hidden,
      lafEligible: true
    };
  }

  /**
   * Check LAF and SD-09 access rules per IFM-SD-08 V1.1 (pages 04-06).
   */
  function getAccessPolicy(record, evaluation) {
    var evalResult = evaluation || evaluateRecord(record);
    if (!evalResult.lafEligible) {
      return {
        lafEligible: false,
        needsRouteSelection: false,
        route: null,
        lafAllowed: false,
        sd09Allowed: false,
        dsiAllowed: false,
        reason: evalResult.status
      };
    }

    var route = record && record.routeSelection && record.routeSelection.confirmed
      ? record.routeSelection.route
      : null;

    if (!route) {
      return {
        lafEligible: true,
        needsRouteSelection: true,
        route: null,
        lafAllowed: false,
        sd09Allowed: false,
        dsiAllowed: false,
        reason: 'ROUTE_NOT_SELECTED'
      };
    }

    if (route === 'A') {
      return {
        lafEligible: true,
        needsRouteSelection: false,
        route: 'A',
        lafAllowed: true,
        sd09Allowed: false,
        dsiAllowed: false,
        reason: 'ROUTE_A_LAF_ONLY'
      };
    }

    if (route === 'B') {
      return {
        lafEligible: true,
        needsRouteSelection: false,
        route: 'B',
        lafAllowed: true,
        sd09Allowed: true,
        dsiAllowed: Boolean(record && record.sd09 && record.sd09.locked),
        reason: 'ROUTE_B_LAF_AND_ASSESSMENT'
      };
    }

    // Route C: Independent Assessment — LAF is strictly locked until SD-09 is finalized & locked
    var sd09Locked = Boolean(record && record.sd09 && record.sd09.locked);
    return {
      lafEligible: true,
      needsRouteSelection: false,
      route: 'C',
      lafAllowed: sd09Locked,
      sd09Allowed: true,
      dsiAllowed: sd09Locked,
      reason: sd09Locked ? 'ROUTE_C_UNLOCKED' : 'ROUTE_C_LOCKED_PENDING_SD09'
    };
  }

  var api = {
    DIMENSIONS: DIMENSIONS,
    TENDENCY_MAP: TENDENCY_MAP,
    CONTEXT_MAP: CONTEXT_MAP,
    createZeroMap: createZeroMap,
    computeTendency: computeTendency,
    computeStructured: computeStructured,
    evaluateRecord: evaluateRecord,
    getAccessPolicy: getAccessPolicy
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.IFM_SISPA = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
