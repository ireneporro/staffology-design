/**
 * SearchInput — wraps DS Input with type="search", a search icon via iconLeft,
 * and an optional clear button via iconRight.
 *
 * ~30 lines of actual logic. Replaces page-local SearchField definitions.
 */
import {X, Search} from 'lucide-react'
import React, {forwardRef} from 'react'
import {Input} from '~/src/design-system/Primitives'
import type {InputProps} from '~/src/design-system/Primitives'

export interface SearchInputProps extends Omit<InputProps, 'type' | 'iconLeft'> {
  /** Show clear button when value is non-empty */
  onClear?: () => void
  /** Current value — used to determine if clear button shows */
  value?: string
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({onClear, value, iconRight, ...rest}, ref) => {
    const showClear = Boolean(value && onClear)

    return (
      <Input
        ref={ref}
        type="search"
        iconLeft={<Search size={16} />}
        iconRight={
          showClear ? (
            <button
              type="button"
              onClick={onClear}
              aria-label="Clear search"
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                display: 'inline-flex',
                color: 'inherit',
              }}>
              <X size={16} />
            </button>
          ) : (
            iconRight
          )
        }
        value={value}
        {...rest}
      />
    )
  },
)
SearchInput.displayName = 'SearchInput'

export default SearchInput
