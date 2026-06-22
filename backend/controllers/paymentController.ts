// IMPORTANT: Ensure your Payment model (backend/models/Payment.ts) includes:
// invoice: { type: Schema.Types.ObjectId, ref: 'Invoice' }

import { Request, Response } from 'express';
import Payment from '../models/Payment';
import Invoice from '../models/Invoice';
import User from '../models/User';
import { sendEmail } from '../utils/emailService';
import { getPaystack, getFlutterwave } from '../src/config/payments';
import {
  calculatePayment,
  getPaymentBreakdown,
} from '../utils/paymentCalculationService';
import { SERVICE_PACKAGES, ADDON_SERVICES, ServicePackage, AddonService } from '../utils/pricingService';
import { convertFromKES, formatCurrencyAmount } from '../utils/currencyService';
import { logger } from '../utils/logger';

export const initializePayment = async (req: Request, res: Response) => {
  try {
    const { email, paymentMethod, packageId, addonIds = [] } = req.body;
    const userId = (req as any).user._id;

    // Get user to retrieve currency preference
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    const userCurrency = user.preferences?.currency || 'KES';

    // Calculate payment with user's currency
    const paymentCalculation = await calculatePayment(
      packageId,
      addonIds,
      userCurrency
    );

    const { breakdown } = paymentCalculation;
    const amount = breakdown.total;

    if (amount <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid payment amount',
      });
    }

    // Create payment record
    const payment = await Payment.create({
      user: userId,
      amount,
      currency: userCurrency,
      paymentMethod,
      serviceType: 'service_package',
      status: 'pending',
      metadata: {
        packageId,
        addonIds,
        breakdown,
        originalAmount: breakdown.subtotal,
        exchangeRate: breakdown.exchangeRate,
      },
    });

    let paymentResult;

    // Map payment provider based on currency and method
    switch (paymentMethod) {
      case 'paystack':
        // Paystack uses NGN currency
        const amountNGN = await convertFromKES(
          breakdown.subtotal * 100,
          'NGN'
        ); // Paystack expects amount in kobo
        paymentResult = await initializePaystackPayment({
          amount: Math.round(amountNGN),
          email,
          currency: 'NGN',
          metadata: {
            packageId,
            addonIds,
            paymentId: payment._id.toString(),
            userId: userId.toString(),
            userCurrency,
          },
        });
        break;

      case 'flutterwave':
        // Flutterwave supports KES and other currencies
        const amountForFlutterwave =
          userCurrency === 'KES'
            ? breakdown.subtotal
            : await convertFromKES(breakdown.subtotal, userCurrency);
        paymentResult = await initializeFlutterwavePayment({
          amount: Math.round(amountForFlutterwave * 100) / 100,
          currency: userCurrency,
          email,
          metadata: {
            packageId,
            addonIds,
            paymentId: payment._id.toString(),
            userId: userId.toString(),
          },
        });
        break;

      default:
        await Payment.findByIdAndDelete(payment._id);
        return res.status(400).json({
          status: 'error',
          message: 'Unsupported payment method',
        });
    }

    payment.providerReference = paymentResult.reference;
    payment.provider = paymentResult.provider as
      | 'paystack'
      | 'flutterwave'
      | 'paypal';
    await payment.save();

    return res.json({
      status: 'success',
      message: 'Payment initialized successfully',
      data: {
        payment: {
          id: payment._id,
          amount: payment.amount,
          currency: payment.currency,
          status: payment.status,
        },
        breakdown,
        paymentUrl: paymentResult.authorizationUrl || (paymentResult as any).link,
        reference: paymentResult.reference,
      },
    });
  } catch (error: any) {
    logger.error('Payment initialization error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to initialize payment',
      error: error.message,
    });
  }
};

