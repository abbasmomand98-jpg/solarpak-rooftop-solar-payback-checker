// SolarPak pure logic — no DOM, unit-testable in Node.
// Rates are dated (see data.js). Generation is a labelled
// design assumption: 4.2 units/kW/day average, winter 3.4,
// summer 5.0. Persona and sample quote are sample data.
const SolarPakLogic = (() => {
  function rs(n) { return "Rs " + Math.round(Number(n)).toLocaleString("en-US"); }
  function rs2(n) {
    return "Rs " + Number(n).toLocaleString("en-US",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function num(v) { return Math.max(0, Number(v) || 0); }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function round2(n) { return Math.round(n * 100) / 100; }
  function round1(n) { return Math.round(n * 10) / 10; }
  function round0(n) { return Math.round(n); }

  const EXPORT_RATE = 8.13;      // new connections, 2026 figure
  const OLD_EXPORT_RATE = 25.32; // pre-9 Feb 2026 agreements only
  const SEASONS = { winter: 3.4, average: 4.2, summer: 5.0 };

  function seasonFactor(season) {
    return SEASONS[season] || SEASONS.average;
  }
  // Units per month for a system size. Canonical: 5kW at
  // 4.2/day = 630; winter 3.4 = 510; summer 5.0 = 750.
  function generation(kw, season) {
    return round0(num(kw) * seasonFactor(season) * 30);
  }

  // Checker: system kW + quote + self-use % + import rate.
  // Canonical sample: 5kW, Rs 650,000 quote, 60% self-use,
  // import Rs 46, export Rs 8.13. Generation 630 units,
  // self 378, export 252. Monthly value = 378x46 + 252x8.13
  // = Rs 17,388 + Rs 2,048.76 = Rs 19,436.76 (Rs 19,437).
  // Payback = 650,000 / 19,436.76 = 33.4 months (2.8 years).
  // At the OLD export rate the same system claims
  // Rs 23,768.64/month (Rs 23,769), payback 27.3 months —
  // overstating monthly value by Rs 4,332 for a new
  // connection. Rounding: money shown to whole rupees,
  // payback to 0.1 month, computed from exact values.
  function checker(input) {
    const kw = num(input.kw);
    const quote = num(input.quoteRs);
    const selfUsePct = clamp(num(input.selfUsePct), 0, 100);
    const importRate = num(input.importRate);
    const exportRate = input.exportRate == null
      ? EXPORT_RATE : num(input.exportRate);
    const gen = generation(kw, input.season);
    const selfUnits = round0(gen * selfUsePct / 100);
    const exportUnits = gen - selfUnits;
    const selfValue = round2(selfUnits * importRate);
    const exportValue = round2(exportUnits * exportRate);
    const monthlyExact = round2(selfValue + exportValue);
    const oldExportValue = round2(exportUnits * OLD_EXPORT_RATE);
    const oldMonthlyExact = round2(selfValue + oldExportValue);
    function payback(monthly) {
      return monthly > 0 && quote > 0 ? round1(quote / monthly) : 0;
    }
    const paybackMonths = payback(monthlyExact);
    return {
      kw, quote, selfUsePct, importRate, exportRate,
      generation: gen, selfUnits, exportUnits,
      selfValue, exportValue,
      monthlyExact, monthlyValue: round0(monthlyExact),
      paybackMonths,
      paybackYears: round1(paybackMonths / 12),
      quotePerKw: kw > 0 ? round0(quote / kw) : 0,
      oldExportRate: OLD_EXPORT_RATE, oldExportValue,
      oldMonthlyExact, oldMonthlyValue: round0(oldMonthlyExact),
      oldPaybackMonths: payback(oldMonthlyExact),
      overstateMonthly: round0(oldMonthlyExact - monthlyExact),
      verdict: quote <= 0 || kw <= 0
        ? "ENTER THE QUOTE AND SYSTEM SIZE FIRST"
        : selfUsePct < 40
          ? "EXPORT-HEAVY — MOST UNITS EARN ONLY RS 8.13"
          : selfUsePct >= 80
            ? "SELF-USE STRONG — EVERY UNIT SAVES THE IMPORT RATE"
            : "BALANCED — SELF-USE CARRIES THE PAYBACK"
    };
  }

  // Self-use scenarios for the same system/quote.
  // Canonical: 30% = Rs 12,279.33/month, 52.9 months;
  // 60% = Rs 19,436.76, 33.4 months; 100% = Rs 28,980,
  // 22.4 months.
  function scenarios(input) {
    return [30, 60, 100].map(function (pct) {
      const r = checker(Object.assign({}, input, { selfUsePct: pct }));
      return { selfUsePct: pct, monthlyExact: r.monthlyExact,
        monthlyValue: r.monthlyValue,
        paybackMonths: r.paybackMonths };
    });
  }

  // Planner: size the system to daytime use, not export.
  // Recommended kW = monthly units x daytime share /
  // units-per-kW-month (126 at 4.2/day), rounded UP to
  // the nearest 0.5kW, minimum 1kW.
  // Examples (average): 300u/50% -> 1.19 -> 1.5kW;
  // Rashid 600u/60% -> 2.86 -> 3kW; shop 1,200u/80%
  // -> 7.62 -> 8kW.
  function planner(input) {
    const monthlyUnits = num(input.monthlyUnits);
    const daytimeShare = clamp(num(input.daytimeShare), 0, 100);
    const season = SEASONS[input.season] ? input.season : "average";
    const factor = seasonFactor(season);
    const unitsPerKwMonth = round0(factor * 30);
    const daytimeUnits = round0(monthlyUnits * daytimeShare / 100);
    const exactKw = unitsPerKwMonth > 0
      ? daytimeUnits / unitsPerKwMonth : 0;
    const recommendedKw = Math.max(1, Math.ceil(exactKw * 2) / 2);
    return {
      monthlyUnits, daytimeShare, season, factor,
      unitsPerKwMonth, daytimeUnits,
      exactKw: round2(exactKw), recommendedKw,
      generationAtRecommended: generation(recommendedKw, season),
      generation5kw: generation(5, season)
    };
  }

  // Panel-only price check. Canonical: 9 x 585W = 5,265W
  // at Rs 42/W = Rs 221,130.
  function panelCheck(panels, wattsEach, ratePerWatt) {
    const totalWatts = round0(num(panels) * num(wattsEach));
    return { panels: num(panels), wattsEach: num(wattsEach),
      ratePerWatt: num(ratePerWatt), totalWatts,
      totalRs: round0(totalWatts * num(ratePerWatt)) };
  }

  function scoreQuiz(quiz, answers) {
    let score = 0; const detail = quiz.map((item, i) => {
      const ok = answers[i] === item.a; if (ok) score++;
      return { ok, why: item.why };
    });
    return { score, total: quiz.length, detail };
  }
  function progress(done, totalItems) {
    return { done, total: totalItems,
      pct: totalItems ? Math.round(done / totalItems * 100) : 0 };
  }
  return { rs, rs2, checker, scenarios, planner, panelCheck,
           generation, seasonFactor, scoreQuiz, progress,
           EXPORT_RATE, OLD_EXPORT_RATE, SEASONS };
})();
if (typeof module !== "undefined") module.exports = SolarPakLogic;
