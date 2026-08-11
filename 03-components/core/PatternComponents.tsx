/**
 * Staffology Design System — Pattern Components
 * Version: 2.0.0
 *
 * 12 product-specific patterns identified from the audit:
 *   - DonutCard (Job Orders: ratio + donut ring + metadata)
 *   - StatSplitCard (Prefill, Data Clean-up: XX/YY format)
 *   - ServiceOrderCard (cyan banner + multi-date pills + CTA)
 *   - InnerSidebar (Reports: card-shaped, collapsable groups)
 *   - StatSummaryBanner (Timesheets: cyan tinted bg with horizontal totals)
 *   - HorizontalStepper (Service Orders: icons with cyan filled/outlined states)
 *   - PermissionMatrix (Users)
 *   - RegionSiteTree (Company detail)
 *   - FilterRow (4-5 inputs in a horizontal bar)
 *   - StatCard (single big KPI + label + change indicator)
 *   - EORAgencyCard (Payroll grid)
 *   - EmptyState (inline + page)
 *
 * All consume primitives from Primitives.tsx and BaseComponents.tsx.
 * Importing assumption: same /styles folder.
 */

import React, { type ReactNode, useState } from 'react';
import styled from 'styled-components';
import { Button } from './Primitives';
import { StatusPill, type StatusCode } from './StatusPill';

/* ============================================================
   1. DONUT CARD
   For ratio-based progress (Filled X/Y, Fill rate Z%).
   Cyan donut ring is single-instance per card.
   ============================================================ */

export interface DonutCardProps {
  orderId: string;
  title: string;
  shift?: string;
  client?: string;
  filledCount: number;
  totalCount: number;
  fillRate: number;
  date: { month: string; day: string };
  requested?: string;
  avatars?: { count: number; previewSrc?: string };
  onViewDetails?: () => void;
  onViewCandidates?: () => void;
}

const Card = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.neutral[200]};
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  box-shadow: ${({ theme }) => theme.shadows.regular};
`;

const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
`;

const OrderTag = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  font-size: ${({ theme }) => theme.typography.fontSize.caption};
  background: ${({ theme }) => theme.colors.neutral[100]};
  color: ${({ theme }) => theme.colors.neutral[700]};
  padding: 2px var(--space-2);
  border-radius: ${({ theme }) => theme.radius.sm};
`;

const DateBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.colors.neutral[300]};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: var(--space-1) var(--space-2);
  min-width: 44px;

  & > .month {
    font-size: ${({ theme }) => theme.typography.fontSize.micro};
    color: ${({ theme }) => theme.colors.neutral[600]};
    text-transform: uppercase;
  }
  & > .day {
    font-size: ${({ theme }) => theme.typography.fontSize.subtitle};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
    color: ${({ theme }) => theme.colors.primary[700]};
  }
`;

const CardTitle = styled.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.subtitle};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.primary[700]};
`;

const CardMeta = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.caption};
  color: ${({ theme }) => theme.colors.neutral[600]};
`;

const DonutContainer = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-2) 0;
`;

const DonutSvg = styled.svg`
  width: 96px;
  height: 96px;
`;

const DonutDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  flex: 1;

  & > .label {
    font-size: ${({ theme }) => theme.typography.fontSize.micro};
    color: ${({ theme }) => theme.colors.neutral[600]};
    text-transform: uppercase;
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  }
  & > .value-time {
    font-size: ${({ theme }) => theme.typography.fontSize.body};
    color: ${({ theme }) => theme.colors.status.error[500]};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
    font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  }
  & > .rate {
    font-size: ${({ theme }) => theme.typography.fontSize.body};
    color: ${({ theme }) => theme.colors.neutral[900]};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  }
`;

const AvatarStack = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-1);
  margin-top: var(--space-2);
`;

const AvatarMini = styled.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.neutral[200]};
  border: 2px solid ${({ theme }) => theme.colors.white};
  overflow: hidden;
  font-size: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.neutral[700]};

  img { width: 100%; height: 100%; object-fit: cover; }
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--space-3);
  border-top: 1px solid ${({ theme }) => theme.colors.neutral[200]};
`;

const IconButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.brand};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-1);
  border-radius: ${({ theme }) => theme.radius.sm};

  &:hover { background: ${({ theme }) => theme.colors.brand50}; }
  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.brand100};
  }
