import { Request, Response } from 'express';
import crypto from 'crypto';
import Payment from '../models/Payment';
import Invoice from '../models/Invoice';
import User from '../models/User';
import { sendEmail } from '../utils/emailService';
import { logger } from '../utils/logger';
import { formatCurrencyAmount } from '../utils/currencyService';

export const paystackWebhook = async (req: Request, res: Response): Promise<void> => {
  try {
    // Verify Paystack webhook signature
    const hash = crypto.createHmac('sha512', process.env.PAYSTACK_SECRET_KEY!)
      .update(JSON.stringify(req.body))
      .digest('hex');
    
    if (hash !== req.headers['x-paystack-signature']) {
      logger.error('Invalid Paystack webhook signature');
      res.status(400).send('Invalid signature');
      return;
    }

    const event = req.body;
    if (event.event === 'charge.success') {
      const { data } = event;
      
      // Find payment by reference
      const payment = await Payment.findOne({
        providerReference: data.reference,
        provider: 'paystack'
      });

      if (!payment) {
        logger.error('Payment not found for reference:', data.reference);
        res.status(404).send('Payment not found');
        return;
      }

      if (payment.status === 'completed') {
        logger.info('Payment already processed:', payment._id);
        res.status(200).send('Payment already processed');
        return;
      }

      // Update payment status
      payment.status = 'completed';
      payment.completedAt = new Date();
      payment.providerResponse = data;
      await payment.save();

      // Create invoice if not exists
      let invoice = await Invoice.findOne({ payment: payment._id });
      if (!invoice) {
        invoice = await Invoice.create({
          payment: payment._id,
          user: payment.user,
          invoiceNumber: `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          amount: payment.amount,
          currency: payment.currency,
          status: 'paid',
          dueDate: new Date(),
          items: [
            {
              description: payment.metadata?.breakdown?.packageName || 'Development Service',
              quantity: 1,
              unitPrice: payment.amount,
              total: payment.amount,
            },
          ],
        });

        // Link invoice to payment
        payment.invoice = invoice._id;
        await payment.save();
      }

      // Send confirmation emails
      await sendPaymentConfirmation(payment);
      
      logger.info('✅ Paystack webhook processed successfully for payment:', payment._id);
    }

    res.sendStatus(200);
  } catch (error: any) {
    logger.error('Paystack webhook error:', error);
    res.status(500).send('Webhook processing failed');
  }
};

export const flutterwaveWebhook = async (req: Request, res: Response): Promise<void> => {
  try {
    const event = req.body;

    if (event.event === 'charge.completed') {
      const reference = event.data.tx_ref;

      // Find payment by reference
      const payment = await Payment.findOne({
        providerReference: reference,
        provider: 'flutterwave'
      });

      if (!payment) {
        logger.error('Payment not found for reference:', reference);
        res.status(404).send('Payment not found');
        return;
      }

      if (payment.status === 'completed') {
        logger.info('Payment already processed:', payment._id);
        res.status(200).send('Payment already processed');
        return;
      }

      // Verify charge status
      if (event.data.status !== 'successful') {
        logger.warn('Payment not successful:', reference);
        payment.status = 'failed';
        await payment.save();
        res.status(200).send('Payment not successful');
        return;
      }

      // Update payment status
      payment.status = 'completed';
      payment.completedAt = new Date();
      payment.providerResponse = event.data;
      await payment.save();

      // Create invoice if not exists
      let invoice = await Invoice.findOne({ payment: payment._id });
      if (!invoice) {
        invoice = await Invoice.create({
          payment: payment._id,
          user: payment.user,
          invoiceNumber: `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          amount: payment.amount,
          currency: payment.currency,
          status: 'paid',
          dueDate: new Date(),
          items: [
            {
              description: payment.metadata?.breakdown?.packageName || 'Development Service',
              quantity: 1,
              unitPrice: payment.amount,
              total: payment.amount,
            },
          ],
        });

        // Link invoice to payment
        payment.invoice = invoice._id;
        await payment.save();
      }

      // Send confirmation emails
      await sendPaymentConfirmation(payment);

      logger.info('✅ Flutterwave webhook processed successfully for payment:', payment._id);
    }

    res.sendStatus(200);
  } catch (error: any) {
    logger.error('Flutterwave webhook error:', error);
    res.status(500).send('Webhook processing failed');
  }
};

// Helper function to send payment confirmation emails
async function sendPaymentConfirmation(payment: any): Promise<void> {
  try {
    const user = await User.findById(payment.user);
    
    if (user) {
      const formattedAmount = formatCurrencyAmount(payment.amount, payment.currency);
      const packageName = payment.metadata?.breakdown?.packageName || 'Development Service';

      // Send to client
      await sendEmail({
        to: user.email,
        subject: 'Payment Confirmed - Ayonton Systems',
        template: 'payment-confirmation',
        context: {
          name: user.name,
          amount: formattedAmount,
          packageName,
          invoiceNumber: payment.invoice?.invoiceNumber || 'INV-PENDING',
          company: 'Ayonton Systems',
        },
      });

      // Notify admins
      const admins = await User.find({ role: 'admin' });
      
      for (const admin of admins) {
        await sendEmail({
          to: admin.email,
          subject: 'New Payment Received - Ayonton Systems',
          template: 'admin-payment-notification',
          context: {
            adminName: admin.name,
            clientName: user.name,
            amount: formattedAmount,
            packageInfo: packageName,
            paymentMethod: payment.paymentMethod,
            company: 'Ayonton Systems',
          },
        });
      }
    }
  } catch (error) {
    logger.error('Error sending payment confirmation emails:', error);
  }
}