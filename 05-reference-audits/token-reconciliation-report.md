# Token Reconciliation Report -- Wave 1

> **Runtime source:** `src/providers/theme/Ui-Theme.provider.tsx` lines 9-61 (`:root` block)
> **DS source:** `/tmp/phase1-review/phase-1-handoff/reference/v2.0-kit/colors_and_type.css` (`:root` block)
> **Generated:** 2026-05-18

---

## Divergences (DS wins)

Tokens that exist in both files under the same `--name` but carry **different values**.
The DS is Irene-authored and takes precedence. The primary scale shifted from
a cyan/blue ramp to a navy ramp; neutrals shifted from pure grays to Bootstrap-
derived cool grays.

| Token | Runtime value (old) | DS value (new) | Visual impact | Decision |
|---|---|---|---|---|
| `--primary-900` | `#014a6b` | `#0A1533` | Darkest primary shifts from deep teal to dark navy | DS wins (Irene-authored) |
| `--primary-800` | `#0163a4` | `#0C2647` | Dark primary shifts from medium blue to navy | DS wins (Irene-authored) |
| `--primary-700` | `#0285c7` | `#1E3655` | Primary text/structure shifts from bright blue to muted navy | DS wins (Irene-authored) |
| `--primary-600` | `#0296dd` | `#39495D` | Interactive primary shifts from vivid cyan-blue to slate-navy | DS wins (Irene-authored) |
| `--primary-500` | `#03A9FC` | `#445469` | Main primary shifts from brand cyan to mid-tone navy; brand cyan now lives in `--brand` | DS wins (Irene-authored) |
| `--primary-200` | `#98dcfe` | `#C7CFD9` | Light primary shifts from light cyan to cool light gray | DS wins (Irene-authored) |
| `--primary-100` | `#c9edfe` | `#E8ECF2` | Lightest primary shifts from pale cyan to near-white cool gray | DS wins (Irene-authored) |
| `--neutral-900` | `#1a1a1a` | `#212529` | Body text shifts from pure dark to slightly lighter cool gray | DS wins (Irene-authored) |
| `--neutral-800` | `#2d2d2d` | `#343A40` | Secondary text shifts lighter with cool undertone | DS wins (Irene-authored) |
| `--neutral-700` | `#404040` | `#495057` | Helper text shifts lighter with blue undertone | DS wins (Irene-authored) |
| `--neutral-600` | `#525252` | `#6C757D` | Muted labels and helper text shift noticeably lighter | DS wins (Irene-authored) |
| `--neutral-500` | `#666666` | `#ADB5BD` | Mid-tone gray shifts dramatically lighter (placeholder text, disabled states) | DS wins (Irene-authored) |
| `--neutral-400` | `#999999` | `#CED4DA` | Light gray shifts lighter (borders, dividers may be affected) | DS wins (Irene-authored) |
| `--neutral-300` | `#cccccc` | `#DEE2E6` | Border gray shifts slightly lighter with cool tone | DS wins (Irene-authored) |
| `--neutral-200` | `#e6e6e6` | `#E9ECEF` | Light border/divider shifts slightly with cool tone | DS wins (Irene-authored) |
| `--neutral-100` | `#f2f2f2` | `#F8F9FA` | Background tint shifts lighter (cards, table alternating rows) | DS wins (Irene-authored) |
| `--neutral-50`  | `#f9f9f9` | `#FAFBFC` | Lightest background nudges very slightly lighter | DS wins (Irene-authored) |
| `--shadow-strong` | `0 8px 32px rgba(0, 0, 0, 0.12)` | `0 0 1px rgba(33,37,41,0.32), 0 4px 6px rgba(33,37,41,0.20)` | Tighter, more defined shadow; modals/elevated cards look crisper | DS wins (Irene-authored) |

**Total divergences: 17**

---

## Tokens removed (exist in runtime, not in DS)

Tokens present in the runtime `:root` block that have **no same-name counterpart** in the DS CSS.
These will be dropped when the runtime block is removed; any component references must be migrated.