`;

export const DonutCard = ({
  orderId,
  title,
  shift,
  client,
  filledCount,
  totalCount,
  fillRate,
  date,
  requested,
  avatars,
  onViewDetails,
  onViewCandidates,
}: DonutCardProps) => {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const ratio = totalCount > 0 ? filledCount / totalCount : 0;
  const offset = circumference * (1 - ratio);

  return (
    <Card>
      <CardHeader>
        <div>
          <OrderTag>Order #{orderId}</OrderTag>
          <CardTitle style={{ marginTop: 8 }}>{title}</CardTitle>
          {shift && <CardMeta>{shift}</CardMeta>}
          {client && <div><CardMeta>{client}</CardMeta></div>}
        </div>
        <DateBox>
          <span className="month">{date.month}</span>
          <span className="day">{date.day}</span>
        </DateBox>
      </CardHeader>

      <DonutContainer>
        <DonutSvg viewBox="0 0 96 96" role="img" aria-label={`${filledCount} of ${totalCount} filled`}>
          <circle cx="48" cy="48" r={radius} stroke="var(--neutral-200)" strokeWidth="8" fill="none" />
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="var(--brand)"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 48 48)"
          />
          <text
            x="48"
            y="46"
            textAnchor="middle"
            fontSize="11"
            fill="var(--neutral-600)"
          >
            Filled
          </text>
          <text
            x="48"
            y="62"
            textAnchor="middle"
            fontSize="16"
            fontWeight="600"
            fill="var(--brand)"
          >
            {filledCount}/{totalCount}
          </text>
        </DonutSvg>

        <DonutDetails>
          {requested && (
            <>
              <span className="label">Requested</span>
              <span className="value-time">{requested}</span>
            </>
          )}
          <span className="label">Fill Rate</span>
          <span className="rate">{fillRate}%</span>
          {avatars && (
            <AvatarStack>
              <AvatarMini>{avatars.previewSrc ? <img src={avatars.previewSrc} alt="" /> : '👤'}</AvatarMini>
              <span style={{ fontSize: 12, color: 'var(--neutral-600)' }}>+{avatars.count}</span>
            </AvatarStack>
          )}
        </DonutDetails>
      </DonutContainer>

      <CardFooter>
        <IconButton aria-label="View candidates" onClick={onViewCandidates}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="6" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M2 13c0-2 2-4 4-4s4 2 4 4M12 9l2 2-1 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </IconButton>
        <div style={{ display: 'flex', gap: 8 }}>
          <IconButton aria-label="View order details" onClick={onViewDetails}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </IconButton>
          <IconButton aria-label="View notes">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="3" y="2" width="10" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 5h6M5 8h6M5 11h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </IconButton>
        </div>
      </CardFooter>
    </Card>
  );
};

/* ============================================================
   2. STAT SPLIT CARD
   The "XX/YY" pattern with cyan covering the completed portion.
   Used in Prefill and Data Clean-up dashboards.
   ============================================================ */

export interface StatSplitCardProps {
  primaryValue: number;
  totalValue: number;
  title: string;
  context?: string;
  date?: { month: string; day: string };
  timeLeft?: string;
  fillRate?: string;
  avatars?: { count: number; previewSrc?: string };
  onEdit?: () => void;
  onSearch?: () => void;
  onViewNotes?: () => void;
}

const SplitNumberRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const SplitNumbers = styled.div`
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};
  font-size: 2.5rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  line-height: 1;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.tight};

  & > .completed {
    color: ${({ theme }) => theme.colors.brand};
  }
  & > .separator,
  & > .total {
    color: ${({ theme }) => theme.colors.neutral[400]};
  }
`;

const SplitTitle = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.subtitle};
  color: ${({ theme }) => theme.colors.neutral[500]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  margin-top: var(--space-3);
`;

const SplitContext = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.caption};
  color: ${({ theme }) => theme.colors.neutral[600]};
  margin-top: var(--space-1);
