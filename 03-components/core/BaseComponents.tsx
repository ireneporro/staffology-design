/**
 * Staffology Design System — Base Components
 * Version: 2.0.0
 *
 * 13 base components + form controls (Checkbox/Toggle/Radio).
 * All in styled-components + TypeScript, all states implemented,
 * all tokens via theme.
 *
 * Components in this file:
 *   - Table (with density prop, sortable headers, selection)
 *   - Modal (with focus trap, ESC close, backdrop)
 *   - Tabs (pill + underline variants)
 *   - Select (single value from short list)
 *   - Combobox (searchable, async-friendly)
 *   - DatePicker (single date)
 *   - DateRangePicker (start + end)
 *   - Toast (with ToastProvider + useToast hook)
 *   - Tooltip
 *   - Dropdown (action menu)
 *   - Pagination
 *   - Skeleton
 *   - Breadcrumb
 *   - Checkbox / Radio / Toggle (mass-instance → navy)
 *
 * Each component documents its dependencies. lucide-react is
 * assumed available (already in v1.1 contract).
 */

import React, {
  forwardRef,
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
  useContext,
  createContext,
  type HTMLAttributes,
  type ReactNode,
  type InputHTMLAttributes,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';

/* ============================================================
   TABLE
   Density-aware. Header is divider-only (no bg). Row selection,
   sort indicators, and sticky header supported.
   ============================================================ */

type TableDensity = 'comfortable' | 'data';

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  density?: TableDensity;
  stickyHeader?: boolean;
}

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  border-radius: var(--radius-lg);
  background: var(--white);
  border: 1px solid var(--neutral-200);
`;

const StyledTable = styled.table<{ $density: TableDensity }>`
  width: 100%;
  border-collapse: collapse;
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  color: var(--neutral-900);

  th, td {
    text-align: left;
    padding: ${({ $density }) =>
      $density === 'data'
        ? 'var(--row-data-padding)'
        : 'var(--row-comfortable-padding)'};
    vertical-align: middle;
  }

  tbody tr {
    border-bottom: 1px solid var(--neutral-200);
    transition: background var(--motion-fast) var(--motion-ease);
  }

  tbody tr:last-child {
    border-bottom: none;
  }

  tbody tr:hover {
    background: var(--neutral-50);
  }

  tbody tr[aria-selected="true"] {
    background: var(--brand-50);
    box-shadow: inset 3px 0 0 var(--brand-cta);
  }

  tbody tr[data-readonly="true"] {
    background: var(--neutral-50);
    color: var(--neutral-600);
  }
`;

const StyledThead = styled.thead<{ $sticky: boolean }>`
  border-bottom: 1px solid var(--neutral-200);
  background: var(--white);

  ${({ $sticky }) =>
    $sticky &&
    css`
      position: sticky;
      top: 0;
      z-index: var(--z-sticky);
      box-shadow: var(--shadow-strong);
    `}

  th {
    font-size: var(--fs-micro);
    font-weight: var(--fw-semibold);
    color: var(--neutral-600);
    text-transform: uppercase;
    letter-spacing: var(--ls-wide);
    white-space: nowrap;
  }
`;

export const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ density = 'comfortable', stickyHeader = false, children, ...rest }, ref) => (
    <TableWrapper>
      <StyledTable ref={ref} $density={density} {...rest}>
        {React.Children.map(children, (child) => {
          if (
            React.isValidElement(child) &&
            (child.type as React.ComponentType)?.displayName === 'TableHead'
          ) {
            return React.cloneElement(child as React.ReactElement<any>, { $sticky: stickyHeader });
          }
          return child;
        })}
      </StyledTable>
    </TableWrapper>
  )
);
Table.displayName = 'Table';

export const TableHead = ({ $sticky, ...rest }: any) => (
  <StyledThead $sticky={$sticky ?? false} {...rest} />
);
TableHead.displayName = 'TableHead';

export const TableBody = styled.tbody``;
export const TableRow = styled.tr``;

export interface TableHeaderCellProps extends ThHTMLAttributes<HTMLTableCellElement> {
  sortable?: boolean;
  sortDirection?: 'asc' | 'desc' | null;
  onSort?: () => void;
}

const SortButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  background: none;
  border: none;
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  cursor: pointer;
  padding: 0;

  svg {
    width: 12px;
    height: 12px;
    color: ${({ $active }) => ($active ? 'var(--brand-cta)' : 'var(--neutral-500)')};
  }

  &:focus-visible {
    outline: 2px solid var(--brand-cta);
    outline-offset: 2px;
    border-radius: var(--radius-sm);
  }
`;

export const TableHeaderCell = ({
  sortable,
  sortDirection,
  onSort,
  children,
  ...rest
}: TableHeaderCellProps) => (
  <th
    {...rest}
    aria-sort={
      sortDirection === 'asc'
        ? 'ascending'
        : sortDirection === 'desc'
        ? 'descending'
        : sortable
        ? 'none'
        : undefined
    }
  >
    {sortable ? (
      <SortButton type="button" onClick={onSort} $active={sortDirection !== null}>
        {children}
        <SortChevron direction={sortDirection} />
      </SortButton>
    ) : (
      children
    )}
  </th>
);

const SortChevron = ({ direction }: { direction: 'asc' | 'desc' | null | undefined }) => (
  <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
    {direction === 'asc' ? (
      <path d="M3 7.5L6 4.5L9 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    ) : direction === 'desc' ? (
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <>
        <path d="M3 5L6 2L9 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 7L6 10L9 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    )}
  </svg>
);

export const TableCell = styled.td<TdHTMLAttributes<HTMLTableCellElement>>``;

/* Empty cell helper. Use this instead of leaving cells blank. */
export const EmptyCell = styled.span`
  color: var(--neutral-500);
  &::before {
    content: '—';
  }
`;

/* ============================================================
   MODAL
   With focus trap, ESC close, backdrop click close (optional),
   and proper aria attributes.
   ============================================================ */

type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  size?: ModalSize;
  /** Whether clicking the backdrop closes the modal. Default true. */
  closeOnBackdropClick?: boolean;
  /** Whether ESC closes the modal. Default true. */
  closeOnEsc?: boolean;
  children: ReactNode;
  footer?: ReactNode;
  /** When true, the modal can't be dismissed except via explicit action.
   *  Use for destructive confirmations where accidental dismiss is bad. */
  blocking?: boolean;
}

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(10, 21, 51, 0.4);
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-6);
  animation: ${fadeIn} var(--motion-base) var(--motion-ease);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const modalSizes = {
  sm: '420px',
  md: '560px',
  lg: '720px',
  xl: '960px',
};

const ModalShell = styled.div<{ $size: ModalSize }>`
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-modal);
  width: 100%;
  max-width: ${({ $size }) => modalSizes[$size]};
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  animation: ${slideUp} var(--motion-base) var(--motion-ease);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-5) var(--space-6) var(--space-4);
  border-bottom: 1px solid var(--neutral-200);
`;

