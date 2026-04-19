# Plan: Green Power EMS Monitoring Dashboard

## 1. Context

Green Power is a solar / battery (BESS) / IPS / DG operator. They need a **big-screen operational monitoring dashboard** that stays on a TV in the ops room and gives an instant read on plant health (generation, savings, emissions, air quality, power flow, load curves, alerts).

- Design is **Figma-confirmed, no changes allowed**. Two frames:
  - `184:126` — primary view, left nav collapsed
  - `471:3003` — same view with 204 px left nav open (overlay, does not push content)
- **Hard UX constraint: no scroll, ever.** Must fit the viewport from small laptop (~1366×768) up to 4K TV (3840×2160). Design artboard is 1518×1100 (≈1.38:1) — most targets are 16:9 (~1.78:1).
- Existing codebase already ships an authenticated React 19 + Vite + Tailwind 4 SPA with a one-page placeholder (`ClientDashboardPage`). This plan **replaces** that placeholder and gut-rebuilds `DashboardLayout` to match the Figma chrome (top nav, footer, overlay side nav).

**User decisions already captured:**
| # | Question | Decision |
|---|----------|----------|
| 1 | Viewport fit | **Fluid grid, stretch to fill** (CSS Grid with `fr` units, `clamp()` typography) |
| 2 | Data source | **Mocked only**, behind a single hook so real fetches can be swapped in later |
| 3 | Nav variants | **Both — closed by default, menu button toggles overlay** |
| 4 | Chart library | **recharts** |

---

## 2. Figma design anatomy

Artboard `184:126` — 1518 × 1100 — composed of **10 top-level regions** (verified from metadata):