`;

const StatRow = styled.div`
  display: flex;
  gap: var(--space-6);
  padding-top: var(--space-3);
  border-top: 1px solid ${({ theme }) => theme.colors.neutral[200]};

  & > div {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  & .label {
    font-size: ${({ theme }) => theme.typography.fontSize.micro};
    color: ${({ theme }) => theme.colors.neutral[600]};
    text-transform: uppercase;
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  }

  & .value {
    font-size: ${({ theme }) => theme.typography.fontSize.body};
    color: ${({ theme }) => theme.colors.brand};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
    font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  }

  & .neutral-value {
    color: ${({ theme }) => theme.colors.neutral[900]};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  }
`;

export const StatSplitCard = ({
  primaryValue,
  totalValue,
  title,
  context,
  date,
  timeLeft,
  fillRate,
  avatars,
  onEdit,
  onSearch,
  onViewNotes,
}: StatSplitCardProps) => (
  <Card>
    <SplitNumberRow>
      <SplitNumbers>
        <span className="completed">{primaryValue}</span>
        <span className="separator">/</span>
        <span className="total">{totalValue}</span>
      </SplitNumbers>
      {date && (
        <DateBox>
          <span className="month">{date.month}</span>
          <span className="day">{date.day}</span>
        </DateBox>
      )}
    </SplitNumberRow>

    <div>
      <SplitTitle>{title}</SplitTitle>
      {context && <SplitContext>{context}</SplitContext>}
    </div>

    {(timeLeft || fillRate || avatars) && (
      <StatRow>
        {timeLeft && (
          <div>
            <span className="label">Time Left</span>
            <span className="value">{timeLeft}</span>
          </div>
        )}
        {fillRate && (
          <div>
            <span className="label">Fill Rate</span>
            <span className="value neutral-value">{fillRate}</span>
          </div>
        )}
        {avatars && (
          <AvatarStack style={{ marginLeft: 'auto', marginTop: 0 }}>
            <AvatarMini>{avatars.previewSrc ? <img src={avatars.previewSrc} alt="" /> : '👤'}</AvatarMini>
            <span style={{ fontSize: 12, color: 'var(--neutral-600)' }}>+{avatars.count}</span>
          </AvatarStack>
        )}
      </StatRow>
    )}

    <CardFooter>
      {onEdit && (
        <IconButton aria-label="Edit" onClick={onEdit}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2l3 3-7 7H2v-3l7-7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </IconButton>
      )}
      <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
        {onSearch && (
          <IconButton aria-label="Search" onClick={onSearch}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </IconButton>
        )}
        {onViewNotes && (
          <IconButton aria-label="View notes" onClick={onViewNotes}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="3" y="2" width="10" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 5h6M5 8h6M5 11h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </IconButton>
        )}
      </div>
    </CardFooter>
  </Card>
);

/* ============================================================
   3. SERVICE ORDER CARD
   Cyan banner identity + multi-date pills + full-width CTA.
   The "with-banner" pattern Application Guidelines §2.2 covers.
   ============================================================ */

type ServiceOrderState =
  | 'new-order'
  | 'preparing-pledges'
  | 'awaiting-confirmation'
  | 'pledges-received'
  | 'order-filled'
  | 'filling-order'
  | 'configuring-job-order';

const STATE_LABELS: Record<ServiceOrderState, string> = {
  'new-order': 'New Order',
  'preparing-pledges': 'Preparing Pledges',
  'awaiting-confirmation': 'Awaiting Confirmation',
  'pledges-received': 'Pledges Received',
  'order-filled': 'Order Filled',
  'filling-order': 'Filling Order',
  'configuring-job-order': 'Configuring Job Order',
};

export interface ServiceOrderCardProps {
  position: string;
  orderId: string;
  createdDate: string;
  client: string;
  manager: string;
  dates: { month: string; day: string }[];
  state: ServiceOrderState;
  onPrimaryAction: () => void;
}

const ServiceOrderShell = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.neutral[200]};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: ${({ theme }) => theme.shadows.regular};
`;

const ServiceOrderBody = styled.div`
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  flex: 1;
`;

const Dates = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`;

const ServiceOrderTitle = styled.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.subtitle};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.primary[700]};
`;

const ServiceOrderMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: ${({ theme }) => theme.typography.fontSize.caption};
  color: ${({ theme }) => theme.colors.neutral[600]};
`;

const ctaStateMap: Record<ServiceOrderState, 'primary' | 'secondary' | 'tertiary'> = {
  'new-order': 'primary',
  'preparing-pledges': 'primary',
  'awaiting-confirmation': 'secondary',
  'pledges-received': 'primary',
  'order-filled': 'secondary',
  'filling-order': 'primary',
  'configuring-job-order': 'primary',
};

export const ServiceOrderCard = ({
  position,
  orderId,
  createdDate,
  client,
  manager,
  dates,
  state,
  onPrimaryAction,
}: ServiceOrderCardProps) => (
  <ServiceOrderShell>
    <ServiceOrderBody>
      <ServiceOrderTitle>{position}</ServiceOrderTitle>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-body)', color: 'var(--neutral-700)' }}>
        Service Order #{orderId}
      </div>
      <ServiceOrderMeta>
        <div>Created Date: {createdDate}</div>
        <div>Client: {client}</div>
        <div>Manager: {manager}</div>
      </ServiceOrderMeta>
      <Dates>
        {dates.map((d, i) => (
          <DateBox key={i}>
            <span className="month">{d.month}</span>
            <span className="day">{d.day}</span>
          </DateBox>
        ))}
      </Dates>
    </ServiceOrderBody>
    <div style={{ padding: 16, paddingTop: 0 }}>
      <Button
        variant={ctaStateMap[state]}
        fullWidth
        onClick={onPrimaryAction}
      >
        {STATE_LABELS[state]}
      </Button>
    </div>
  </ServiceOrderShell>
);

/* ============================================================
   4. INNER SIDEBAR
   Card-shaped sidebar with collapsable groups.
   Used on Reports and similar long-list-of-categories pages.
   The active item gets cyan filled bg — single-instance OK.
   ============================================================ */

export interface InnerSidebarGroup {
  id: string;
  label: string;
  count?: number;
  items: InnerSidebarItem[];
}

export interface InnerSidebarItem {
  id: string;
  label: string;
  count?: number;
}

export interface InnerSidebarProps {
  groups: InnerSidebarGroup[];
  activeId: string;
  onChange: (id: string) => void;
  title?: string;
}

const SidebarCard = styled.aside`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.neutral[200]};
  padding: var(--space-3);
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 240px;
`;

const SidebarTitle = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.micro};
  text-transform: uppercase;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.neutral[500]};
  padding: var(--space-2) var(--space-3) var(--space-1);
`;