const ModalTitle = styled.h2`
  margin: 0;
  font-size: var(--fs-h3);
  font-weight: var(--fw-semibold);
  color: var(--primary-700);
  letter-spacing: var(--ls-tight);
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--neutral-600);
  border-radius: var(--radius-sm);

  &:hover {
    background: var(--neutral-100);
    color: var(--neutral-900);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px var(--brand-100);
  }
`;

const ModalBody = styled.div`
  padding: var(--space-6);
  overflow-y: auto;
  flex: 1;
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--neutral-200);
`;

export const Modal = ({
  open,
  onClose,
  title,
  size = 'md',
  closeOnBackdropClick = true,
  closeOnEsc = true,
  blocking = false,
  children,
  footer,
}: ModalProps) => {
  const shellRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  /* ESC to close */
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && closeOnEsc && !blocking) {
        onClose();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, closeOnEsc, blocking, onClose]);

  /* Focus management */
  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      /* Focus the modal shell so keyboard nav starts inside */
      requestAnimationFrame(() => {
        shellRef.current?.focus();
      });
      /* Lock body scroll */
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      previousFocusRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  /* Basic focus trap — keeps Tab within the modal */
  useEffect(() => {
    if (!open) return;
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !shellRef.current) return;
      const focusables = shellRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleTab);
    return () => document.removeEventListener('keydown', handleTab);
  }, [open]);

  if (!open) return null;

  return (
    <Backdrop
      onClick={(e) => {
        if (e.target === e.currentTarget && closeOnBackdropClick && !blocking) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <ModalShell ref={shellRef} $size={size} tabIndex={-1}>
        <ModalHeader>
          <ModalTitle id="modal-title">{title}</ModalTitle>
          {!blocking && (
            <CloseButton onClick={onClose} aria-label="Close modal">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </CloseButton>
          )}
        </ModalHeader>
        <ModalBody>{children}</ModalBody>
        {footer && <ModalFooter>{footer}</ModalFooter>}
      </ModalShell>
    </Backdrop>
  );
};

/* ============================================================
   TABS
   Two variants: pill (page-level) and underline (in-card).
   Keyboard-navigable via arrow keys.
   ============================================================ */

type TabsVariant = 'pill' | 'underline';

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  badge?: ReactNode;
}

export type TabsOverflow = 'wrap' | 'scroll';

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: TabsVariant;
  /**
   * Overflow behavior when tabs exceed the container width.
   *  - `'wrap'` (default): tabs wrap to multiple rows. Preserves current behavior.
   *  - `'scroll'`: tabs stay on one row; the strip scrolls horizontally (native
   *    scroll, scrollbar hidden). Use this for surfaces with many tabs that
   *    must remain visually compact (e.g. CandidateInformation's 13 tabs).
   */
  overflow?: TabsOverflow;
  'aria-label'?: string;
  /** Forwarded to the tab list — enables styled(Tabs) overrides. */
  className?: string;
}

const TabsList = styled.div<{ $variant: TabsVariant; $overflow: TabsOverflow }>`
  display: flex;
  /* Pill: 8px between pills. Underline: small but non-zero gap so tabs
     have breathing room instead of touching (modern tab-strip default). */
  gap: ${({ $variant }) => ($variant === 'pill' ? '8px' : 'var(--space-2)')};
  ${({ $variant }) =>
    $variant === 'underline' &&
    css`
      border-bottom: 1px solid var(--neutral-200);
    `}
  ${({ $overflow }) =>
    $overflow === 'scroll' &&
    css`
      flex-wrap: nowrap;
      overflow-x: auto;
      overflow-y: hidden;
      scroll-behavior: smooth;
      /* Hide the scrollbar chrome; native scroll still works (touchpad, drag, keyboard). */
      scrollbar-width: none;
      -ms-overflow-style: none;
      &::-webkit-scrollbar {
        display: none;
      }
      /* Prevent active-tab underline from being clipped by overflow. */
      & > button {
        flex-shrink: 0;
      }
    `}
`;

const TabButton = styled.button<{ $variant: TabsVariant; $active: boolean }>`
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  font-weight: var(--fw-medium);
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all var(--motion-fast) var(--motion-ease);

  &:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px var(--brand-100);
  }

  ${({ $variant, $active }) =>
    $variant === 'pill'
      ? css`
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-full);
          background: ${$active ? 'var(--brand-cta)' : 'transparent'};
          color: ${$active ? 'var(--white)' : 'var(--neutral-700)'};

          &:hover:not(:disabled) {
            background: ${$active ? 'var(--brand-hover)' : 'var(--neutral-100)'};
          }
        `
      : css`
          padding: var(--space-3) var(--space-1);
          background: transparent;
          color: ${$active ? 'var(--brand-cta)' : 'var(--neutral-600)'};
          border-bottom: 2px solid ${$active ? 'var(--brand-cta)' : 'transparent'};
          margin-bottom: -1px;

          &:hover:not(:disabled) {
            color: ${$active ? 'var(--brand-cta)' : 'var(--neutral-900)'};
          }
        `}
`;

export const Tabs = ({
  items,
  activeId,
  onChange,
  variant = 'pill',
  overflow = 'wrap',
  ...rest
}: TabsProps) => {
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const enabled = items.filter((i) => !i.disabled);
    const enabledIdx = enabled.findIndex((i) => i.id === items[index]?.id);
    const next = enabled[(enabledIdx + dir + enabled.length) % enabled.length]!;
    onChange(next.id);
    tabRefs.current.get(next.id)?.focus();
  };

  return (
    <TabsList $variant={variant} $overflow={overflow} role="tablist" {...rest}>
      {items.map((item, idx) => (
        <TabButton
          key={item.id}
          ref={(el) => {
            if (el) tabRefs.current.set(item.id, el);
          }}
          type="button"
          role="tab"
          aria-selected={item.id === activeId}
          aria-disabled={item.disabled}
          disabled={item.disabled}
          tabIndex={item.id === activeId ? 0 : -1}
          $variant={variant}
          $active={item.id === activeId}
          onClick={() => !item.disabled && onChange(item.id)}
          onKeyDown={(e) => handleKeyDown(e, idx)}
        >
          {item.label}
          {item.badge}
        </TabButton>
      ))}
    </TabsList>
  );
};

/* ============================================================
   SELECT (native-styled, single value, short list)
   For long or searchable lists, use Combobox.
   ============================================================ */

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<InputHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  options: SelectOption[];
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
  placeholder?: string;
}

const SelectShell = styled.div<{ $hasError: boolean; $disabled: boolean; $size: 'sm' | 'md' | 'lg' }>`
  position: relative;
  display: flex;
  align-items: center;
  background: ${({ $disabled }) => ($disabled ? 'var(--neutral-100)' : 'var(--white)')};
  border: 1px solid
    ${({ $hasError }) => ($hasError ? 'var(--error-500)' : 'var(--neutral-300)')};
  border-radius: var(--radius-sm);
  height: ${({ $size }) =>
    $size === 'sm' ? 'var(--input-height-sm)' : $size === 'lg' ? 'var(--input-height-lg)' : 'var(--input-height-md)'};
  transition: all var(--motion-fast) var(--motion-ease);

  &:hover {
    border-color: ${({ $disabled }) => ($disabled ? 'var(--neutral-300)' : 'var(--neutral-400)')};
  }

  &:focus-within {
    border-color: var(--brand-cta);
    box-shadow: 0 0 0 3px var(--brand-100);
  }
`;

