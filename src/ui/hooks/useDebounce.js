import { useState, useEffect } from 'react'

/**
 * Hook for debouncing values
 * Used in search inputs to reduce API calls
 */
export const useDebounce = (value, delay = 150) => {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(timer)
    }
  }, [value, delay])

  return debouncedValue
}