const SidebarItem = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-2) var(--space-3);
  background: ${({ theme, $active }) => ($active ? theme.colors.brand : 'transparent')};
  color: ${({ theme, $active }) => ($active ? theme.colors.white : theme.colors.neutral[800])};
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};
  text-align: left;
  cursor: pointer;
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};
  font-size: ${({ theme }) => theme.typography.fontSize.body};
  font-weight: ${({ theme, $active }) =>
    $active ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.regular};

  &:hover:not(:disabled) {
    background: ${({ theme, $active }) =>
      $active ? theme.colors.brandHover : theme.colors.neutral[100]};
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.brand100};
  }
`;

const SidebarItemCount = styled.span<{ $active: boolean }>`
  font-size: ${({ theme }) => theme.typography.fontSize.caption};
  color: ${({ theme, $active }) =>
    $active ? 'rgba(255,255,255,0.85)' : theme.colors.neutral[500]};
  font-variant-numeric: tabular-nums;
`;

const GroupHeader = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: var(--space-2) var(--space-3);
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: ${({ theme }) => theme.typography.fontSize.body};
  color: ${({ theme }) => theme.colors.neutral[700]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-family: inherit;

  &:hover { color: ${({ theme }) => theme.colors.neutral[900]}; }
`;

export const InnerSidebar = ({ groups, activeId, onChange, title }: InnerSidebarProps) => {
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(groups.map((g) => g.id))
  );

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <SidebarCard>
      {title && <SidebarTitle>{title}</SidebarTitle>}
      {groups.map((group) => (
        <div key={group.id}>
          <GroupHeader
            onClick={() => toggle(group.id)}
            aria-expanded={expanded.has(group.id)}
          >
            <span>
              {group.label}
              {group.count !== undefined && (
                <span style={{ marginLeft: 8, fontSize: 12, color: 'var(--neutral-500)' }}>
                  ({group.count})
                </span>
              )}
            </span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              style={{
                transform: expanded.has(group.id) ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 150ms',
              }}
            >
              <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </GroupHeader>
          {expanded.has(group.id) &&
            group.items.map((item) => (
              <SidebarItem
                key={item.id}
                $active={item.id === activeId}
                onClick={() => onChange(item.id)}
                aria-current={item.id === activeId ? 'page' : undefined}
              >
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <SidebarItemCount $active={item.id === activeId}>{item.count}</SidebarItemCount>
                )}
              </SidebarItem>
            ))}
        </div>
      ))}
    </SidebarCard>
  );
};

/* ============================================================
   5. STAT SUMMARY BANNER
   Horizontal totals in a cyan-tinted bg. Used in Timesheets and
   similar contexts where multiple aggregates need attention.
   ============================================================ */

export interface StatSummaryBannerItem {
  label: string;
  value: string;
  mono?: boolean;
}

export interface StatSummaryBannerProps {
  items: StatSummaryBannerItem[];
}

const SummaryBannerShell = styled.div`
  background: ${({ theme }) => theme.colors.brand50};
  border: 1px solid ${({ theme }) => theme.colors.brand100};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: var(--space-4) var(--space-6);
  display: flex;
  gap: var(--space-8);
  flex-wrap: wrap;
`;

const SummaryBannerItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);

  & .label {
    font-size: ${({ theme }) => theme.typography.fontSize.micro};
    color: ${({ theme }) => theme.colors.neutral[600]};
    text-transform: uppercase;
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  }

  & .value {
    font-size: ${({ theme }) => theme.typography.fontSize.h3};
    color: ${({ theme }) => theme.colors.primary[700]};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  }

  & .value.mono {
    font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  }
`;

export const StatSummaryBanner = ({ items }: StatSummaryBannerProps) => (
  <SummaryBannerShell role="region" aria-label="Summary statistics">
    {items.map((item) => (
      <SummaryBannerItem key={item.label}>
        <span className="label">{item.label}</span>
        <span className={`value ${item.mono ? 'mono' : ''}`}>{item.value}</span>
      </SummaryBannerItem>
    ))}
  </SummaryBannerShell>
);

/* ============================================================
   6. HORIZONTAL STEPPER
   Icons with filled/outlined cyan based on step state.
   Used in Service Order progress.
   ============================================================ */

export interface StepperStep {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface HorizontalStepperProps {
  steps: StepperStep[];
  activeIndex: number;
}

const StepperWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;

const StepCircle = styled.div<{ $state: 'completed' | 'active' | 'pending' }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme, $state }) =>
    $state === 'completed' || $state === 'active' ? theme.colors.brand : theme.colors.white};
  border: 2px solid
    ${({ theme, $state }) =>
      $state === 'pending' ? theme.colors.neutral[300] : theme.colors.brand};
  color: ${({ theme, $state }) =>
    $state === 'pending' ? theme.colors.neutral[400] : theme.colors.white};
  flex-shrink: 0;

  svg { width: 16px; height: 16px; }
`;

const StepConnector = styled.div<{ $completed: boolean }>`
  flex: 1;
  height: 2px;
  background: ${({ theme, $completed }) =>
    $completed ? theme.colors.brand : theme.colors.neutral[300]};
  min-width: 16px;
`;

export const HorizontalStepper = ({ steps, activeIndex }: HorizontalStepperProps) => (
  <StepperWrapper role="list" aria-label="Progress">
    {steps.map((step, idx) => {
      const state: 'completed' | 'active' | 'pending' =
        idx < activeIndex ? 'completed' : idx === activeIndex ? 'active' : 'pending';
      return (
        <React.Fragment key={step.id}>
          <StepCircle
            $state={state}
            role="listitem"
            aria-label={`${step.label}, ${state}`}
            aria-current={state === 'active' ? 'step' : undefined}
          >
            {step.icon}
          </StepCircle>
          {idx < steps.length - 1 && <StepConnector $completed={idx < activeIndex} />}
        </React.Fragment>
      );
    })}
  </StepperWrapper>
);

/* ============================================================
   7. PERMISSION MATRIX
   Matrix of checkboxes — roles × permissions.
   Critical: checkboxes are NAVY (mass-instance rule).
   ============================================================ */

export interface PermissionRole {
  id: string;
  label: string;
}

export interface PermissionRow {
  id: string;
  label: string;
  description?: string;
  values: Record<string, boolean>; // role.id → checked
}

export interface PermissionMatrixProps {
  roles: PermissionRole[];
  rows: PermissionRow[];
  onChange: (rowId: string, roleId: string, checked: boolean) => void;
  readOnly?: boolean;
}

const MatrixWrapper = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.neutral[200]};
  overflow-x: auto;
`;

const MatrixTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};
  font-size: ${({ theme }) => theme.typography.fontSize.body};

  th {
    text-align: center;
    padding: var(--space-3);
    font-size: ${({ theme }) => theme.typography.fontSize.micro};
    text-transform: uppercase;
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
    color: ${({ theme }) => theme.colors.neutral[600]};
    border-bottom: 1px solid ${({ theme }) => theme.colors.neutral[200]};
  }

  th:first-child, td:first-child {
    text-align: left;
    padding-left: var(--space-4);
  }

  td {
    padding: var(--space-3);
    text-align: center;
    border-bottom: 1px solid ${({ theme }) => theme.colors.neutral[200]};
  }

  tr:last-child td { border-bottom: none; }
  tr:hover td { background: ${({ theme }) => theme.colors.neutral[50]}; }
`;

const RowLabel = styled.div`
  & .label {
    color: ${({ theme }) => theme.colors.neutral[900]};
    font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  }
  & .description {
    color: ${({ theme }) => theme.colors.neutral[600]};
    font-size: ${({ theme }) => theme.typography.fontSize.caption};
    margin-top: 2px;
  }
`;

