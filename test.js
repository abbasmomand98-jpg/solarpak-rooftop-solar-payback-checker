// SolarPak unit tests — node test.js
const D = require("./data.js");
const L = require("./logic.js");
let n = 0;
function eq(actual, expected, msg) {
  n++;
  if (actual !== expected) {
    console.error("FAIL:", msg, "expected", expected, "got", actual);
    process.exit(1);
  }
}
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }

// Canonical data
eq(D.today, "2026-12-29", "today pinned");
eq(D.persona.name, "Rashid Mehmood", "persona");
eq(D.persona.age, 48, "persona age");
eq(D.persona.monthlyUnits, 600, "persona units");
eq(D.persona.quoteRs, 650000, "sample quote");
eq(D.canonical.exportRate, 8.13, "export rate");
eq(D.canonical.oldExportRate, 25.32, "old export rate");
eq(D.traps.length, 8, "8 traps");
eq(D.quiz.length, 8, "8 quiz");
eq(D.checklist.length, 7, "7 checklist");
ok(D.rates.every(r => r.date && r.note), "every rate dated");
ok(D.facts.some(f => f.includes("9 Feb 2026")), "net billing date in facts");
ok(D.facts.some(f => f.includes("80%")), "transformer cap in facts");
ok(D.facts.some(f => f.includes("single-phase")), "single-phase in facts");

// Generation assumptions
eq(L.generation(5, "average"), 630, "5kW average 630");
eq(L.generation(5, "winter"), 510, "5kW winter 510");
eq(L.generation(5, "summer"), 750, "5kW summer 750");
eq(L.generation(1, "average"), 126, "1kW-month 126");
eq(L.generation(5, "bogus"), 630, "unknown season defaults average");
eq(L.generation(0, "average"), 0, "zero kW");

// Checker canonical sample: 5kW, Rs 650,000, 60%, Rs 46
const c = L.checker({ kw: 5, quoteRs: 650000, selfUsePct: 60, importRate: 46 });
eq(c.generation, 630, "generation 630");
eq(c.selfUnits, 378, "self 378");
eq(c.exportUnits, 252, "export 252");
eq(c.selfValue, 17388, "self value Rs 17,388");
eq(c.exportValue, 2048.76, "export value Rs 2,048.76");
eq(c.monthlyExact, 19436.76, "monthly exact");
eq(c.monthlyValue, 19437, "monthly Rs 19,437");
eq(c.paybackMonths, 33.4, "payback 33.4 months");
eq(c.paybackYears, 2.8, "payback 2.8 years");
eq(c.quotePerKw, 130000, "Rs 130,000/kW");
eq(c.oldExportValue, 6380.64, "old export value");
eq(c.oldMonthlyExact, 23768.64, "old monthly exact");
eq(c.oldMonthlyValue, 23769, "old monthly Rs 23,769");
eq(c.oldPaybackMonths, 27.3, "old payback 27.3");
eq(c.overstateMonthly, 4332, "overstates Rs 4,332");
ok(c.verdict.includes("BALANCED"), "balanced verdict");

// Self-use scenarios
const s = L.scenarios({ kw: 5, quoteRs: 650000, importRate: 46 });
eq(s.length, 3, "3 scenarios");
eq(s[0].monthlyExact, 12279.33, "30% monthly exact");
eq(s[0].monthlyValue, 12279, "30% Rs 12,279");
eq(s[0].paybackMonths, 52.9, "30% payback 52.9");
eq(s[1].monthlyValue, 19437, "60% Rs 19,437");
eq(s[1].paybackMonths, 33.4, "60% payback 33.4");
eq(s[2].monthlyExact, 28980, "100% monthly exact");
eq(s[2].paybackMonths, 22.4, "100% payback 22.4");
// 30% split detail: 189 self, 441 export
const c30 = L.checker({ kw: 5, quoteRs: 650000, selfUsePct: 30, importRate: 46 });
eq(c30.selfUnits, 189, "30% self 189");
eq(c30.exportUnits, 441, "30% export 441");
ok(c30.verdict.includes("EXPORT-HEAVY"), "export-heavy verdict");
const c100 = L.checker({ kw: 5, quoteRs: 650000, selfUsePct: 100, importRate: 46 });
eq(c100.exportUnits, 0, "100% no export");
eq(c100.overstateMonthly, 0, "100% no overstatement");
ok(c100.verdict.includes("SELF-USE STRONG"), "self-use verdict");