const NativeSelect = styled.select`
  flex: 1;
  appearance: none;
  background: transparent;
  border: none;
  outline: none;
  padding: 0 36px 0 14px;
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  color: var(--neutral-900);
  height: 100%;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
    color: var(--neutral-500);
  }

  /* Native <option> styling — browsers expose limited control over the
     OS-rendered dropdown list. These apply where supported (most desktop
     browsers) to keep the open list on-brand (white surface, DS text). */
  option {
    background: var(--white);
    color: var(--neutral-900);
    font-family: var(--font-sans);
    font-size: var(--fs-body);
    padding: var(--space-2) var(--space-3);
  }

  option:disabled {
    color: var(--neutral-500);
  }
`;

const Chevron = styled.div`
  position: absolute;
  right: 12px;
  pointer-events: none;
  color: var(--neutral-600);
`;

const FieldLabel = styled.label`
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  font-weight: var(--fw-medium);
  color: var(--neutral-800);
  display: block;
  margin-bottom: 6px;
`;

/* Outer field container. position: relative anchors the absolutely-positioned
   FieldHelper below the field (mirrors FieldParts.FieldWrapper) so error/helper
   text sits in the gap and right-aligns like the text Input — no layout shift. */
const FieldRoot = styled.div`
  position: relative;
  width: 100%;
`;

const FieldHelper = styled.span<{ $error?: boolean }>`
  font-size: var(--fs-caption);
  color: ${({ $error }) => ($error ? 'var(--error-500)' : 'var(--neutral-600)')};
  display: block;
  position: absolute;
  right: 0;
  top: 100%;
  margin-top: var(--space-1);
  ${({ $error }) => $error && 'text-align: right;'}
`;

/* ============================================================
   SHARED DROPDOWN PRIMITIVE
   The custom popover, option list, keyboard navigation, and
   click-outside behavior shared by Select (click-only) and
   Combobox (type-ahead). This is the ONE place the dropdown
   *mechanics* live — both components compose it but keep their
   own trigger + public API, so neither couples to the other.
   ============================================================ */

export interface DropdownListboxItem {
  value: string;
  label: string;
  disabled?: boolean;
}

const DropdownListboxWrapper = styled.div`
  position: relative;
  width: 100%;
`;

/* Portaled to document.body and positioned with position: fixed (top/left/width
   set inline from the trigger's getBoundingClientRect). This escapes any
   overflow/scroll ancestor (e.g. a table's overflow-x: auto) that would
   otherwise clip an absolutely-positioned dropdown. */
const DropdownPopover = styled.div`
  position: fixed;
  background: var(--white);
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-elevated);
  max-height: 280px;
  overflow-y: auto;
  /* Above the modal layer (DS Modal = --z-modal, MUI Dialog = 1300) so the
     dropdown isn't painted behind a dialog when a Select opens inside one.
     Still below toast/tooltip. */
  z-index: calc(var(--z-modal) + 1);
`;

const DropdownOptionItem = styled.button<{ $highlighted: boolean; $selected: boolean }>`
  width: 100%;
  text-align: left;
  padding: 10px 14px;
  background: ${({ $highlighted }) => ($highlighted ? 'var(--neutral-100)' : 'transparent')};
  border: none;
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  color: ${({ $selected }) => ($selected ? 'var(--primary-700)' : 'var(--neutral-900)')};
  font-weight: ${({ $selected }) => ($selected ? 'var(--fw-semibold)' : 'var(--fw-regular)')};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);

  /* Long labels truncate with ellipsis + native tooltip */
  > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const DropdownEmpty = styled.div`
  padding: var(--space-3) 14px;
  font-size: var(--fs-body);
  color: var(--neutral-600);
  text-align: center;
`;

/**
 * useDropdownListbox — owns the dropdown *mechanics* (open state,
 * highlight index, click-outside, shared keyboard navigation).
 * Triggers (Select's box, Combobox's input) wire their keydown to
 * `handleKeyDown` and render `<DropdownListbox>` inside `wrapperRef`.
 */
function useDropdownListbox<T extends DropdownListboxItem>({
  options,
  onSelect,
  onClose,
  onEnterNoMatch,
}: {
  options: T[];
  onSelect: (opt: T) => void;
  /** Called whenever the popover closes (commit free-text, clear query, etc.) */
  onClose?: () => void;
  /** Enter pressed with no valid highlighted option (e.g. freeSolo commit) */
  onEnterNoMatch?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  // The popover is portaled to <body>, so it's outside wrapperRef — track it
  // separately so a click inside the open list isn't treated as "outside".
  const popoverRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    onClose?.();
    setOpen(false);
  }, [onClose]);

  // Central selection path — used by both click and keyboard so both
  // commit the value AND close the popover consistently.
  const selectOption = useCallback(
    (opt: T) => {
      onSelect(opt);
      setOpen(false);
    },
    [onSelect],
  );

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!wrapperRef.current?.contains(target) && !popoverRef.current?.contains(target)) {
        close();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, close]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!open) {
        if (e.key === 'Enter' || e.key === 'ArrowDown') {
          e.preventDefault();
          setOpen(true);
        }
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlighted((h) => Math.min(h + 1, options.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlighted((h) => Math.max(h - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const opt = options[highlighted];
        if (opt && !opt.disabled) {
          selectOption(opt);
        } else {
          onEnterNoMatch?.();
          setOpen(false);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    },
    [open, options, highlighted, selectOption, onEnterNoMatch, close],
  );

  return { open, setOpen, highlighted, setHighlighted, wrapperRef, popoverRef, handleKeyDown, selectOption };
}

/**
 * DropdownListbox — presentational popover + option rows. Purely
 * visual; the parent owns open/highlight state and selection. Shared
 * by Select and Combobox so the open list looks identical everywhere.
 */
function DropdownListbox<T extends DropdownListboxItem>({
  open,
  options,
  value,
  highlighted,
  onHighlight,
  onSelect,
  listboxId,
  loading = false,
  emptyText = 'No matches',
  anchorRef,
  popoverRef,
}: {
  open: boolean;
  options: T[];
  value: string | null;
  highlighted: number;
  onHighlight: (index: number) => void;
  onSelect: (opt: T) => void;
  listboxId: string;
  loading?: boolean;
  emptyText?: string;
  /** Element the popover is positioned against (the field box). */
  anchorRef: React.RefObject<HTMLElement>;
  /** Ref attached to the portaled popover (for the hook's click-outside check). */
  popoverRef: React.RefObject<HTMLDivElement>;
}) {
  const [coords, setCoords] = useState<{ top: number; left: number; width: number } | null>(null);

  // Position the portaled popover under the trigger, and keep it pinned while
  // any ancestor scrolls or the window resizes (capture phase catches inner scrolls).
  useLayoutEffect(() => {
    if (!open) return;
    const update = () => {
      const el = anchorRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setCoords({ top: r.bottom + 4, left: r.left, width: r.width });
    };
    update();
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [open, anchorRef]);

  if (!open || !coords) return null;

  return createPortal(
    <DropdownPopover
      ref={popoverRef}
      role="listbox"
      id={listboxId}
      style={{ top: coords.top, left: coords.left, width: coords.width }}
    >
      {loading ? (
        <DropdownEmpty>Loading…</DropdownEmpty>
      ) : options.length === 0 ? (
        <DropdownEmpty>{emptyText}</DropdownEmpty>
      ) : (
        options.map((opt, idx) => (
          <DropdownOptionItem
            key={opt.value}
            type="button"
            role="option"
            aria-selected={opt.value === value}
            $highlighted={idx === highlighted}
            $selected={opt.value === value}
            disabled={opt.disabled}
            title={opt.label}
            onMouseEnter={() => onHighlight(idx)}
            onClick={() => onSelect(opt)}
          >
            <span>{opt.label}</span>
            {opt.value === value && (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
                <path d="M3 7L6 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </DropdownOptionItem>
        ))
      )}
    </DropdownPopover>,
    document.body,
  );
}

/* Read-only trigger box for the (now custom-popover) Select. Mirrors
   the NativeSelect text styling so the closed state looks unchanged. */
const SelectTrigger = styled.button<{ $placeholder: boolean }>`
  flex: 1;
  display: flex;
  align-items: center;
  appearance: none;
  background: transparent;
  border: none;
  outline: none;
  padding: 0 36px 0 14px;
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  color: ${({ $placeholder }) => ($placeholder ? 'var(--neutral-500)' : 'var(--neutral-900)')};
  height: 100%;
  cursor: pointer;
  text-align: left;

  > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:disabled {
    cursor: not-allowed;
    color: var(--neutral-500);
  }
