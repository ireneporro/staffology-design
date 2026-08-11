# Staffology Design System

Reference documentation for the Staffology product design system. This file describes the v1.1 base and what's coming in v2.0.

## Status

- **v1.1** — current base. Tokens, 6 primitive components, 60+ visual specs. Documented in `CHANGELOG.md`.
- **v2.0** — in progress. Application Guidelines, expanded component library, refined color application rules, density system.

## Stack

The deliverable targets the existing Staffology frontend:

- React + Vite + TypeScript
- styled-components for styling
- No Tailwind, no shadcn, no Next.js

Tokens are delivered in two formats so the dev can pick the integration approach:

- `colors_and_type.css` — CSS variables, plug-and-play with styled-components via `var(--token-name)`.
- `theme.ts` (coming in v2.0) — JS object for `ThemeProvider` integration via `${({ theme }) => theme.colors.brand}`.

## Foundations

### Brand

- **Cyan `#03A9FC`** — the Staffology brand color. Used for single-instance interactive moments per viewport: primary CTA, logo, active nav pill, active tab underline, current pagination, focus rings, links. Never for mass-instance controls.

- **Navy `#1E3655` (primary-700)** — used for mass-instance controls (checked checkboxes, toggles on, radios selected), page titles, table column headers, body emphasis, totals bands, and the logged-in user avatar.

### Typography

- **Inter** for all product UI. No exceptions in v2.0.
- **JetBrains Mono** for IDs, SSN, EIN, monetary values, and code references.
- Minimum body size 14px. Metadata 12px. Column headers 12px uppercase with `letter-spacing: 0.05em`.
- Display headlines use `letter-spacing: -0.8px`.

Avenir, Calibre, and Montserrat are reserved for logo and marketing material. They are **not** part of the product UI.

### Color application

- **Single-instance elements** (one per viewport): use brand cyan.
- **Mass-instance controls** (many in a single view): use navy.
- **Banner identity**: cards with a colored top header (e.g. Service Order cards) may use cyan as identification, not as CTA.

### Density

Two row-height modes:

- **Comfortable**: 56px. Used for listings, dashboards, settings, profile detail.
- **Data**: 40px. Used for payroll batch, candidate lists, data-heavy tables.

### Tabs

- **Pill tabs** for primary page navigation.
- **Underline tabs** for in-card sub-navigation.

### Status semantics

| Status                     | Token                | Color     | Example use                                          |
| -------------------------- | -------------------- | --------- | ---------------------------------------------------- |
| Success                    | `--success-500`      | `#639922` | Active, Approved, Order Filled                       |
| Warning                    | `--warning-500`      | `#BA7517` | Pending, Filling Order, Awaiting Confirmation        |
| Error                      | `--error-500`        | `#A32D2D` | Failed, Archived (destructive)                       |
| Info                       | `--info-500`         | `#185FA5` | Payroll Sent, Reviewing                              |
| Pending (in progress)      | `--pending-500`      | `#4976F4` | Confirming, Preparing Pledges                        |
| Neutral                    | `--neutral-600`      | `#6C757D` | Submitting, Processing, Draft                        |

## Components

### v1.1 (already documented and specced)

- Button
- Input
- Card
- Badge
- Avatar
- Icon

These are migrated to TypeScript + styled-components in `Primitives.tsx`.

### v2.0 additions (in progress)

Base:

- Table
- Modal
- Tabs (pill + underline)
- Select / Combobox
- DatePicker / DateRangePicker
- Toast
- Tooltip
- Dropdown menu
- Pagination
- Skeleton
- Breadcrumb
- StatusPill (dot + label)

Patterns (derived from real Staffology screens):

- Donut card
- Stat split card
- Service Order card (with cyan banner header)
- Inner sidebar (card-shaped, with collapsable groups)
- Stat summary banner
- Stepper (horizontal, with icons)
- Permission matrix
- Region / Site tree
- Filter row
- Stat card
- EOR / Agency card
- Empty state (inline + page)

## Accessibility

WCAG 2.2 AA is non-negotiable.

- Text contrast 4.5:1, UI contrast 3:1
- Focus visible always
- Keyboard navigation complete
- Inputs always labelled
- Errors announced (not just colored)
- Touch targets ≥44px
- `prefers-reduced-motion` respected

Every color token is verified against its contrast pair before adoption.

## Anti-patterns

- Hardcoded hex values (use tokens).
- Cyan in oversized CTAs ("Generate Payroll" buttons, etc.).
- Floating labels inside inputs (Material Design style). Labels always above the input.
- Mixing radius 8 and 16 on nested cards.
- Using cyan as a warning or error indicator.
- Skipping focus-visible.
- Replicating 100+ screens in code. The deliverable is tokens + components. Screens update themselves once the dev applies them in the repo.

## Sanctioned MUI Survivors

Phase 1 migration eliminated MUI component sprawl. Three MUI packages remain as **wrapped engines** — the DS consumes them internally, no application code imports them directly:

| Package | DS Wrapper | Purpose |
|---------|-----------|---------|
| `@mui/x-data-grid` | `third-party/DataGrid.tsx` | Virtualized data grid |
| `@mui/material` (Dialog only) | `components/Dialog.tsx` | `styled(MuiDialog)` — portal, backdrop, focus-trap |
| `@mui/x-date-pickers` | *(direct, single site)* | DatePicker in DeviceFilterModal |

Theme infrastructure (`Ui-Theme.provider.tsx`, `mui-theme.ts`, `mui-typings.ts`) supports the Dialog engine.

**v2.1 candidate**: Native Dialog replacement (portal + backdrop + focus-trap without MUI). If shipped, the entire MUI theme infrastructure becomes deletable.

## What's NOT in v2.0

Explicitly out of scope to keep the deliverable tight:

- Dark mode (v2.1)
- Storybook deployment (v2.1)
- Figma library synchronization (v2.1)
- Native Dialog engine (v2.1 — currently wraps MUI Dialog)

## File layout (handoff package)

```
ds-handoff/
├── README.md                # This file
├── CHANGELOG.md             # v1.0 → v1.1 → v2.0 history
├── colors_and_type.css      # All tokens as CSS variables
├── theme.ts                 # JS object for ThemeProvider (v2.0)
├── Primitives.tsx           # 6 base components in styled-components + TS
├── Application-Guidelines.md  # When to use what (v2.0)
└── README-migration.md      # Old → new mapping + QA checklist (v2.0)
```

## Contact

Design owner: Irene (Kraferd).
