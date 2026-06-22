import { convertFromKES } from './currencyService';
import {
  getServicePackage,
  getAddonService,
} from './pricingService';
import { logger } from './logger';

/**
 * Payment Calculation Service
 * Handles all payment calculations with currency conversion
 */

export interface PaymentCalculation {
  packageId: string;
  addonIds: string[];
  userCurrency: string;
  breakdown: {
    packageName: string;
    packagePrice: number;
    addons: Array<{ name: string; price: number }>;
    subtotal: number;
    tax?: number;
    discount?: number;
    total: number;
    currency: string;
    originalCurrency: string;
    exchangeRate: number;
  };
}

/**
 * Calculate payment with all details
 */
export async function calculatePayment(
  packageId: string,
  addonIds: string[] = [],
  userCurrency: string = 'KES',
  taxPercentage: number = 0,
  discountPercentage: number = 0
): Promise<PaymentCalculation> {
  try {
    const pkg = getServicePackage(packageId);
    if (!pkg) {
      throw new Error(`Package not found: ${packageId}`);
    }

    // Calculate in KES first
    let subtotalKES = pkg.basePrice;
    const addonsData: Array<{ name: string; price: number }> = [];

    for (const addonId of addonIds) {
      const addon = getAddonService(addonId);
      if (addon) {
        addonsData.push({ name: addon.name, price: addon.basePrice });
        subtotalKES += addon.basePrice;
      }
    }

    // Calculate tax and discount in KES
    const taxKES = (subtotalKES * taxPercentage) / 100;
    const discountKES = (subtotalKES * discountPercentage) / 100;
    const totalKES = subtotalKES + taxKES - discountKES;

    // Get exchange rate and convert
    let exchangeRate = 1;
    let totalInUserCurrency = totalKES;

    if (userCurrency !== 'KES') {
      totalInUserCurrency = await convertFromKES(totalKES, userCurrency);
      exchangeRate = totalInUserCurrency / totalKES;
    }

    const packagePrice = await convertFromKES(pkg.basePrice, userCurrency);
    const addonsInCurrency = await Promise.all(
      addonsData.map(async (addon) => ({
        ...addon,
        price: await convertFromKES(addon.price, userCurrency),
      }))
    );

    return {
      packageId,
      addonIds,
      userCurrency,
      breakdown: {
        packageName: pkg.name,
        packagePrice,
        addons: addonsInCurrency,
        subtotal: await convertFromKES(subtotalKES, userCurrency),
        tax:
          taxPercentage > 0
            ? await convertFromKES(taxKES, userCurrency)
            : undefined,
        discount:
          discountPercentage > 0
            ? await convertFromKES(discountKES, userCurrency)
            : undefined,
        total: Math.round(totalInUserCurrency * 100) / 100,
        currency: userCurrency,
        originalCurrency: 'KES',
        exchangeRate: Math.round(exchangeRate * 100) / 100,
      },
    };
  } catch (error) {
    logger.error('Error calculating payment:', error);
    throw error;
  }
}

/**
 * Validate payment amount
 * Ensures the payment amount matches the calculated amount (with tolerance for rounding)
 */
export async function validatePaymentAmount(
  packageId: string,
  addonIds: string[] = [],
  amount: number,
  currency: string = 'KES',
  tolerance: number = 1 // 1 unit tolerance
): Promise<{ valid: boolean; expected: number; difference: number }> {
  try {
    const calculation = await calculatePayment(packageId, addonIds, currency);
    const expected = calculation.breakdown.total;
    const difference = Math.abs(expected - amount);
    const valid = difference <= tolerance;

    return {
      valid,
      expected,
      difference,
    };
  } catch (error) {
    logger.error('Error validating payment amount:', error);
    throw error;
  }
}

/**
 * Get payment breakdown for display
 */
export async function getPaymentBreakdown(
  packageId: string,
  addonIds: string[] = [],
  userCurrency: string = 'KES'
) {
  const calculation = await calculatePayment(packageId, addonIds, userCurrency);
  return calculation.breakdown;
}

/**
 * Apply coupon/discount code
 * This would integrate with a coupon service
 */
export async function applyCoupon(
  packageId: string,
  addonIds: string[] = [],
  userCurrency: string = 'KES'
): Promise<PaymentCalculation> {
  // This is a placeholder - integrate with your coupon service
  // For now, we'll just return the normal calculation
  return calculatePayment(packageId, addonIds, userCurrency);
}

/**
 * Get service recommendation based on budget
 */
export async function getServiceRecommendations(
  budgetKES: number
): Promise<Array<{ package: any; matchPercentage: number }>> {
  const { SERVICE_PACKAGES } = await import('./pricingService');

  return SERVICE_PACKAGES.filter((pkg: any) => pkg.basePrice <= budgetKES)
    .sort((a: any, b: any) => b.basePrice - a.basePrice)
    .slice(0, 5)
    .map((pkg: any) => ({
      package: pkg,
      matchPercentage: Math.round((pkg.basePrice / budgetKES) * 100),
    }));
}

export default {
  calculatePayment,
  validatePaymentAmount,
  getPaymentBreakdown,
  applyCoupon,
  getServiceRecommendations,
};
