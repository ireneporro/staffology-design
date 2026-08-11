/**
 * ComboboxAsync — async-search combobox (non-Formik).
 *
 * Thin convenience wrapper around DS Combobox that:
 *   1. Provides a debounced onSearch callback
 *   2. Manages loading state internally when using the built-in debounce
 *   3. Falls back to DS Combobox for everything else
 *
 * Replaces: StyledAutocomplete with async fetch, StandardAutocomplete with
 * server-side filtering.
 */
import React, {useState, useRef, useCallback, useEffect} from 'react'
import {Combobox} from '~/src/design-system/BaseComponents'
import type {ComboboxOption, ComboboxProps} from '~/src/design-system/BaseComponents'

export interface ComboboxAsyncProps extends Omit<ComboboxProps, 'onSearch' | 'loading' | 'options'> {
  /** Fetch function called on search. Should return the matching options. */
  fetchOptions: (query: string) => Promise<ComboboxOption[]>
  /** Debounce delay in ms (default: 300) */
  debounceMs?: number
  /** Initial options to show before any search */
  initialOptions?: ComboboxOption[]
  /** Custom data-testid */
  'data-testid'?: string
}

export const ComboboxAsync: React.FC<ComboboxAsyncProps> = ({
  fetchOptions,
  debounceMs = 300,
  initialOptions = [],
  'data-testid': testId,
  ...comboboxProps
}) => {
  const [options, setOptions] = useState<ComboboxOption[]>(initialOptions)
  const [loading, setLoading] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>()
  const abortRef = useRef<AbortController>()

  // Update initial options when they change
  useEffect(() => {
    setOptions(initialOptions)
  }, [initialOptions])

  const handleSearch = useCallback(
    (query: string) => {
      // Clear previous debounce
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
      // Abort previous fetch
      if (abortRef.current) {
        abortRef.current.abort()
      }

      if (!query.trim()) {
        setOptions(initialOptions)
        setLoading(false)
        return
      }

      setLoading(true)

      debounceRef.current = setTimeout(async () => {
        const controller = new AbortController()
        abortRef.current = controller

        try {
          const results = await fetchOptions(query)
          if (!controller.signal.aborted) {
            setOptions(results)
            setLoading(false)
          }
        } catch {
          if (!controller.signal.aborted) {
            setOptions([])
            setLoading(false)
          }
        }
      }, debounceMs)
    },
    [fetchOptions, debounceMs, initialOptions],
  )

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
      if (abortRef.current) abortRef.current.abort()
    }
  }, [])

  return (
    <Combobox
      {...comboboxProps}
      options={options}
      onSearch={handleSearch}
      loading={loading}
      data-testid={testId}
    />
  )
}

export default ComboboxAsync
