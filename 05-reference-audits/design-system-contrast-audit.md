# Design System — Color Contrast / WCAG 2.1 AA Audit

**For:** Irene (design) · **Scope:** color tokens & hex values in `src/design-system/colors_and_type.css`, focused on the highest-traffic components (text fields, buttons, status pills, body text). **Light theme** (the implemented default).

**Method:** WCAG 2.1 relative-luminance contrast formula, computed exactly for each foreground/background token pairing as actually used in components.

> ⚠️ **Bottom line: several core tokens are *not* WCAG 2.1 AA compatible.** The most impactful failures are **every UI border** (text fields, cards, tables, dividers, focus ring) and the **primary brand cyan** used for buttons/links. This is also the root cause of the "borders disappear on bright/external monitors" reports — the borders are so low-contrast they only survive on a well-calibrated display.

**Relevant success criteria**
- **1.4.3 Contrast (Minimum) — AA:** text needs **4.5:1** (3:1 for large text ≥18.66px bold / 24px).
- **1.4.11 Non-text Contrast — AA:** UI component boundaries & states (input borders, focus rings, etc.) and meaningful graphics need **3:1**.
- **2.4.7 Focus Visible** (related): the focus indicator must be perceivable.

---

## A. UI borders & boundaries — ❌ systemic fail (need 3:1)

| Usage | Tokens | Ratio | Status |
|---|---|---|---|
| **Text field border (resting)** | `--neutral-300` `#DEE2E6` on white | **1.30:1** | ❌ |
| Text field border (hover) | `--neutral-400` `#CED4DA` on white | **1.49:1** | ❌ |
| Divider / table border | `--neutral-200` `#E9ECEF` on white | **1.19:1** | ❌ |
| Card border | `--neutral-300` on `--neutral-50` | **1.26:1** | ❌ |
| **Focus ring** | `--brand-100` `#E0F5FE` on white | **1.13:1** | ❌ |
| Disabled border | `--neutral-200` on `--neutral-100` | **1.12:1** | ❌ |

**Every box/field boundary in the product is between 1.1–1.5:1** — far below the 3:1 minimum. The focus ring (1.13:1) is effectively invisible, which is also a keyboard-accessibility concern.

## B. Text on white (need 4.5:1 body)

| Token | Hex | Ratio | Status |
|---|---|---|---|
| `--neutral-900` | `#212529` | 15.43:1 | ✅ |
| `--neutral-800` | `#343A40` | 11.51:1 | ✅ |
| `--neutral-700` | `#495057` | 8.18:1 | ✅ |
| `--neutral-600` | `#6C757D` | 4.69:1 | ✅ (just) |
| **`--neutral-500` (placeholder text)** | `#ADB5BD` | **2.07:1** | ❌ |
| **`--brand` as text/link** | `#03A9FC` | **2.60:1** | ❌ |
| `--success-500` as text | `#639922` | 3.44:1 | ❌ |
| `--warning-500` as text | `#BA7517` | 3.72:1 | ❌ |
| `--pending-500` as text | `#4976F4` | 4.05:1 | ❌ |
| `--error-500` as text | `#A32D2D` | 7.07:1 | ✅ |
| `--info-500` as text | `#185FA5` | 6.52:1 | ✅ |

> The `--*-500` status colors are fine as **dots / icons / large text** (they meet 3:1 — see §E), but **fail as small body text** on white. Placeholder text (`--neutral-500`) fails outright.

## C. Button / solid-fill text — white foreground (need 4.5:1)

| Fill | Hex | Ratio | Status |
|---|---|---|---|
| **Primary CTA `--brand`** | `#03A9FC` | **2.60:1** | ❌ |
| `--brand-hover` | `#0490D9` | 3.50:1 | ❌ |
| `--brand-active` | `#0277B6` | 4.86:1 | ✅ |
| **`--warning-500` (warning button)** | `#BA7517` | **3.72:1** | ❌ |
| `--success-500` (solid badge) | `#639922` | 3.44:1 | ❌ |
| `--primary-900` (navy) | `#0A1533` | 17.98:1 | ✅ |
| `--neutral-600` | `#6C757D` | 4.69:1 | ✅ |
| `--error-500` | `#A32D2D` | 7.07:1 | ✅ |
| `--info-500` | `#185FA5` | 6.52:1 | ✅ |

> The **primary CTA button** (white text on `--brand` cyan) is the headline failure here at 2.60:1 — only `--brand-active` `#0277B6` and darker clear 4.5:1.

## D. Status pills — ✅ all pass (text on tinted bg)

`--*-800` text on `--*-100` background ranges **8.2:1 → 12.3:1** (success/warning/error/info/pending), and neutral `--neutral-800` on `--neutral-200` = 9.7:1. These are well-built — no change needed.

## E. Status dots / icons — ✅ all pass (need 3:1)

`--*-500` dot on `--*-100` background: success 3.01, warning 3.24, pending 3.59, info 5.70, error 6.13. All clear 3:1. (Note success/warning sit right at the line — fine, but no headroom.)

---

## Suggested direction (for design to decide — nothing changed yet)

These are **candidate hexes that hit the thresholds**, not final decisions:

**1. Borders / boundaries (→ 3:1).** A strict-AA border on white needs to be ~`#8A929B` or darker:

| Candidate | Ratio vs white |
|---|---|
| `#ADB5BD` (`--neutral-500`) | 2.07:1 (still ❌, but ~1.6× more visible than today) |
| `#959DA5` | 2.75:1 |
| **`#8A929B`** | **3.15:1 ✅** (lightest that passes) |
| `#838B94` | 3.45:1 ✅ |

A true 3:1 border is noticeably darker than today's hairline. Two paths for Irene: (a) **strict AA** → adopt ~`#8A929B` for field/control borders; (b) **pragmatic** → at least darken toward `--neutral-500`, which roughly doubles visibility and survives most external monitors, and reserve full 3:1 for focus/active states. The **focus ring** specifically should move off `--brand-100` to a 3:1 indicator.

**2. Primary brand cyan (→ 4.5:1 for text/fills).** `#0277B6` (`--brand-active`) is the lightest cyan that passes white text (4.86:1). Options: use a darker brand for button fills + cyan text/links, or pair cyan with dark (navy) text instead of white.

| Candidate | white-on-fill |
|---|---|
| `#03A9FC` (`--brand`) | 2.60:1 ❌ |
| `#0277B6` (`--brand-active`) | 4.86:1 ✅ |
| `#0267A0` | 6.09:1 ✅ |

**3. Placeholder text (→ 4.5:1).** `--neutral-500` `#ADB5BD` (2.07:1) → use `--neutral-600` `#6C757D` (4.69:1) or darker.

**4. Status `--500` as text.** Keep `--500` for dots/icons/large; for small status *text* on white, use the `--800` variants (which already pass) or darken the `--500`s.

---

*Audit only — no code or tokens were modified. Ratios computed via the WCAG 2.1 formula against the hex values in `colors_and_type.css`.*
