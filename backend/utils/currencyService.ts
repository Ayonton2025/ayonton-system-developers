import axios from 'axios';
import { logger } from './logger';

/**
 * Currency Conversion Service
 * Handles real-time currency conversion rates using ExchangeRate-API
 * Cache: 24 hours
 */

interface ExchangeRates {
  [key: string]: number;
}

interface ConversionCache {
  rates: ExchangeRates;
  timestamp: number;
}

const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours
const BASE_CURRENCY = 'USD';
const API_KEY = process.env.EXCHANGE_RATE_API_KEY || 'free';

let ratesCache: ConversionCache | null = null;

/**
 * Supported currencies
 */
export const SUPPORTED_CURRENCIES = {
  KES: { name: 'Kenyan Shilling', symbol: 'KES' },
  USD: { name: 'US Dollar', symbol: '$' },
  EUR: { name: 'Euro', symbol: '€' },
  GBP: { name: 'British Pound', symbol: '£' },
  ZAR: { name: 'South African Rand', symbol: 'R' },
  NGN: { name: 'Nigerian Naira', symbol: '₦' },
  TZS: { name: 'Tanzanian Shilling', symbol: 'TZS' },
  UGX: { name: 'Ugandan Shilling', symbol: 'UGX' },
} as const;

/**
 * Fallback exchange rates (for testing/offline)
 * These are approximate rates as of 2025
 */
const FALLBACK_RATES: ExchangeRates = {
  KES: 130.0, // 1 USD = ~130 KES
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  ZAR: 18.5,
  NGN: 1550.0,
  TZS: 2550.0,
  UGX: 3900.0,
};

/**
 * Get current exchange rates
 * Fetches from API with caching
 */
async function getExchangeRates(): Promise<ExchangeRates> {
  try {
    // Check cache first
    if (ratesCache && Date.now() - ratesCache.timestamp < CACHE_DURATION) {
      logger.info('Using cached exchange rates');
      return ratesCache.rates;
    }

    // Try to fetch from API
    try {
      const response = await axios.get(
        `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${BASE_CURRENCY}`,
        { timeout: 5000 }
      );

      if (response.data.conversion_rates) {
        ratesCache = {
          rates: response.data.conversion_rates,
          timestamp: Date.now(),
        };
        logger.info('✅ Exchange rates fetched successfully');
        return response.data.conversion_rates;
      }
    } catch (apiError) {
      logger.warn('⚠️ Exchange rate API failed, using fallback rates');
    }

    // Use fallback rates
    ratesCache = {
      rates: FALLBACK_RATES,
      timestamp: Date.now(),
    };
    return FALLBACK_RATES;
  } catch (error) {
    logger.error('Error fetching exchange rates:', error);
    if (ratesCache) {
      return ratesCache.rates;
    }
    return FALLBACK_RATES;
  }
}

/**
 * Convert amount from one currency to another
 * @param amount - Amount to convert
 * @param fromCurrency - Source currency code (e.g., 'USD')
 * @param toCurrency - Target currency code (e.g., 'KES')
 * @returns Converted amount
 */
export async function convertCurrency(
  amount: number,
  fromCurrency: string = BASE_CURRENCY,
  toCurrency: string = BASE_CURRENCY
): Promise<number> {
  try {
    if (fromCurrency === toCurrency) {
      return amount;
    }

    const rates = await getExchangeRates();

    if (!rates[fromCurrency]) {
      throw new Error(`Currency not supported: ${fromCurrency}`);
    }

    if (!rates[toCurrency]) {
      throw new Error(`Currency not supported: ${toCurrency}`);
    }

    // Convert to base currency first, then to target
    const amountInBase = amount / rates[fromCurrency];
    const convertedAmount = amountInBase * rates[toCurrency];

    return Math.round(convertedAmount * 100) / 100; // Round to 2 decimals
  } catch (error) {
    logger.error('Error converting currency:', error);
    throw error;
  }
}

/**
 * Get base prices in KES and convert to user's currency
 * @param baseAmountKES - Base amount in KES
 * @param userCurrency - User's preferred currency
 * @returns Converted amount
 */
export async function convertFromKES(
  baseAmountKES: number,
  userCurrency: string = 'KES'
): Promise<number> {
  if (userCurrency === 'KES') {
    return baseAmountKES;
  }

  return convertCurrency(baseAmountKES, 'KES', userCurrency);
}

/**
 * Get all supported currencies
 */
export function getSupportedCurrencies() {
  return SUPPORTED_CURRENCIES;
}

/**
 * Get currency symbol
 */
export function getCurrencySymbol(currency: string): string {
  const currencyData = SUPPORTED_CURRENCIES[currency as keyof typeof SUPPORTED_CURRENCIES];
  return currencyData?.symbol || currency;
}

/**
 * Format amount with currency
 */
export function formatCurrencyAmount(
  amount: number,
  currency: string = 'USD'
): string {
  const symbol = getCurrencySymbol(currency);
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${symbol} ${formatted}`;
}

/**
 * Clear cache manually
 */
export function clearRatesCache(): void {
  ratesCache = null;
  logger.info('Exchange rates cache cleared');
}
