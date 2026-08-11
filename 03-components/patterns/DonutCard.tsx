import React from 'react'
import styled from 'styled-components'
import {Calendar} from 'lucide-react'

/**
 * DonutCard
 *
 * Card with a cyan progress ring, a numeric center label, and optional
 * metadata rows beside the ring. Used wherever a fraction or
 * progress value is the primary read (Job Orders fill ratio, batch
 * completion, candidate progress, etc).
 *
 * The ring is rendered as inline SVG — no recharts dependency. The
 * caller passes `value` and `max`; the component computes the
 * stroke-dasharray. Tone selects from the --viz-* scale (default cyan).
 *
 * @example basic
 *   <DonutCard value={3} max={12} centerLabel="Filled" />
 *
 * @example with stats and a side header
 *   <DonutCard
 *     id="JO-3333"
 *     date="Oct 06"
 *     title="Packer"
 *     subtitle="Shift 2 · 2:00pm"
 *     meta={[{ label: 'Client', value: 'Coca-Cola' }]}
 *     value={3}
 *     max={12}
 *     centerLabel="Filled"
 *     stats={[
 *       { label: 'Requested', value: '1D : 8h' },
 *       { label: 'Fill rate', value: '25%' },
 *     ]}
 *     onClick={() => navigate(`/orders/${id}`)}
 *   />
 *
 * @example standalone donut (no card)
 *   <DonutCard variant="bare" value={42} max={100} centerLabel="Done" />
 */

export type DonutTone = 'cyan' | 'cyan-soft' | 'blue' | 'blue-soft' | 'navy' | 'navy-soft' | 'warning'
export type DonutCardVariant = 'card' | 'bare'
export type DonutCardSize = 'sm' | 'md' | 'lg'

export interface DonutCardMeta {
  label: string
  value: React.ReactNode
}

export interface DonutCardStat {
  label: string
  value: React.ReactNode
}

export interface DonutCardProps {
  /** Current value (numerator) */
  value: number
  /** Upper bound (denominator). Ring fills proportionally; clamped 0-100%. */
  max: number

  /** Ring color from --viz-* scale. Default cyan. */
  tone?: DonutTone
  /** Visual size: sm 64px, md 88px (default), lg 140px */
  size?: DonutCardSize

  /** Text under the numeric center value (uppercase eyebrow) */
  centerLabel?: string
  /** Override the center text (default: "value / max") */
  centerOverride?: React.ReactNode

  /** Card header - left chip (e.g. "JO-3333") */
  id?: string
  /** Card header - right date pill */
  date?: string

  /** Body - large role/title (e.g. "Packer") */
  title?: string
  /** Body - subtitle (e.g. "Shift 2 · 2:00pm") */
  subtitle?: string

  /** Body - small meta rows below the title (e.g. Client: Coca-Cola) */
  meta?: DonutCardMeta[]
  /** Stats column rendered to the right of the donut (e.g. Requested / Fill rate) */
  stats?: DonutCardStat[]

  /** Render as a card shell (radius 16, shadow strong) or just the donut */
  variant?: DonutCardVariant
  /** Make the card clickable (cursor + onClick handler) */
  onClick?: () => void
  /** Cyan border + hover lift when "selected" by parent */
  selected?: boolean
  /** Extra CSS class forwarded to the root Card element (e.g. border-radius override for combo-mode stacking) */
  className?: string
  /**
   * Optional footer rendered below the donut row. Receives a flex
   * container with `justify-content: space-between` — pass left
   * content (e.g. presence avatars) and right content (e.g. action
   * buttons) as children.
   */
  footer?: React.ReactNode
}

/* ====================================================================
   TOKENS
   ==================================================================== */
const TONE_VARS: Record<DonutTone, string> = {
  cyan: 'var(--viz-cyan)',
  'cyan-soft': 'var(--viz-cyan-soft)',
  blue: 'var(--viz-blue)',
  'blue-soft': 'var(--viz-blue-soft)',
  navy: 'var(--viz-navy)',
  'navy-soft': 'var(--viz-navy-soft)',
  warning: 'var(--warning-500)',
}

const SIZE_PX: Record<
  DonutCardSize,
  {box: number; stroke: number; centerSize: string; labelSize: string}
> = {
  sm: {box: 64, stroke: 7, centerSize: '0.875rem', labelSize: '0.5625rem'},
  md: {box: 88, stroke: 9, centerSize: '1.0625rem', labelSize: '0.5625rem'},
  lg: {box: 140, stroke: 14, centerSize: '1.5rem', labelSize: '0.625rem'},
}

/* ====================================================================
   STYLED
   ==================================================================== */
const Card = styled.article<{$clickable: boolean; $selected: boolean; $variant: DonutCardVariant}>`
  ${({$variant}) =>
    $variant === 'card' &&
    `
    background: var(--white);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-strong);
    padding: var(--space-5);
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  `}

  transition: box-shadow 0.2s, transform 0.2s, border-color 0.15s;
  cursor: ${({$clickable}) => ($clickable ? 'pointer' : 'default')};
  border: 1px solid ${({$selected}) => ($selected ? 'var(--brand-cta)' : 'transparent')};

  ${({$clickable, $variant}) =>
    $clickable &&
    $variant === 'card' &&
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

const IdChip = styled.span`
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  background: var(--neutral-100);
  color: var(--primary-800);
  padding: 4px 10px;
  border-radius: var(--radius-sm);
  letter-spacing: 0.02em;
`

const DateChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: 0.75rem;
  color: var(--neutral-700);
  font-weight: 500;
  font-family: var(--font-sans);

  > i,
  > svg {
    color: var(--brand-active);
    font-size: 14px;
  }
`

const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