`;

const visuallyHidden: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

let selectCounter = 0;
/**
 * Select — styled dropdown. Renders a custom popover (shared with
 * Combobox) rather than a native <select>, so the open list is fully
 * on-brand. Public API is unchanged: controlled via `value` +
 * `onChange` (event-shaped, so `e.target.value` keeps working). A
 * visually-hidden native <select> preserves the forwarded ref, the
 * `name` for form submission, and accessibility.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      helperText,
      errorText,
      options,
      required,
      size = 'md',
      placeholder,
      disabled,
      id,
      value,
      onChange,
      name,
      onBlur,
      'aria-label': ariaLabel,
      ...rest
    },
    ref
  ) => {
    const [resolvedId] = useState(() => id ?? `select-${++selectCounter}`);
    const hasError = Boolean(errorText);
    const currentValue = value != null ? String(value) : '';
    const selectedOption = options.find((o) => o.value === currentValue);
    const listboxId = `${resolvedId}-listbox`;

    const emitChange = useCallback(
      (newValue: string) => {
        if (!onChange) return;
        const target = { value: newValue, name: name ?? '' };
        // Synthesize a select ChangeEvent so existing `e.target.value` consumers keep working.
        onChange({ target, currentTarget: target } as unknown as React.ChangeEvent<HTMLSelectElement>);
      },
      [onChange, name]
    );

    const { open, setOpen, highlighted, setHighlighted, wrapperRef, popoverRef, handleKeyDown, selectOption } =
      useDropdownListbox<SelectOption>({
        options,
        onSelect: (opt) => emitChange(opt.value),
      });
    const anchorRef = useRef<HTMLDivElement>(null);

    // When opening, highlight the currently-selected option.
    useEffect(() => {
      if (!open) return;
      const idx = options.findIndex((o) => o.value === currentValue);
      setHighlighted(idx >= 0 ? idx : 0);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    return (
      <FieldRoot ref={wrapperRef}>
        {label && (
          <FieldLabel htmlFor={resolvedId}>
            {label}
            {required && <span style={{ color: 'var(--error-500)' }} aria-hidden="true"> *</span>}
          </FieldLabel>
        )}
        <DropdownListboxWrapper ref={anchorRef}>
          <SelectShell $hasError={hasError} $disabled={Boolean(disabled)} $size={size}>
            <SelectTrigger
              type="button"
              id={resolvedId}
              role="combobox"
              aria-haspopup="listbox"
              aria-expanded={open}
              aria-controls={listboxId}
              aria-invalid={hasError || undefined}
              aria-describedby={errorText ? `${resolvedId}-error` : undefined}
              aria-label={ariaLabel as string | undefined}
              disabled={disabled}
              $placeholder={!selectedOption}
              onClick={() => !disabled && setOpen((o) => !o)}
              onKeyDown={handleKeyDown}
              onBlur={onBlur as unknown as React.FocusEventHandler<HTMLButtonElement>}
            >
              <span>{selectedOption?.label ?? placeholder ?? 'Select…'}</span>
            </SelectTrigger>
            <Chevron>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Chevron>
          </SelectShell>
          <DropdownListbox
            open={open}
            options={options}
            value={currentValue}
            highlighted={highlighted}
            onHighlight={setHighlighted}
            onSelect={selectOption}
            listboxId={listboxId}
            anchorRef={anchorRef}
            popoverRef={popoverRef}
          />
        </DropdownListboxWrapper>
        {/* Hidden native select: preserves forwarded ref, form submission via `name`,
            and remains the test/automation target (data-testid + ...rest land here).
            Its onChange routes through emitChange so userEvent.selectOptions() keeps
            firing the consumer's onChange exactly as before. Options mirror the real
            labels so existing tests that query option text / selectOptions keep working.
            NOTE: this means a label can appear twice in the DOM (visible trigger +
            hidden option). Tests asserting the *visible* value should scope to the
            trigger via getByRole('combobox') rather than getByText(). */}
        <select
          {...(rest as Record<string, unknown>)}
          ref={ref}
          name={name}
          value={currentValue}
          required={required}
          disabled={disabled}
          aria-hidden="true"
          tabIndex={-1}
          onChange={(e) => emitChange(e.target.value)}
          style={visuallyHidden}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
        </select>
        {errorText && (
          <FieldHelper id={`${resolvedId}-error`} $error role="alert">
            {errorText}
          </FieldHelper>
        )}
        {!errorText && helperText && <FieldHelper>{helperText}</FieldHelper>}
      </FieldRoot>
    );
  }
);
Select.displayName = 'Select';

/* ============================================================
   COMBOBOX
   Searchable dropdown. For long lists, async, type-ahead.
   Uses a custom popover, not native <select>.
   ============================================================ */

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  label?: string;
  helperText?: string;
  errorText?: string;
  options: ComboboxOption[];
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  /** Async-friendly: pass a callback to fetch options on query change. */
  onSearch?: (query: string) => void;
  loading?: boolean;
  /** When true, allows arbitrary text values not in the options list. */
  freeSolo?: boolean;
  /**
   * When false, the field is click-to-open only (no text filtering) —
   * behaves like a styled MUI Select rather than a type-ahead. Default true.
   */
  searchable?: boolean;
}

let comboboxCounter = 0;
export const Combobox = ({
  label,
  helperText,
  errorText,
  options,
  value,
  onChange,
  placeholder = 'Select…',
  required,
  disabled,
  size = 'md',
  onSearch,
  loading = false,
  freeSolo = false,
  searchable = true,
}: ComboboxProps) => {
  const [id] = useState(() => `combobox-${++comboboxCounter}`);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = `${id}-listbox`;

  const selectedOption = options.find((o) => o.value === value);
  // Non-searchable mode shows the full list (click-to-open like MUI Select).
  const filteredOptions = !searchable || onSearch
    ? options
    : options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));

  // Shared dropdown mechanics (open/highlight/keyboard/click-outside).
  const { open, setOpen, highlighted, setHighlighted, wrapperRef, popoverRef, handleKeyDown, selectOption } =
    useDropdownListbox<ComboboxOption>({
      options: filteredOptions,
      onSelect: (opt) => {
        onChange(opt.value);
        setQuery('');
      },
      // Commit free-text on close (click-outside / Escape).
      onClose: () => {
        if (freeSolo && query.trim()) onChange(query.trim());
        setQuery('');
      },
      // Enter with no valid option commits free-text in freeSolo mode.
      onEnterNoMatch: () => {
        if (freeSolo && query.trim()) {
          onChange(query.trim());
          setQuery('');
        }
      },
    });

  const hasError = Boolean(errorText);
  const anchorRef = useRef<HTMLDivElement>(null);

  return (
    <FieldRoot ref={wrapperRef}>
      {label && (
        <FieldLabel htmlFor={id}>
          {label}
          {required && <span style={{ color: 'var(--error-500)' }} aria-hidden="true"> *</span>}
        </FieldLabel>
      )}
      <DropdownListboxWrapper ref={anchorRef}>
        <SelectShell $hasError={hasError} $disabled={Boolean(disabled)} $size={size}>
          <NativeSelect
            as="input"
            ref={inputRef as any}
            id={id}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-autocomplete={searchable ? 'list' : 'none'}
            readOnly={!searchable}
            disabled={disabled}
            placeholder={placeholder}
            value={
              searchable
                ? open ? query : selectedOption?.label ?? (freeSolo ? (value ?? '') : '')
                : selectedOption?.label ?? ''
            }
            onChange={(e) => {
              if (!searchable) return;
              setQuery((e.target as HTMLInputElement).value);
              setHighlighted(0);
              if (onSearch) onSearch((e.target as HTMLInputElement).value);
              if (!open) setOpen(true);
            }}
            onFocus={() => searchable && setOpen(true)}
            onClick={() => {
              if (!searchable && !disabled) setOpen((o) => !o);
            }}
            onKeyDown={handleKeyDown}
            style={{ paddingRight: 36, cursor: searchable ? 'text' : 'pointer' }}
          />
          <Chevron>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Chevron>
        </SelectShell>
        <DropdownListbox
          open={open}
          options={filteredOptions}
          value={value}
          highlighted={highlighted}
          onHighlight={setHighlighted}
          onSelect={selectOption}
          listboxId={listboxId}
          loading={loading}
          emptyText="No matches"
          anchorRef={anchorRef}
          popoverRef={popoverRef}
        />
      </DropdownListboxWrapper>
      {errorText && <FieldHelper $error role="alert">{errorText}</FieldHelper>}
      {!errorText && helperText && <FieldHelper>{helperText}</FieldHelper>}
    </FieldRoot>
  );
};

/* ============================================================
   DATEPICKER
   Single date selection. Native input wrapper with token styling.
   For richer calendar UI (range, multi-month, presets), the dev
   can plug in react-day-picker or similar — but this baseline is
   accessible and stack-friendly out of the box.
   ============================================================ */

export interface DatePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

let datePickerCounter = 0;
export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  ({ label, helperText, errorText, required, size = 'md', disabled, id, ...rest }, ref) => {
    const [resolvedId] = useState(() => id ?? `datepicker-${++datePickerCounter}`);
    const hasError = Boolean(errorText);

    return (
      <FieldRoot>
        {label && (
          <FieldLabel htmlFor={resolvedId}>
            {label}
            {required && <span style={{ color: 'var(--error-500)' }} aria-hidden="true"> *</span>}
          </FieldLabel>
        )}
        <SelectShell $hasError={hasError} $disabled={Boolean(disabled)} $size={size}>
          <NativeSelect
            as="input"
            ref={ref as any}
            id={resolvedId}
            type="date"
            disabled={disabled}
            aria-invalid={hasError || undefined}
            aria-describedby={errorText ? `${resolvedId}-error` : undefined}
            required={required}
            {...rest}
          />
        </SelectShell>
        {errorText && (
          <FieldHelper id={`${resolvedId}-error`} $error role="alert">
            {errorText}
          </FieldHelper>
        )}
        {!errorText && helperText && <FieldHelper>{helperText}</FieldHelper>}
      </FieldRoot>
    );
  }
);
DatePicker.displayName = 'DatePicker';

/* ============================================================
   DATE RANGE PICKER
   Two DatePickers side by side with validation that end > start.
   ============================================================ */

export interface DateRangePickerProps {
  label?: string;
  startValue: string;
  endValue: string;
  onChange: (range: { start: string; end: string }) => void;
  errorText?: string;
  required?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const RangeRow = styled.div`
  display: flex;
  gap: var(--space-2);
  align-items: stretch;

  & > * {
    flex: 1;
  }
