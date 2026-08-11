# Changelog

All notable changes to the Staffology Design System.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the system uses semantic versioning.

---

## [2.0.0] — In progress

Major visual consistency overhaul. No flow, logic, IA, or copy changes — visual layer only.

### Patch (after initial v2.0 handoff, in response to dev feedback)

**Added**

- **Layout primitives**: `Stack`, `Grid`, `Container` in `Primitives.tsx`. Closes the gap where v2.0 had no DS-owned replacement for MUI Grid or ad-hoc styled-component layout containers. The dev can now exit MUI Grid (~92 files using it) without keeping it as a layout dependency.
- **`--container-sm/md/lg/xl` tokens** for Container max-widths (40 / 48 / 64 / 80 rem).
- **`--border-thin` / `--border-thick` tokens** (1px / 2px) so border widths are referenced by name, not hardcoded.
- **Dark mode preview** at the bottom of `colors_and_type.css`, under `[data-theme="dark"]`. NOT wired into components — purely a v2.1 draft showing the palette extends coherently to dark. See the section header in the CSS file for the full activation checklist needed in v2.1.

**Changed**

- **Font sizes and spacing tokens converted from px to rem** to respect browser-level font scaling (WCAG 2.2 AA accessibility requirement). 1rem = 16px (default html font-size).
- **Border widths, radius values, shadow offsets, and the touch-target floor stay in px** — these should not scale with text size.
- **Component-derived size tokens** (`--btn-height-*`, `--input-height-*`, `--row-data`, `--row-comfortable`) converted to rem so component sizing scales with text.

**Out of scope (explicitly rejected, deferred to v2.1)**

- Semantic role-token layer (e.g. `--text-primary`, `--bg-page`). Components reference raw tokens directly in v2.0. Role tokens are premature abstraction without a committed driver (dark mode, theming, multi-brand). When/if dark mode becomes a real v2.1 goal, the refactor is mechanical and scriptable.
- Wired dark mode (switching mechanism, component audit). Only the palette draft is included in v2.0 as a preview.
- App-level concerns: Formik adapters, multi-select Combobox API, Textarea, SearchInput. These live in the app codebase as local shims and promote to the DS only if patterns repeat across the codebase.

### Added (in initial v2.0)

- **Application Guidelines** document defining when to use each token and component.
- **Color application rule**: single-instance (cyan) vs mass-instance (navy). Resolves the inconsistency of v1.1 where the same color was used for both CTAs and dense controls.
- **Density system**: `comfortable` (56px row, used in listings and dashboards) and `data` (40px row, used in payroll and candidate tables).
- **Status semantic mapping** for the 6 status families with explicit business-state coverage (Active, Pending, Failed, Filled, Payroll Sent, etc.).
- **Tab system**: pill for primary page nav, underline for sub-nav. Replaces the 4 different tab styles coexisting in v1.1.
- **Mono font stack** (`JetBrains Mono`) for IDs, SSN, EIN, monetary values, and code references.
- **Pattern components**: Donut card, Stat split card, Service Order card, Inner sidebar (with collapsable groups), Stat summary banner, Horizontal stepper, Permission matrix, Region/Site tree, Filter row, Stat card, EOR/Agency card, Empty state.
- **Base components**: Table, Modal, Tabs, Select/Combobox, DatePicker, DateRangePicker, Toast, Tooltip, Dropdown menu, Pagination, Skeleton, Breadcrumb, StatusPill.

### Changed

- Primary CTA color shifts to cyan brand (`#03A9FC`), not navy. Cyan is now reserved for one focal interactive element per viewport.
- Checkboxes, toggles, radios in selected state now use navy (`#1E3655`), not cyan. Prevents the "sea of cyan" effect when many controls are visible simultaneously.
- Component primitives migrated from JSX to TypeScript + styled-components, matching the production stack (React + Vite + styled-components).
- Table column headers no longer use tinted backgrounds. Clean divider below header only — closer to Linear/Stripe patterns.
- Input labels always above the input. Floating labels (Material Design) deprecated.

### Removed

- Tailwind, shadcn, Next.js references. The production stack uses styled-components.
- Avenir, Calibre, Montserrat from product UI. Reserved for logo/marketing.
- Cyan from oversized "Generate Payroll" style CTAs (the root visual inconsistency in production).

### Out of scope (deferred to v2.1)

- Dark mode
- Storybook deployment
- Figma library synchronization

---

## [1.1.0] — Previous

### Added

- 6 primitive components in JSX (Button, Input, Card, Badge, Avatar, Icon).
- Tokens in `colors_and_type.css`: primary navy ramp, neutrals, secondary blues, cyan, orange, status (success, warning, error, pending, completed), gradient.
- Typography scale locked to **Inter** with `letter-spacing: -0.8px` on headlines.
- Shadow system with 5 semantic levels: strong, mid-strong, regular, larger, modal/popup.
- Radius tokens: `16px` for cards, `8px` for inputs.
- Spacing scale based on 4px multiples: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 128, 160, 192, 256.
- Avatar sizes: 32, 48, 64 (rounded).
- Lucide icons at 5 sizes: 12, 16, 24, 48, 56.
- Visual specs (60+ PNGs) for Buttons, Forms, Cards, Tables, Modals, Feedback & Status, Navigation, Effects, Icons.

### Locked

- Inter as the only product UI typeface.
- Navy `#0c2647` as the brand anchor.
- Sentence case for all UI copy.

---

## [1.0.0] — Initial

- First DS package derived from a generic ecommerce template.
- Tokens, typography scale, and core primitives established.
- Branding adapted for Staffology context but with leftover ecommerce assets (product cards for headphones, sneakers, real estate) that were not removed.
