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

  /**
   * IFM-SD-09 V3.1: Four standard assessment methods.
   */
  var SD09_METHODS = ['M01', 'M02', 'M03', 'M04'];

  /**
   * IFM-SD-09 V3.1: 10 indicators mapped in pairs to 5 SISPA dimensions.
   * 01 & 08 -> SK, 03 & 06 -> IK, 05 & 07 -> SH, 02 & 10 -> PS, 04 & 09 -> AF.
   */
  var SD09_INDICATOR_MAP = [
    'SK', // 01/10
    'PS', // 02/10
    'IK', // 03/10
    'AF', // 04/10
    'SH', // 05/10
    'IK', // 06/10
    'SH', // 07/10
    'SK', // 08/10
    'AF', // 09/10
    'PS'  // 10/10
  ];

  var SD09_DIM_PAIRS = {
    SK: [0, 7],
    IK: [2, 5],
    SH: [4, 6],
    PS: [1, 9],
    AF: [3, 8]
  };

  /**
   * Compute pair summary (1, 0, or 'BD') for a single SD-09 method (SD-10 V1.2 Section 06).
   * @param {Array<string|null>} answers Length 10 array of 'YES' | 'NO' | 'BD' | null
   */
  function computeSd09Method(answers) {
    var dimStatus = {};
    var answeredCount = 0;
    var hasBD = false;
    var orgTicks = 0;

    if (Array.isArray(answers)) {
      for (var i = 0; i < SD09_INDICATOR_MAP.length; i++) {
        var val = answers[i];
        if (val === 'YES' || val === 'NO' || val === 'BD') {
          answeredCount++;
        }
      }
    }

    for (var d = 0; d < DIMENSIONS.length; d++) {
      var dim = DIMENSIONS[d];
      var pair = SD09_DIM_PAIRS[dim];
      var a1 = Array.isArray(answers) ? answers[pair[0]] : null;
      var a2 = Array.isArray(answers) ? answers[pair[1]] : null;

      if (a1 === 'BD' || a2 === 'BD') {
        dimStatus[dim] = 'BD';
        hasBD = true;
      } else if (a1 === 'YES' && a2 === 'YES') {
        dimStatus[dim] = 1;
        orgTicks++;
      } else if ((a1 === 'YES' || a1 === 'NO') && (a2 === 'YES' || a2 === 'NO')) {
        dimStatus[dim] = 0;
      } else {
        dimStatus[dim] = null;
      }
    }

    return {
      complete: answeredCount === SD09_INDICATOR_MAP.length,
      answeredCount: answeredCount,
      dimStatus: dimStatus,
      hasBD: hasBD,
      orgTicks: orgTicks
    };
  }

  function classifyOneMethod(lafBit, k1) {
    if (k1 === 'BD') {
      return { category: 'INCOMPLETE_BD', limited: true };
    }
    if (lafBit === 1 && k1 === 1) return { category: 'DOMINANT', limited: false };
    if (lafBit === 1 && k1 === 0) return { category: 'UNSUPPORTED', limited: false };
    if (lafBit === 0 && k1 === 1) return { category: 'DEVELOPABLE', limited: false };
    return { category: 'NONE', limited: false };
  }

  function classifyTwoMethods(lafBit, k1, k2) {
    var hasBD = (k1 === 'BD' || k2 === 'BD');
    var orgSum = (k1 === 1 ? 1 : 0) + (k2 === 1 ? 1 : 0);

    if (lafBit === 1) {
      if (orgSum === 2) return { category: 'DOMINANT', limited: false };
      if (orgSum === 1) return { category: 'SUPPORTING', limited: hasBD };
      // orgSum === 0: either 0/0, 0/BD, BD/0, or BD/BD
      if (k1 === 'BD' && k2 === 'BD') {
        return { category: 'INCOMPLETE_BD', limited: true };
      }
      return { category: 'UNSUPPORTED', limited: hasBD };
    }

    // lafBit === 0
    if (orgSum === 2) return { category: 'SUPPORTING', limited: false };
    if (orgSum === 1) return { category: 'DEVELOPABLE', limited: hasBD };
    // orgSum === 0
    if (hasBD) {
      return { category: 'INCOMPLETE_BD', limited: true };
    }
    return { category: 'NONE', limited: false };
  }

  function classifyMultiMethods(lafBit, statuses) {
    if (statuses.length === 1) return classifyOneMethod(lafBit, statuses[0]);
    if (statuses.length === 2) return classifyTwoMethods(lafBit, statuses[0], statuses[1]);

    var hasBD = false;
    var allBD = true;
    var orgYes = 0;
    for (var i = 0; i < statuses.length; i++) {
      if (statuses[i] === 'BD') hasBD = true;
      else allBD = false;
      if (statuses[i] === 1) orgYes += 1;
    }

    if (lafBit === 1) {
      if (orgYes === statuses.length) return { category: 'DOMINANT', limited: false };
      if (orgYes >= 1) return { category: 'SUPPORTING', limited: hasBD };
      if (allBD) return { category: 'INCOMPLETE_BD', limited: true };
      return { category: 'UNSUPPORTED', limited: hasBD };
    }

    if (orgYes >= 2) return { category: 'SUPPORTING', limited: hasBD };
    if (orgYes === 1) return { category: 'DEVELOPABLE', limited: hasBD };
    if (hasBD) return { category: 'INCOMPLETE_BD', limited: true };
    return { category: 'NONE', limited: false };
  }

  /**
   * Evaluate SD-08 V3.4 / SD-09 V1.4 Comparison Analysis & DSI eligibility (1 to 4 methods).
   */
  function evaluateComparison(record, evaluation) {
    var ev = evaluation || evaluateRecord(record);
    var route = record && record.routeSelection && record.routeSelection.confirmed
      ? record.routeSelection.route
      : null;

    var baseFail = function (statusCode) {
      return {
        statusCode: statusCode,
        eligible: false,
        route: route,
        continuedMethods: [],
        excludedMethod: null,
        hasBD: false,
        anyOrgTick: false,
        dimensions: {},
        dominant: [],
        supporting: [],
        developable: [],
        unsupported: [],
        incompleteBd: []
      };
    };

    if (!ev.lafEligible || !route || route === 'A') {
      return baseFail('DSI_ACCESS_CLOSED');
    }

    var sd09 = record && record.sd09 ? record.sd09 : null;
    if (!sd09) {
      return baseFail('ASSESSMENT_INCOMPLETE');
    }

    var selected = Array.isArray(sd09.selectedMethods)
      ? sd09.selectedMethods
      : (Array.isArray(sd09.methods) ? sd09.methods : []);

    if (selected.length === 0) {
      return baseFail('ASSESSMENT_INCOMPLETE');
    }

    var methodResponses = sd09.methodResponses || {};
    var continuedMethods = [];
    var excludedMethods = [];
    var methodComputed = {};
    var anyIncomplete = false;
    var anyCompleted = false;

    for (var i = 0; i < selected.length; i++) {
      var mCode = selected[i];
      var mData = methodResponses[mCode];
      if (mData && mData.status === 'NOT_CONTINUED') {
        excludedMethods.push(mCode);
        continue;
      }
      continuedMethods.push(mCode);
      var comp = computeSd09Method(mData ? mData.answers : []);
      methodComputed[mCode] = comp;
      if (mData && mData.status === 'COMPLETED' && comp.complete) {
        anyCompleted = true;
      } else {
        anyIncomplete = true;
      }
    }

    var excludedMethod = excludedMethods.length > 0 ? excludedMethods[0] : null;

    if (continuedMethods.length === 0) {
      return baseFail('ASSESSMENT_INCOMPLETE');
    }

    // If multiple continued methods exist and >=1 complete while others incomplete -> awaiting confirmation
    if (continuedMethods.length >= 2 && anyCompleted && anyIncomplete) {
      return baseFail('AWAITING_CONFIRMATION');
    }

    if (anyIncomplete) {
      return baseFail('ASSESSMENT_INCOMPLETE');
    }

    if (!sd09.locked) {
      return baseFail('AWAITING_CONFIRMATION');
    }

    // All continued methods completed & SD-08 locked -> run comparative summary (SD-09 V1.4)!
    var lafMap = createZeroMap();
    for (var p = 0; p < ev.preliminary.length; p++) lafMap[ev.preliminary[p]] = 1;
    for (var s = 0; s < ev.supporting.length; s++) lafMap[ev.supporting[s]] = 1;

    var dimDetails = {};
    var dominant = [];
    var supporting = [];
    var developable = [];
    var unsupported = [];
    var incompleteBd = [];
    var hasBD = false;
    var anyOrgTick = false;

    for (var d = 0; d < DIMENSIONS.length; d++) {
      var dim = DIMENSIONS[d];
      var lafBit = lafMap[dim];
      var statuses = [];
      for (var c = 0; c < continuedMethods.length; c++) {
        var st = methodComputed[continuedMethods[c]].dimStatus[dim];
        statuses.push(st);
        if (st === 1) anyOrgTick = true;
        if (st === 'BD') hasBD = true;
      }

      var res = classifyMultiMethods(lafBit, statuses);

      dimDetails[dim] = {
        laf: lafBit,
        k1: statuses[0],
        k2: statuses.length >= 2 ? statuses[1] : null,
        k3: statuses.length >= 3 ? statuses[2] : null,
        k4: statuses.length >= 4 ? statuses[3] : null,
        statuses: statuses,
        category: res.category,
        limited: res.limited
      };

      if (res.category === 'DOMINANT') dominant.push(dim);
      else if (res.category === 'SUPPORTING') supporting.push(dim);
      else if (res.category === 'DEVELOPABLE') developable.push(dim);
      else if (res.category === 'UNSUPPORTED') unsupported.push(dim);
      else if (res.category === 'INCOMPLETE_BD') incompleteBd.push(dim);
    }

    if (!anyOrgTick) {
      return {
        statusCode: 'DSI_NOT_DETECTED',
        eligible: false,
        route: route,
        continuedMethods: continuedMethods,
        excludedMethod: excludedMethod,
        excludedMethods: excludedMethods,
        hasBD: hasBD,
        anyOrgTick: false,
        dimensions: dimDetails,
        dominant: [],
        supporting: [],
        developable: [],
        unsupported: unsupported,
        incompleteBd: incompleteBd
      };
    }

    return {
      statusCode: 'DSI_READY',
      eligible: true,
      route: route,
      continuedMethods: continuedMethods,
      excludedMethod: excludedMethod,
      excludedMethods: excludedMethods,
      hasBD: hasBD,
      anyOrgTick: true,
      dimensions: dimDetails,
      dominant: dominant,
      supporting: supporting,
      developable: developable,
      unsupported: unsupported,
      incompleteBd: incompleteBd
    };
  }

  var api = {
    DIMENSIONS: DIMENSIONS,
    TENDENCY_MAP: TENDENCY_MAP,
    CONTEXT_MAP: CONTEXT_MAP,
    SD09_METHODS: SD09_METHODS,
    SD09_INDICATOR_MAP: SD09_INDICATOR_MAP,
    createZeroMap: createZeroMap,
    computeTendency: computeTendency,
    computeStructured: computeStructured,
    computeSd09Method: computeSd09Method,
    evaluateRecord: evaluateRecord,
    evaluateComparison: evaluateComparison,
    getAccessPolicy: getAccessPolicy
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.IFM_SISPA = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
