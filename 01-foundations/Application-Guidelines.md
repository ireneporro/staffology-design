# Staffology Design System — Application Guidelines

**Version:** 2.0.0
**Status:** In progress · Platform Admin first
**Audience:** Frontend engineers and product designers working on Staffology.

This document is the source of truth for **when to use what**. It is not a token reference (see `colors_and_type.css`) and not a component API reference (see `Primitives.tsx`). It is the bridge between the two: given a real situation in the product, what rule applies and which component to pick.

---

## Table of contents

1. [Core principles](#1-core-principles)
2. [Color application](#2-color-application)
3. [Typography application](#3-typography-application)
4. [Spacing rhythm](#4-spacing-rhythm)
5. [Shadows in context](#5-shadows-in-context)
6. [Density rules](#6-density-rules)
7. [Component selection](#7-component-selection)
8. [States — always complete](#8-states--always-complete)
9. [Empty, loading, error patterns](#9-empty-loading-error-patterns)
10. [Forms](#10-forms)
11. [Tables](#11-tables)
12. [Navigation](#12-navigation)
13. [Status semantics](#13-status-semantics)
14. [Destructive actions](#14-destructive-actions)
15. [Accessibility — non-negotiable](#15-accessibility--non-negotiable)
16. [Do's and don'ts](#16-dos-and-donts)
17. [Component mapping (v1.1 → v2.0)](#17-component-mapping-v11--v20)

---

## 1. Core principles

These five rules override every detail decision in this document. If something below seems to contradict one of these, the principle wins.

1. **One focal point per viewport.** Cyan is the brand color and is reserved for **one** interactive element per screen — usually the primary CTA. Everything else that needs to feel "active" or "selected" uses navy. This is the single biggest visual fix v2.0 makes.
2. **Tokens, not values.** No hex codes, no hardcoded px paddings, no font-family strings in components. If a value isn't in `colors_and_type.css` or `theme.ts`, it doesn't belong in a component.
3. **Density follows content.** Listings and dashboards breathe (56px rows). Data-heavy tables compress (40px rows). The same component supports both via prop, never via override.
4. **Every state, always.** A component is incomplete until it covers default, hover, active, focus-visible, disabled, loading, empty, error, no-permission, read-only. Skipping any of these in v2.0 is a regression.
5. **Accessibility is a constraint, not a feature.** WCAG 2.2 AA is the floor. Touch targets ≥44px. Contrast 4.5:1 text, 3:1 UI. Focus visible. Never communicate state by color alone.

---

## 2. Color application

### 2.1 The single-instance vs mass-instance rule

This is the rule that resolves Staffology's biggest visual debt. Before applying any color to an interactive element, ask: **how many of these will be visible at the same time?**

- **One per viewport** → brand cyan `--brand` (`#03A9FC`).
- **Many at once** → navy `--primary-700` (`#1E3655`).

| Element | Color | Rationale |
|---|---|---|
| Primary CTA (one per page) | cyan | Single focal action |
| Logo | cyan | Brand mark |
| Active tab underline | cyan | One tab is active at a time |
| Active nav pill | cyan | One nav item at a time |
| Current page in pagination | cyan | One current page |
| Inline text link in prose | cyan | Used sparingly in body copy |
| Focus ring | cyan | One focused element at a time |
| Donut ring (progress) | cyan | One donut per card |
| Inner sidebar item active (filled bg) | cyan | One active item |
| Checkbox checked | navy | A matrix can have 30 of these |
| Toggle ON | navy | Settings screens stack many |
| Radio selected | navy | Often appears next to other groups |
| Page title (H1, H2) | navy | Structure, not interaction |
| Table column headers | neutral-600 uppercase | Structure, not interaction |
| Body emphasis | navy | Reading hierarchy |
| Footer totals dark band | navy | Structure |
| Logged-in user avatar | navy | Identity anchor, never rotates |
| Link inside a table cell | navy + underline on hover | Tables can have hundreds of links — cyan would saturate |

> **Why.** If every "active" thing is cyan, you get a sea of cyan and nothing reads as focal. Navy holds structure; cyan holds the one moment of attention.

### 2.2 The "banner identity" exception

Some cards have a fully cyan top banner (Service Order cards, dashboard widget headers). This is **valid** in v2.0 — the cyan here is **card identity**, not a CTA. Document it as the `card-with-banner` variant. Rule:

- A cyan banner does **not** count against the "one cyan per viewport" rule.
- A cyan banner does **not** force the CTA inside the card to also be cyan. The CTA inside follows normal rules (filled cyan if primary, outlined if secondary).
- A cyan banner is identity. The cyan CTA is action. They are different roles even when they share a color.

### 2.3 Color is never the only signal

For status, progress, or validation, color always pairs with **a label, icon, or pattern**. A red border without a message fails accessibility. A green dot without "Active" next to it fails it too.

### 2.4 Reserved tokens

- `--blue-500` (`#4976F4`): **only** for data visualization (charts, illustrations, deterministic avatar fallback). Never for UI controls.
- Status tokens (`--success-500`, `--warning-500`, `--error-500`, `--info-500`, `--pending-500`): only for status semantics (Section 13). Never as decoration.

---

## 3. Typography application

### 3.1 Type stack

- **Inter** — all product UI. No exceptions.
- **JetBrains Mono** — IDs (`#345667`), SSN, EIN, monetary values where alignment matters, code references, API keys.
- **Avenir / Calibre / Montserrat** — reserved for logo and marketing collateral. **Not in product UI.**

### 3.2 Scale and usage

| Token | Size | Weight | Use |
|---|---|---|---|
| `--fs-h1` | 28px | 600 | Page title (one per page) |
| `--fs-h2` | 22px | 600 | Section title within a page |
| `--fs-h3` | 18px | 600 | Card title, modal title |
| `--fs-subtitle` | 16px | 500 | Sub-card titles, emphasized labels |
| `--fs-body` | 14px | 400 | All body text, table cells, form values. **Minimum body size.** |
| `--fs-caption` | 12px | 400/500 | Metadata, helper text, captions |
| `--fs-micro` | 11px | 600 uppercase | **Only** for table column headers (`letter-spacing: 0.05em`) |

> Never use 13px or below for body content. The 11px size exists for one purpose: uppercase column headers in tables. Anywhere else it fails contrast and readability.

### 3.3 Letter spacing

- Headlines (`--fs-h1`, `--fs-h2`, `--fs-h3`): `--ls-tight` (`-0.8px`). Already baked into the DS — don't override.
- Body: `--ls-normal` (`-0.2px`).
- Uppercase column headers: `--ls-wide` (`0.05em`).

### 3.4 When to use mono

Use `--font-mono` when **character-by-character precision** matters, or when the value is a system identifier:

- Service Order Number `#345667`
- Tax IDs (SSN, EIN, VAT)
- Monetary values in tables that need to align vertically
- Code snippets, API keys, webhook URLs
- WC codes (`8810`, `9507`)

Do **not** use mono for:

- Names, addresses, free-form text
- Phone numbers (use Inter — phone numbers in mono look like serial keys, not contact info)
- Dates in human-readable format (`Oct 6, 2025` is Inter; `2025-10-06T14:30:00Z` is mono)

### 3.5 Casing

Sentence case for everything UI: buttons, labels, titles, links.
Uppercase **only** for table column headers (with `--ls-wide`).
Never ALL CAPS in body, button labels, or modal titles — it reads as shouting and fails readability.

---

## 4. Spacing rhythm

### 4.1 The 4px base

Every spacing value is a multiple of 4. Use the `--space-*` tokens, never raw pixels.

### 4.2 Semantic spacing

When the context is named, use the semantic token. The dev shouldn't need to remember whether a card uses 16 or 20px padding — the token tells them.

| Token | Value | Use |
|---|---|---|
| `--space-card-padding` | 16px | Default card internal padding |
| `--space-card-padding-lg` | 24px | Roomy cards (dashboard widgets, profile cards) |
| `--space-section` | 32px | Between page sections |
| `--space-section-lg` | 48px | Between major sections (rare) |
| `--space-form-gap` | 16px | Between form fields vertically |
| `--space-page-padding` | 24px | Page container padding |

### 4.3 Rhythm rules

- **Inside a card**: 16px padding, 12px between elements, 24px between visually distinct groups.
- **Between cards in a grid**: 16px gap (data dense) or 24px gap (dashboard).
- **Form fields**: 16px vertical gap between fields; 24px between field groups (e.g., between "Contact info" and "Address").
- **Page → first content block**: 24px (not 32). The page title already provides breathing room.
- **Table rows**: never use space tokens. Use `--row-data-padding` or `--row-comfortable-padding`.

### 4.4 Anti-pattern

Don't stack `margin-bottom` on every element. Use `gap` on the parent (flex/grid). The DOM stays clean and the rhythm is consistent.

---

## 5. Shadows in context

Five semantic shadow levels. Each has a job. Don't mix.

| Token | Use |
|---|---|
| `--shadow-regular` | Default card resting state. Subtle, barely visible. The page is mostly flat. |
| `--shadow-mid-strong` | Card on hover (when interactive). Slight lift. |
| `--shadow-strong` | Sticky elements (sticky table headers, sticky action bars). |
| `--shadow-elevated` | Dropdowns, popovers, date pickers, autocomplete menus. Real elevation. |
| `--shadow-modal` | Modals only. The most pronounced shadow in the system. |

### Rules

- A page should feel mostly flat. Heavy shadows everywhere = nothing reads as elevated.
- Cards inside a card: the inner card gets `--shadow-regular` only if it's interactive. Static inner cards have no shadow, just a border or background.
- Toasts use `--shadow-elevated`, not `--shadow-modal`. A modal is blocking; a toast is not.
- Never animate shadow on every hover. It's expensive and feels nervous. Only animate shadow on cards that are intentionally interactive.

---

## 6. Density rules

Two modes. Pick by content type, not by personal preference.

### 6.1 Comfortable (default, 56px row)

Use when each row represents an entity a user reads about and decides on:

- Companies list
- Users list
- Reports list
- Settings pages
- Profile details
- Dashboard cards

`--row-comfortable: 56px` / `--row-comfortable-padding: 14px 20px`.

### 6.2 Data (40px row)

Use when each row is one of many comparable records, and scanning many at once matters more than reading any one:

- Payroll batch
- Candidates list
- Timesheets
- Bill codes inside a Company profile
- Transactions / Audit logs

`--row-data: 40px` / `--row-data-padding: 8px 12px`.

### 6.3 Switching density

A `<Table>` accepts a `density` prop: `"comfortable" | "data"`. Default is `"comfortable"`. The dev never hardcodes row height. If a screen needs a third density, that's a DS discussion, not a one-off override.

### 6.4 Density does not mean small text

Even at 40px rows, body text stays 14px. Density compresses **padding and row height**, not type. Shrinking text below 14px to fit more rows is forbidden.

---

## 7. Component selection

### 7.1 Table vs Card list

| Use Table when | Use Card list when |
|---|---|
| Rows are comparable records | Each item has rich metadata that doesn't fit in columns |
| User needs to sort, filter, scan | User needs to see context per item (avatar, status, multiple dates) |
| 5+ records visible at once | Items are heterogeneous |
| Examples: Companies, Payroll, Candidates, Bill Codes | Examples: Service Orders, Prefill cards, Job Orders dashboard |

### 7.2 Modal vs full page

| Use Modal when | Use full page when |
|---|---|
| Single focused action, ≤8 fields | Form has multiple sections or steps |
| Confirmation or destructive action | Form has tables/lists inside |
| Quick view of read-only info | Editing an entity with relationships |
| Examples: Confirm archive, Quick edit name, Filter advanced | Examples: Create Company, Edit Order, Manage Permissions |

> **Rule:** if the modal would scroll on a 1080p screen, it should be a page.

### 7.3 Toast vs Modal vs Inline message

| Use | When |
|---|---|
| **Toast** | Async confirmation after a user action ("Company saved"), non-blocking. Auto-dismiss 4–6s. Always announced to screen readers. |
| **Modal** | Blocking confirmation, destructive action, multi-field form. The user must respond. |
| **Inline message** | Field-level validation error, page-level non-blocking error, contextual help. Lives in the layout, not over it. |

Don't use a modal to say "Success." Don't use a toast to confirm a destructive action.

### 7.4 Dropdown menu vs Select/Combobox

| Use | When |
|---|---|
| **Dropdown menu** | Triggers actions (Edit, Archive, Duplicate). The user picks an action. |
| **Select** | Picks a value from a fixed short list (Status, Country, Pay Type). |
| **Combobox** | Picks a value from a long or searchable list (Assigned Agency, Position, PO Number). |

The kebab menu (`⋮`) in a table row is a **Dropdown menu**, not a Select.

### 7.5 Tabs

- **Pill tabs (`<Tabs variant="pill">`)**: primary page-level navigation. Sits at the top of a content area. One active at a time. Active = filled cyan bg.
- **Underline tabs (`<Tabs variant="underline">`)**: sub-navigation inside a card or section. Active = cyan underline + cyan text.

Don't use both styles in the same screen unless the underline is genuinely a child of the pill section.

### 7.6 Stat card vs Donut card vs Stat split card

| Component | Shape of data |
|---|---|
| **Stat card** | One big number + label + optional change indicator. E.g., "Total candidates: 1,480 ▲12%". |
| **Donut card** | Ratio with visual ring. E.g., "Filled 3/12, 25% fill rate". Use when the ratio is the point. |
| **Stat split card** | `XX/YY` format where both numbers matter equally. E.g., "10/70 prefilled". Cyan covers the completed portion. |

---

## 8. States — always complete

Every interactive component must implement these states. A component without them is not ready to ship.

### 8.1 The full state set

| State | What it looks like |
|---|---|
| **Default** | Resting state. |
| **Hover** | Cursor over, not yet clicked. Subtle change (bg shift, border darken). |
| **Active / Pressed** | Mouse-down or actively engaged. |
| **Focus-visible** | Keyboard focus. 3px cyan-100 ring + cyan border. **Never disable focus styles.** |
| **Disabled** | Cannot interact. Lower opacity, `cursor: not-allowed`, `aria-disabled="true"`. |
| **Loading** | Action in progress. Spinner inside button, skeleton in card, disabled inputs. |
| **Read-only** | Visible but not editable. Neutral background, no border, no focus ring. |
| **Error** | Invalid input. error-500 border, error-500 message below. |
| **Empty** | No data to show yet. See Section 9. |
| **No-permission** | User lacks rights. Greyed out + tooltip explaining why. Not the same as disabled. |

### 8.2 Hover ≠ active

Hover is the lightest touch. Active is the moment of click. Active should feel slightly more pressed than hover, not lighter. On buttons: hover darkens by one step; active darkens by two steps.

### 8.3 Focus-visible vs focus

Use `:focus-visible`, not `:focus`. Mouse clicks shouldn't show a ring; keyboard navigation must. The DS already handles this — don't override.

### 8.4 Loading inside buttons

When a button is in `loading` state:

- Spinner replaces the icon (or appears before the label).
- Button is `disabled` and `aria-busy="true"`.
- Width does not change. Reserve the space.

### 8.5 No-permission state

A user without permission sees the element greyed out **and** a tooltip on hover/focus: "You don't have permission to do this. Contact your administrator." Never silently hide controls — users need to understand the system's shape.

---

## 9. Empty, loading, error patterns

### 9.1 Empty states

Three flavors. Pick by cause.

**First-use empty** (the user has never created this type of entity):

- Illustrative icon (48–56px)
- Title: what the entity is
- One-sentence explanation
- Primary CTA: "Create [entity]"
- Example: Companies list, never had any company.

**Filter-empty** (data exists but the current filter returns nothing):

- Compact, inline within the table area
- Text: "No companies match these filters."
- Secondary action: "Clear filters"
- No illustration. The user knows what a company is.

**No-permission empty** (user can't see anything in this view):

- Locked icon
- Text: "You don't have access to this section."
- Optional: link to request access or contact admin.

### 9.2 Loading

| Pattern | Use |
|---|---|
| **Skeleton** | Page load, card load, table load. Mirrors the shape of the content. |
| **Spinner inside a region** | Inline async action (sort, filter apply) — small spinner over the table area. |
| **Spinner in button** | Form submit, single action. |
| **Full-screen spinner** | Almost never. Only on app boot. |

Skeletons should not pulse aggressively. Use a slow `1.2s` cycle. Respect `prefers-reduced-motion`.

### 9.3 Errors

**Field-level**: error-500 border on the input, error-500 message below it. Icon (`alert-circle`) prefix on the message. Live region announces to screen readers.

**Form-level (submit failed)**: banner at the top of the form, error-100 bg, error-500 border-left, message + retry button if applicable. Scroll into view on appear.

**Page-level (data load failed)**: replace the failed region (not the whole page) with an empty-style block: icon, message, "Try again" button. Preserve the rest of the layout.

**Toast errors**: only for async failures the user can't act on immediately (e.g., "Save failed — retrying"). Toasts disappear; if the user must act, use an inline or modal error.

---

## 10. Forms

### 10.1 Label placement

**Always above the input.** No exceptions in v2.0.

- Floating labels (Material Design) are deprecated.
- Inline labels (label left, input right) are deprecated.
- Placeholder-as-label is forbidden.

### 10.2 Required indicators

The dev can pick from two patterns at the system level — but **only one per app**, not mixed:

**Pattern A — Red asterisk (current Staffology default, kept for continuity):**

```
Company Name *
[                                  ]
```

Asterisk uses `--error-500` color, immediately after the label text. Good for dense forms.

**Pattern B — "Required" text label (alternative, more accessible):**

```
Company Name    Required
[                                  ]
```

"Required" rendered in `--neutral-600`, `--fs-caption`, no color emphasis. Good for forms with fewer fields where you want a calmer feel.

**Recommendation:** keep Pattern A in v2.0 for continuity with what users already know. Reconsider in v2.1 if accessibility audit prefers B.

Whichever pattern is chosen, the **opposite signal must be present**: if Pattern A, optional fields are unmarked. If Pattern B, optional fields say "Optional" in neutral. Mixing (some asterisks, some "Optional") is forbidden.

### 10.3 Helper text

Below the input, `--fs-caption`, `--neutral-600`. One short sentence. Disappears when an error message appears in the same slot.

### 10.4 Input states

- **Default**: border `--neutral-300`, bg `--white`.
- **Hover**: border `--neutral-400`.
- **Focus**: border `--brand`, ring `0 0 0 3px var(--brand-100)`.
- **Filled**: same as default (the value itself signals it).
- **Disabled**: bg `--neutral-100`, text `--neutral-500`, no border change.
- **Read-only**: no border, bg transparent, text `--neutral-900`. Looks like display text, not an input.
- **Error**: border `--error-500`, focus ring `--error-100`.

### 10.5 Email and website in display vs input

When a field is **editable**, it's an input — neutral styling, no link color.
When a field is **read-only display** of an email/URL, it renders as a cyan link (`<a>`) only if clicking it is meaningful (mailto, http). Otherwise it's plain neutral text.

### 10.6 Form layout

- One column on mobile, two columns on desktop where logical groupings allow.
- Group related fields: contact info, address, billing — visual sections with a small heading and 24px gap between sections.
- Submit button bottom-right of the form. Cancel button to its left (outlined). Destructive actions (Delete) bottom-left, far from Submit.

### 10.7 Save as draft

**Not in v2.0.** Removed pending backend validation. If a form is partially complete and the user navigates away, browser-level warnings are sufficient until backend draft support exists.

---

## 11. Tables

### 11.1 Header

- **No background fill.** White (or page bg).
- Bottom divider only: `1px solid --neutral-200`.
- Text: `--fs-micro` (11px), uppercase, `--ls-wide`, `--neutral-600`, `--fw-semibold`.
- Sortable column headers: chevron icon (`--neutral-500`) next to label. Active sort: chevron in `--brand`.

> The cyan-tinted header background in the current production app is **not** part of v2.0. It must be replaced with the divider-only style.

### 11.2 Rows

- Density per Section 6.
- Border-bottom: `1px solid --neutral-200`.
- Hover: bg `--neutral-50`.
- Selected (when row selection is enabled): bg `--brand-50`, left border 3px `--brand`.
- Read-only rows: bg `--neutral-50`, text `--neutral-600`.

### 11.3 Links inside cells

Navy text, no underline at rest, underline on hover. The cell click target is the whole cell, the link is the anchor for accessibility.

### 11.4 Actions column

- Right-aligned.
- Kebab menu (`⋮`) icon button, 32px square, opens a dropdown menu.
- For 1–2 frequent actions, inline icon buttons are acceptable (e.g., "Edit", "View"). Beyond 2, use the kebab.

### 11.5 Empty cells

Use an em-dash `—`, not blank, not "N/A", not "—-". Color: `--neutral-500`.

### 11.6 Long content in cells

- Truncate with ellipsis.
- On hover, show full content in a tooltip.
- Don't wrap by default in `data` density.
- In `comfortable` density, wrapping to two lines is acceptable for names/titles only.

### 11.7 Pagination

- Bottom-right of the table.
- Current page: cyan filled circle + white text.
- Other pages: neutral text, hover bg `--neutral-100`.
- "Previous / Next" as text buttons with chevron icons.
- Page size selector: `Select` to the left of pagination.

### 11.8 Bulk actions

When rows are selectable:

- Checkbox column on the far left.
- When ≥1 row is selected, a **sticky action bar** appears at the top of the table area: "3 selected" + bulk action buttons.
- The action bar uses `--shadow-strong` and stays sticky during scroll within the table area.

---

## 12. Navigation

### 12.1 Top nav

- Logo on the far left (cyan).
- Primary nav items center-left, sentence case (`Manage Companies`, `Reports`).
- Search, notifications, help, user avatar on the right.
- Active item: cyan text (no underline, no pill bg at top level).

### 12.2 Inner sidebar (card-shaped)

Used on detail pages with hierarchical context (Company detail → Regions → Sites; Reports → Categories).

- Sidebar is a **card**, not a full-height rail. Lives inside the page padding.
- Items use 12px radius bg on hover.
- Active item: filled cyan bg, white text. **This is one of the few mass-instance cyan usages allowed** — but only one item is active at a time, so the rule still holds.
- Collapsable groups: chevron rotates, group expands inline.

### 12.3 Breadcrumb

- Above the page title.
- `--fs-caption`, `--neutral-600`.
- Separator: `/` in `--neutral-400`.
- Last item (current page): `--neutral-900`, not a link.
- Truncate middle items with ellipsis if the path is long. Always keep first and last.

### 12.4 Tab nav

See Section 7.5. Pills for page-level, underline for in-card.

---

## 13. Status semantics

### 13.1 Mapping

Status tokens map to business states. The dev never picks a status color manually — always reference the semantic token.

| Business state | Token | Color | Examples |
|---|---|---|---|
| Active, Approved, Filled, Order Filled | `--success-500` | `#639922` | Company status "Active", Order Filled |
| Pending, Filling Order, Awaiting Confirmation | `--warning-500` | `#BA7517` | Order being filled |
| Failed, Archived (destructive) | `--error-500` | `#A32D2D` | Failed payroll, Archived company |
| Payroll Sent, Reviewing | `--info-500` | `#185FA5` | Order Reviewing, Payroll Sent |
| In progress, Confirming, Preparing Pledges | `--pending-500` | `#4976F4` | Order Confirming |
| Submitting, Processing, Draft | `--neutral-600` | `#6C757D` | Order Submitting |

### 13.2 StatusPill component

Status is always rendered through `<StatusPill>`, never as ad-hoc styled text. The pill includes:

- A 6px colored **dot** on the left
- Label in the matching `--*-800` color (for contrast)
- Background in the matching `--*-100`
- Padding `2px 8px`, radius `--radius-full`, `--fs-caption`

This ensures the same status looks identical across tables, cards, and headers.

### 13.3 Multiple statuses in one row

When a row has multiple status dimensions (e.g., "Active" + "Payroll Sent"), render multiple pills side-by-side, separated by 8px. Don't combine them into one pill.

---

## 14. Destructive actions

Destructive actions (Delete, Archive, Remove, Cancel order) follow a tiered intensity pattern. The intensity increases as the user moves closer to the irreversible moment.

### 14.1 Destructive button in toolbar or row context

**Outlined**, not filled.

- Border: `--error-500`
- Text: `--error-500`
- Background: `--white`
- Hover: bg `--error-100`
- Focus ring: `0 0 0 3px var(--error-100)`

Use when the destructive action is one of several in a context — e.g., "Archive" next to "Edit" and "Duplicate".

### 14.2 Destructive item in a dropdown menu

- Text: `--error-500`
- Icon: `--error-500`
- Background: transparent at rest, `--error-100` on hover
- Always the last item in the menu, with a divider above it separating it from non-destructive actions

### 14.3 Destructive confirmation in modal

**Filled**, full weight. This is the only place filled red appears in the app.

- Background: `--error-500`
- Text: `--white`
- Hover: `--error-800`
- The primary button in the modal's footer

The modal must include:

- Title: clear statement of what's about to happen ("Archive Aahs Enterprises Inc.?")
- Body: consequences, especially if irreversible
- Two buttons: "Cancel" (outlined neutral) on the left, "Archive" (filled error) on the right

### 14.4 Why this pattern

Filled red everywhere in the app creates fatigue and takes the weight away from the moment of real decision. Outlined red says "destructive" without shouting; filled red in the modal says "this is your last chance to back out." Same pattern as Linear, Stripe, GitHub, Atlassian — appropriate for B2B serious tools.

### 14.5 Anti-pattern

Never use a cyan button for a destructive confirmation. "Are you sure you want to delete?" with a cyan "Delete" button is a known dark pattern.

---

## 15. Accessibility — non-negotiable

WCAG 2.2 AA is the floor.

### 15.1 Contrast

- Text on background: 4.5:1 minimum (3:1 for text ≥18px or ≥14px bold).
- UI components and graphical objects: 3:1 minimum against adjacent colors.
- Every token combination used in production has been verified against its pair. If a new pairing is introduced, verify before merging.

### 15.2 Keyboard navigation

- Every interactive element must be reachable by Tab.
- Tab order follows visual order.
- `Esc` closes modals, dropdowns, tooltips.
- `Enter` activates buttons and submits forms.
- `Space` toggles checkboxes and activates buttons.
- Arrow keys navigate within composite widgets (tabs, radio groups, menu items).

### 15.3 Focus visible

Always. 3px cyan-100 ring + cyan border. Never `outline: none` without a replacement. The DS handles this — don't override per-component.

### 15.4 Labels

Every input has a `<label>` with `for` matching the input's `id`. Icon-only buttons have `aria-label`. Tables have `<caption>` or `aria-labelledby` pointing to the title above them.

### 15.5 Announcing errors

Form errors are wrapped in `aria-live="polite"` regions. The first invalid field receives focus on submit-fail.

### 15.6 Touch targets

Every interactive element: ≥44×44px. The `--touch-min` token enforces this. Small icon buttons in a tight table can be 32px **only if** they have an invisible 12px padding extending the click target to 44px.

### 15.7 Color is never alone

Status, validation, progress: color + label/icon/pattern. A red border alone is not an error. A green checkmark alone is not success.

### 15.8 Motion

`prefers-reduced-motion: reduce` disables non-essential animation. Loading spinners stay (they convey state), decorative transitions go. Already handled in the global CSS — don't override.

---

## 16. Do's and don'ts

### Color

✅ One cyan focal point per viewport.
✅ Navy for everything mass-instance.
✅ Status colors only via status tokens.
❌ Cyan on oversized CTAs ("Generate Payroll" mega-button).
❌ Cyan for checkboxes, toggles, radios when many are visible.
❌ Cyan as warning or error.
❌ Hardcoded hex anywhere.

### Typography

✅ Inter for UI, Mono for IDs and money.
✅ Sentence case everywhere except column headers.
✅ Minimum 14px body.
❌ Avenir / Calibre / Montserrat in product UI.
❌ 12px body text (12px is metadata only).
❌ ALL CAPS for buttons or titles.

### Forms

✅ Labels above the input.
✅ Required indicator consistent across the app (asterisk OR "Required", not both).
✅ Error message below the input, with icon.
❌ Floating labels (Material Design).
❌ Placeholder as label.
❌ Mixing asterisk and "Optional" indicators.

### Tables

✅ Divider-only header, no background.
✅ Density prop drives row height, never hardcoded.
✅ Kebab menu for >2 row actions.
❌ Cyan-tinted header rows (the current production look).
❌ Truncating body text below 14px to fit more rows.
❌ Mixing data and comfortable density on the same screen without reason.

### Components

✅ Use semantic tokens (`--space-card-padding`) before raw spacing tokens.
✅ Pick component by content shape (Table vs Card list).
✅ Implement every state.
❌ Modal for "Success" confirmations (use Toast).
❌ Toast for destructive confirmations (use Modal).
❌ Card list when a Table would serve scanning better.

### Accessibility

✅ Focus visible always.
✅ Touch targets ≥44px.
✅ Color + label/icon for state.
❌ `outline: none` without replacement.
❌ Communicating error or success by color alone.
❌ Hidden labels (use `aria-label` if visual label can't fit, never both empty).

### Destructive actions

✅ Outlined error button in toolbars.
✅ Filled error button only in confirmation modal.
✅ Destructive dropdown item at the bottom, separated by divider.
❌ Filled red buttons scattered through the app.
❌ Cyan button for "Delete" confirmation.
❌ Toast as the only confirmation of a destructive action.

---

## 17. Component mapping (v1.1 → v2.0)

Quick reference for the dev during migration. Full migration steps live in `README-migration.md`.

| v1.1 (current production) | v2.0 (target) | Notes |
|---|---|---|
| Cyan "Generate Payroll" mega-button | `<Button variant="primary" size="md">` cyan | Reduce size, keep cyan as primary CTA only |
| Cyan-bg table column headers | `<Table>` divider-only header | Default styling in new Table |
| Navy "Add New Company" CTA | Cyan `<Button variant="primary">` | Primary CTA = cyan, not navy |
| Cyan checkboxes / toggles | Navy `<Checkbox>` / `<Toggle>` | Mass-instance shift |
| Mixed input heights (38 / 44 / 46) | `<Input size="sm|md|lg">` | Use `md` by default |
| Floating labels in some forms | `<Input label="...">` above | Floating labels deprecated |
| 4 tab styles coexisting | `<Tabs variant="pill|underline">` | Pill for page-level, underline for in-card |
| Ad-hoc status text (colored words) | `<StatusPill status="...">` | Always via component |
| Inline destructive filled red buttons | `<Button variant="destructive-outlined">` | Outlined in context, filled in modal |
| Asterisk required indicator | Same — kept for continuity | See Section 10.2 |
| Tailwind / shadcn / Next.js references | styled-components + TS | Production stack |

---

## 18. Out of scope for v2.0

Documented so nothing slips in unintentionally:

- Dark mode → v2.1
- Storybook deployment → v2.1
- Figma library synchronization → v2.1
- Save as draft (backend dependency) → re-evaluate after backend support
- Replicating 100+ screens in code → not the deliverable; the dev applies tokens + components in the existing repo

---

## 19. How to extend this DS

When a new role (MSP, Agency, Company, Client) introduces a pattern not covered here:

1. Check if an existing component covers it with a new variant.
2. If not, propose the new pattern with: real screen reference, use case, why existing components don't fit.
3. Add to this document under the relevant section, never as a one-off CSS file.
4. Update `CHANGELOG.md` with the new pattern and which role/screen surfaced it.

The DS must serve all five roles. Platform Admin is the first validation, not the only audience.

---

**Owner:** Irene (Kraferd, Product Design)
**Last updated:** v2.0.0, in progress
**Questions / proposals:** open a thread with Design before deviating.
