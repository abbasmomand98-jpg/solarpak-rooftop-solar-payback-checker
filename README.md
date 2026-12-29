# SolarPak — Rooftop Solar Payback Checker (UX Concept)

**Export pays Rs 8.13. Self-use saves Rs 46.**

Since 9 Feb 2026, new rooftop solar connections in Pakistan get net billing, not 1:1 net metering — exported units are credited at Rs 8.13/unit (2026 figure), while every unit you use yourself saves the full import rate. SolarPak is a UX concept that prices self-use and export separately, sizes a system for daytime use instead of export, shows dated Dec 2026 facts, and names the 8 installer traps.

- **Live demo:** https://abbasmomand98-jpg.github.io/solarpak-rooftop-solar-payback-checker/
- **Code:** https://github.com/abbasmomand98-jpg/solarpak-rooftop-solar-payback-checker
- **Full case study:** https://www.behance.net/gallery/260614911/SolarPak-Rooftop-Solar-Payback-Checker-(UX-Concept)

## The four tabs

- **Checker** — system kW + quote + self-use % + import rate → generation, self/export split, monthly value, payback, and the old-rate comparison. Sample: 5kW, Rs 650,000 quote, 60% self-use, import Rs 46 → 630 units/month (assumption), 378 self + 252 export, Rs 19,437/month, payback about 33.4 months (2.8 years). At the old Rs 25.32 export rate an installer would claim Rs 23,769/month and 27.3 months — overstating monthly value by Rs 4,332 for a new connection.
- **Planner** — monthly units + daytime share + season → recommended kW (daytime units ÷ 126 units per kW-month at the average assumption, rounded up to the nearest 0.5kW). Examples: 300 units/50% daytime → 1.5kW; Rashid Mehmood (sample, 600 units/60%) → 3kW, so a 5kW quote is oversized for his daytime use; shop 1,200 units/80% → 8kW. Seasons: winter 3.4, average 4.2, summer 5.0 units/kW/day (labelled assumptions; a 5kW system makes about 510/630/750 units/month).
- **Rates** — dated fact cards: net billing from 9 Feb 2026 (NEPRA Prosumer Regulations 2026, S.R.O. 251(I)/2026), export Rs 8.13/unit, old agreements Rs 25.32/unit until expiry, three-phase 1kW–1MW only, DISCO 80% transformer cap, panels Rs 40.90–43.25/W (rechecked 22 Dec 2026), 5kW hybrid + lithium Rs 800,000–1,000,000 in Lahore (checked 15–16 Dec 2026), import slab Rs 33.10/unit, and the approx Rs 13,798 300-unit bill estimate (reviewed 20 Dec 2026).
- **Spotter** — the 8 traps (Rs 25 export promised to new customers, "1:1 net metering" claims, oversizing for export, no per-watt rate, oversized lithium, net billing promised on single-phase, flat generation guarantees, no DISCO/transformer check), a true/false quiz, and a before-you-sign checklist.

## How it works

Pure HTML, CSS and JavaScript — no frameworks, no build step. Open `index.html` and it runs.

- `data.js` — all canonical data in one place: dated rates and facts, the 8 traps, quiz, checklist and worked examples, each labelled with its date or source. The demo's "today" is pinned to 2026-12-29 so the sample story stays stable.
- `logic.js` — pure, DOM-free functions: `checker` (generation split into self-use at the import rate and export at Rs 8.13, monthly value, payback, old-rate comparison), `scenarios` (30/60/100% self-use), `planner` (daytime units ÷ units-per-kW-month, rounded up to 0.5kW), `panelCheck`, `generation`, `scoreQuiz`, `progress`. Because the logic never touches the page, it is unit-tested directly in Node (`node test.js`).
- `app.js` — thin wiring: reads the inputs, calls the logic, renders rows. A fake-DOM smoke test (`node dom-smoke.js`) exercises tabs, inputs, season selector, quiz, checklist and reset without a browser.
- `style.css` — one stylesheet, sky blue `#0284C7` on warm paper `#FFFBEB`, amber `#F59E0B` for data highlights and warnings, dark outro `#082F49`.

