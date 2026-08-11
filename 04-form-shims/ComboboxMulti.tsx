/**
 * ComboboxMulti — multi-select searchable dropdown.
 *
 * Wraps DS Combobox behavior but tracks multiple values.
 * Selected items are shown as removable chips above/in the input.
 *
 * Replaces: MUI Autocomplete with `multiple` prop, styled multi-selects.
 */
import React, {useState, useRef, useEffect, useCallback} from 'react'
import styled from 'styled-components'
import {X} from 'lucide-react'

export interface ComboboxMultiOption {
  value: string
  label: string
  disabled?: boolean
}

export interface ComboboxMultiOptionMeta {
  selected: boolean
  highlighted: boolean
}

export interface ComboboxMultiProps {
  /** Label text above the combobox */
  label?: string
  /** Hint text below the field */
  helperText?: string
  /** Error text — shows error state */
  errorText?: string
  /** Available options */
  options: ComboboxMultiOption[]
  /** Currently selected values */
  value: string[]
  /** Called when selection changes */
  onChange: (values: string[]) => void
  /** Placeholder when nothing is selected */
  placeholder?: string
  /** Required field indicator */
  required?: boolean
  /** Disabled state */
  disabled?: boolean
  /** Async search callback */
  onSearch?: (query: string) => void
  /** Loading state for async search */
  loading?: boolean
  /** Allow free-form values not in options */
  freeSolo?: boolean
  /** Custom data-testid */
  'data-testid'?: string
  /** How to display selected values: 'chips' (default) or 'count' ("N Selected") */
  displayMode?: 'chips' | 'count'
  /** Custom option renderer — replaces default label + checkmark content */
  renderOption?: (option: ComboboxMultiOption, meta: ComboboxMultiOptionMeta) => React.ReactNode
  /** Show checkbox indicator instead of checkmark for selected options */
  showCheckbox?: boolean
}

const Wrapper = styled.div`
  width: 100%;
`

const Label = styled.label`
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  color: var(--neutral-800);
  display: block;
  margin-bottom: 6px;
`

const RequiredStar = styled.span`
  color: var(--error-500);
  margin-left: 2px;
`

const InputContainer = styled.div<{$hasError: boolean; $disabled: boolean; $focused: boolean}>`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  padding: 6px var(--space-3);
  min-height: 44px;
  align-items: center;
  background: ${({$disabled}) => ($disabled ? 'var(--neutral-100)' : 'var(--neutral-white)')};
  border: 1px solid
    ${({$hasError, $focused}) =>
      $hasError
        ? 'var(--error-500)'
        : $focused
          ? 'var(--primary-500)'
          : 'var(--neutral-300)'};
  border-radius: var(--radius-sm);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  cursor: ${({$disabled}) => ($disabled ? 'not-allowed' : 'text')};

  ${({$focused, $hasError}) =>
    $focused && !$hasError && 'box-shadow: 0 0 0 3px var(--primary-100);'}
`

const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 2px var(--space-2);
  background: var(--primary-100);
  color: var(--primary-700);
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-family: var(--font-sans);
  line-height: 1.4;
`

const ChipRemove = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--primary-700);
  opacity: 0.7;

  &:hover {
    opacity: 1;
  }
`

const SearchInput = styled.input`
  flex: 1;
  min-width: 80px;
  border: none;
  outline: none;
  background: transparent;
  font-family: var(--font-sans);
  font-size: 14px;
  color: var(--neutral-900);
  padding: var(--space-1) 0;

  &::placeholder {
    color: var(--neutral-500);
  }

  &:disabled {
    cursor: not-allowed;
  }
`

const Popover = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: var(--neutral-white);
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-sm);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  max-height: 280px;
  overflow-y: auto;
  z-index: 1300;
`

const OptionItem = styled.button<{$highlighted: boolean; $selected: boolean}>`
  width: 100%;
  text-align: left;
  padding: 10px 14px;
  background: ${({$highlighted}) => ($highlighted ? 'var(--neutral-100)' : 'transparent')};
  border: none;
  font-family: var(--font-sans);
  font-size: 14px;
  color: ${({$selected}) => ($selected ? 'var(--primary-700)' : 'var(--neutral-900)')};
  font-weight: ${({$selected}) => ($selected ? '600' : '400')};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`

const EmptyState = styled.div`
  padding: var(--space-3) 14px;
  font-size: 14px;
  color: var(--neutral-600);
  text-align: center;
`

const CheckboxBox = styled.span<{$checked: boolean}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border: 2px solid ${({$checked}) => ($checked ? 'var(--primary-500)' : 'var(--neutral-400)')};
  border-radius: var(--radius-sm);
  background: ${({$checked}) => ($checked ? 'var(--primary-500)' : 'transparent')};
  margin-right: 10px;
  flex-shrink: 0;
  transition: all 0.15s ease;

  svg {
    color: white;
  }
`