// Checker edge cases
eq(L.checker({ kw: 0, quoteRs: 650000, selfUsePct: 60, importRate: 46 }).generation, 0, "zero kW checker");
ok(L.checker({ kw: 5, quoteRs: 0, selfUsePct: 60, importRate: 46 }).verdict.includes("ENTER"), "zero quote verdict");
eq(L.checker({ kw: 5, quoteRs: 650000, selfUsePct: 150, importRate: 46 }).selfUsePct, 100, "self-use clamped");
eq(L.checker({ kw: "abc", quoteRs: null, selfUsePct: 60, importRate: 46 }).kw, 0, "garbage kW");
eq(L.checker({ kw: 5, quoteRs: 650000, selfUsePct: 60, importRate: 46, season: "winter" }).generation, 510, "winter checker");

// Planner canonical examples (average)
const p1 = L.planner({ monthlyUnits: 300, daytimeShare: 50, season: "average" });
eq(p1.daytimeUnits, 150, "300u daytime 150");
eq(p1.exactKw, 1.19, "300u exact 1.19");
eq(p1.recommendedKw, 1.5, "300u -> 1.5kW");
const p2 = L.planner({ monthlyUnits: 600, daytimeShare: 60, season: "average" });
eq(p2.daytimeUnits, 360, "Rashid daytime 360");
eq(p2.exactKw, 2.86, "Rashid exact 2.86");
eq(p2.recommendedKw, 3, "Rashid -> 3kW");
eq(p2.unitsPerKwMonth, 126, "126 units/kW-month");
eq(p2.generationAtRecommended, 378, "3kW makes 378");
const p3 = L.planner({ monthlyUnits: 1200, daytimeShare: 80, season: "average" });
eq(p3.daytimeUnits, 960, "shop daytime 960");
eq(p3.exactKw, 7.62, "shop exact 7.62");
eq(p3.recommendedKw, 8, "shop -> 8kW");
// Planner seasons + edges
const pw = L.planner({ monthlyUnits: 600, daytimeShare: 60, season: "winter" });
eq(pw.unitsPerKwMonth, 102, "winter 102/kW-month");
eq(pw.generation5kw, 510, "winter 5kW 510");
eq(L.planner({ monthlyUnits: 600, daytimeShare: 60, season: "summer" }).generation5kw, 750, "summer 5kW 750");
eq(L.planner({ monthlyUnits: 0, daytimeShare: 60 }).recommendedKw, 1, "minimum 1kW");
eq(L.planner({ monthlyUnits: 600, daytimeShare: 150 }).daytimeShare, 100, "daytime clamped");
eq(L.planner({ monthlyUnits: 600, daytimeShare: 60, season: "bogus" }).season, "average", "season default");

// Panel-only check
const panels = L.panelCheck(9, 585, 42);
eq(panels.totalWatts, 5265, "9x585W = 5,265W");
eq(panels.totalRs, 221130, "panels Rs 221,130");
eq(L.panelCheck(0, 585, 42).totalRs, 0, "zero panels");

// Dated rates table values
const byId = {}; D.rates.forEach(r => { byId[r.id] = r; });
eq(byId["export-new"].price, 8.13, "new export 8.13");
eq(byId["export-old"].price, 25.32, "old export 25.32");
eq(byId["import"].price, 33.10, "import slab 33.10");
ok(byId["panels"].note.includes("40.90"), "panel low rate");
ok(byId["panels"].note.includes("43.25"), "panel high rate");
ok(byId["system5kw"].note.includes("800,000"), "Lahore 5kW low");
ok(byId["bill300"].note.includes("13,798"), "300-unit bill estimate");

// Quiz + progress + formatting
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => q.a)).score, 8, "quiz perfect");
eq(L.scoreQuiz(D.quiz, D.quiz.map(() => null)).score, 0, "quiz blank");
eq(L.progress(7, 7).pct, 100, "progress full");
eq(L.progress(0, 7).pct, 0, "progress empty");
eq(L.rs(19437), "Rs 19,437", "rs format");
eq(L.rs2(2048.76), "Rs 2,048.76", "rs2 format");
eq(L.rs2(8.13), "Rs 8.13", "rs2 export");

console.log(n + " unit assertions passed");
