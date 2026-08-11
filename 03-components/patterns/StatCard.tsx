import React from 'react'
import styled from 'styled-components'

/**
 * StatCard
 *
 * Generic stat/metric card with a large headline, optional date slot,
 * title, subtitle, stat rows, and a footer for action icons. Supports
 * a `selected` state that flips the card to cyan background + white text
 * (used on detail pages where one card is "active").
 *
 * Used by both Data Cleanup and Prefill features. The caller assembles
 * the headline (big number, ratio, etc.), stats, and footer content;
 * this component handles layout and the selected/default visual toggle.
 *
 * @example minimal (Data Cleanup dashboard)
 *   <StatCard
 *     headline={42}
 *     title="91+ Days Check-up"
 *     footer={<ActionIcons />}
 *     onClick={() => navigate(`/data-cleanup/${id}`)}
 *   />
 *
 * @example rich (Prefill detail page, selected)
 *   <StatCard
 *     headline={<>3<span className="total">/12</span></>}
 *     headerRight={<DateChip>Mar 24</DateChip>}
 *     title="Packer Pre-fill"
 *     subtitle="Coca-Cola — Carson, CA"
 *     stats={[
 *       { label: 'Time Left', value: '3D:4H' },
 *       { label: 'Fill Rate', value: '25%' },
 *     ]}
 *     footer={<ActionIcons />}
 *     selected
 *     onClick={() => navigate(`/prefill/${id}`)}
 *   />
 */

/* ====================================================================
   TYPES
   ==================================================================== */

export interface StatCardStat {
  label: string
  value: React.ReactNode
}

export interface StatCardProps {
  /** Large headline content — big number, ratio, or any ReactNode */
  headline: React.ReactNode
  /** Optional content right-aligned in the header (date, badge, etc.) */
  headerRight?: React.ReactNode
  /** Card title */
  title: string
  /** Optional subtitle below title */
  subtitle?: string
  /** Optional stat pairs below the title area */
  stats?: StatCardStat[]
  /** Optional footer content — action buttons, icons */
  footer?: React.ReactNode
  /** Selected state — cyan bg + white text */
  selected?: boolean
  /** Card click handler */
  onClick?: () => void
  /** className for styled overrides */
  className?: string
  /** Inline style for layout overrides (margins, min-width, etc.) */
  style?: React.CSSProperties
}

/* ====================================================================
   STYLED
   ==================================================================== */

const Card = styled.article<{ $selected: boolean; $clickable: boolean }>`
  /* Selected fill: --brand-cta (#0277B6) so white text on top passes 4.86:1 AA.
     Identity cyan (--brand / #03A9FC) is only ~2.6:1 with white — never used here. */
  background: ${({ $selected }) => ($selected ? 'var(--brand-cta)' : 'var(--white)')};
  border-radius: var(--radius-lg);
  box-shadow: ${({ $selected }) =>
    ($selected ? 'var(--shadow-elevated)' : 'var(--shadow-strong)')};
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  border: 1px solid
    ${({ $selected }) => ($selected ? 'var(--brand-cta)' : 'transparent')};
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  transition: box-shadow 0.2s, transform 0.2s, background 0.2s, border-color 0.15s;
  min-height: 200px;

  ${({ $clickable, $selected }) =>
    $clickable &&
    !$selected &&
    `
    &:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-strong-hover);
    }
  `}

  &:focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
  }
`

const Head = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-3);
`

const Headline = styled.div<{ $selected: boolean }>`
  font-family: var(--font-mono);
  font-size: 2.5rem;
  font-weight: 700;
  /* Headline number: --brand-cta (4.86:1 on white) per Patch 2.1 stat-numbers ruling.
     --brand (identity cyan) is 2.6:1 on white and fails. */
  color: ${({ $selected }) => ($selected ? 'var(--white)' : 'var(--brand-cta)')};
  letter-spacing: -0.04em;
  line-height: 1;
  font-variant-numeric: tabular-nums;

  .total {
    color: ${({ $selected }) =>
      $selected ? 'rgba(255, 255, 255, 0.6)' : 'var(--neutral-400)'};
    font-weight: 500;
  }
`

const Divider = styled.div<{ $selected: boolean }>`
  height: 1px;
  background: ${({ $selected }) =>
    $selected ? 'rgba(255, 255, 255, 0.25)' : 'var(--neutral-200)'};
`

const TitleBlock = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
`

const Title = styled.div<{ $selected: boolean }>`
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  font-weight: 700;
  color: ${({ $selected }) => ($selected ? 'var(--white)' : 'var(--primary-800)')};
  letter-spacing: -0.01em;
`

const SubtitleText = styled.div<{ $selected: boolean }>`
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 500;
  color: ${({ $selected }) => ($selected ? 'var(--white)' : 'var(--neutral-600)')};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const StatsRow = styled.div`
  display: flex;
  gap: var(--space-4);
`

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

const StatLabel = styled.div<{ $selected: boolean }>`
  font-family: var(--font-sans);
  font-size: 0.625rem;
  font-weight: 600;
  color: ${({ $selected }) => ($selected ? 'var(--white)' : 'var(--neutral-700)')};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`

const StatValue = styled.div<{ $selected: boolean }>`
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  font-weight: 700;
  color: ${({ $selected }) => ($selected ? 'var(--white)' : 'var(--primary-800)')};
  font-variant-numeric: tabular-nums;
`

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
`

/* ====================================================================
   COMPONENT
   ==================================================================== */

export const StatCard: React.FC<StatCardProps> = ({
  headline,
  headerRight,
  title,
  subtitle,
  stats,
  footer,
  selected = false,
  onClick,
  className,
  style,
}) => {
  const clickable = Boolean(onClick)
  const hasStats = Boolean(stats && stats.length > 0)
  const hasFooter = Boolean(footer)

  const handleClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return
    onClick?.()
  }

  return (
    <Card
      $selected={selected}
      $clickable={clickable}
      className={className}
      style={style}
      onClick={clickable ? handleClick : undefined}
      tabIndex={clickable ? 0 : undefined}
      role={clickable ? 'button' : undefined}
      aria-current={selected ? true : undefined}
    >
      <Head>
        <Headline $selected={selected}>{headline}</Headline>
        {headerRight}
      </Head>

      <Divider $selected={selected} />

      <TitleBlock>
        <Title $selected={selected}>{title}</Title>
        {subtitle && <SubtitleText $selected={selected}>{subtitle}</SubtitleText>}
      </TitleBlock>

      {hasStats && (
        <>
          <Divider $selected={selected} />
          <StatsRow>
            {stats!.map((stat, i) => (
              <StatItem key={`${stat.label}-${i}`}>
                <StatLabel $selected={selected}>{stat.label}</StatLabel>
                <StatValue $selected={selected}>{stat.value}</StatValue>
              </StatItem>
            ))}
          </StatsRow>
        </>
      )}

      {hasFooter && (
        <>
          <Divider $selected={selected} />
          <Footer>{footer}</Footer>
        </>
      )}
    </Card>
  )
}

StatCard.displayName = 'StatCard'