`;

const RangeSeparator = styled.span`
  align-self: center;
  color: var(--neutral-500);
  flex: 0;
`;

export const DateRangePicker = ({
  label,
  startValue,
  endValue,
  onChange,
  errorText,
  required,
  disabled,
  size = 'md',
}: DateRangePickerProps) => {
  const handleStart = (val: string) => onChange({ start: val, end: endValue });
  const handleEnd = (val: string) => onChange({ start: startValue, end: val });

  return (
    <FieldRoot>
      {label && <FieldLabel>{label}{required && <span style={{ color: 'var(--error-500)' }}> *</span>}</FieldLabel>}
      <RangeRow>
        <DatePicker
          aria-label="Start date"
          value={startValue}
          onChange={(e) => handleStart(e.target.value)}
          disabled={disabled}
          size={size}
        />
        <RangeSeparator>→</RangeSeparator>
        <DatePicker
          aria-label="End date"
          value={endValue}
          onChange={(e) => handleEnd(e.target.value)}
          disabled={disabled}
          size={size}
          min={startValue || undefined}
        />
      </RangeRow>
      {errorText && <FieldHelper $error role="alert">{errorText}</FieldHelper>}
    </FieldRoot>
  );
};

/* ============================================================
   TOAST
   ToastProvider + useToast hook pattern.
   Auto-dismiss, screen-reader announced, stacks bottom-right.
   ============================================================ */

export type ToastTone = 'info' | 'success' | 'warning' | 'error';

export interface Toast {
  id: string;
  tone: ToastTone;
  title: string;
  description?: string;
  durationMs?: number;
}

interface ToastContextValue {
  toast: (input: Omit<Toast, 'id'>) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const ToastViewport = styled.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  z-index: var(--z-toast);
  max-width: 420px;
  pointer-events: none;
`;

