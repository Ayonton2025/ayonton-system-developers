import Paystack from 'paystack';
import Flutterwave from 'flutterwave-node-v3';

export const getPaystack = () => {
  if (!process.env.PAYSTACK_SECRET_KEY) {
    throw new Error('PAYSTACK_SECRET_KEY not set');
  }
  return Paystack(process.env.PAYSTACK_SECRET_KEY);
};

export const getFlutterwave = () => {
  if (
    !process.env.FLUTTERWAVE_PUBLIC_KEY ||
    !process.env.FLUTTERWAVE_SECRET_KEY
  ) {
    throw new Error('Flutterwave keys not set');
  }

  return new Flutterwave(
    process.env.FLUTTERWAVE_PUBLIC_KEY,
    process.env.FLUTTERWAVE_SECRET_KEY
  );
};