const MatrixCheckbox = styled.label<{ $disabled: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};

  & input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;
  }

  & input:focus-visible + span {
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.brand100};
  }
`;

const MatrixCheckVisual = styled.span<{ $checked: boolean }>`
  width: 18px;
  height: 18px;
  border: 1.5px solid
    ${({ theme, $checked }) => ($checked ? theme.colors.primary[700] : theme.colors.neutral[400])};
  background: ${({ theme, $checked }) =>
    $checked ? theme.colors.primary[700] : theme.colors.white};
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.white};

  svg { opacity: ${({ $checked }) => ($checked ? 1 : 0)}; }
`;

export const PermissionMatrix = ({ roles, rows, onChange, readOnly }: PermissionMatrixProps) => (
  <MatrixWrapper>
    <MatrixTable>
      <thead>
        <tr>
          <th>Permission</th>
          {roles.map((role) => (
            <th key={role.id}>{role.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>
              <RowLabel>
                <div className="label">{row.label}</div>
                {row.description && <div className="description">{row.description}</div>}
              </RowLabel>
            </td>
            {roles.map((role) => (
              <td key={role.id}>
                <MatrixCheckbox $disabled={Boolean(readOnly)}>
                  <input
                    type="checkbox"
                    checked={Boolean(row.values[role.id])}
                    disabled={readOnly}
                    onChange={(e) => onChange(row.id, role.id, e.target.checked)}
                    aria-label={`${row.label} for ${role.label}`}
                  />
                  <MatrixCheckVisual $checked={Boolean(row.values[role.id])}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2.5 6L5 8.5L9.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </MatrixCheckVisual>
                </MatrixCheckbox>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </MatrixTable>
  </MatrixWrapper>
);

/* ============================================================
   8. REGION / SITE TREE
   Hierarchical tree for Company → Region → Site → Department.
   ============================================================ */

export interface TreeNode {
  id: string;
  label: string;
  meta?: string;
  children?: TreeNode[];
}

export interface RegionSiteTreeProps {
  rootLabel: string;
  nodes: TreeNode[];
  activeId: string;
  onSelect: (id: string) => void;
  onAddRegion?: () => void;
  onAddSite?: () => void;
}

const TreeWrapper = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.neutral[200]};
  padding: var(--space-3);
  min-width: 240px;
`;

const TreeActions = styled.div`
  display: flex;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  margin-bottom: var(--space-2);
  border-bottom: 1px solid ${({ theme }) => theme.colors.neutral[200]};
`;

const TreeActionLink = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.brand};
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};
  font-size: ${({ theme }) => theme.typography.fontSize.body};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 0;

  &:hover { color: ${({ theme }) => theme.colors.brandHover}; }
  &:focus-visible {
    outline: none;
    text-decoration: underline;
  }
`;

const TreeNodeShell = styled.div<{ $active: boolean; $depth: number }>`
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.brand : theme.colors.neutral[300])};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 10px var(--space-3);
  margin-left: ${({ $depth }) => $depth * 20}px;
  margin-bottom: var(--space-2);
  cursor: pointer;
  background: ${({ theme, $active }) =>
    $active ? theme.colors.brand50 : theme.colors.white};
  transition: all ${({ theme }) => theme.motion.fast} ${({ theme }) => theme.motion.ease};

  &:hover {
    border-color: ${({ theme }) => theme.colors.brand};
  }
`;

const TreeNodeLabel = styled.div<{ $active: boolean }>`
  font-size: ${({ theme }) => theme.typography.fontSize.body};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.brand : theme.colors.neutral[900]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;

const TreeNodeMeta = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.caption};
  color: ${({ theme }) => theme.colors.neutral[600]};
  margin-top: 2px;