const toastToneStyles = {
  info: css`
    background: var(--info-100);
    border-left: 4px solid var(--info-500);
    color: var(--info-800);
  `,
  success: css`
    background: var(--success-100);
    border-left: 4px solid var(--success-500);
    color: var(--success-800);
  `,
  warning: css`
    background: var(--warning-100);
    border-left: 4px solid var(--warning-500);
    color: var(--warning-800);
  `,
  error: css`
    background: var(--error-100);
    border-left: 4px solid var(--error-500);
    color: var(--error-800);
  `,
};

const ToastShell = styled.div<{ $tone: ToastTone }>`
  pointer-events: auto;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-elevated);
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  display: flex;
  flex-direction: column;
  gap: 2px;
  animation: ${slideUp} var(--motion-base) var(--motion-ease);
  ${({ $tone }) => toastToneStyles[$tone]}
`;

const ToastTitle = styled.div`
  font-weight: var(--fw-semibold);
`;

const ToastDescription = styled.div`
  font-size: var(--fs-caption);
  opacity: 0.9;
`;

let toastCounter = 0;
export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback((input: Omit<Toast, 'id'>) => {
    const id = `toast-${++toastCounter}`;
    const duration = input.durationMs ?? 5000;
    setToasts((prev) => [...prev, { ...input, id }]);
    setTimeout(() => dismiss(id), duration);
  }, [dismiss]);

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <ToastViewport role="region" aria-label="Notifications" aria-live="polite">
        {toasts.map((t) => (
          <ToastShell key={t.id} $tone={t.tone} role="status">
            <ToastTitle>{t.title}</ToastTitle>
            {t.description && <ToastDescription>{t.description}</ToastDescription>}
          </ToastShell>
        ))}
      </ToastViewport>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
};

/* ============================================================
   TOOLTIP
   Hover/focus triggered, with proper ARIA. Auto-positioned.
   ============================================================ */

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** Render via portal to escape overflow:hidden ancestors (default true) */
  portal?: boolean;
  /**
   * Render the trigger as a full-width block instead of shrink-to-content
   * inline-flex. Use when wrapping a full-width field (e.g. a Select) so the
   * field doesn't resize to match its selected value.
   */
  block?: boolean;
}

const TooltipWrapper = styled.span<{ $block?: boolean }>`
  position: relative;
  display: ${({ $block }) => ($block ? 'block' : 'inline-flex')};
  ${({ $block }) => $block && 'width: 100%;'}
`;

const TooltipBubble = styled.div<{ $side: 'top' | 'bottom' | 'left' | 'right' }>`
  position: absolute;
  z-index: var(--z-tooltip);
  background: var(--primary-800);
  color: var(--white);
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  font-size: var(--fs-caption);
  font-weight: var(--fw-medium);
  white-space: normal;
  max-width: 320px;
  pointer-events: none;
  box-shadow: var(--shadow-elevated);

  ${({ $side }) =>
    $side === 'top'
      ? css`bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%);`
      : $side === 'bottom'
      ? css`top: calc(100% + 6px); left: 50%; transform: translateX(-50%);`
      : $side === 'left'
      ? css`right: calc(100% + 6px); top: 50%; transform: translateY(-50%);`
      : css`left: calc(100% + 6px); top: 50%; transform: translateY(-50%);`}
`;

const PortalBubble = styled.div<{
  $side: 'top' | 'bottom' | 'left' | 'right';
  $top: number;
  $left: number;
}>`
  position: fixed;
  z-index: var(--z-tooltip);
  background: var(--primary-800);
  color: var(--white);
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  font-size: var(--fs-caption);
  font-weight: var(--fw-medium);
  white-space: normal;
  max-width: 320px;
  pointer-events: none;
  box-shadow: var(--shadow-elevated);
  top: ${({ $top }) => $top}px;
  left: ${({ $left }) => $left}px;

  ${({ $side }) =>
    $side === 'top'
      ? css`transform: translateX(-50%) translateY(-100%);`
      : $side === 'bottom'
      ? css`transform: translateX(-50%);`
      : $side === 'left'
      ? css`transform: translateX(-100%) translateY(-50%);`
      : css`transform: translateY(-50%);`}
`;

let tooltipCounter = 0;
export const Tooltip = ({ content, children, side = 'top', portal = true, block = false }: TooltipProps) => {
  const [visible, setVisible] = useState(false);
  const [id] = useState(() => `tooltip-${++tooltipCounter}`);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  // Don't render an (empty) bubble when there's no content — callers sometimes
  // pass '' to conditionally disable the tooltip.
  const hasContent = content !== '' && content !== null && content !== undefined && content !== false;

  const GAP = 6;

  const recalcPosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    let top = 0;
    let left = 0;

    switch (side) {
      case 'top':
        top = rect.top - GAP;
        left = rect.left + rect.width / 2;
        break;
      case 'bottom':
        top = rect.bottom + GAP;
        left = rect.left + rect.width / 2;
        break;
      case 'left':
        top = rect.top + rect.height / 2;
        left = rect.left - GAP;
        break;
      case 'right':
        top = rect.top + rect.height / 2;
        left = rect.right + GAP;
        break;
    }

    setPos({ top, left });
  }, [side]);

  const handleShow = useCallback(() => {
    if (portal) recalcPosition();
    setVisible(true);
  }, [portal, recalcPosition]);

  const handleHide = useCallback(() => {
    setVisible(false);
  }, []);

  const childContent = React.isValidElement(children)
    ? React.cloneElement(children as React.ReactElement<any>, { 'aria-describedby': visible && hasContent ? id : undefined })
    : children;

  if (!portal) {
    return (
      <TooltipWrapper
        $block={block}
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onFocus={() => setVisible(true)}
        onBlur={() => setVisible(false)}
      >
        {childContent}
        {visible && hasContent && (
          <TooltipBubble id={id} role="tooltip" $side={side}>
            {content}
          </TooltipBubble>
        )}
      </TooltipWrapper>
    );
  }

  return (
    <TooltipWrapper
      ref={triggerRef}
      $block={block}
      onMouseEnter={handleShow}
      onMouseLeave={handleHide}
      onFocus={handleShow}
      onBlur={handleHide}
    >
      {childContent}
      {visible && hasContent &&
        createPortal(
          <PortalBubble id={id} role="tooltip" $side={side} $top={pos.top} $left={pos.left}>
            {content}
          </PortalBubble>,
          document.body,
        )}
    </TooltipWrapper>
  );
};

/* ============================================================
   DROPDOWN MENU
   For row actions and contextual action lists.
   Keyboard navigable, click-outside closes.
   ============================================================ */

export interface DropdownMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  destructive?: boolean;
  divider?: boolean;
}

export interface DropdownProps {
  trigger: ReactNode;
  items: DropdownMenuItem[];
  align?: 'start' | 'end';
  /** Prefix for auto-generated data-testid on each menu item. Defaults to 'action'. */
  testIdPrefix?: string;
}

