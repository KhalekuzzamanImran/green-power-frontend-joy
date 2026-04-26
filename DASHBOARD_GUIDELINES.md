# Dashboard Design Guidelines

This document captures the design language and engineering conventions used by the Monitoring dashboard (`src/features/monitoring/`). Follow this pattern when creating new dashboard-style pages so they look and behave consistently.

**Reference implementation:** `src/features/monitoring/components/MonitoringDashboard.jsx`

---

## Mental model

A dashboard page is a **fixed-ratio CSS Grid of cards**. Each card is a self-contained, self-resizing unit driven by **container queries**, not media queries. The same card can be dropped into cells of different sizes and will adapt automatically.

The viewport never drives layout decisions inside cards. Only the card's own rendered size does.

---

## 1. Page layout

### Grid container

Define one CSS class per dashboard in `src/app/styles.css` using fixed `fr` ratios. Pick ratios that match the visual weight of each column/row in the design.

```css
.monitoring-grid {
  display: grid;
  grid-template-columns: 253fr 877fr 335fr;   /* tweak per page */
  grid-template-rows:    201fr 463fr 264fr;
  gap: clamp(8px, 0.8vw, 20px);
  padding: clamp(8px, 0.8vw, 20px);
  height: 100%;
  width: 100%;
  min-height: 0;
  min-width: 0;
}
```

### Cell wrappers

Place each card in a wrapper div with explicit grid coordinates. **`minHeight: 0` and `minWidth: 0` are mandatory** — without them, flex/grid children refuse to shrink below their content size and container queries break.

```jsx
<div className="<your-grid>">
  <div style={{ gridColumn: "1 / 2", gridRow: "1 / 2", minHeight: 0, minWidth: 0 }}>
    <SomeKpiCard />
  </div>
  {/* ...more cells */}
</div>
```

Span multiple columns with `gridColumn: "1 / -1"` for full-width rows, optionally nesting an inner grid (see `MonitoringDashboard.jsx:33-50` for the bottom row pattern).

---

## 2. The card pattern

Every card on every dashboard follows this skeleton:

```jsx
<div
  className="cq-card pad-cq relative flex min-h-0 min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-[8px] border-l-[6px] bg-white shadow-[32px_0_64px_rgba(60,71,90,0.04)]"
  style={{ borderLeftColor: ACCENT_HEX }}
>
  {/* content */}
</div>
```

Required ingredients and why:

| Class / prop | Purpose |
|---|---|
| `cq-card` | Sets `container-type: size`. Without this, none of the `cqh`/`cqw` units below work. |
| `pad-cq` | Fluid padding (`clamp(4px, 6cqh, 12px) clamp(8px, 5cqw, 20px)`). Use instead of fixed Tailwind padding. |
| `min-h-0 min-w-0` | Lets the card shrink in flex/grid contexts. |
| `overflow-hidden` | Keeps content inside the rounded corners. |
| `rounded-[8px] bg-white` | Standard card chrome. |
| `shadow-[32px_0_64px_rgba(60,71,90,0.04)]` | Standard right-side shadow used by every dashboard card. |
| `border-l-[6px]` + inline `borderLeftColor` | Semantic accent stripe. |
| `flex flex-col justify-between` | Splits content into top / middle / bottom regions evenly. |

Two structural variants:

- **Stack of cards in a column** — wrap in `flex h-full min-h-0 min-w-0 flex-col gap-2`, give each card `flex-1`. Example: `EmissionsKpiColumn.jsx`.
- **Grid of small cards** — wrap in `grid h-full min-h-0 min-w-0 grid-cols-2 grid-rows-2 gap-2`. Example: `AirQualityGrid.jsx`.

---

## 3. Typography

Use the container-query utility classes in `src/app/styles.css:189-194`. **Never use `vw`-based fonts inside a card.**

| Class | Range | Use for |
|---|---|---|
| `text-cq-label` | 11–23px | Card title / metric label (uppercase) |
| `text-cq-value` | 23–70px | Hero metric value |
| `text-cq-value-md` | 16–44px | Secondary metric value |
| `text-cq-delta` | 13–25px | Delta / percentage change |
| `text-cq-note` | 10–17px | Footnotes, sub-labels |
| `text-cq-badge` | 9–16px | Inline badges / unit pills |

For text **outside** cards (page titles, top nav, dashboard headers), use the viewport-based fluid utilities: `text-fluid-xs` … `text-fluid-3xl` (lines 175-181 of `styles.css`).

