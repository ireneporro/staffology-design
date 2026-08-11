# card-ui ⇄ Design System v2.0 — Implementation Deviations & Open Questions

**For:** Irene (DS owner) · **From:** card-ui FE · **Date:** 2026-06-04
**Pairs with:** `design-system-contrast-audit.md` (the WCAG audit)

---

## How to read this

During the card-ui migration we found places where the **shipped implementation** has drifted from — or run ahead of — the **published v2.0 spec** (`CHANGELOG.md`, `Application-Guidelines.md`, `token-reconciliation-report.md`, and the `global-styles-system` showcase). None of this is on fire; we just want the DS to be the source of truth, so each item needs a ruling from you:

- **Part A — Spec deviations.** The code does more/other than the spec says. For each: **bless it into the spec**, or **tell us to change the code**.
- **Part B — Open design questions.** Color/a11y judgment calls we can't make unilaterally (especially with the cyan→navy change coming).
- **Part C — FYI.** Your *own* artifacts (showcase vs. prose docs) are out of sync.

Every item cites `file:line` so your devs can jump straight to it.

---

## Part A — Implementation diverges from the v2.0 spec

### A1. Button ships **7 variants**; the spec defines **3**

| | Variants | Sizes |
|---|---|---|
| **Your spec** (ButtonsSection + Application-Guidelines) | `primary` · `secondary` · `tertiary` | `small` · `medium` · `large` |
| **Shipped** (`Primitives.tsx` Button) | `primary` · `secondary` · `tertiary` · `danger` · `danger-filled` · `warning` · `ghost` | `sm` · `md` · `lg` |

The 4 extra variants exist because the spec describes destructive/warning treatments **by context** ("outlined-error in toolbars, filled-error in modals, never cyan for delete") rather than as named variants. We formalized them:
- `danger` = outlined-error · `danger-filled` = filled-error → these just *name* your context rules.
- `warning` = **amber filled** — genuinely new; used for backup-order CTAs. Not in any spec doc.
- `ghost` = transparent/icon button — appears in some showcase sections, never formalized.

**Also:** there is a **second, legacy Button** at `src/design-system/components/Button.tsx` with a *different* API again — variants `primary/secondary/tertiary/danger/success/ghost/warning/outline`, sizes `xs/sm/md/lg/xl`, `startIcon/endIcon` (not `iconLeft/iconRight`), a `customStyles` passthrough, and some hardcoded hex fallbacks. The barrel exports the *Primitives* Button, so this one is drift we want to retire.

