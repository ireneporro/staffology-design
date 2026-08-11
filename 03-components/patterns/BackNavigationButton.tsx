import {ChevronLeft} from 'lucide-react'
import React from 'react'
import styled from 'styled-components'

const StyledButton = styled.button`
  display: flex;
  align-items: center;
  gap: var(--space-1);
  background: none;
  border: none;
  color: var(--neutral-600);
  font-size: var(--fs-body);
  font-weight: var(--fw-medium);
  cursor: pointer;
  padding: 0;

  &:hover {
    color: var(--neutral-900);
  }
`

interface BackNavigationButtonProps {
  label: string
  onClick: () => void
  /** Allows theming (e.g. light text on a dark header) via styled() or a parent rule. */
  className?: string
  'data-testid'?: string
}

export const BackNavigationButton: React.FC<BackNavigationButtonProps> = ({
  label,
  onClick,
  className,
  'data-testid': testId = 'back-navigation-button',
}) => (
  <StyledButton onClick={onClick} className={className} data-testid={testId} aria-label={label}>
    <ChevronLeft size={24} />
    {/* comment out for now to match Irene's design but left here just incase we change our minds after review from the team */}
    {/* {label} */}
  </StyledButton>
)