export const verifyPayment = async (req: Request, res: Response) => {
  try {
    const { paymentId, reference, provider } = req.body;

    let payment;
    if (paymentId) {
      payment = await Payment.findById(paymentId);
    } else if (reference) {
      payment = await Payment.findOne({ providerReference: reference });
    }

    if (!payment) {
      return res.status(404).json({
        status: 'error',
        message: 'Payment not found',
      });
    }

    let verificationResult;

    switch (provider || payment.provider) {
      case 'paystack':
        verificationResult = await verifyPaystackPayment(payment.providerReference);
        break;
      case 'flutterwave':
        verificationResult = await verifyFlutterwavePayment(payment.providerReference);
        break;
      default:
        return res.status(400).json({
          status: 'error',
          message: 'Unsupported payment provider',
        });
    }

    if (verificationResult.status === 'success') {
      payment.status = 'completed';
      payment.completedAt = new Date();
      payment.providerResponse = verificationResult.data;
      await payment.save();

      // Create invoice
      const invoice = await Invoice.create({
        payment: payment._id,
        user: payment.user,
        invoiceNumber: `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        amount: payment.amount,
        currency: payment.currency,
        status: 'paid',
        dueDate: new Date(),
        items: [
          {
            description: `Payment for service package`,
            quantity: 1,
            unitPrice: payment.amount,
            total: payment.amount,
          },
        ],
      });

      payment.invoice = invoice._id;
      await payment.save();

      // Send confirmation email
      const user = await User.findById(payment.user);

      if (user) {
        const breakdown = payment.metadata?.breakdown;
        await sendEmail({
          to: user.email,
          subject: 'Payment Confirmed - Ayonton Systems',
          template: 'payment-confirmation',
          context: {
            name: user.name,
            amount: payment.amount,
            currency: payment.currency,
            invoiceNumber: invoice.invoiceNumber,
            packageName: breakdown?.packageName || 'Development Service',
            company: 'Ayonton Systems',
          },
        });

        await notifyAdminOfPayment(payment, user);
      }

      logger.info(`✅ Payment verified successfully: ${payment._id}`);
    }

    return res.json({
      status: 'success',
      data: {
        payment: {
          id: payment._id,
          status: payment.status,
          amount: payment.amount,
          currency: payment.currency,
        },
        verification: verificationResult,
      },
    });
  } catch (error: any) {
    logger.error('Payment verification error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to verify payment',
      error: error.message,
    });
  }
};

export const getPaymentHistory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const { page = 1, limit = 10, status } = req.query;

    const filter: any = { user: userId };
    if (status) filter.status = status;

    const payments = await Payment.find(filter)
      .populate('project', 'title description')
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Payment.countDocuments(filter);

    return res.json({
      status: 'success',
      data: {
        payments,
        pagination: {
          current: Number(page),
          pages: Math.ceil(total / Number(limit)),
          total,
        },
      },
    });
  } catch (error: any) {
    console.error('Get payment history error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch payment history',
      error: error.message,
    });
  }
};

export const getPaymentDetails = async (req: Request, res: Response) => {
  try {
    const { paymentId } = req.params;
    const userId = (req as any).user._id;

    const payment = await Payment.findOne({ _id: paymentId, user: userId })
      .populate('user', 'name email profile')
      .populate('invoice');

    if (!payment) {
      return res.status(404).json({
        status: 'error',
        message: 'Payment not found',
      });
    }

    return res.json({
      status: 'success',
      data: {
        payment,
      },
    });
  } catch (error: any) {
    logger.error('Get payment details error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch payment details',
      error: error.message,
    });
  }
};

/**
 * Calculate payment breakdown for a service package
 */
export const calculatePaymentBreakdown = async (req: Request, res: Response) => {
  try {
    const { packageId, addonIds = [] } = req.body;
    const userId = (req as any).user._id;

    // Get user currency preference
    const user = await User.findById(userId);
    const userCurrency = user?.preferences?.currency || 'KES';

    const breakdown = await getPaymentBreakdown(packageId, addonIds, userCurrency);

    return res.json({
      status: 'success',
      data: {
        breakdown,
      },
    });
  } catch (error: any) {
    logger.error('Calculate payment breakdown error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to calculate payment breakdown',
      error: error.message,
    });
  }
};

/**
 * Get all available service packages with pricing
 */
export const getServicePackages = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const { category, tier } = req.query;

    // Get user currency
    const user = await User.findById(userId);
    const userCurrency = user?.preferences?.currency || 'KES';

    // Use pricing service
    let packages: ServicePackage[] = SERVICE_PACKAGES;

    // Filter by category if provided
    if (category) {
      packages = packages.filter((p: ServicePackage) => p.category === category);
    }

    // Filter by tier if provided
    if (tier) {
      packages = packages.filter((p: ServicePackage) => p.tier === tier);
    }

    // Convert prices to user currency
    const packagesWithConvertedPrices = await Promise.all(
      packages.map(async (pkg: ServicePackage) => ({
        ...pkg,
        price: await convertFromKES(pkg.basePrice, userCurrency),
        currency: userCurrency,
        basePriceKES: pkg.basePrice,
      }))
    );

    return res.json({
      status: 'success',
      data: {
        packages: packagesWithConvertedPrices,
        userCurrency,
      },
    });
  } catch (error: any) {
    logger.error('Get service packages error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch service packages',
      error: error.message,
    });
  }
};

/**
 * Get available add-on services
 */
export const getAddonServices = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const { category } = req.query;

    // Get user currency
    const user = await User.findById(userId);
    const userCurrency = user?.preferences?.currency || 'KES';

    // Use pricing service
    let addons: AddonService[] = ADDON_SERVICES;

    // Filter by category if provided
    if (category) {
      addons = addons.filter((a: AddonService) => a.category === category);
    }

    // Convert prices to user currency
    const addonsWithConvertedPrices = await Promise.all(
      addons.map(async (addon: AddonService) => ({
        ...addon,
        price: await convertFromKES(addon.basePrice, userCurrency),
        currency: userCurrency,
        basePriceKES: addon.basePrice,
      }))
    );

    return res.json({
      status: 'success',
      data: {
        addons: addonsWithConvertedPrices,
        userCurrency,
      },
    });
  } catch (error: any) {
    logger.error('Get addon services error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch addon services',
      error: error.message,
    });
  }
};

// === Helper Functions ===

async function initializePaystackPayment(params: {
  amount: number;
  email: string;
  currency: string;
  metadata: any;
}) {
  try {
    const paystack = getPaystack(); // ✅ ADD THIS LINE

    const response = await paystack.transaction.initialize({
      amount: params.amount,
      email: params.email,
      currency: params.currency,
      metadata: params.metadata,
      callback_url: `${process.env.BACKEND_URL}/api/v1/payments/webhook/paystack`,
    });

    return {
      reference: response.data.reference,
      authorizationUrl: response.data.authorization_url,
      accessCode: response.data.access_code,
      provider: 'paystack' as const,
    };
  } catch (error) {
    console.error('Paystack initialization error:', error);
    throw new Error('Paystack payment initialization failed');
  }
}



async function initializeFlutterwavePayment(params: {
  amount: number;
  currency: string;
  email: string;
  metadata: any;
}) {
  try {
    const flw = getFlutterwave(); // ✅ ADD THIS LINE

    const payload = {
      tx_ref: `AYONTON-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      amount: params.amount,
      currency: params.currency,
      redirect_url: `${process.env.BACKEND_URL}/api/v1/payments/webhook/flutterwave`,
      customer: { email: params.email },
      meta: params.metadata,
      customizations: {
        title: 'Ayonton Systems Development',
        description: 'Payment for development services',
        logo: `${process.env.CLIENT_URL}/logo.png`,
      },
    };

    const response = await flw.Payment.initialize(payload);

    return {
      reference: payload.tx_ref,
      authorizationUrl: response.data.link,
      provider: 'flutterwave' as const,
    };
  } catch (error) {
    console.error('Flutterwave initialization error:', error);
    throw new Error('Flutterwave payment initialization failed');
  }
}


async function verifyPaystackPayment(reference: string) {
  const paystack = getPaystack();
  const response = await paystack.transaction.verify(reference);
  return {
    status: response.data.status === 'success' ? 'success' : 'failed',
    data: response.data,
  };
}

async function verifyFlutterwavePayment(transactionReference: string) {
  const flw = getFlutterwave();
  const response = await flw.Transaction.verify({ tx_ref: transactionReference });
  return {
    status: response.data.status === 'successful' ? 'success' : 'failed',
    data: response.data,
  };
}


async function notifyAdminOfPayment(payment: any, user: any) {
  try {
    const admins = await User.find({ role: 'admin' });

    for (const admin of admins) {
      await sendEmail({
        to: admin.email,
        subject: 'New Payment Received - Ayonton Systems',
        template: 'admin-payment-notification',
        context: {
          adminName: admin.name,
          clientName: user.name,
          amount: formatCurrencyAmount(payment.amount, payment.currency),
          paymentMethod: payment.paymentMethod,
          packageInfo: payment.metadata?.breakdown?.packageName || 'Service Package',
          company: 'Ayonton Systems',
        },
      });
    }
  } catch (error) {
    logger.error('Admin notification error:', error);
  }
}