> ➤ **ASK:** Bless `danger` / `danger-filled` / `warning` / `ghost` as official v2.x variants (we'll write usage rules), or have us collapse any back to context-rules? And confirm we may **delete** the legacy `components/Button.tsx`.

### A2. Badge ships extra modifiers

Shipped `Badge` (`Primitives.tsx`): variants `brand/success/warning/error/info/pending/neutral`, **plus** `solid` (filled `--500` bg + white text; brand-solid uses `--brand-cta`), `dot` (default **on**), and `onClick` (renders an accessible `role="button"`). The spec describes StatusPill thoroughly but doesn't define these Badge modifiers.

> ➤ **ASK:** Fold `solid` / `dot` / `onClick` into the Badge spec as-is?

### A3. Two `Tabs` and two `Table` implementations exist

Both `BaseComponents.tsx` (spec-shaped: `items`/`activeId`, density prop) and `components/` (different: `tabs`/`activeTab`, `ellipsis`/fixed-layout, per-tab color) ship simultaneously, with **different prop names and different default variants**. Consumers can hit either. This is internal drift, not a spec gap — but we need you to declare which API is canonical so we can retire the other.

> ➤ **ASK:** Which Tabs API and which Table API is canonical? (We'll migrate everything to it and delete the loser.)

### A4. ⭐ We shipped the **v2.1 semantic role-token layer early** (the big one)

Your `CHANGELOG.md` explicitly marks the **semantic role-token layer** (`--text-primary`, `--bg-page`, etc.) as **rejected from the v2.0 Patch and deferred to v2.1** ("components reference raw tokens directly in v2.0"). To pass WCAG AA *now*, we implemented that layer anyway (our internal "Patch 2"). New tokens shipped:

| Group | Tokens |
|---|---|
| **Text roles** | `--text-primary` `--text-secondary` `--text-placeholder` `--text-disabled` `--text-inverse` `--text-link` `--text-link-hover` |
| **Border roles** | `--border-default` (#8A929B, 3.15:1) · `--border-subtle` (#E9ECEF) · `--border-strong` (#6C757D) |
| **Interaction cyan** | `--brand-cta` (=brand-700 #0277B6, white-text 4.86:1) · `--brand-cta-hover` (800) · `--brand-cta-active` (900) |
| **Full brand scale** | `--brand-50 … --brand-900` (was just a couple of anchors) |
| **Focus** | `--focus-ring` (white-inner + brand-700-outer combo; replaced the old `--brand-100` ring at 1.13:1 — invisible) · `--focus-border` |

The driving rule we adopted: **`--brand`/`--brand-500` (#03A9FC) is identity-only** (logo, donut rings, banner headers, dots), and **`--brand-cta` (#0277B6) is interaction** (CTA fills, links, active tabs, focus) because white-on-#03A9FC is only 2.6:1 (fails). We then swept ~190 files moving interaction cyan to `--brand-cta`.

> ➤ **ASK:** Please pull this role-token layer into the **v2.1 spec** (or rename to your taste before it spreads further). Specifically confirm the **identity-cyan vs interaction-cyan split** is the intended model — it underpins the whole a11y pass.

### A5. `--primary-main` was undefined; we defined it

`--primary-main` was referenced by ~60 e-sign/PDF/signing usages but **never defined** (it silently fell back to non-compliant identity cyan). We set `--primary-main: var(--brand-cta)` (#0277B6) so those pass AA. Name is misleading (it's cyan, not navy).

> ➤ **ASK:** Keep `--primary-main → brand-cta`, or rename/retire it?

### A6. Your **Wave 2 "Primary-vs-brand audit" is effectively done**

`token-reconciliation-report.md` deferred this to Wave 2: 246 `--primary-*` refs resolving to navy, brand-accents needing migration to `--brand`. Our interaction-cyan sweep (A4) covered the brand-accent reclassification (buttons, active tabs, links, focus → `--brand-cta`). So that "accepted temporary regression" (brand accents rendering navy) should be resolved.

> ➤ **ASK:** Can we mark Wave 2 closed, or do you want a formal re-audit pass?

### A7. App-level components not in the named set (FYI, low priority)

`AddButton` (now the one canonical "add" button — secondary + Plus), `PageHeader`, `BackNavigationButton`, `TabPanelWrapper`, the `*Connected` card wrappers, and a standalone `CustomCheckbox` (separate from the `Checkbox` primitive). These are thin compositions of DS primitives, not new visual language — listing for completeness.

---

## Part B — Open design questions (please rule)

### B1. Big stat numbers render in identity cyan (fails as text)
`StatCard` headline number is `color: var(--brand)` (#03A9FC ≈ 2.6:1) — `StatCard.tsx:119`. Same pattern in `ManagedSitesPage.tsx:91`.
> ➤ Should large stat numbers be **`--brand-cta`**, **navy (`--primary-800`)**, or **`--neutral-900`**?

### B2. `StatCard` "selected" = full cyan fill + white text
`StatCard.tsx:77` fills the whole card `var(--brand)` and switches all text to white (≈2.6:1). The flagged contrast risk.
> ➤ Navy fill? `--brand-cta` fill? Or keep cyan but use an outline/tint selected-state instead of a full fill?

### B3. Emphasis text in cyan
Invoice numbers (`InvoiceCard.tsx:33`), totals (`TimesheetDayDetail.tsx:120`), section titles (`BillCodeFormPage.styles.ts:52`), avatar initials (`ClientDetailsView.tsx:61`, `ClientSelectionView.styles.ts:118`) — all `color: var(--brand)` text.
> ➤ Move emphasis **text** to `--brand-cta` (4.86:1) — confirm?

### B4. Checkboxes are cyan — contradicts your own spec
Your CHANGELOG: "checkboxes/toggles/radios selected → **navy** `#1E3655` (not cyan)." But `CustomCheckbox.tsx:29,31` uses `var(--brand)` fill. (The `Checkbox` *primitive* is already navy — only this one is wrong.)
> ➤ Confirm we fix `CustomCheckbox` to **navy** to match spec. (We think this is a straight bug.)

### B5. One toggle is cyan — same issue
`ToggleSettingsStyles.ts:112-119` (`switchSx`) sets the MUI Switch "on" color to `var(--brand)`. The DS `Toggle` (`BaseComponents.tsx:2319`) is already navy.
> ➤ Confirm we repoint `switchSx` to **navy** to match spec + the DS Toggle.

### B6. WC-catalog segmented control: hardcoded hex + weak active state
`AddWCCodeToCatalogDrawer.tsx:720-741` — active uses hardcoded `#0284c7`, inactive uses `var(--brand)`, distinguished only by an 8%-opacity cyan wash. Also uses `variant="outlined"` (not a real DS variant) so it's `sx`-styled.
> ➤ We'd like to tokenize this and make active/inactive clearer (e.g. filled `--brand-cta` active vs. plain outline inactive). OK?

### B7. Avatar fallbacks — already compliant (no action, FYI)
`avatarColorFromName` hashes into a 6-color tinted palette (`--av-*`, soft bg + dark fg) with navy reserved for the logged-in user — no cyan, all AA. Calling this out only because it was on the watch-list; it's good as-is.

### B8. The cyan→navy switch
We expect to move CTAs from cyan toward navy soon.
> ➤ Can you provide the **navy CTA palette** (fill / hover / active + the white-text contrast figures)? If we have it up front, we can flag a11y issues live as we apply it, instead of after.

---

## Part C — FYI: your own artifacts are out of sync

Your **runnable showcase** (`global-styles-system`) still ships the **older v1.1 palette** — blue primary `#4976F4`, orange/purple secondaries, a 3-variant Button sized `small/medium/large`. Your **v2.0 prose docs** (README/Application-Guidelines/the card-ui CSS) describe the **navy-primary + cyan-brand** system. So "the showcase" and "the spec" disagree on the palette and the Button API.

> ➤ Worth updating the showcase to the v2.0 navy/cyan system so there's a single visual source of truth (this would also settle A1's variant/size naming: `sm/md/lg` vs `small/medium/large`).

---

## Quick decision checklist

- [ ] A1 — bless 7 button variants (or trim) + delete legacy `components/Button.tsx`
- [ ] A2 — bless Badge `solid`/`dot`/`onClick`
- [ ] A3 — pick canonical Tabs + Table API
- [ ] A4 — adopt role-token layer into v2.1; confirm identity-vs-interaction cyan split
- [ ] A5 — keep/rename `--primary-main`
- [ ] A6 — close Wave 2 or re-audit
- [ ] B1–B3 — ruling on cyan stat numbers / selected fill / emphasis text
- [ ] B4–B5 — confirm checkbox + toggle → navy (we believe spec-bugs)
- [ ] B6 — approve segmented-control tokenization
- [ ] B8 — provide navy CTA palette + contrast figures