const CountDisplay = styled.span`
  font-family: var(--font-sans);
  font-size: 14px;
  color: var(--neutral-600);
  padding: var(--space-1) 0;
`

const Helper = styled.span<{$error?: boolean}>`
  font-size: 12px;
  color: ${({$error}) => ($error ? 'var(--error-500)' : 'var(--neutral-600)')};
  display: block;
  margin-top: var(--space-1);
`

const RelativeWrapper = styled.div`
  position: relative;
`

export const ComboboxMulti: React.FC<ComboboxMultiProps> = ({
  label,
  helperText,
  errorText,
  options,
  value,
  onChange,
  placeholder = 'Select…',
  required,
  disabled,
  onSearch,
  loading,
  freeSolo,
  'data-testid': testId,
  displayMode = 'chips',
  renderOption,
  showCheckbox,
}) => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [highlighted, setHighlighted] = useState(0)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const hasError = Boolean(errorText)

  const filteredOptions = onSearch
    ? options
    : options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const toggleOption = useCallback(
    (optValue: string) => {
      if (value.includes(optValue)) {
        onChange(value.filter((v) => v !== optValue))
      } else {
        onChange([...value, optValue])
      }
      setQuery('')
      inputRef.current?.focus()
    },
    [value, onChange],
  )

  const removeChip = useCallback(
    (optValue: string) => {
      onChange(value.filter((v) => v !== optValue))
    },
    [value, onChange],
  )

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !query && value.length > 0) {
      onChange(value.slice(0, -1))
      return
    }
    if (!open) {
      if (e.key === 'Enter' || e.key === 'ArrowDown') {
        e.preventDefault()
        setOpen(true)
      }
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlighted((h) => Math.min(h + 1, filteredOptions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlighted((h) => Math.max(h - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const opt = filteredOptions[highlighted]
      if (opt && !opt.disabled) {
        toggleOption(opt.value)
      } else if (freeSolo && query.trim()) {
        if (!value.includes(query.trim())) {
          onChange([...value, query.trim()])
        }
        setQuery('')
      }
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      setQuery('')
    }
  }

  const selectedLabels = new Map(options.map((o) => [o.value, o.label]))

  return (
    <Wrapper data-testid={testId}>
      {label && (
        <Label>
          {label}
          {required && <RequiredStar aria-hidden="true"> *</RequiredStar>}
        </Label>
      )}
      <RelativeWrapper ref={wrapperRef}>
        <InputContainer
          $hasError={hasError}
          $disabled={Boolean(disabled)}
          $focused={open}
          onClick={() => {
            if (!disabled) {
              inputRef.current?.focus()
              setOpen(true)
            }
          }}>
          {displayMode === 'count' && value.length > 0 ? (
            <CountDisplay>{value.length} Selected</CountDisplay>
          ) : (
            value.map((v) => (
              <Chip key={v}>
                {selectedLabels.get(v) ?? v}
                {!disabled && (
                  <ChipRemove
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      removeChip(v)
                    }}
                    aria-label={`Remove ${selectedLabels.get(v) ?? v}`}>
                    <X size={12} />
                  </ChipRemove>
                )}
              </Chip>
            ))
          )}
          <SearchInput
            ref={inputRef}
            type="text"
            placeholder={value.length === 0 ? placeholder : ''}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setHighlighted(0)
              if (onSearch) onSearch(e.target.value)
              if (!open) setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            aria-expanded={open}
            role="combobox"
            aria-autocomplete="list"
          />
        </InputContainer>
        {open && (
          <Popover role="listbox">
            {loading ? (
              <EmptyState>Loading…</EmptyState>
            ) : filteredOptions.length === 0 ? (
              <EmptyState>No matches</EmptyState>
            ) : (
              filteredOptions.map((opt, idx) => (
                <OptionItem
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={value.includes(opt.value)}
                  $highlighted={idx === highlighted}
                  $selected={value.includes(opt.value)}
                  disabled={opt.disabled}
                  onMouseEnter={() => setHighlighted(idx)}
                  onClick={() => toggleOption(opt.value)}>
                  {renderOption ? (
                    renderOption(opt, {selected: value.includes(opt.value), highlighted: idx === highlighted})
                  ) : showCheckbox ? (
                    <>
                      <CheckboxBox $checked={value.includes(opt.value)}>
                        {value.includes(opt.value) && (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </CheckboxBox>
                      <span style={{flex: 1}}>{opt.label}</span>
                    </>
                  ) : (
                    <>
                      {opt.label}
                      {value.includes(opt.value) && (
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path
                            d="M3 7L6 10L11 4"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </>
                  )}
                </OptionItem>
              ))
            )}
          </Popover>
        )}
      </RelativeWrapper>
      {errorText && (
        <Helper $error role="alert">
          {errorText}
        </Helper>
      )}
      {!errorText && helperText && <Helper>{helperText}</Helper>}
    </Wrapper>
  )
}

export default ComboboxMulti
