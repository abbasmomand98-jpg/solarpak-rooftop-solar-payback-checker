// SolarPak DOM smoke test — fake DOM, node dom-smoke.js
const fs = require("fs");
let n = 0;
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }
function has(id, s, msg) { ok(els[id].innerHTML.includes(s) || els[id].textContent.includes(s), msg + " (missing: " + s + ")"); }

class El {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.style = {}; this.className = "";
    this._innerHTML = ""; this.textContent = ""; this.value = ""; this.checked = false;
    this.selected = false; this.listeners = {};
  }
  set innerHTML(v) {
    this._innerHTML = v;
    const re = /id="([^"]+)"/g; let m;
    while ((m = re.exec(v))) { if (!els[m[1]]) els[m[1]] = new El("div"); }
  }
  get innerHTML() { return this._innerHTML; }
  appendChild(c) {
    this.children.push(c);
    if (c.selected) this.value = c.value;
    if (!this.value) this.value = c.value;
    return c;
  }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  dispatch(ev) { (this.listeners[ev] || []).forEach(fn => fn()); }
}

const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const els = {};
let m; const idRe = /id="([^"]+)"/g;
while ((m = idRe.exec(html))) els[m[1]] = new El("div");
ok(Object.keys(els).length >= 20, "index.html exposes ids");
const valRe = /id="([^"]+)"[^>]*value="([^"]*)"/g;
while ((m = valRe.exec(html))) els[m[1]].value = m[2];
els["plan-season"].value = "average"; // selected option in real DOM

global.document = {
  getElementById: id => { if (!els[id]) els[id] = new El("div"); return els[id]; },
  createElement: tag => new El(tag)
};

global.SolarPakData = require("./data.js");
global.SolarPakLogic = require("./logic.js");
require("./app.js");

// Initial checker: sample 5kW, Rs 650,000, 60%, Rs 46
has("check-result", "Rs 19,437/month", "canonical monthly");
has("check-result", "payback 33.4 months", "canonical payback");
has("check-result", "630 units/mo", "generation");
has("check-result", "Rs 17,388/mo", "self value");
has("check-result", "Rs 2,049/mo", "export value rounded");
has("check-result", "Rs 23,769", "old-rate claim");
has("check-result", "overstates by Rs 4,332/mo", "overstatement");
has("check-result", "52.9 months", "30% scenario");
has("check-result", "22.4 months", "100% scenario");
has("check-summary", "not financial advice", "honesty note");
// Self-use 30% recomputes
els["check-self"].value = "30"; els["check-btn"].dispatch("click");
has("check-result", "Rs 12,279/month", "30% monthly");
has("check-result", "EXPORT-HEAVY", "export-heavy verdict");
els["check-self"].value = "100"; els["check-btn"].dispatch("click");
has("check-result", "Rs 28,980/month", "100% monthly");

// Planner canonical (Rashid Mehmood sample)
has("plan-result", "3kW covers daytime use", "planner hero");
has("plan-result", "360 units/mo", "daytime units");
has("plan-result", "2.86kW", "exact kW");
has("plan-result", "1.5kW", "small home example");
has("plan-result", "8kW", "shop example");
has("plan-result", "630 units/mo", "5kW average generation");
has("checklist-progress", "0 of 7", "checklist start");
els["check-item-0"].checked = true; els["check-item-0"].dispatch("change");
has("checklist-progress", "1 of 7", "checklist progress");
// Winter season recomputes
els["plan-season"].value = "winter"; els["plan-btn"].dispatch("click");
has("plan-result", "510 units/mo", "winter 5kW generation");
els["plan-season"].value = "summer"; els["plan-btn"].dispatch("click");
has("plan-result", "750 units/mo", "summer 5kW generation");

// Rates
has("rates-list", "9 Feb 2026", "net billing dated");
has("rates-list", "Rs 8.13/unit", "export rate card");
has("rates-list", "Rs 25.32/unit", "old rate card");
has("rates-list", "22 Dec 2026", "panel recheck dated");
has("rates-list", "single-phase", "eligibility card");
has("trend-list", "Rs 19,437", "sample example");
has("trend-list", "Rs 23,769", "old-rate example");
has("trend-list", "Rs 221,130", "panel-only check");

// Spotter
has("flags-list", "Rs 25 export promised", "trap 1");
has("flags-list", "single-phase", "trap 6");
has("facts-strip", "S.R.O. 251(I)/2026", "regulation fact");
has("facts-strip", "80% of transformer capacity", "transformer fact");
const D = global.SolarPakData;
D.quiz.forEach((q, i) => { els["quiz-" + i + (q.a ? "-true" : "-false")].checked = true; });
els["quiz-btn"].dispatch("click");
has("quiz-result", "8 of 8", "quiz perfect score");
has("quiz-result", "Export pays Rs 8.13", "quiz reward line");

// Tabs (Checker / Planner / Rates / Spotter)
els["tab-planner"].dispatch("click");
ok(els["section-planner"].style.display === "", "planner visible");
ok(els["section-checker"].style.display === "none", "checker hidden");
ok(els["tab-planner"].className.includes("active"), "planner tab active");
els["tab-rates"].dispatch("click");
ok(els["section-rates"].style.display === "", "rates visible");
els["tab-checker"].dispatch("click");
ok(els["section-checker"].style.display === "", "checker visible again");

// Reset
els["reset-demo"].dispatch("click");
has("check-result", "Rs 19,437/month", "reset checker");
has("plan-result", "3kW covers daytime use", "reset planner");
ok(els["quiz-result"].innerHTML === "", "reset quiz cleared");

// HTML honesty + structure
["SAMPLE DATA", "sample data", "unofficial",
 "abbasmomand98@gmail.com", "Export pays Rs 8.13. Self-use saves Rs 46.",
 "Rashid Mehmood", "Rs 19,437", "33.4 months", "9 Feb 2026",
 "not financial advice", "in writing"].forEach(s => ok(html.includes(s), "html contains " + s));
["data.js", "logic.js", "app.js", "style.css"].forEach(f => ok(html.includes(f), "html loads " + f));
ok(!html.includes("342 9011609"), "no mobile number in html");

console.log(n + " DOM assertions passed");