| Token | Runtime value | Replacement in DS | Notes |
|---|---|---|---|
| `--primary-400` | `#35bafd` | No direct replacement; consider `--brand` (`#03A9FC`) or `--brand-hover` (`#0490D9`) | DS removed 400/300/50 stops from primary; primary is now navy, not cyan |
| `--primary-300` | `#66cbfd` | No direct replacement; consider `--brand-100` (`#E0F5FE`) for light brand tint | Same as above |
| `--primary-50`  | `#e4f6ff` | `--brand-50` (`#F0FAFF`) for lightest brand tint | Same as above |
| `--js-blue` | `#03A9FC` | `--brand` (`#03A9FC`) | Identical value; rename references from `--js-blue` to `--brand` |
| `--label-gray` | `#707070` | `--neutral-600` (`#6C757D`) or `--neutral-700` (`#495057`) | Pick based on contrast needs; `--neutral-600` is closest in lightness |
| `--status-success` | `#22c55e` | `--success-500` (`#639922`) | Renamed and recolored; green shifts from vivid emerald to olive-green |
| `--status-warning` | `#f59e0b` | `--warning-500` (`#BA7517`) | Renamed and recolored; amber shifts from bright to muted warm brown |
| `--status-error` | `#ef4444` | `--error-500` (`#A32D2D`) | Renamed and recolored; red shifts from vivid to deep brick red |
| `--status-info` | `#3b82f6` | `--info-500` (`#185FA5`) | Renamed and recolored; blue shifts from bright to dark navy blue |
| `--background-default` | `#ffffff` | `--white` (`#FFFFFF`) | Identical value; rename references |
| `--background-paper` | `#ffffff` | `--white` (`#FFFFFF`) | Identical value; rename references |
| `--background-secondary` | `#f9f9f9` | `--neutral-100` (`#F8F9FA`) | Near-identical; slight cool shift |
| `--shadow-light` | `0 1px 3px rgba(0, 0, 0, 0.1)` | `--shadow-regular` (`0 1px 8px rgba(0, 0, 0, 0.03)`) | Wider but softer shadow; review visual delta |
| `--shadow-medium` | `0 4px 12px rgba(0, 0, 0, 0.1)` | `--shadow-mid-strong` (`0 0 1px rgba(33,37,41,0.08), 0 2px 2px rgba(33,37,41,0.06)`) | DS version is subtler; review cards/dropdowns |
| `--border-radius-sm` | `4px` | `--radius-sm` (`8px`) | Renamed; DS value is 2x larger (more rounded) |
| `--border-radius-md` | `8px` | `--radius-md` (`12px`) | Renamed; DS value is 50% larger |
| `--border-radius-lg` | `12px` | `--radius-lg` (`16px`) | Renamed; DS value is 33% larger |
| `--border-radius-xl` | `16px` | `--radius-lg` (`16px`) for same value, or `--radius-full` (`999px`) for pill | Renamed; exact 16px match is `--radius-lg` |

**Total removed: 18**

---

## New tokens in DS (not in runtime)

The v2.0 design system introduces a significant number of new token categories that have no
equivalent in the runtime block:

- **Brand scale**: `--brand`, `--brand-hover`, `--brand-active`, `--brand-100`, `--brand-50` -- dedicated brand tokens replacing the overloaded primary/js-blue usage.
- **Secondary blue**: `--blue-500`, `--blue-100`, `--blue-800` -- reserved for data viz and illustrations.
- **Status expanded**: Each status now has a 3-stop scale (`-500`, `-100`, `-800`) plus a new `--pending-*` status category.
- **Avatar palette**: 6 color pairs (`--av-blue-*`, `--av-amber-*`, `--av-purple-*`, `--av-coral-*`, `--av-teal-*`, `--av-pink-*`) for fallback avatar colors.
- **Typography**: Full type system with `--font-sans`, `--font-mono`, font sizes (`--fs-h1` through `--fs-micro`), weights (`--fw-regular` through `--fw-bold`), line heights (`--lh-*`), and letter spacing (`--ls-*`).
- **Spacing**: 4px-base rem scale (`--space-1` through `--space-32`) plus semantic spacing tokens (`--space-card-padding`, `--space-section`, `--space-form-gap`, `--space-page-padding`).
- **Borders**: `--border-thin`, `--border-thick`.
- **Shadows expanded**: `--shadow-mid-strong`, `--shadow-regular`, `--shadow-elevated`, `--shadow-modal`.
- **Radius**: `--radius-full` (`999px`) for pill shapes.
- **Density**: Row height tokens (`--row-data`, `--row-comfortable`) with padding companions.
- **Motion**: `--motion-fast`, `--motion-base`, `--motion-slow`, `--motion-ease`.
- **Z-index**: Full z-index scale (`--z-base` through `--z-tooltip`).
- **Component tokens**: Focus ring (`--focus-ring`, `--focus-border`), button heights (`--btn-height-*`), input heights (`--input-height-*`), touch target minimum (`--touch-min`).
- **Layout containers**: `--container-sm` through `--container-xl`.
- **Explicit black/white**: `--white`, `--black`.
- **Dark mode preview** (not yet wired): `[data-theme="dark"]` override block with surface, text, border, and adjusted color tokens.

---

## Identical tokens

Tokens that share the **exact same name and value** in both files.

| Token | Value |
|---|---|
| _(none)_ | -- |

**Every token that shares a name between the two files has a different value.**
The DS completely replaced the color palette (cyan-primary to navy-primary, pure
grays to cool grays). No runtime token survived unchanged.

Note: `--js-blue` (`#03A9FC`) matches the DS `--brand` (`#03A9FC`) in value but
under a different name, so it is categorized as "removed" with a rename migration path.

---

## Summary