const DropdownWrapper = styled.div`
  position: relative;
  display: inline-flex;
`;

/**
 * Portal-rendered dropdown menu.  Uses position:fixed so the menu escapes
 * any ancestor overflow:hidden (e.g. TableCell).  Coordinates are set via
 * $top/$left props computed from the trigger's bounding rect.
 */
const PortalDropdownMenu = styled.div<{ $top: number; $left: number }>`
  position: fixed;
  top: ${({ $top }) => $top}px;
  left: ${({ $left }) => $left}px;
  min-width: 180px;
  background: var(--white);
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-elevated);
  /* Above the modal layer so the menu isn't painted behind a dialog. */
  z-index: calc(var(--z-modal) + 1);
  padding: var(--space-1);
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const DropdownItem = styled.button<{ $destructive: boolean }>`
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) 10px;
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  text-align: left;
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  color: ${({ $destructive }) => ($destructive ? 'var(--error-500)' : 'var(--neutral-900)')};
  cursor: pointer;
  width: 100%;

  svg, span[aria-hidden] {
    color: ${({ $destructive }) => ($destructive ? 'var(--error-500)' : 'var(--neutral-600)')};
  }

  &:hover:not(:disabled) {
    background: ${({ $destructive }) => ($destructive ? 'var(--error-100)' : 'var(--neutral-100)')};
  }

  &:focus-visible {
    outline: none;
    background: ${({ $destructive }) => ($destructive ? 'var(--error-100)' : 'var(--neutral-100)')};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const DropdownDivider = styled.div`
  height: 1px;
  background: var(--neutral-200);
  margin: var(--space-1) 0;
`;

export const Dropdown = ({ trigger, items, align = 'end', testIdPrefix = 'action' }: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  const GAP = 4;

  const recalcPosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const top = rect.bottom + GAP;
    // align=end → right-align the menu to the trigger's right edge
    // align=start → left-align the menu to the trigger's left edge
    // We set left here; for 'end' alignment we adjust after the menu renders
    const left = align === 'end' ? rect.right : rect.left;
    setPos({ top, left });
  }, [align]);

  // Click-outside: close if click is outside both trigger and portal menu
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) return;
      setOpen(false);
    };
    const escHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', escHandler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', escHandler);
    };
  }, [open]);

  const handleToggle = useCallback(() => {
    recalcPosition();
    setOpen((prev) => !prev);
  }, [recalcPosition]);

  const menuContent = (
    <PortalDropdownMenu
      ref={menuRef}
      role="menu"
      $top={pos.top}
      $left={pos.left}
      style={align === 'end' ? { transform: 'translateX(-100%)' } : undefined}
    >
      {items.map((item, idx) => (
        <React.Fragment key={item.id}>
          {item.divider && idx > 0 && <DropdownDivider />}
          <DropdownItem
            type="button"
            role="menuitem"
            data-testid={`${testIdPrefix}-${item.id}`}
            $destructive={Boolean(item.destructive)}
            disabled={item.disabled}
            onClick={() => {
              item.onClick();
              setOpen(false);
            }}
          >
            {item.icon}
            {item.label}
          </DropdownItem>
        </React.Fragment>
      ))}
    </PortalDropdownMenu>
  );

  return (
    <DropdownWrapper ref={triggerRef}>
      <span onClickCapture={handleToggle} aria-expanded={open} aria-haspopup="menu">
        {trigger}
      </span>
      {open && createPortal(menuContent, document.body)}
    </DropdownWrapper>
  );
};

/* ============================================================
   PAGINATION
   Current page = cyan filled circle. Single-instance cyan OK
   because only one page is current.
   ============================================================ */

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
  /** Page size selector. Optional. */
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
  /** Total record count, displayed as "1–20 of 1,480". */
  totalCount?: number;
}

const PaginationWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) var(--space-4);
  gap: var(--space-4);
  flex-wrap: wrap;
`;

const PageList = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-1);
`;

const PageButton = styled.button<{ $current: boolean }>`
  min-width: 32px;
  height: 32px;
  padding: 0 var(--space-2);
  background: ${({ $current }) => ($current ? 'var(--brand-cta)' : 'transparent')};
  color: ${({ $current }) => ($current ? 'var(--white)' : 'var(--neutral-700)')};
  border: none;
  border-radius: var(--radius-full);
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  font-weight: var(--fw-medium);
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({ $current }) => ($current ? 'var(--brand-hover)' : 'var(--neutral-100)')};
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px var(--brand-100);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const PaginationMeta = styled.div`
  font-size: var(--fs-caption);
  color: var(--neutral-600);
`;

const buildPageList = (current: number, total: number): (number | '…')[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | '…')[] = [1];
  if (current > 3) pages.push('…');
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push('…');
  pages.push(total);
  return pages;
};

export const Pagination = ({
  currentPage,
  totalPages,
  onChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  totalCount,
}: PaginationProps) => {
  const pages = buildPageList(currentPage, totalPages);

  return (
    <PaginationWrapper>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        {pageSizeOptions && onPageSizeChange && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 'var(--fs-caption)', color: 'var(--neutral-600)' }}>Rows:</span>
            <Select
              options={pageSizeOptions.map((n) => ({ value: String(n), label: String(n) }))}
              value={String(pageSize)}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              size="sm"
            />
          </div>
        )}
        {totalCount !== undefined && pageSize !== undefined && (
          <PaginationMeta>
            {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, totalCount)} of {totalCount.toLocaleString()}
          </PaginationMeta>
        )}
      </div>
      <PageList role="navigation" aria-label="Pagination">
        <PageButton
          type="button"
          $current={false}
          disabled={currentPage === 1}
          onClick={() => onChange(currentPage - 1)}
          aria-label="Previous page"
        >
          ‹
        </PageButton>
        {pages.map((p, i) =>
          p === '…' ? (
            <span key={`ellipsis-${i}`} aria-hidden="true" style={{ padding: '0 var(--space-1)', color: 'var(--neutral-500)' }}>
              …
            </span>
          ) : (
            <PageButton
              key={p}
              type="button"
              $current={p === currentPage}
              onClick={() => onChange(p)}
              aria-label={`Page ${p}`}
              aria-current={p === currentPage ? 'page' : undefined}
            >
              {p}
            </PageButton>
          )
        )}
        <PageButton
          type="button"
          $current={false}
          disabled={currentPage === totalPages}
          onClick={() => onChange(currentPage + 1)}
          aria-label="Next page"
        >
          ›
        </PageButton>
      </PageList>
    </PaginationWrapper>
  );
};

/* ============================================================
   SKELETON
   For loading states. Slow pulse, respects reduced motion.
   ============================================================ */

const pulse = keyframes`
  0% { opacity: 0.6; }
  50% { opacity: 1; }
  100% { opacity: 0.6; }
