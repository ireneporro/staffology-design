import React from 'react'
import styled from 'styled-components'
import {Dialog as MuiDialog, DialogProps as MuiDialogProps} from '@mui/material'

// Styled Dialog Components
export const StyledDialogTitle = styled.div`
  padding: var(--space-6) var(--space-6) var(--space-4);
  margin: 0;
  font-size: var(--font-size-lg, 1.25rem);
  font-weight: var(--font-weight-semibold, 600);
  line-height: var(--line-height-tight, 1.25);
  color: var(--text-primary, #111827);
  border-bottom: 1px solid var(--border-default, #e5e7eb);
`

export const StyledDialogContent = styled.div`
  padding: var(--space-6);
  overflow-y: auto;
  font-size: var(--font-size-sm, 0.875rem);
  line-height: var(--line-height-normal, 1.5);
  color: var(--text-primary, #111827);

  /* Remove default margin from first/last children */
  > *:first-child {
    margin-top: 0;
  }

  > *:last-child {
    margin-bottom: 0;
  }
`

export const StyledDialogActions = styled.div`
  padding: var(--space-4) var(--space-6) var(--space-6);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-3);
  border-top: 1px solid var(--border-default, #e5e7eb);
  background-color: var(--background-secondary, #f9fafb);

  /* Responsive stacking on small screens */
  @media (max-width: 480px) {
    flex-direction: column-reverse;

    & > * {
      width: 100%;
    }
  }
`

// Wrapper for the MUI Dialog with custom styling
export const StyledDialog = styled(MuiDialog)`
  .MuiDialog-paper {
    border-radius: var(--radius-sm);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    background-color: var(--background-primary, var(--white));

    /* Ensure proper max width */
    max-width: min(90vw, 600px);
    width: 100%;
    margin: var(--space-8);

    @media (max-width: 600px) {
      margin: var(--space-4);
      max-width: calc(100vw - 32px);
    }
  }

  .MuiBackdrop-root {
    background-color: rgba(0, 0, 0, 0.5);
  }
`

// Props interfaces
export interface StyledDialogTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
}

export interface StyledDialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
}

export interface StyledDialogActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
}

// Export the styled components as the default way to use dialogs
export const DialogTitle: React.FC<StyledDialogTitleProps> = ({children, className, ...rest}) => (
  <StyledDialogTitle className={className} {...rest}>{children}</StyledDialogTitle>
)

export const DialogContent: React.FC<StyledDialogContentProps> = ({children, className, ...rest}) => (
  <StyledDialogContent className={className} {...rest}>{children}</StyledDialogContent>
)

export const DialogActions: React.FC<StyledDialogActionsProps> = ({children, className, ...rest}) => (
  <StyledDialogActions className={className} {...rest}>{children}</StyledDialogActions>
)

// Props interface for our Dialog component
export interface DialogProps extends MuiDialogProps {
  children: React.ReactNode
}

// Re-export the styled Dialog as the main Dialog component with proper typing
export const Dialog: React.FC<DialogProps> = StyledDialog

export default {
  Dialog: StyledDialog,
  DialogTitle,
  DialogContent,
  DialogActions,
}