`;

const renderTreeNode = (
  node: TreeNode,
  depth: number,
  activeId: string,
  onSelect: (id: string) => void
): ReactNode => (
  <React.Fragment key={node.id}>
    <TreeNodeShell
      $active={node.id === activeId}
      $depth={depth}
      onClick={() => onSelect(node.id)}
      role="treeitem"
      aria-selected={node.id === activeId}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(node.id);
        }
      }}
    >
      <TreeNodeLabel $active={node.id === activeId}>{node.label}</TreeNodeLabel>
      {node.meta && <TreeNodeMeta>{node.meta}</TreeNodeMeta>}
    </TreeNodeShell>
    {node.children?.map((child) => renderTreeNode(child, depth + 1, activeId, onSelect))}
  </React.Fragment>
);

export const RegionSiteTree = ({
  rootLabel,
  nodes,
  activeId,
  onSelect,
  onAddRegion,
  onAddSite,
}: RegionSiteTreeProps) => (
  <TreeWrapper role="tree" aria-label={rootLabel}>
    <TreeActions>
      {onAddRegion && (
        <TreeActionLink onClick={onAddRegion}>
          <span aria-hidden="true">⊕</span> Add Region
        </TreeActionLink>
      )}
      {onAddSite && (
        <TreeActionLink onClick={onAddSite}>
          <span aria-hidden="true">⊕</span> Add Site
        </TreeActionLink>
      )}
    </TreeActions>
    {nodes.map((node) => renderTreeNode(node, 0, activeId, onSelect))}
  </TreeWrapper>
);

/* ============================================================
   9. FILTER ROW
   Horizontal bar of filter inputs. Used above tables.
   Just a styled wrapper — fields plug in from Base/Primitives.
   ============================================================ */

export interface FilterRowProps {
  children: ReactNode;
  onClear?: () => void;
}

const FilterRowShell = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.neutral[200]};
  padding: var(--space-4);
  display: flex;
  gap: var(--space-3);
  align-items: flex-end;
  flex-wrap: wrap;

  & > * {
    flex: 1;
    min-width: 180px;
  }
`;

const ClearButton = styled.button`
  flex: 0 0 auto;
  width: 40px;
  height: 44px;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.neutral[300]};
  border-radius: ${({ theme }) => theme.radius.sm};
  cursor: pointer;
  color: ${({ theme }) => theme.colors.neutral[600]};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 0;

  &:hover {
    background: ${({ theme }) => theme.colors.neutral[50]};
    color: ${({ theme }) => theme.colors.neutral[900]};
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.brand100};
  }
`;

export const FilterRow = ({ children, onClear }: FilterRowProps) => (
  <FilterRowShell>
    {children}
    {onClear && (
      <ClearButton onClick={onClear} aria-label="Clear filters" title="Clear filters">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 5h10M5 5V3a1 1 0 011-1h4a1 1 0 011 1v2M6 8v4M10 8v4M4 5l1 9a1 1 0 001 1h4a1 1 0 001-1l1-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </ClearButton>
    )}
  </FilterRowShell>
);

/* ============================================================
   10. STAT CARD
   Single big number + label + optional change indicator.
   The simplest pattern. Use for KPIs.
   ============================================================ */

export interface StatCardProps {
  label: string;
  value: string;
  change?: {
    direction: 'up' | 'down' | 'flat';
    label: string;
    sentiment?: 'positive' | 'negative' | 'neutral';
  };
  mono?: boolean;
}

const StatCardShell = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.neutral[200]};
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  box-shadow: ${({ theme }) => theme.shadows.regular};
`;

const StatCardLabel = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.caption};
  color: ${({ theme }) => theme.colors.neutral[600]};
  text-transform: uppercase;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`;

const StatCardValue = styled.div<{ $mono: boolean }>`
  font-family: ${({ theme, $mono }) =>
    $mono ? theme.typography.fontFamily.mono : theme.typography.fontFamily.sans};
  font-size: ${({ theme }) => theme.typography.fontSize.h1};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.primary[700]};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.tight};
  line-height: 1.1;
`;

const ChangeIndicator = styled.div<{ $sentiment: 'positive' | 'negative' | 'neutral' }>`
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: ${({ theme }) => theme.typography.fontSize.caption};
  color: ${({ theme, $sentiment }) =>
    $sentiment === 'positive'
      ? theme.colors.status.success[500]
      : $sentiment === 'negative'
      ? theme.colors.status.error[500]
      : theme.colors.neutral[600]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;

export const StatCard = ({ label, value, change, mono = false }: StatCardProps) => {
  const sentiment = change?.sentiment ?? (change?.direction === 'up' ? 'positive' : change?.direction === 'down' ? 'negative' : 'neutral');
  return (
    <StatCardShell>
      <StatCardLabel>{label}</StatCardLabel>
      <StatCardValue $mono={mono}>{value}</StatCardValue>
      {change && (
        <ChangeIndicator $sentiment={sentiment}>
          <span aria-hidden="true">
            {change.direction === 'up' ? '▲' : change.direction === 'down' ? '▼' : '–'}
          </span>
          {change.label}
        </ChangeIndicator>
      )}
    </StatCardShell>
  );
};

/* ============================================================
   11. EOR / AGENCY CARD
   For the Payroll grid view. Compact card with agency identity
   and key payroll info.
   ============================================================ */

export interface EORAgencyCardProps {
  agencyName: string;
  agencyType: 'EOR' | 'Agency' | 'MSP';
  payrollPeriod: string;
  status: StatusCode;
  totalAmount?: string;
  employeeCount?: number;
  onView?: () => void;
}

const EORCardShell = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.neutral[200]};
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  box-shadow: ${({ theme }) => theme.shadows.regular};
  transition: box-shadow ${({ theme }) => theme.motion.base} ${({ theme }) => theme.motion.ease};

  &:hover { box-shadow: ${({ theme }) => theme.shadows.midStrong}; }
`;