`;

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  circle?: boolean;
}

const StyledSkeleton = styled.div<{ $width?: string | number; $height?: string | number; $circle: boolean }>`
  background: var(--neutral-200);
  border-radius: ${({ $circle }) => ($circle ? 'var(--radius-full)' : 'var(--radius-sm)')};
  width: ${({ $width }) =>
    typeof $width === 'number' ? `${$width}px` : $width ?? '100%'};
  height: ${({ $height }) =>
    typeof $height === 'number' ? `${$height}px` : $height ?? '16px'};
  animation: ${pulse} 1.2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.7;
  }
`;

export const Skeleton = ({ width, height, circle = false, ...rest }: SkeletonProps) => (
  <StyledSkeleton
    $width={width}
    $height={height}
    $circle={circle}
    role="status"
    aria-label="Loading"
    {...rest}
  />
);

/* ============================================================
   BREADCRUMB
   ============================================================ */

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const BreadcrumbNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--fs-caption);
  color: var(--neutral-600);
  font-family: var(--font-sans);
`;

const BreadcrumbLink = styled.a`
  color: var(--neutral-600);
  text-decoration: none;
  cursor: pointer;

  &:hover {
    color: var(--neutral-900);
    text-decoration: underline;
  }
`;

const BreadcrumbCurrent = styled.span`
  color: var(--neutral-900);
  font-weight: var(--fw-medium);
`;

const BreadcrumbSeparator = styled.span`
  color: var(--neutral-400);
`;

export const Breadcrumb = ({ items }: BreadcrumbProps) => (
  <BreadcrumbNav aria-label="Breadcrumb">
    {items.map((item, idx) => {
      const isLast = idx === items.length - 1;
      return (
        <React.Fragment key={`${item.label}-${idx}`}>
          {isLast ? (
            <BreadcrumbCurrent aria-current="page">{item.label}</BreadcrumbCurrent>
          ) : (
            <>
              <BreadcrumbLink href={item.href} onClick={item.onClick}>
                {item.label}
              </BreadcrumbLink>
              <BreadcrumbSeparator aria-hidden="true">/</BreadcrumbSeparator>
            </>
          )}
        </React.Fragment>
      );
    })}
  </BreadcrumbNav>
);

/* ============================================================
   CHECKBOX
   Navy checked state (mass-instance rule).
   ============================================================ */

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  indeterminate?: boolean;
}

const CheckboxWrapper = styled.label<{ $disabled: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  color: ${({ $disabled }) => ($disabled ? 'var(--neutral-500)' : 'var(--neutral-900)')};
  user-select: none;
  min-height: 24px;
`;

const HiddenCheckbox = styled.input.attrs({ type: 'checkbox' })`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;

  &:focus-visible + span {
    box-shadow: 0 0 0 3px var(--brand-100);
  }
`;

const CheckboxVisual = styled.span<{ $checked: boolean; $indeterminate: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border: 1.5px solid
    ${({ $checked, $indeterminate }) =>
      $checked || $indeterminate ? 'var(--primary-700)' : 'var(--neutral-400)'};
  background: ${({ $checked, $indeterminate }) =>
    $checked || $indeterminate ? 'var(--primary-700)' : 'var(--white)'};
  border-radius: var(--radius-sm);
  color: var(--white);
  transition: all var(--motion-fast) var(--motion-ease);
  flex-shrink: 0;
`;

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, indeterminate, checked, disabled, ...rest }, ref) => {
    const innerRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = Boolean(indeterminate);
      }
    }, [indeterminate]);

    return (
      <CheckboxWrapper $disabled={Boolean(disabled)}>
        <HiddenCheckbox
          ref={(el) => {
            innerRef.current = el;
            if (typeof ref === 'function') ref(el);
            else if (ref) (ref ).current = el;
          }}
          checked={checked}
          disabled={disabled}
          aria-checked={indeterminate ? 'mixed' : checked}
          {...rest}
        />
        <CheckboxVisual $checked={Boolean(checked)} $indeterminate={Boolean(indeterminate)}>
          {indeterminate ? (
            <svg width="10" height="2" viewBox="0 0 10 2" fill="none">
              <path d="M0 1L10 1" stroke="currentColor" strokeWidth="2" />
            </svg>
          ) : checked ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6L5 8.5L9.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : null}
        </CheckboxVisual>
        {label && <span>{label}</span>}
      </CheckboxWrapper>
    );
  }
);
Checkbox.displayName = 'Checkbox';

/* ============================================================
   RADIO
   Navy selected state (mass-instance rule).
   ============================================================ */

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
}

const HiddenRadio = styled.input.attrs({ type: 'radio' })`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;

  &:focus-visible + span {
    box-shadow: 0 0 0 3px var(--brand-100);
  }
`;

const RadioVisual = styled.span<{ $checked: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border: 1.5px solid
    ${({ $checked }) => ($checked ? 'var(--primary-700)' : 'var(--neutral-400)')};
  background: var(--white);
  border-radius: 50%;
  flex-shrink: 0;
  transition: all var(--motion-fast) var(--motion-ease);

  &::after {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--primary-700);
    opacity: ${({ $checked }) => ($checked ? 1 : 0)};
    transition: opacity var(--motion-fast) var(--motion-ease);
  }
`;

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, checked, disabled, ...rest }, ref) => (
    <CheckboxWrapper $disabled={Boolean(disabled)}>
      <HiddenRadio ref={ref} checked={checked} disabled={disabled} {...rest} />
      <RadioVisual $checked={Boolean(checked)} />
      {label && <span>{label}</span>}
    </CheckboxWrapper>
  )
);
Radio.displayName = 'Radio';

/* ============================================================
   TOGGLE
   Navy ON state (mass-instance rule).
   ============================================================ */

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
}

const ToggleTrack = styled.span<{ $checked: boolean; $disabled: boolean }>`
  display: inline-flex;
  align-items: center;
  width: 36px;
  height: 20px;
  border-radius: var(--radius-full);
  background: ${({ $checked }) => ($checked ? 'var(--primary-700)' : 'var(--neutral-300)')};
  padding: 2px;
  transition: background var(--motion-fast) var(--motion-ease);
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
  flex-shrink: 0;
`;

const ToggleThumb = styled.span<{ $checked: boolean }>`
  display: inline-block;
  width: 16px;
  height: 16px;
  background: var(--white);
  border-radius: 50%;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
  transform: translateX(${({ $checked }) => ($checked ? '16px' : '0')});
  transition: transform var(--motion-fast) var(--motion-ease);
`;

const HiddenToggle = styled.input.attrs({ type: 'checkbox', role: 'switch' })`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;

  &:focus-visible + span {
    box-shadow: 0 0 0 3px var(--brand-100);
  }
`;

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, checked, disabled, ...rest }, ref) => (
    <CheckboxWrapper $disabled={Boolean(disabled)}>
      <HiddenToggle
        ref={ref}
        checked={checked}
        disabled={disabled}
        aria-checked={Boolean(checked)}
        {...rest}
      />
      <ToggleTrack $checked={Boolean(checked)} $disabled={Boolean(disabled)}>
        <ToggleThumb $checked={Boolean(checked)} />
      </ToggleTrack>
      {label && <span>{label}</span>}
    </CheckboxWrapper>
  )
);
Toggle.displayName = 'Toggle';