The maths is deliberately plain and shown on screen: monthly value is always self-used units × import rate plus exported units × Rs 8.13, and payback is always quote ÷ monthly value. Rounding: money to whole rupees, payback to 0.1 month, computed from exact values.

## What you can learn from this project

- **Separate data, logic and wiring.** Dated facts live in `data.js`, arithmetic in `logic.js`, DOM code in `app.js`. When NEPRA revises the export rate, only the data file changes.
- **Price the two flows separately.** The whole product is one insight: a self-used unit and an exported unit are worth different amounts (about Rs 46 vs Rs 8.13 in the sample). Any checker that blends them into one "savings" number hides the decision.
- **Date every rate.** Regulation, panel prices and bill estimates all carry dates and sources; an undated solar quote is how the old Rs 25.32 rate keeps selling systems.
- **Label assumptions and sample data honestly.** Generation (4.2 units/kW/day) is a stated assumption with winter/summer factors, the household and quote are sample data, and the copy says "not financial advice" wherever a payback appears.
- **Test without a browser.** Pure logic plus a tiny fake DOM gives fast, dependency-free tests that run anywhere Node runs.

## Fork it

Fork this repo and adapt the pattern to your own local problem: swap `data.js` for your city's dated prices (water tankers, LPG refills, bus fares, generator fuel), keep the checker/planner/rates/spotter structure, and recolour the accent. If your town has a quote nobody can verify, this template is yours.

## Honesty note

Rashid Mehmood is an illustrative proto-persona — a design hypothesis, not an interviewed participant — and his household (600 units/month) and the sample 5kW quote (Rs 650,000) are sample data. Generation is a labelled design assumption (4.2 units/kW/day average; winter 3.4, summer 5.0), not a guarantee; installer guides put a 5kW system at roughly 600–750 units/month. Export Rs 8.13/unit is the 2026 figure for new net-billing connections (press rounded Rs 10–11 at notification; NEPRA can revise); Rs 25.32/unit applies only to agreements from before 9 Feb 2026. The approx Rs 46/unit import value comes from an estimated 300-unit bill of about Rs 13,798 (reviewed 20 Dec 2026; varies by load and taxes). This is not financial advice — confirm the current export rate and your eligibility with your DISCO / K-Electric in writing. SolarPak is an unofficial UX concept by Muhammad Abbas Khan, not affiliated with NEPRA, any DISCO or K-Electric.

## Sources (with dates)

- NEPRA Prosumer Regulations 2026, S.R.O. 251(I)/2026 — net billing for new connections from 9 Feb 2026; export Rs 8.13/unit (2026 figure); agreement 5 years; three-phase 1kW–1MW; DISCO 80% transformer cap (web-searched 29 Dec 2026).
- S.R.O. 547(I)/2026 (Apr 2026) — old agreements keep unit netting + Rs 25.32/unit surplus until expiry.
- inverter.com.pk Solar Price Index — 585W A-grade LONGi Rs 40.90/W to Jinko Rs 43.25/W, rechecked 22 Dec 2026 unchanged; broader guides Rs 37–45/W.
- 5kW hybrid + lithium + paperwork guides — Lahore Rs 800,000–1,000,000, Karachi Rs 850,000–1,050,000, checked 15–16 Dec 2026; paperwork Rs 25,000–45,000 in that guide (other guides differ).
- S.R.O. 279(I)/2026 — unprotected 201–300 units slab Rs 33.10/unit; Dec 2026–Feb 2027 FFCA Rs 2.86/unit + quarterly adjustment approx Rs 1.19/unit before GST.
- Oraan estimate reviewed 20 Dec 2026 — 300-unit unprotected bill approx Rs 13,798 all-in (approx Rs 45.99/unit; estimate only).

Available for new projects: abbasmomand98@gmail.com