Font families:
- **`font-display`** — `Bricolage Grotesque` for values and headings.
- **Default** (`Segoe UI`) for body and notes.

---

## 4. Responsiveness — choosing your container-query unit

Container queries can be height-based (`cqh`) or width-based (`cqw`). The right choice depends on the card's aspect ratio:

| Card shape | What to use |
|---|---|
| ~1:1 to 2:1 (similar w/h) | `cqh` via the utility classes — works as-is. |
| Very wide cards (top stat strips, ticker bars) | `cqw` directly inline. |
| Narrow tall column (3+ cards stacked in a thin column, e.g. 5×65px in a 250px-wide column) | `min(Ncqh, Ncqw)` so the smaller dimension always wins. |

Concrete formulas used in production:

```css
/* Standard card (2 cards in a tall cell, GenerationKpiStack) */
font-size: clamp(23px, 46cqh, 70px);   /* text-cq-value */

/* Narrow tall column (5 cards in a thin column, EmissionsKpiColumn) */
font-size: clamp(13px, min(40cqh, 9cqw), 34px);
padding:   clamp(4px, min(6cqh, 4cqw), 12px) clamp(8px, min(8cqh, 5cqw), 18px);
gap:       clamp(1px, min(3cqh, 1.2cqw), 6px);
```

Rule of thumb for `min(Acqh, Bcqw)`: pick A and B so they produce the same pixel value at the card's "ideal" size. That way both axes scale equally when there's room, and whichever shrinks first clamps everything.

---

## 5. Header rows inside cards (titles, KPI strips, selectors)

When a card has its own internal header (title + selector + KPI pills, like `PowerFlowBoard`), the rules are:

1. **No vertical wrap.** Use `flex flex-nowrap items-center overflow-x-auto [&::-webkit-scrollbar]:hidden` for KPI strips, **never** `flex-wrap`. Wrapped headers steal vertical space from the content below.
2. **Children must be allowed to shrink.** Add `min-w-0` to every flex child that contains shrinkable content.
3. **Use `whitespace-nowrap`** on pill content + ellipsis (`truncate max-w-[Nch]`) on labels so individual pills don't grow vertically.
4. **Drop hard `min-w-[Npx]`** on pill items — let them shrink to their content width.
5. **Hide non-essential subtitle text on narrow widths** with a container query rule, e.g. `@container (max-width: 520px) { .pf-subtitle { display: none; } }` (see `styles.css:187`).
6. Use container-query units for header padding/gap so they tighten as the card narrows.

Example (`TopStatStrip.jsx`):
```jsx
<div
  className="flex flex-nowrap items-center overflow-x-auto [&::-webkit-scrollbar]:hidden"
  style={{ scrollbarWidth: "none", gap: "clamp(4px, 0.8cqw, 8px)" }}
>
  {/* pills */}
</div>
```

---

## 6. Charts

### Recharts (line / area / bar)

- Wrap the chart in `<ResponsiveContainer width="100%" height="100%">`.
- Parent must be `flex-1 min-h-0 min-w-0`.
- Don't set fixed pixel widths on the chart container.

### ReactFlow / `@xyflow/react`

ReactFlow's `fitView` only fits **on mount**. To make node graphs responsive:

1. Wrap in `<ReactFlowProvider>`.
2. Add a child component that uses `useReactFlow()` + `ResizeObserver` to call `fitView()` whenever the container resizes (debounced via `requestAnimationFrame`).
3. Set `minZoom={0.2}` so it can zoom out for narrow cells.
4. Use `fitViewOptions={{ padding: 0.15 }}` to leave breathing room.

Reference: `src/features/monitoring/components/powerflow/PowerFlowBoard.jsx` — the `FitViewOnResize` component.

Inside flow nodes themselves: use `cqw` (relative to the chart container, which is the `cq-card`), never `vw`.

---

## 7. Color palette

Use the Tailwind theme variables for general-purpose color: `gp-emerald-*` (greens), `gp-slate-*` (neutrals).

Card-specific accents are inline hex values applied to `borderLeftColor` and value text:

| Domain | Border & value | Notes |
|---|---|---|
| Generation (positive) | `#00a691`, `#00a63e`, `#008558` | Active = solid emerald |
| DG / warning | `#f50000`, `#ba1a1a` | Red accents |
| Air Quality | `#006fee`, `#006fed` | Blue |
| Solar (gradient pill) | `from-[#f59e0b] to-[#f97316]` | Amber→orange |
| Grid (gradient pill) | `from-[#2563eb] to-[#1d4ed8]` | Blue gradient |
| BESS (gradient pill) | `from-[#facc15] to-[#eab308]` | Yellow |
| Savings | `from-[#10b981] to-[#059669]` | Emerald |

