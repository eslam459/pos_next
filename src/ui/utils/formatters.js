/**
 * Utility functions for formatting
 */

/**
 * Format currency
 */
export const formatCurrency = (amount, currency = 'SAR', locale = 'ar-SA') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Format number
 */
export const formatNumber = (number, locale = 'ar-SA') => {
  return new Intl.NumberFormat(locale).format(number)
}

/**
 * Format date
 */
export const formatDate = (date, locale = 'ar-SA') => {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

/**
 * Format time
 */
export const formatTime = (date, locale = 'ar-SA') => {
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

/**
 * Format date and time
 */
export const formatDateTime = (date, locale = 'ar-SA') => {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

/**
 * Truncate text
 */
export const truncate = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

