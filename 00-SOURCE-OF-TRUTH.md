# Staffology Design System — Source of Truth

Use this priority order whenever two sources disagree:

1. The shared Staffology Figma file is the visual and composition source of truth.
2. `01-foundations/Application-Guidelines.md` defines usage rules.
3. `02-tokens/colors_and_type.css` defines current technical token values.
4. `03-components/` defines component APIs and runtime behavior.
5. `05-reference-audits/` describes debt and open questions only. It must never override an approved rule automatically.
6. `06-product-context/` is partial product-flow context, not a complete behavioral specification.

## Figma

https://www.figma.com/design/Mq1Ck07JqjKoTQyEIbk4RB/Staffology--MSP--Reorganized

Use the `Components` page as the current library workbench. Do not move or replace user-owned components on `Platform Admin`.

## Approved current decisions

- Product UI uses Inter. JetBrains Mono is reserved for identifiers and precision-sensitive data.
- Use the 4px spacing scale.
- Textarea vertical padding is SM 8px, MD 12px, LG 16px in Figma. Production MD currently uses 10px and should be reconciled by development later.
- StatusPill, Status and Badge status treatments are represented by one `StatusPill` component set with Indicator and Badge styles.
- Button Primary, Secondary, Tertiary and Danger are canonical sets. Loading remains a supported state.
- Components must be real Figma components/component sets. Documentation must use instances, not detached frames.
- WCAG 2.2 AA, visible focus and labelled fields are required.

## Instructions for Claude

- Reuse existing components before creating new ones.
- Never create a duplicate component only because its name differs slightly.
- Treat code as runtime truth and Figma as visual truth. Surface conflicts instead of silently choosing.
- Do not treat migration audits or open questions as approved specifications.
- Do not invent tokens. Flag missing values for a design-system decision.
- Do not modify product code or Figma outside the requested scope without explicit approval.

