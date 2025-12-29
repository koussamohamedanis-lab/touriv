/**
 * Utility functions for price formatting and date handling
 */

/**
 * Format price with currency symbol
 * @param {number} price - Price amount
 * @param {string} currency - Currency code (e.g., 'USD', 'EUR')
 * @returns {string} Formatted price string
 */
export const formatPrice = (price, currency = 'USD') => {
  const currencySymbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    CAD: 'C$',
    JPY: '¥',
    CHF: 'CHF',
  };

  const symbol = currencySymbols[currency] || currency;
  
  return `${symbol}${Number(price).toFixed(2)}`;
};

/**
 * Convert price from one currency to another
 * @param {number} price - Original price
 * @param {number} exchangeRate - Exchange rate
 * @returns {number} Converted price
 */
export const convertPrice = (price, exchangeRate) => {
  return price * exchangeRate;
};

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {string} locale - Locale for formatting (default: 'en-US')
 * @returns {string} Formatted date
 */
export const formatDate = (date, locale = 'en-US') => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return dateObj.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Format date and time
 * @param {string|Date} date - Date to format
 * @param {string} locale - Locale for formatting
 * @returns {string} Formatted date and time
 */
export const formatDateTime = (date, locale = 'en-US') => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return dateObj.toLocaleString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Calculate number of days between two dates
 * @param {string|Date} startDate - Start date
 * @param {string|Date} endDate - End date
 * @returns {number} Number of days
 */
export const calculateDaysDifference = (startDate, endDate) => {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
};

/**
 * Add days to a date
 * @param {string|Date} date - Original date
 * @param {number} days - Number of days to add
 * @returns {Date} New date
 */
export const addDays = (date, days) => {
  const result = new Date(typeof date === 'string' ? new Date(date) : date);
  result.setDate(result.getDate() + days);
  return result;
};

/**
 * Format date to YYYY-MM-DD format (for API calls)
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date in YYYY-MM-DD
 */
export const formatDateForApi = (date) => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
};
