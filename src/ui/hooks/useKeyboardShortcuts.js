import { useEffect } from 'react'

/**
 * Hook for keyboard shortcuts
 * Supports common POS shortcuts
 */
export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Check for modifier keys
      const isCtrl = event.ctrlKey || event.metaKey
      const isShift = event.shiftKey
      const isAlt = event.altKey

      // Build shortcut key
      let shortcut = ''
      if (isCtrl) shortcut += 'Ctrl+'
      if (isShift) shortcut += 'Shift+'
      if (isAlt) shortcut += 'Alt+'
      shortcut += event.key

      // Execute matching shortcut
      if (shortcuts[shortcut]) {
        event.preventDefault()
        shortcuts[shortcut]()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [shortcuts])
}

/**
 * Common POS shortcuts
 */
export const POS_SHORTCUTS = {
  SEARCH: 'F2',
  NEW_SALE: 'F4',
  HOLD: 'F5',
  DISCOUNT: 'F6',
  PAYMENT: 'F9',
  PRINT: 'Ctrl+P',
  QUANTITY_UP: '+',
  QUANTITY_DOWN: '-',
  DELETE: 'Delete',
}