| Region | Node id | Figma box | What it shows |
|--------|---------|-----------|---------------|
| Top nav | `184:178` | x=0 y=0 1518×65 | Logo · `Grid Tied Home` menu btn · CRITICAL ALERTS ticker (2 rows) · Time 02:45:03 · Weather (86° / wind / Dhaka) · User avatar |
| Footer | `184:127` | x=0 y=1051 1518×49 | © 2026 Green Power... · v1.0.0 · ADN Diginet |
| Generation KPI (top-left) | `184:412` | x=15 y=80 253×201 | Two stacked cards: **DG Generation 300.1 GWh** (▼5.1%) · **Solar Generation 18 000 GWh** (Active) |
| Emissions KPI (left col) | `448:20491` | x=16 y=292 171×463 | Five vertical cards: Coal / CO₂ / SO₂ / NOₓ / Carbon Powder reductions with % deltas |
| Combined info card (top-center) | `448:23496` | x=281 y=82 877×198 | Map snapshot of Industrial Complex Sector 62 + COD date · Solar / DG / Grid Eqv. Savings (৳145 670 each) · Cumulative Savings highlight |
| Air Quality KPI (top-right) | `390:953` | x=1171 y=80 335×202 | 2×2 grid: PM-1.0, PM-2.5, PM-10 (µg/m³, all 500 `< 300`) + Humidity 50 % |
| Power Flow Diagram (center) | `455:27979` | x=199 y=292 960×463 | Title · Inverter filter · 5 KPI pills (Today's Solar / Grid / BESS Discharge / Savings / Net Export) · Isometric SVG diagram: PV → BESS → Grid → Generator → **ELDC** → Loads with animated colored paths |
| Fleet Performance (right col) | `184:2243` | x=1171 y=292 334×463 | 24-Hour Fleet Generation stacked bar chart (TODAY / MONTHLY / TOTAL × DG SET / GRID / PV) + **+4.2 % vs Yesterday** badge |
| Solar Generation Curve (bottom-L) | `184:4122` | x=16 y=767 744×264 | Line chart — daily efficiency vs projected baseline, peak annotation (4.2 MW @ 12:45), legend SOLAR / BESS / GRID / DG SET |
| Day Load Curve (bottom-R) | `328:2617` | x=772 y=767 733×264 | Stacked area chart — power mix vs Sanctioned Load Limit (4.5 MW), dashed LIMIT line, same 4-series legend |

Artboard `471:3003` is identical **plus** `471:5603` `left_nav` at x=0 y=65 204×1035 overlaying the left KPI columns. Menu items: Grid Tied Home · Solar · BESS · Grid · DG · Apartment (chevron) · Alerts (`2 ACTIVE` badge) · Support · Documentation · Logout.

---

## 3. Tech decisions

- **Chart library:** `recharts@^2` — declarative, React-native, `ResponsiveContainer` fills any cell.
- **Icon library:** `lucide-react@^0.400` for generic UI icons (chevron, clock, user, alert triangle); custom/branded icons come from Figma (solar panel, BESS, grid tower, generator, ELDC, load, savings, air-quality, weather).
- **Viewport fit:** fluid CSS Grid at root, `grid-template-columns: 253fr 877fr 335fr` (rough Figma proportions), rows `201fr 463fr 264fr`, gap via `clamp()`. Everything inside uses `%` / `fr` / `clamp()`; no fixed px for anything that must scale.
- **Power flow diagram:** single `<svg viewBox="0 0 960 463" preserveAspectRatio="xMidYMid meet">` so equipment icons never distort — diagram stays centered within its (potentially wider) cell. Connection paths are hand-authored in the SVG.
- **Assets:** downloaded from Figma's localhost asset server at implementation time into `public/assets/monitoring/...` — **no new icon-package imports**.

---

## 4. File plan

**New feature module:** `src/features/monitoring/`

```
src/features/monitoring/
├── components/
│   ├── MonitoringDashboard.jsx        # orchestrator, CSS-grid shell
│   ├── layout/
│   │   ├── TopNav.jsx                 # logo + menu btn + alerts + time + weather + user
│   │   ├── SideNav.jsx                # 204px overlay menu (animated slide-in)
│   │   ├── Footer.jsx                 # copyright · version · ADN Diginet
│   │   ├── AlertsTicker.jsx           # CRITICAL + info alert rows
│   │   ├── TimeDisplay.jsx            # 1 Hz ticking clock
│   │   ├── WeatherWidget.jsx          # temp, wind, humidity, °C/°F toggle
│   │   └── UserMenu.jsx               # avatar + dropdown (Logout wired to useAuth().logout)
│   ├── kpi/
│   │   ├── KpiCard.jsx                # shared primitive (label, value, delta, icon, variant)
│   │   ├── GenerationKpiStack.jsx     # DG + Solar Generation (2 cards)
│   │   ├── EmissionsKpiColumn.jsx     # Coal / CO₂ / SO₂ / NOₓ / Carbon (5 cards)
│   │   └── AirQualityGrid.jsx         # PM-1.0 / PM-2.5 / PM-10 / Humidity (2×2)
│   ├── savings/
│   │   └── SavingsOverviewCard.jsx    # map + project/COD + 3 savings rows + Cumulative highlight
│   ├── powerflow/
│   │   ├── PowerFlowCard.jsx          # card shell, header, KPI pills
│   │   ├── PowerFlowDiagram.jsx       # SVG diagram (viewBox 960×463)
│   │   └── flowPaths.js               # SVG path strings + color tokens
│   ├── fleet/
│   │   └── FleetPerformanceChart.jsx  # recharts stacked BarChart
│   └── charts/
│       ├── SolarGenerationChart.jsx   # recharts LineChart w/ ReferenceDot (peak)
│       └── DayLoadCurveChart.jsx      # recharts AreaChart + ReferenceLine (limit)
├── context/
│   └── MonitoringUiContext.jsx        # sidebar open/close state + weather unit toggle
├── data/
│   └── mockData.js                    # all static values from the Figma (exported constants)
├── hooks/
│   └── useMonitoringData.js           # thin wrapper — today returns mockData, later swapped to authenticatedRequest()
└── index.js
```

**Replaced / touched files:**
| File | Change |
|------|--------|
| `src/layouts/DashboardLayout.jsx` | **Replace body** with monitoring layout shell: grid rows `auto 1fr auto`, `h-screen overflow-hidden`, `<TopNav/> {children} <Footer/>`, wraps children in `<MonitoringUiContext.Provider>` and renders `<SideNav/>` overlay. |
| `src/features/dashboard/components/DashboardHeader.jsx` | **Delete** — replaced by `features/monitoring/components/layout/TopNav.jsx`. |
| `src/features/dashboard/components/DashboardSummaryCards.jsx` | **Delete** — no longer used. |
| `src/pages/dashboard/ClientDashboardPage.jsx` | **Replace body** to render `<MonitoringDashboard />`. |
| `src/app/styles.css` | **Extend** `@theme` with new color tokens (gp-red-500, gp-amber-500, gp-sky-500, gp-violet-500, chart-series tokens) + `.monitoring-grid` / `.monitoring-card` utilities + `html, body { overscroll-behavior: none; }`. |
| `src/app/router.jsx` | **No structural change** — existing `/` route already renders `ClientDashboardPage` under `DashboardLayout`. |
| `package.json` | Add deps: `recharts`, `lucide-react`, `clsx`. |
| `public/assets/monitoring/` | **New directory** — holds all Figma-exported PNG/SVG assets (map, equipment, savings icons, weather icons, air-quality glyphs, nav icons). |

**Reused from existing codebase:**
- `useAuth()` → for user initials, portal context, logout (`src/features/auth/context/AuthContext.jsx`)
- `authenticatedRequest()` → wired into `useMonitoringData` on the real-data swap (future iteration)
- `BrandMark` / `LoadingScreen` primitives as needed (`src/shared/ui/`)
- `gp-emerald-*` / `gp-slate-*` tokens (already in `src/app/styles.css`)

---

## 5. Viewport-fit implementation

Root shell (`DashboardLayout`):
```css
.monitoring-root {
  height: 100vh; width: 100vw;
  display: grid;
  grid-template-rows: auto 1fr auto;
  overflow: hidden;
}
```
Content area (`MonitoringDashboard`):
```css
.monitoring-grid {
  display: grid;
  grid-template-columns: 253fr 877fr 335fr;   /* Figma proportions */
  grid-template-rows: 201fr 463fr 264fr;       /* Figma proportions */
  gap: clamp(8px, 0.8vw, 20px);
  padding: clamp(8px, 0.8vw, 20px);
  min-height: 0; min-width: 0;
}
```
Cells stretch with viewport; charts inside use `<ResponsiveContainer width="100%" height="100%">`; typography uses `clamp()` (e.g. headings `clamp(0.9rem, 1.1vw, 1.5rem)`, KPI values `clamp(1.25rem, 1.8vw, 2.5rem)`); SVG diagrams use `viewBox` + `preserveAspectRatio="xMidYMid meet"` to stay proportional inside a wider cell.

**Acceptance:** on 1366×768, 1920×1080, 2560×1440, 3840×2160 — zero scroll, every chart and card fully visible.

---

## 6. Side-nav overlay

- `SideNav` renders as `position: fixed; top: <topNavHeight>; left: 0; height: calc(100vh - top - footer); width: clamp(180px, 13vw, 240px);` with `translateX(-100%)` → `0` transition.
- Open/close state lives in `MonitoringUiContext` so both `TopNav` (menu button) and `SideNav` (backdrop click) can mutate it.
- Clicking outside the panel or pressing `Esc` closes it.
- Sidebar **overlays** content (matches Figma behavior — does not reflow the grid).

---

## 7. Mock-data contract (`src/features/monitoring/data/mockData.js`)

Shape mirrors what a future backend endpoint is likely to return. Every value in the Figma screenshot is represented:

```js
export const mockMonitoring = {
  site: { name: 'Industrial Complex, Sector 62', cod: '2026-01-01', mapImage: '/assets/monitoring/site-map.png' },
  alerts: { critical: [{ id, title: 'Inverter Failure - Site B4', detail: 'Technician dispatched, ETA: 45m' }],
            info:     [{ id, title: 'BESS Thermal Optimization', detail: 'Automatic fan speed adjustment active.' }] },
  weather: { tempF: 86, humidity: 70, windMs: 5.09, windDir: 220, city: 'Dhaka, Bangladesh', icon: 'partly-cloudy' },
  generation: { dg: { value: 300.1, unit: 'GWh', delta: -5.1, targetPct: 15, quarter: 'Q4' },
                solar: { value: 18000, unit: 'GWh', active: true, co2OffsetTons: 14280 } },
  emissions: [ { key:'coal',   label:'STD Coal Savings', value:25, unit:'kg', delta: 30.4 },
               { key:'co2',    label:'Reduction CO₂ Emis', value:30, unit:'kg', delta: 12.4 },
               { key:'so2',    label:'Reducing SO₂ Emis',  value:50, unit:'kg', delta: 14.7 },
               { key:'nox',    label:'NOₓ Reduction',      value:50, unit:'kg', delta: 17.0 },
               { key:'carbon', label:'Carbon Powder Redu', value:50, unit:'kg', delta: 19.99 } ],
  airQuality: [ { key:'pm1', label:'PM-1.0', unit:'ug/m³', value:500, threshold:'< 300' },
                { key:'pm25', label:'PM-2.5', unit:'ug/m³', value:500, threshold:'< 300' },
                { key:'pm10', label:'PM-10', unit:'ug/m³', value:500, threshold:'< 300' },
                { key:'humidity', label:'HUMIDITY', unit:'°C|°F', value:50, sub:'Wind: 11 km/h' } ],
  savings: { solar: 145670, dg: 145670, gridEquivalent: 145670, cumulative: 145670, currency: 'BDT' },
  powerFlow: { inverterFilter: 'All Inverter',
               equipment: { pv:{kw:16.3}, bess:{kw:16.3}, grid:{kw:16.3}, generator:{kw:16.3} },
               eldc: { totalLoadTop: 606.7, totalLoadBottom: 606.7 },
               kpis: [ {label:"Today's Solar", value:'1,847 kWh'},
                       {label:"Today's Grid",  value:'876 kWh'},
                       {label:'BESS Discharge', value:'423 kWh'},
                       {label:"Today's Savings", value:'৳12,450'},
                       {label:'Net Grid Export', value:'423 kWh'} ] },
  fleet: { vsYesterdayPct: 4.2,
           series: [ {period:'TODAY',   dgSet:..., grid:..., pv:...},
                     {period:'MONTHLY', ...}, {period:'TOTAL', ...} ] },
  solarCurve: [ {time:'06:00', solar, bess, grid, dgSet}, /* hourly */ ],
  dayLoad:    [ {time:'12:00 AM', solar, bess, grid, dgSet}, /* 24 points */ ],
  limits: { sanctionedLoadMW: 4.5 },
};
```

`useMonitoringData()` returns `{ data: mockMonitoring, loading: false, error: null, refetch: noop }` today. The **only** swap needed later is the hook body — no consumer changes.

---

## 8. Asset acquisition (execution step)

For each Figma region, run `get_design_context(fileKey='OGgt8rqIHRRDrgy52vqzgb', nodeId=...)`, harvest `localhost` image/SVG URLs from the response, `fetch()` and write to `public/assets/monitoring/`:

- `site-map.png` — from `comb_info_card` 448:23496
- `equipment/pv.*`, `bess.*`, `grid.*`, `generator.*`, `eldc.*`, `load.*` — from `power_distribution_card` 455:27979
- `icons/savings-solar.*`, `savings-dg.*`, `savings-grid.*`, `savings-cumulative.*` — from 448:23496
- `icons/air-pm.*`, `air-humidity.*` — from 390:953
- `icons/weather-partly-cloudy.*` — from top_nav 184:178
- `icons/nav-grid-tied.*`, `nav-solar.*`, `nav-bess.*`, `nav-grid.*`, `nav-dg.*`, `nav-apartment.*`, `nav-alerts.*`, `nav-support.*`, `nav-docs.*`, `nav-logout.*` — from 471:5603

Logo: compare Figma logo to the existing `public/assets/green_power_logo.svg` — reuse if identical, otherwise replace.

---

## 9. Build order (recommended execution sequence)

1. `npm install recharts lucide-react clsx`.
2. Download all Figma assets into `public/assets/monitoring/` (section-by-section).
3. Extend `src/app/styles.css` with new tokens + `html,body { overscroll-behavior:none }`.
4. Build the shell: `MonitoringUiContext`, new `DashboardLayout`, `TopNav` (logo + menu btn stub), `Footer`. Verify fullscreen, no scroll, user avatar still works.
5. Build `SideNav` + wire toggle.
6. Add `AlertsTicker`, `TimeDisplay`, `WeatherWidget`, `UserMenu` inside `TopNav`.
7. Build `mockData.js` + `useMonitoringData` hook.
8. Build KPI column cells: `GenerationKpiStack`, `EmissionsKpiColumn`, `AirQualityGrid`.
9. Build `SavingsOverviewCard`.
10. Build `PowerFlowDiagram` (hardest — SVG + animated paths); verify preserves aspect ratio in a stretched cell.
11. Build `FleetPerformanceChart` (stacked bars).
12. Build `SolarGenerationChart` (line + peak dot) and `DayLoadCurveChart` (area + limit line).
13. Compose `MonitoringDashboard` grid; verify Figma-parity at 1518×1100.
14. Resolution sweep: test 1366×768, 1920×1080, 2560×1440, 3840×2160 in DevTools responsive mode.
15. Delete dead files: `DashboardHeader.jsx`, `DashboardSummaryCards.jsx`.

---

## 10. Verification plan

- `npm run dev` → sign in with a CLIENT account at http://localhost:5173.
- **No-scroll check:** at each of 1366×768 / 1920×1080 / 2560×1440 / 3840×2160 viewports, confirm `document.documentElement.scrollHeight === window.innerHeight` and there's no visible scrollbar.
- **Figma-parity check:** at 1518×1100, screenshot the page and compare side-by-side with Figma frames 184:126 and 471:3003.
- **Interactivity:** menu button toggles sidebar (slide-in 250 ms); clock advances every second; weather °C/°F toggle works; user avatar opens dropdown; `Logout` calls `useAuth().logout` and returns to sign-in.
- **Charts:** all three charts (line / area / stacked bar) render with mock series; legends match; peak annotation + 4.5 MW limit line both visible.
- **Power flow diagram:** on a 4K viewport, equipment icons don't distort; connection paths still reach each piece of equipment; labels stay legible.
- **Build:** `npm run build` succeeds; `npm run preview` renders the same dashboard.
- **No runtime warnings** in browser console or `ResizeObserver loop` spam from recharts.

---

## 11. Explicitly out of scope (this iteration)

- Real backend data wiring (hook boundary is prepared, but fetches stay mocked).
- i18n / RTL support.
- Drill-down pages from sidebar items (Solar / BESS / Grid / DG / Apartment / Alerts / Support / Documentation) — click routes to TODO placeholders.
- Authentication flow changes — existing sign-in stays as-is.
- Unit / e2e tests — repo has no test runner configured; not adding one in this PR.
- Offline/PWA behavior.