const EORTypeBadge = styled.span`
  display: inline-block;
  padding: 2px var(--space-2);
  background: ${({ theme }) => theme.colors.primary[100]};
  color: ${({ theme }) => theme.colors.primary[700]};
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.micro};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  text-transform: uppercase;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
`;

const EORRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: ${({ theme }) => theme.typography.fontSize.body};

  & .label {
    color: ${({ theme }) => theme.colors.neutral[600]};
  }
  & .value {
    color: ${({ theme }) => theme.colors.neutral[900]};
    font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  }
  & .value.mono {
    font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  }
`;

export const EORAgencyCard = ({
  agencyName,
  agencyType,
  payrollPeriod,
  status,
  totalAmount,
  employeeCount,
  onView,
}: EORAgencyCardProps) => (
  <EORCardShell>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <EORTypeBadge>{agencyType}</EORTypeBadge>
        <h3 style={{ margin: 'var(--space-2) 0 0', fontSize: 'var(--fs-subtitle)', fontWeight: 600, color: 'var(--primary-700)' }}>
          {agencyName}
        </h3>
      </div>
      <StatusPill status={status} />
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <EORRow>
        <span className="label">Period</span>
        <span className="value">{payrollPeriod}</span>
      </EORRow>
      {totalAmount && (
        <EORRow>
          <span className="label">Total</span>
          <span className="value mono">{totalAmount}</span>
        </EORRow>
      )}
      {employeeCount !== undefined && (
        <EORRow>
          <span className="label">Employees</span>
          <span className="value mono">{employeeCount}</span>
        </EORRow>
      )}
    </div>

    {onView && (
      <Button variant="secondary" size="sm" fullWidth onClick={onView}>
        View payroll
      </Button>
    )}
  </EORCardShell>
);

/* ============================================================
   12. EMPTY STATE
   Two flavors: page (full empty page) and inline (within a
   filtered table).
   ============================================================ */

export type EmptyStateVariant = 'page' | 'inline';

export interface EmptyStateProps {
  variant?: EmptyStateVariant;
  icon?: ReactNode;
  title: string;
  description?: string;
  primaryAction?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
}

const EmptyShell = styled.div<{ $variant: EmptyStateVariant }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: ${({ $variant }) => ($variant === 'page' ? '80px 24px' : '40px 24px')};
  gap: var(--space-3);
  background: ${({ theme, $variant }) =>
    $variant === 'page' ? theme.colors.white : 'transparent'};
  border-radius: ${({ theme, $variant }) =>
    $variant === 'page' ? theme.radius.lg : '0'};
  border: ${({ theme, $variant }) =>
    $variant === 'page' ? `1px solid ${theme.colors.neutral[200]}` : 'none'};
`;

const EmptyIcon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.neutral[100]};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.neutral[500]};
  margin-bottom: var(--space-2);

  svg { width: 28px; height: 28px; }
`;

const EmptyTitle = styled.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.subtitle};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.primary[700]};
`;

const EmptyDescription = styled.p`
  margin: 0;
  max-width: 420px;
  font-size: ${({ theme }) => theme.typography.fontSize.body};
  color: ${({ theme }) => theme.colors.neutral[600]};
`;

const EmptyActions = styled.div`
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-2);
`;

export const EmptyState = ({
  variant = 'page',
  icon,
  title,
  description,
  primaryAction,
  secondaryAction,
}: EmptyStateProps) => (
  <EmptyShell $variant={variant}>
    {icon && <EmptyIcon>{icon}</EmptyIcon>}
    <EmptyTitle>{title}</EmptyTitle>
    {description && <EmptyDescription>{description}</EmptyDescription>}
    {(primaryAction || secondaryAction) && (
      <EmptyActions>
        {secondaryAction && (
          <Button variant="secondary" onClick={secondaryAction.onClick}>
            {secondaryAction.label}
          </Button>
        )}
        {primaryAction && (
          <Button variant="primary" onClick={primaryAction.onClick}>
            {primaryAction.label}
          </Button>
        )}
      </EmptyActions>
    )}
  </EmptyShell>
);