| Category | Count |
|---|---|
| Divergent (same name, different value) | 17 |
| Removed (runtime only, needs migration) | 18 |
| New in DS (not in runtime) | 80+ tokens across 15 categories |
| Identical (same name and value) | 0 |
| **Total runtime tokens audited** | **35** |

### Key migration risks

1. **Primary scale semantic shift**: `--primary-*` changed from a cyan scale (brand color) to a navy scale (structural color). Components using `--primary-500` as the brand accent will get navy instead of cyan -- they must switch to `--brand`.
2. **Neutral palette shift**: All 10 neutral stops changed. The DS uses Bootstrap-derived cool grays instead of pure grays. Overall the palette is lighter at mid-tones (`--neutral-500`: `#666` -> `#ADB5BD`), which will reduce text contrast in some spots -- verify WCAG AA compliance.
3. **Status color rename + recolor**: `--status-*` renamed to `--{status}-500` and colors shifted to less saturated, more muted tones. All status badge, chip, and alert components need token renames.
4. **Border radius increase**: Every radius step is larger in the DS (sm: 4->8, md: 8->12, lg: 12->16). Components will appear more rounded.
5. **Shadow redefinition**: All three runtime shadows are replaced by a new 5-shadow system with different characteristics. Cards and modals will look different.

---

## Wave 1 Completions (post-reconciliation)

### Removed-token migration (completed in Wave 1)

All 18 removed tokens have been migrated in `src/` (0 remaining references outside `design-system/`):

| Removed Token | Replacement | Hits Fixed |
|---|---|---|
| `--primary-400` | `--brand` | 10 |
| `--primary-300` | `--brand` | 8 |
| `--primary-50` | `--brand-50` | 20 |
| `--js-blue` | `--brand` | 43 |
| `--label-gray` | `--neutral-600` | 5 |
| `--status-success` | `--success-500` | 9 |
| `--status-warning` | `--warning-500` | 22 |
| `--status-error` | `--error-500` | 30 |
| `--status-info` | (no exact hits) | 0 |
| `--background-default` | `--white` | 1 |
| `--background-paper` | (already 0) | 0 |
| `--background-secondary` | `--neutral-100` | 1 |
| `--shadow-light` | `--shadow-regular` | 4 |
| `--shadow-medium` | (already 0) | 0 |
| `--border-radius-sm` | `--radius-sm` | 1 |
| `--border-radius-md` | (already 0) | 0 |
| `--border-radius-lg` | (already 0) | 0 |
| `--border-radius-xl` | (already 0) | 0 |

Additionally fixed 21 `--status-X-NNN` references (e.g. `--status-error-500` -> `--error-500`)
that used an incorrect prefix. These were never in either the old runtime or the DS but had
correct DS values as CSS fallbacks.

### Neutral-500 AA contrast remediation (completed in Wave 1)

`--neutral-500` shifted from `#666666` (4.57:1 on white, passes AA) to `#ADB5BD` (2.48:1 on
white, fails AA). All 78 text-color uses of `--neutral-500` in `src/` were repointed to
`--neutral-600` (`#6C757D`, 4.64:1 on white, passes AA). The DS token `--neutral-500` remains
valid for non-text purposes (borders, disabled fills, icon tints on colored backgrounds).

### Primary-vs-brand audit (deferred to Wave 2)

**Decision: (b) Defer to Wave 2.**

246 `--primary-*` references remain in `src/`. These tokens now resolve to navy (structural)
instead of cyan (brand). Components that used `--primary-500` (`#03A9FC` -> `#445469`) as a
brand accent (buttons, active tabs, links, focus states) will render navy until Wave 2 lands.

**Temporary visual state**: brand-accent elements appear navy instead of cyan. This is a
known, accepted regression confined to components that Wave 2 migrates to the DS primitives.

**Why Wave 2**: the densest brand-accent users are `ui/Button.tsx` (16 hits),
`StaffologyTabSystem.tsx` (12 hits), and form components -- all Wave 2 migration targets.
Auditing and reclassifying 246 refs duplicates work that Wave 2 performs component-by-component
with proper DS primitive replacement.

**Wave 2 scope**: for each `--primary-*` reference, classify as:
- **Brand accent** (was cyan, should be `--brand` / `--brand-hover` / `--brand-50`) -> migrate
- **Structural** (headers, body text weight, mass-instance controls) -> keep as `--primary-*`

Breakdown by stop:
- `--primary-900`: 22 (mostly structural -- headings, dark text)
- `--primary-800`: 9 (likely structural)
- `--primary-700`: 8 (mixed)
- `--primary-600`: 16 (mixed -- some hover states, some structural)
- `--primary-500`: 108 (majority brand-accent -- buttons, tabs, links, active states)
- `--primary-200`: 51 (light accents and borders -- likely brand or mixed)
- `--primary-100`: 32 (hover backgrounds -- likely brand-50 candidates)
