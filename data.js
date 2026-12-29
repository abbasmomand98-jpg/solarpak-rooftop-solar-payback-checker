// SolarPak canonical data. Demo "today" pinned 29 Dec 2026.
// Grounded facts (web-searched 29 Dec 2026, use ONLY these):
// Since 9 Feb 2026, NEPRA Prosumer Regulations 2026
// (S.R.O. 251(I)/2026): NEW rooftop connections get net
// billing, not 1:1 net metering. Export credited at the
// national average energy purchase price, Rs 8.13/unit
// (2026 figure; press rounded Rs 10-11 at notification;
// NEPRA can revise). Old agreements (before 9 Feb 2026)
// keep unit netting + Rs 25.32/unit surplus until expiry
// (protected by S.R.O. 547(I)/2026, Apr 2026). Agreement
// 5 years (was 7). Net billing covers three-phase
// connections 1kW-1MW — a single-phase home cannot get a
// net-billing agreement. DISCO stops new applications at
// 80% of transformer capacity.
// Panels Dec 2026: 585W A-grade LONGi Rs 40.90/W to Jinko
// Rs 43.25/W, rechecked 22 Dec 2026 unchanged
// (inverter.com.pk Solar Price Index). Broader guides:
// Rs 37-45/W.
// 5kW hybrid + lithium + net-metering paperwork: Lahore
// Rs 800,000-1,000,000, Karachi Rs 850,000-1,050,000
// (checked 15-16 Dec 2026). 5kW hybrid without battery
// approx Rs 513,750 at median Rs 42.25/W. Paperwork
// Rs 25,000-45,000 in that guide (other guides differ —
// confirm with DISCO).
// Import: unprotected 201-300 units slab Rs 33.10/unit
// (S.R.O. 279(I)/2026); Dec 2026-Feb 2027 bills add FFCA
// Rs 2.86/unit + quarterly adjustment approx Rs 1.19/unit
// before GST. A 300-unit unprotected bill approx
// Rs 13,798 all-in, approx Rs 45.99/unit (Oraan estimate
// reviewed 20 Dec 2026; varies — estimate only).
// A 5kW system makes roughly 600-750 units/month
// (installer guides).
// Design assumption (labelled): generation averages
// 4.2 units/kW/day; winter 3.4, summer 5.0.
// Persona and sample quote are SAMPLE data.
const SolarPakData = {
  today: "2026-12-29",
  persona: { name: "Rashid Mehmood", age: 48, city: "Lahore",
    family: 6, monthlyUnits: 600, quoteRs: 650000 },
  canonical: {
    exportRate: 8.13, oldExportRate: 25.32, importRate: 46,
    systemKw: 5, quoteRs: 650000, quotePerKw: 130000,
    genPerKwDay: 4.2, winterPerKwDay: 3.4, summerPerKwDay: 5.0,
    generation: 630, winterGeneration: 510, summerGeneration: 750,
    selfUsePct: 60, selfUnits: 378, exportUnits: 252,
    selfValue: 17388, exportValue: 2048.76,
    monthlyValue: 19436.76, monthlyRounded: 19437,
    paybackMonths: 33.4, paybackYears: 2.8,
    oldExportValue: 6380.64, oldMonthlyValue: 23768.64,
    oldMonthlyRounded: 23769, oldPaybackMonths: 27.3,
    overstateMonthly: 4332,
    self30Monthly: 12279.33, self30PaybackMonths: 52.9,
    self100Monthly: 28980, self100PaybackMonths: 22.4,
    panelWatts: 5265, panelOnlyRs: 221130
  },
  // Dated fact cards for the Rates tab. Every row dated.
  rates: [
    { id: "export-new", name: "New-connection export — net billing",
      date: "from 9 Feb 2026", price: 8.13,
      note: "Rs 8.13/unit national average energy purchase price (2026 figure; press rounded Rs 10-11 at notification; NEPRA can revise). NEPRA Prosumer Regulations 2026, S.R.O. 251(I)/2026" },
    { id: "export-old", name: "Old agreements — surplus rate",
      date: "before 9 Feb 2026", price: 25.32,
      note: "unit netting + Rs 25.32/unit surplus until expiry, protected by S.R.O. 547(I)/2026 (Apr 2026). Not for new connections" },
    { id: "agreement", name: "Agreement length + eligibility",
      date: "2026 regulations", price: 0,
      note: "agreement 5 years (was 7); net billing covers three-phase 1kW-1MW only — single-phase cannot get a net-billing agreement; DISCO stops new applications at 80% of transformer capacity" },
    { id: "panels", name: "585W A-grade panels — LONGi to Jinko",
      date: "rechecked 22 Dec 2026", price: 0,
      note: "LONGi Rs 40.90/W to Jinko Rs 43.25/W, unchanged (inverter.com.pk Solar Price Index); broader guides Rs 37-45/W" },
    { id: "system5kw", name: "5kW hybrid + lithium + paperwork",
      date: "checked 15-16 Dec 2026", price: 0,
      note: "Lahore Rs 800,000-1,000,000; Karachi Rs 850,000-1,050,000. Hybrid without battery approx Rs 513,750 at median Rs 42.25/W; paperwork Rs 25,000-45,000 in that guide (other guides differ — confirm with DISCO)" },
    { id: "import", name: "Import — unprotected 201-300 slab",
      date: "S.R.O. 279(I)/2026", price: 33.10,
      note: "Rs 33.10/unit slab; Dec 2026-Feb 2027 bills add FFCA Rs 2.86/unit + quarterly adjustment approx Rs 1.19/unit before GST" },
    { id: "bill300", name: "300-unit unprotected bill (estimate)",
      date: "reviewed 20 Dec 2026", price: 45.99,
      note: "approx Rs 13,798 all-in, approx Rs 45.99/unit (Oraan estimate reviewed 20 Dec 2026; varies by load/taxes — estimate only). Checker uses sample Rs 46/unit" },
    { id: "generation", name: "5kW generation (installer guides)",
      date: "Dec 2026 guides", price: 0,
      note: "roughly 600-750 units/month. SolarPak assumption: 4.2 units/kW/day average = 630/month; winter 3.4 = 510, summer 5.0 = 750 (labelled assumptions)" }
  ],
  // Worked examples at the canonical rates.
  trend: [
    { date: "Sample 5kW, 60% self-use (SAMPLE)", price: 19437,
      note: "378 x Rs 46 + 252 x Rs 8.13 = Rs 19,437/month; payback 33.4 months" },
    { date: "Same system at OLD export Rs 25.32", price: 23769,
      note: "installer maths for a new customer overstates value by Rs 4,332/month" },
    { date: "Self-use only 30%", price: 12279,
      note: "189 x Rs 46 + 441 x Rs 8.13 = Rs 12,279/month; payback 52.9 months" },
    { date: "Self-use 100%", price: 28980,
      note: "630 x Rs 46 = Rs 28,980/month; payback 22.4 months" }
  ],
  traps: [
    { title: "Rs 25 export promised to a new customer",
      fix: "Rs 25.32/unit surplus is only for agreements from before 9 Feb 2026. New connections export at Rs 8.13/unit (2026 figure)." },
    { title: "\"1:1 net metering\" claimed for a new connection",
      fix: "Since 9 Feb 2026 new rooftop connections get net billing, not 1:1 net metering (S.R.O. 251(I)/2026)." },
    { title: "Oversized system sold to export at Rs 8.13",
      fix: "Export earns Rs 8.13 while self-use saves about Rs 46 (sample). Size for daytime use, not for export." },
    { title: "No itemised per-watt panel rate",
      fix: "Ask the Rs/W in writing. Dec 2026: 585W A-grade LONGi Rs 40.90/W to Jinko Rs 43.25/W (rechecked 22 Dec 2026)." },
    { title: "Big lithium battery, no load-shedding need",
      fix: "A 5kW hybrid + lithium + paperwork runs Rs 800,000-1,000,000 in Lahore (checked 15-16 Dec 2026). Buy storage for backup you need, not for export." },
    { title: "Net billing promised on single-phase",
      fix: "Net billing covers three-phase connections 1kW-1MW. A single-phase home cannot get a net-billing agreement." },
    { title: "Generation guarantee ignoring winter, shade, dust",
      fix: "SolarPak assumes 4.2 units/kW/day average, 3.4 winter, 5.0 summer — labelled assumptions. A flat guarantee hides the swing." },
    { title: "No DISCO approval or transformer check in the quote",
      fix: "DISCO stops new applications at 80% of transformer capacity. Get approval, paperwork cost and capacity checked in writing." }
  ],
  quiz: [
    { q: "New rooftop connections still get 1:1 net metering.", a: false,
      why: "Since 9 Feb 2026 new connections get net billing (NEPRA Prosumer Regulations 2026, S.R.O. 251(I)/2026), export at Rs 8.13/unit (2026 figure)." },
    { q: "Export pays Rs 8.13 while self-use saves about Rs 46 (sample).", a: true,
      why: "Export Rs 8.13/unit (2026 figure); sample all-in import about Rs 46/unit (300-unit bill approx Rs 13,798, estimate reviewed 20 Dec 2026)." },
    { q: "Rs 25.32/unit surplus is available to new customers.", a: false,
      why: "Rs 25.32/unit is for agreements from before 9 Feb 2026, protected until expiry by S.R.O. 547(I)/2026 (Apr 2026)." },
    { q: "A single-phase home can get a net-billing agreement.", a: false,
      why: "Net billing covers three-phase connections 1kW-1MW only." },
    { q: "Sample 5kW at 60% self-use is worth about Rs 19,437/month.", a: true,
      why: "630 units (assumption 4.2/kW/day): 378 x Rs 46 + 252 x Rs 8.13 = Rs 19,436.76, about Rs 19,437; payback 33.4 months on Rs 650,000." },
    { q: "Rashid (sample, 600 units, 60% daytime) needs 5kW for daytime use.", a: false,
      why: "360 daytime units / 126 units per kW-month = 2.86, so 3kW covers daytime use — a 5kW quote is oversized for that." },
    { q: "585W A-grade panels were Rs 40.90-43.25/W in Dec 2026.", a: true,
      why: "LONGi Rs 40.90/W to Jinko Rs 43.25/W, rechecked 22 Dec 2026 unchanged (inverter.com.pk Solar Price Index)." },
    { q: "The DISCO can stop new applications at 80% transformer capacity.", a: true,
      why: "Yes — get DISCO approval and transformer capacity checked in writing before paying." }
  ],
  checklist: [
    "Export rate in writing: Rs 8.13/unit for new connections (2026 figure)",
    "Three-phase connection confirmed (single-phase cannot net-bill)",
    "Itemised quote with panel Rs/W (Dec 2026: Rs 40.90-43.25/W)",
    "System sized for daytime use, not for export",
    "Battery sized to a real load-shedding need",
    "DISCO approval, paperwork cost and transformer capacity checked",
    "Generation stated with winter/summer swing, not a flat guarantee"
  ],
  facts: [
    "Since 9 Feb 2026, NEPRA Prosumer Regulations 2026 (S.R.O. 251(I)/2026): new rooftop connections get net billing, not 1:1 net metering; export Rs 8.13/unit (2026 figure, NEPRA can revise)",
    "Old agreements (before 9 Feb 2026) keep unit netting + Rs 25.32/unit surplus until expiry (S.R.O. 547(I)/2026, Apr 2026); agreement now 5 years (was 7)",
    "Net billing: three-phase 1kW-1MW only; single-phase cannot get a net-billing agreement; DISCO stops new applications at 80% of transformer capacity",
    "Panels Dec 2026: 585W A-grade LONGi Rs 40.90/W to Jinko Rs 43.25/W, rechecked 22 Dec 2026 unchanged (inverter.com.pk Solar Price Index); broader guides Rs 37-45/W",
    "5kW hybrid + lithium + paperwork: Lahore Rs 800,000-1,000,000, Karachi Rs 850,000-1,050,000 (checked 15-16 Dec 2026); paperwork Rs 25,000-45,000 in that guide — confirm with DISCO",
    "Import: unprotected 201-300 slab Rs 33.10/unit (S.R.O. 279(I)/2026); Dec 2026-Feb 2027 adds FFCA Rs 2.86/unit + quarterly approx Rs 1.19/unit before GST; 300-unit bill approx Rs 13,798 (estimate, reviewed 20 Dec 2026)",
    "A 5kW system makes roughly 600-750 units/month (installer guides); SolarPak assumes 4.2 units/kW/day average (winter 3.4, summer 5.0) — labelled assumptions",
    "Sample story: Rashid Mehmood, 48, Lahore, family of 6 (proto-persona, sample) — 600 units/month, sample 5kW quote Rs 650,000; 60% self-use = Rs 19,437/month, payback 33.4 months"
  ]
};
if (typeof module !== "undefined") module.exports = SolarPakData;