Pick from this palette in new pages to maintain visual cohesion.

---

## 8. File organization

```
src/features/<feature>/
  components/
    <Feature>Dashboard.jsx          # Top-level grid layout
    layout/                         # Page chrome (TopNav, etc.)
    kpi/                            # Small metric cards
    charts/                         # Line/area/bar charts
    <subdomain>/                    # Domain-specific clusters
      <Subdomain>Board.jsx
      nodes/                        # ReactFlow nodes (if applicable)
      edges/                        # ReactFlow edges
  data/
    mockData.js                     # Demo data
  hooks/
    use<Feature>Data.js             # Centralized data hook
```

**Data flow:** Every card on a page reads from a single `use<Feature>Data()` hook. No per-card fetching. The hook returns the full demo/api payload; each card destructures its slice.

---

## 9. Examples — match the closest one to your task

| You're building… | Copy the structure of |
|---|---|
| 2-card vertical stack | `kpi/GenerationKpiStack.jsx` |
| 2×2 grid of small cards | `kpi/AirQualityGrid.jsx` |
| Narrow column with 5+ stacked cards | `kpi/EmissionsKpiColumn.jsx` (uses `min(cqh, cqw)`) |
| Wide card with internal header + chart | `powerflow/PowerFlowBoard.jsx` (header compression + ReactFlow resize) |
| Gradient KPI pill strip | `powerflow/TopStatStrip.jsx` |
| Single number with delta + subtitle | `kpi/GenerationKpiStack.jsx` (`GenerationCard`) |
| Card with progress bar | `kpi/EmissionsKpiColumn.jsx` (`EmissionsCard`) |

Adapt data binding, accent color, and label text. Don't redesign the chrome.

---

## 10. Gotchas — things that have already burned us

1. **Missing `min-h-0` / `min-w-0`** on a flex/grid descendant → child won't shrink, container queries silently break, content overflows.
2. **Using `flex-wrap` for in-card KPI strips** → strip wraps to a second row, eating vertical space from the content below. Use `flex-nowrap` + `overflow-x-auto`.
3. **Using `vw`/`vh` inside a card** → font scales with the viewport instead of the card. Wrong dimension on small screens. Always use `cqh`/`cqw` (with `cq-card` set on the card).
4. **Using media queries** for component-internal layout → the same component renders in cells of different sizes; media queries only know about the viewport. Use container queries.
5. **`min-w-[Npx]` on pills/items that should shrink** → blocks flex shrinking, forces wrap or overflow. Drop the min-width and rely on natural content width.
6. **Hardcoded negative margins** (e.g. `mr-[-120px]`) for visual layout → confuse `fitView` and other measurement-based layout systems. Use proper flex/positioning.
7. **`fitView` on ReactFlow without a resize observer** → diagram fits on mount, then overflows whenever the container resizes. Always pair `fitView` with the `ResizeObserver` pattern in `PowerFlowBoard.jsx`.
8. **Pure `cqh` font sizing on narrow tall cards** → font scales with height while width stays constrained, content overflows horizontally. Use `min(cqh, cqw)` instead.

---

## 11. Quick checklist for a new dashboard page

- [ ] Define the grid in `styles.css` with fixed `fr` ratios.
- [ ] Each cell wrapper has `minHeight: 0, minWidth: 0` and explicit `gridColumn` / `gridRow`.
- [ ] Every card has `cq-card pad-cq min-h-0 min-w-0 overflow-hidden rounded-[8px] bg-white shadow-[32px_0_64px_rgba(60,71,90,0.04)] border-l-[6px]` + inline `borderLeftColor`.
- [ ] All in-card text uses `text-cq-*` utilities (never `vw`).
- [ ] Narrow stacked columns use `min(cqh, cqw)` clamps for fonts/spacing.
- [ ] Internal header rows are `flex-nowrap` with `min-w-0` on shrinkable children.
- [ ] Charts use `ResponsiveContainer` (Recharts) or the `FitViewOnResize` pattern (ReactFlow) with `minZoom={0.2}`.
- [ ] Data flows through one `use<Feature>Data()` hook.
- [ ] Tested at 1920 / 1440 / 1280 / 1024 / 768px viewport widths and verified by live-resizing the window.
