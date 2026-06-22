'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  CreditCard, 
  Smartphone, 
  Building, 
  Globe, 
  Shield,
  Check,
  Zap
} from 'lucide-react';

const PaymentSection = () => {
  const router = useRouter();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedPlan, setSelectedPlan] = useState('basic');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: CreditCard,
      description: 'Pay securely with your card',
      supported: ['Visa', 'MasterCard', 'Verve'],
    },
    {
      id: 'mobile',
      name: 'Mobile Money',
      icon: Smartphone,
      description: 'M-Pesa, Airtel Money, and more',
      supported: ['M-Pesa', 'Airtel Money', 'T-Kash'],
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: Building,
      description: 'Direct bank transfers',
      supported: ['Local Banks', 'International'],
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: Globe,
      description: 'Global payments',
      supported: ['PayPal Balance', 'Cards'],
    },
  ];

  const plans = [
    {
      id: 'basic',
      name: 'Starter Plan',
      price: 499,
      currency: 'USD',
      features: [
        'Basic Website Development',
        '5 Pages',
        'Contact Form',
        'Basic SEO',
        '1 Month Support',
      ],
      popular: false,
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 1299,
      currency: 'USD',
      features: [
        'Full-Stack Web Application',
        'Admin Dashboard',
        'Database Integration',
        'API Development',
        '3 Months Support',
        'Basic Security',
      ],
      popular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 2999,
      currency: 'USD',
      features: [
        'Custom Enterprise System',
        'AI Integration',
        'Mobile App',
        'Advanced Security',
        '1 Year Support',
        'Priority Development',
        '24/7 Monitoring',
      ],
      popular: false,
    },
  ];

  const handlePayment = () => {
    const isAuthenticated = typeof window !== 'undefined' && !!localStorage.getItem('token');
    if (!isAuthenticated) {
      router.push('/auth/login?redirect=/pricing');
      return;
    }

    // In real app: call backend API with selectedPlan
    console.log('Processing payment...', { selectedPlan, paymentMethod });
  };

  return (
    <section id="pricing" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Flexible <span className="bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">Pricing</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Choose the perfect plan for your project. All plans include dedicated support and quality assurance.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Pricing Plans */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Select Your Plan</h3>
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-slate-800 rounded-2xl p-6 border-2 transition-all duration-300 cursor-pointer ${
                  selectedPlan === plan.id
                    ? 'border-accent-500 shadow-2xl shadow-accent-500/20'
                    : 'border-slate-700 hover:border-slate-600'
                } ${plan.popular ? 'relative' : ''}`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-white">{plan.name}</h4>
                    <div className="flex items-baseline mt-2">
                      <span className="text-3xl font-bold text-white">${plan.price}</span>
                      <span className="text-slate-400 ml-2">one-time</span>
                    </div>
                  </div>
                  {selectedPlan === plan.id && (
                    <div className="w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-slate-300">
                      <Check className="w-5 h-5 text-accent-400 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>

          {/* Payment Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-slate-800 rounded-2xl p-8 border border-slate-700"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Complete Your Payment</h3>
            
            {/* Selected Plan Summary */}
            <div className="bg-slate-700/50 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-white">
                    {plans.find(p => p.id === selectedPlan)?.name}
                  </h4>
                  <p className="text-slate-300 text-sm">
                    One-time payment
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-white">
                    ${plans.find(p => p.id === selectedPlan)?.price}
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mb-6">
              <h4 className="font-semibold text-white mb-4">Choose Payment Method</h4>
              <div className="grid grid-cols-2 gap-4">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                      paymentMethod === method.id
                        ? 'border-accent-500 bg-accent-500/10'
                        : 'border-slate-600 hover:border-slate-500'
                    }`}
                    onClick={() => setPaymentMethod(method.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        paymentMethod === method.id ? 'bg-accent-500' : 'bg-slate-700'
                      }`}>
                        <method.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm">{method.name}</p>
                        <p className="text-slate-400 text-xs">{method.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Form */}
            <div className="space-y-4">
              {paymentMethod === 'card' && (
                <>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-accent-500 transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-accent-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-accent-500 transition-colors"
                      />
                    </div>
                  </div>
                </>
              )}

              {paymentMethod === 'mobile' && (
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+254 7XX XXX XXX"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-accent-500 transition-colors"
                  />
                </div>
              )}

              {/* Security Features */}
              <div className="flex items-center space-x-2 text-slate-400 text-sm">
                <Shield className="w-4 h-4" />
                <span>Your payment is secure and encrypted</span>
              </div>

              {/* Pay Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePayment}
                className="w-full bg-gradient-to-r from-accent-500 to-accent-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:shadow-2xl hover:shadow-accent-500/25 transition-all duration-300"
              >
                <Zap className="w-5 h-5" />
                <span>Pay Securely</span>
              </motion.button>

              {/* Supported Methods */}
              <div className="text-center">
                <p className="text-slate-400 text-sm">
                  Supported by Paystack, Flutterwave, PayPal, and major banks
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PaymentSection;