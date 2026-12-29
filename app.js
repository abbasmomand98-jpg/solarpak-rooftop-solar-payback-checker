// SolarPak demo wiring. "Today" is pinned to 2026-12-29 so
// the sample story (Rashid Mehmood, Lahore) stays stable
// and the Dec 2026 dated facts are "today".
(function () {
  var D = SolarPakData, L = SolarPakLogic;
  var TODAY = D.today; // "2026-12-29"
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function row(name, sub, val) {
    return '<div class="row"><div><span class="name">' + esc(name) + '</span>' +
      '<div class="sub">' + esc(sub) + '</div></div><div class="val">' + esc(val) + '</div></div>';
  }

  var tabs = ["checker", "planner", "rates", "spotter"];
  tabs.forEach(function (t) {
    el("tab-" + t).addEventListener("click", function () {
      tabs.forEach(function (u) {
        el("section-" + u).style.display = u === t ? "" : "none";
        el("tab-" + u).className = "tab-btn" + (u === t ? " active" : "");
      });
    });
  });

  // Checker — kW / quote / self-use % / import rate.
  function renderCheck() {
    var r = L.checker({
      kw: el("check-kw").value,
      quoteRs: el("check-quote").value,
      selfUsePct: el("check-self").value,
      importRate: el("check-import").value
    });
    var big = L.rs(r.monthlyValue) + "/month · payback " +
      r.paybackMonths.toFixed(1) + " months";
    var body = "Sample " + r.kw + "kW at " + L.rs(r.quote) + " (" +
      L.rs(r.quotePerKw) + "/kW) makes about " + r.generation +
      " units/month (assumption 4.2/kW/day). Self-use " +
      r.selfUnits + " units saves " + L.rs(r.selfValue) +
      "; export " + r.exportUnits + " units earns " +
      L.rs(r.exportValue) + " at Rs 8.13. Verdict: " + r.verdict + ".";
    var html = '<div class="hero"><p class="eyebrow">PAYBACK CHECK · ' +
      esc(TODAY) + '</p><div class="big">' + esc(big) + '</div><p>' +
      esc(body) + '</p></div>';
    html += row("Generation (assumption)",
      r.kw + "kW x 4.2 units/kW/day x 30 days",
      r.generation + " units/mo");
    html += row("Self-use value",
      r.selfUnits + " units x " + L.rs(r.importRate) + " import saved",
      L.rs(r.selfValue) + "/mo");
    html += row("Export value",
      r.exportUnits + " units x Rs 8.13 net billing (new connections)",
      L.rs(r.exportValue) + "/mo");
    html += row("Monthly value",
      L.rs(r.selfValue) + " + " + L.rs(r.exportValue) +
        " (exact " + L.rs2(r.monthlyExact) + ")",
      L.rs(r.monthlyValue) + "/mo");
    html += row("Payback",
      L.rs(r.quote) + " / " + L.rs(r.monthlyValue) + " a month",
      r.paybackMonths.toFixed(1) + " months (" +
        r.paybackYears.toFixed(1) + " years)");
    html += row("Old-rate claim (trap)",
      "export at Rs 25.32 would claim " + L.rs(r.oldMonthlyValue) +
        "/mo — overstates by " + L.rs(r.overstateMonthly) + "/mo",
      r.oldPaybackMonths.toFixed(1) + " months claimed");
    L.scenarios({ kw: r.kw, quoteRs: r.quote,
      importRate: r.importRate }).forEach(function (s) {
      html += row("Self-use " + s.selfUsePct + "% scenario",
        "same system and quote, different self-use",
        L.rs(s.monthlyValue) + "/mo · " +
          s.paybackMonths.toFixed(1) + " months");
    });
    el("check-result").innerHTML = html;
    el("check-summary").textContent =
      "Canonical check: sample 5kW, Rs 650,000 quote, 60% self-use — " +
      "630 units, 378 self + 252 export, Rs 19,437/month, payback " +
      "33.4 months (2.8 years). At the old Rs 25.32 export rate an " +
      "installer would claim Rs 23,769/month and 27.3 months. " +
      "Household and quote sample; generation an assumption; " +
      "not financial advice.";
  }
  el("check-btn").addEventListener("click", renderCheck);
  ["check-kw", "check-quote", "check-self", "check-import"]
    .forEach(function (id) { el(id).addEventListener("change", renderCheck); });

  // Planner — monthly units / daytime share / season.
  function renderPlan() {
    var r = L.planner({
      monthlyUnits: el("plan-units").value,
      daytimeShare: el("plan-daytime").value,
      season: el("plan-season").value
    });
    var big = r.recommendedKw + "kW covers daytime use";
    var body = "Sample " + r.monthlyUnits + " units/month, " +
      r.daytimeShare + "% daytime = " + r.daytimeUnits +
      " daytime units. At " + r.unitsPerKwMonth +
      " units per kW-month (" + r.season + ", " + r.factor +
      "/kW/day assumption) that is " + r.exactKw.toFixed(2) +
      "kW, rounded up to " + r.recommendedKw + "kW.";
    var html = '<div class="hero"><p class="eyebrow">SYSTEM PLANNER · ' +
      esc(TODAY) + '</p><div class="big">' + esc(big) + '</div><p>' +
      esc(body) + '</p></div>';
    html += row("Daytime units",
      r.monthlyUnits + " units x " + r.daytimeShare + "% daytime (sample)",
      r.daytimeUnits + " units/mo");
    html += row("Exact size needed",
      r.daytimeUnits + " / " + r.unitsPerKwMonth + " units per kW-month",
      r.exactKw.toFixed(2) + "kW");
    html += row("Recommended size",
      "rounded up to nearest 0.5kW, minimum 1kW",
      r.recommendedKw + "kW");
    html += row("Generation at recommended size",
      r.season + " assumption " + r.factor + " units/kW/day",
      r.generationAtRecommended + " units/mo");
    html += row("A 5kW system this season",
      "winter 510 · average 630 · summer 750 units/month (assumptions)",
      r.generation5kw + " units/mo");
    // Worked examples (average season).
    [[300, 50, "Small home example"], [600, 60, "Rashid Mehmood (sample)"],
     [1200, 80, "Shop example"]].forEach(function (ex) {
      var e = L.planner({ monthlyUnits: ex[0], daytimeShare: ex[1],
        season: "average" });
      html += row(ex[2],
        ex[0] + " units, " + ex[1] + "% daytime = " + e.daytimeUnits +
          " daytime units / 126 = " + e.exactKw.toFixed(2) + "kW",
        e.recommendedKw + "kW");
    });
    el("plan-result").innerHTML = html;
    el("checklist-list").innerHTML = D.checklist.map(function (c, i) {
      return '<div class="check-item"><label><input type="checkbox" id="check-item-' + i +
        '"> ' + esc(c) + "</label></div>";
    }).join("");
    D.checklist.forEach(function (c, i) {
      el("check-item-" + i).addEventListener("change", renderProgress);
    });
    renderProgress();
  }
  function renderProgress() {
    var done = 0;
    D.checklist.forEach(function (c, i) { if (el("check-item-" + i).checked) done++; });
    var p = L.progress(done, D.checklist.length);
    el("checklist-progress").textContent = p.done + " of " + p.total +
      " before-you-sign checks done (" + p.pct + "%)";
  }
  el("plan-btn").addEventListener("click", renderPlan);
  ["plan-units", "plan-daytime", "plan-season"]
    .forEach(function (id) { el(id).addEventListener("change", renderPlan); });

  // Rates — dated fact cards + worked examples.
  function renderRates() {
    el("rates-list").innerHTML = D.rates.map(function (r) {
      return row(r.name + " · " + r.date, r.note,
        r.price > 0 ? L.rs2(r.price) + "/unit" : "dated");
    }).join("");
    el("trend-list").innerHTML = D.trend.map(function (p) {
      return row(p.date, p.note, L.rs(p.price));
    }).join("");
    var panels = L.panelCheck(9, 585, 42);
    el("trend-list").innerHTML +=
      row("Panel-only check — 9 x 585W at Rs 42/W",
        panels.totalWatts.toLocaleString("en-US") +
          "W x Rs 42 (Dec 2026 range Rs 40.90-43.25/W)",
        L.rs(panels.totalRs));
  }

  // Spotter — quiz, traps, facts.
  function renderSpotter() {
    el("quiz-list").innerHTML = D.quiz.map(function (q, i) {
      return '<div class="quiz-item"><p>' + (i + 1) + ". " + esc(q.q) + "</p>" +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-true"> True</label> ' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-false"> False</label></div>';
    }).join("");
    el("flags-list").innerHTML = D.traps.map(function (t, i) {
      return row((i + 1) + ". " + t.title, t.fix, "TRAP");
    }).join("");
    el("facts-strip").innerHTML = D.facts.map(function (f) {
      return row(f, "dated as labelled", "FACT");
    }).join("");
  }
  function renderQuiz() {
    var answers = D.quiz.map(function (q, i) {
      if (el("quiz-" + i + "-true").checked) return true;
      if (el("quiz-" + i + "-false").checked) return false;
      return null;
    });
    var r = L.scoreQuiz(D.quiz, answers);
    var html = '<div class="hero"><p class="eyebrow">SPOTTER QUIZ</p>' +
      '<div class="big">' + r.score + " of " + r.total + "</div><p>" +
      (r.score === r.total ? "Export pays Rs 8.13 — no solar trap can fool you."
        : "Check the traps below, then try again before you sign.") + "</p></div>";
    html += r.detail.map(function (d, i) {
      return row("Q" + (i + 1) + (d.ok ? " — correct" : " — not yet"), d.why, d.ok ? "OK" : "TRAP");
    }).join("");
    el("quiz-result").innerHTML = html;
  }
  el("quiz-btn").addEventListener("click", renderQuiz);

  el("reset-demo").addEventListener("click", function () {
    el("check-kw").value = "5";
    el("check-quote").value = "650000";
    el("check-self").value = "60";
    el("check-import").value = "46";
    el("plan-units").value = "600";
    el("plan-daytime").value = "60";
    el("plan-season").value = "average";
    renderCheck(); renderPlan(); renderRates(); renderSpotter();
    el("quiz-result").innerHTML = "";
  });

  renderCheck(); renderPlan(); renderRates(); renderSpotter();
})();