const Title = styled.div`
  font-family: var(--font-sans);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--primary-800);
  letter-spacing: -0.015em;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const Subtitle = styled.div`
  font-size: 0.8125rem;
  color: var(--neutral-700);
  font-weight: 500;
`

const MetaBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 0.75rem;
  color: var(--neutral-600);
  font-family: var(--font-sans);
  min-width: 0;

  strong {
    color: var(--primary-800);
    font-weight: 600;
  }

  > div {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
`

const Divider = styled.div`
  height: 1px;
  background: var(--neutral-200);
`

const DonutRow = styled.div<{$hasStats: boolean}>`
  display: grid;
  grid-template-columns: auto ${({$hasStats}) => ($hasStats ? '1fr' : 'auto')};
  gap: var(--space-4);
  align-items: center;
`

const DonutWrap = styled.div<{$size: DonutCardSize}>`
  width: ${({$size}) => SIZE_PX[$size].box}px;
  height: ${({$size}) => SIZE_PX[$size].box}px;
  position: relative;
  flex-shrink: 0;

  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }
`

const DonutCenter = styled.div<{$size: DonutCardSize}>`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .center-label {
    font-family: var(--font-sans);
    font-size: ${({$size}) => SIZE_PX[$size].labelSize};
    font-weight: 700;
    color: var(--neutral-600);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 2px;
  }

  .center-value {
    font-family: var(--font-mono);
    font-size: ${({$size}) => SIZE_PX[$size].centerSize};
    font-weight: 600;
    color: var(--primary-800);
    letter-spacing: -0.02em;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }

  .center-value .total {
    color: var(--neutral-500);
  }
`

const StatList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
`

const StatRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

const StatLabel = styled.div`
  font-family: var(--font-sans);
  font-size: 0.5625rem;
  font-weight: 700;
  color: var(--neutral-600);
  text-transform: uppercase;
  letter-spacing: 0.06em;
`

const StatValue = styled.div`
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--primary-800);
  font-variant-numeric: tabular-nums;
`

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-2);
`

/* ====================================================================
   UTILS
   ==================================================================== */
function clampPct(value: number, max: number): number {
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return 0
  const pct = (value / max) * 100
  if (pct < 0) return 0
  if (pct > 100) return 100
  return pct
}

/* ====================================================================
   COMPONENT
   ==================================================================== */
export const DonutCard: React.FC<DonutCardProps> = ({
  value,
  max,
  tone = 'cyan',
  size = 'md',
  centerLabel,
  centerOverride,
  id,
  date,
  title,
  subtitle,
  meta,
  stats,
  variant = 'card',
  onClick,
  selected = false,
  className,
  footer,
}) => {
  const pct = clampPct(value, max)
  // Ring math: circumference @ r=40 = 251.32
  const RADIUS = 40
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS
  const dashLength = (pct / 100) * CIRCUMFERENCE
  const sizeTokens = SIZE_PX[size]

  const handleClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    onClick?.()
  }

  const ariaLabel = centerLabel ?? title ?? 'Donut chart'

  const donutSvg = (
    <DonutWrap $size={size}>
      <svg viewBox="0 0 100 100" role="img" aria-label={`${value} of ${max} ${ariaLabel}`}>
        <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="var(--viz-track)" strokeWidth={sizeTokens.stroke} />
        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          fill="none"
          stroke={TONE_VARS[tone]}
          strokeWidth={sizeTokens.stroke}
          strokeLinecap="round"
          strokeDasharray={`${dashLength} ${CIRCUMFERENCE}`}
          style={{transition: 'stroke-dasharray 0.4s ease'}}
        />
      </svg>
      <DonutCenter $size={size}>
        {centerLabel && <span className="center-label">{centerLabel}</span>}
        <span className="center-value">
          {centerOverride ?? (
            <>
              {value}
              <span className="total">/{max}</span>
            </>
          )}
        </span>
      </DonutCenter>
    </DonutWrap>
  )

  if (variant === 'bare') {
    return donutSvg
  }

  const hasHeader = Boolean(id || date)
  const hasTitleBlock = Boolean(title || subtitle)
  const hasMeta = Boolean(meta && meta.length > 0)
  const hasStats = Boolean(stats && stats.length > 0)

  return (
    <Card
      className={className}
      $clickable={Boolean(onClick)}
      $selected={selected}
      $variant={variant}
      onClick={onClick ? handleClick : undefined}
      tabIndex={onClick ? 0 : undefined}
      role={onClick ? 'button' : undefined}>
      {hasHeader && (
        <Head>
          {id && <IdChip>{id}</IdChip>}
          {date && (
            <DateChip>
              <Calendar size={14} aria-hidden="true" />
              {date}
            </DateChip>
          )}
        </Head>
      )}

      {(hasTitleBlock || hasMeta) && (
        <TitleBlock>
          {title && <Title title={title}>{title}</Title>}
          {subtitle && <Subtitle>{subtitle}</Subtitle>}
          {hasMeta && (
            <MetaBlock style={{marginTop: 'var(--space-1)'}}>
              {meta!.map((m, i) => (
                <div key={`${m.label}-${i}`}>
                  <strong>{m.label}:</strong> {m.value}
                </div>
              ))}
            </MetaBlock>
          )}
        </TitleBlock>
      )}

      {(hasHeader || hasTitleBlock || hasMeta) && <Divider />}

      <DonutRow $hasStats={hasStats}>
        {donutSvg}
        {hasStats && (
          <StatList>
            {stats!.map((s, i) => (
              <StatRow key={`${s.label}-${i}`}>
                <StatLabel>{s.label}</StatLabel>
                <StatValue>{s.value}</StatValue>
              </StatRow>
            ))}
          </StatList>
        )}
      </DonutRow>

      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  )
}

DonutCard.displayName = 'DonutCard'
