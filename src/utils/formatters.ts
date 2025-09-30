/**
 * Formatting Utility Functions
 * Handles number formatting, currency, percentages, etc.
 * IMPORTANT: Always handles 'N/A' values properly
 */

import type { DataOrNA } from '../types';

/**
 * Format number as Indian currency (₹)
 * Returns 'N/A' if value is 'N/A' or invalid
 */
export const formatCurrency = (value: DataOrNA<number>): string => {
  if (value === 'N/A' || value === null || value === undefined) {
    return 'N/A';
  }

  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch (error) {
    console.error('Currency formatting error:', error);
    return 'N/A';
  }
};

/**
 * Format number with Indian number system (lakhs, crores)
 * Returns 'N/A' if value is 'N/A' or invalid
 */
export const formatNumber = (value: DataOrNA<number>): string => {
  if (value === 'N/A' || value === null || value === undefined) {
    return 'N/A';
  }

  try {
    return new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch (error) {
    console.error('Number formatting error:', error);
    return 'N/A';
  }
};

/**
 * Format percentage
 * Returns 'N/A' if value is 'N/A' or invalid
 */
export const formatPercentage = (value: DataOrNA<number>): string => {
  if (value === 'N/A' || value === null || value === undefined) {
    return 'N/A';
  }

  try {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
  } catch (error) {
    console.error('Percentage formatting error:', error);
    return 'N/A';
  }
};

/**
 * Format change value with sign
 * Returns 'N/A' if value is 'N/A' or invalid
 */
export const formatChange = (value: DataOrNA<number>): string => {
  if (value === 'N/A' || value === null || value === undefined) {
    return 'N/A';
  }

  try {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${formatNumber(value)}`;
  } catch (error) {
    console.error('Change formatting error:', error);
    return 'N/A';
  }
};

/**
 * Format volume (in lakhs/crores)
 * Returns 'N/A' if value is 'N/A' or invalid
 */
export const formatVolume = (value: DataOrNA<number>): string => {
  if (value === 'N/A' || value === null || value === undefined) {
    return 'N/A';
  }

  try {
    if (value >= 10000000) {
      // Crores
      return `${(value / 10000000).toFixed(2)} Cr`;
    } else if (value >= 100000) {
      // Lakhs
      return `${(value / 100000).toFixed(2)} L`;
    } else if (value >= 1000) {
      // Thousands
      return `${(value / 1000).toFixed(2)} K`;
    }
    return value.toString();
  } catch (error) {
    console.error('Volume formatting error:', error);
    return 'N/A';
  }
};

/**
 * Format timestamp to readable date/time
 * Returns 'N/A' if value is invalid
 */
export const formatTimestamp = (timestamp: string | Date | null | undefined): string => {
  if (!timestamp) {
    return 'N/A';
  }

  try {
    const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
    return new Intl.DateTimeFormat('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(date);
  } catch (error) {
    console.error('Timestamp formatting error:', error);
    return 'N/A';
  }
};

/**
 * Format time only (HH:MM:SS)
 * Returns 'N/A' if value is invalid
 */
export const formatTime = (timestamp: string | Date | null | undefined): string => {
  if (!timestamp) {
    return 'N/A';
  }

  try {
    const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(date);
  } catch (error) {
    console.error('Time formatting error:', error);
    return 'N/A';
  }
};

/**
 * Get color for change value (green for positive, red for negative)
 */
export const getChangeColor = (value: DataOrNA<number>): 'success' | 'error' | 'default' => {
  if (value === 'N/A' || value === null || value === undefined) {
    return 'default';
  }
  return value >= 0 ? 'success' : 'error';
};

/**
 * Check if value is N/A
 */
export const isNA = (value: any): value is 'N/A' => {
  return value === 'N/A' || value === null || value === undefined;
};

/**
 * Safe number conversion (returns 'N/A' if conversion fails)
 */
export const toNumberOrNA = (value: any): DataOrNA<number> => {
  if (value === 'N/A' || value === null || value === undefined) {
    return 'N/A';
  }

  const num = Number(value);
  return isNaN(num) ? 'N/A' : num;
};