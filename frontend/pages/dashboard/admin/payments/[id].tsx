'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  DollarSign,
  Calendar,
  User,
  CreditCard,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
  FileText,
  Download,
  Printer,
  Mail,
  Share2,
  Edit,
  Trash2,
  RefreshCw,
  MoreHorizontal,
  Building,
  Smartphone,
  Globe,
  ChevronRight
} from 'lucide-react';
import Sidebar from '../../../../components/Dashboard/Sidebar';
import Topbar from '../../../../components/Dashboard/Topbar';
import { formatCurrency, formatDate } from '../../../../utils/helpers/format';

interface Payment {
  _id: string;
  invoiceId: string;
  projectId: string;
  projectName: string;
  client: {
    userId: string;
    name: string;
    email: string;
    phone?: string;
    company?: string;
  };
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
  paymentMethod: 'card' | 'mobile' | 'bank' | 'paypal' | 'cash';
  transactionId?: string;
  processedAt?: Date;
  dueDate?: Date;
  createdAt: Date;
  metadata?: {
    provider?: string;
    providerId?: string;
    fee?: number;
    tax?: number;
    netAmount?: number;
    cardLast4?: string;
    bankName?: string;
    mobileProvider?: string;
  };
  notes?: string;
}

export default function PaymentDetailPage() {
  const router = useRouter();
  const params = useParams();
  const paymentId = typeof params?.id === 'string' ? params.id : null;


  const [payment, setPayment] = useState<Payment | null>(null);
  const [loading, setLoading] = useState(true);
  const [processingAction, setProcessingAction] = useState(false);

  useEffect(() => {
    if (!paymentId) return;
    loadPayment();
  }, [paymentId]);

  const loadPayment = async () => {
    if (!paymentId) return;
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      // const data = await paymentService.getPaymentById(paymentId);
      
      // Simulated data
      setTimeout(() => {
        setPayment({
          _id: paymentId!,
          invoiceId: 'INV-2023-001',
          projectId: 'proj1',
          projectName: 'E-commerce Platform',
          client: {
            userId: 'client1',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1 (555) 123-4567',
            company: 'Tech Solutions Inc.'
          },
          amount: 5000,
          currency: 'USD',
          status: 'completed',
          paymentMethod: 'card',
          transactionId: 'TXN123456789',
          processedAt: new Date('2023-10-15T14:30:00'),
          dueDate: new Date('2023-10-10'),
          createdAt: new Date('2023-10-01T10:00:00'),
          metadata: {
            provider: 'Stripe',
            providerId: 'ch_1J8z7t2eZvKYlo2C',
            fee: 150,
            tax: 500,
            netAmount: 4350,
            cardLast4: '4242'
          },
          notes: 'Payment for milestone #3 completion. All features delivered and tested.'
        });
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading payment:', error);
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'processing': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'refunded': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'processing': return Clock;
      case 'pending': return AlertCircle;
      case 'failed': return XCircle;
      case 'refunded': return RefreshCw;
      default: return AlertCircle;
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'card': return CreditCard;
      case 'mobile': return Smartphone;
      case 'bank': return Building;
      case 'paypal': return Globe;
      case 'cash': return DollarSign;
      default: return CreditCard;
    }
  };

  const handleMarkAsPaid = async () => {
    try {
      setProcessingAction(true);
      // TODO: Implement mark as paid API call
      console.log('Marking payment as paid:', paymentId);
      await new Promise(resolve => setTimeout(resolve, 1000));
      loadPayment(); // Reload payment data
    } catch (error) {
      console.error('Error marking payment as paid:', error);
    } finally {
      setProcessingAction(false);
    }
  };

  const handleRefund = async () => {
    try {
      setProcessingAction(true);
      // TODO: Implement refund API call
      console.log('Processing refund for:', paymentId);
      await new Promise(resolve => setTimeout(resolve, 1000));
      loadPayment(); // Reload payment data
    } catch (error) {
      console.error('Error processing refund:', error);
    } finally {
      setProcessingAction(false);
    }
  };

  const handleDownloadInvoice = () => {
    // TODO: Implement download invoice
    console.log('Downloading invoice for payment:', paymentId);
  };

  const handleSendReceipt = () => {
    // TODO: Implement send receipt
    console.log('Sending receipt for payment:', paymentId);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Sidebar role="admin" />
        <Topbar title="Payment Details" subtitle="Loading..." />
        <main className="lg:ml-64 pt-20 p-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
              <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
              <div className="h-48 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!payment) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Sidebar role="admin" />
        <Topbar title="Payment Details" subtitle="Payment not found" />
        <main className="lg:ml-64 pt-20 p-6">
          <div className="max-w-4xl mx-auto text-center py-12">
            <AlertCircle className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Payment Not Found
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              The payment you're looking for doesn't exist or has been removed.
            </p>
            <button
              onClick={() => router.push('/dashboard/admin/payments')}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors mx-auto"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Payments
            </button>
          </div>
        </main>
      </div>
    );
  }

  const StatusIcon = getStatusIcon(payment.status);
  const MethodIcon = getPaymentMethodIcon(payment.paymentMethod);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="admin" />
      <Topbar 
        title="Payment Details"
        subtitle={`Invoice: ${payment.invoiceId}`}
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => router.push('/dashboard/admin/payments')}
              className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <button
              onClick={handleDownloadInvoice}
              className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </button>
          </div>
        }
      />

      <main className="lg:ml-64 pt-20 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Payment Header */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Payment #{payment.invoiceId}
                </h1>
                <div className="flex items-center space-x-4">
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm ${getStatusColor(payment.status)}`}>
                    <StatusIcon className="w-4 h-4 mr-2" />
                    {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">
                    Created {formatDate(payment.createdAt, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {formatCurrency(payment.amount, payment.currency, 0)}
                </div>
                {payment.metadata?.netAmount && (
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Net: {formatCurrency(payment.metadata.netAmount, payment.currency, 0)}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Payment Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Client & Project Info */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Client & Project Information
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium text-slate-700 dark:text-slate-300 mb-3">Client Details</h3>
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                        <span className="font-bold text-white">
                          {payment.client.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{payment.client.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{payment.client.email}</p>
                        {payment.client.phone && (
                          <p className="text-sm text-slate-600 dark:text-slate-400">{payment.client.phone}</p>
                        )}
                        {payment.client.company && (
                          <p className="text-sm text-slate-600 dark:text-slate-400">{payment.client.company}</p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-700 dark:text-slate-300 mb-3">Project Details</h3>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{payment.projectName}</p>
                      <button
                        onClick={() => router.push(`/dashboard/admin/projects/${payment.projectId}`)}
                        className="flex items-center text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mt-2"
                      >
                        View Project Details
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Payment Details
                </h2>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Payment Method
                      </label>
                      <div className="flex items-center">
                        <MethodIcon className="w-5 h-5 text-slate-400 mr-2" />
                        <span className="capitalize">{payment.paymentMethod}</span>
                        {payment.metadata?.cardLast4 && (
                          <span className="ml-2 text-slate-600 dark:text-slate-400">
                            •••• {payment.metadata.cardLast4}
                          </span>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Transaction ID
                      </label>
                      <p className="font-mono text-slate-900 dark:text-white">
                        {payment.transactionId || 'N/A'}
                      </p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Created Date
                      </label>
                      <p className="text-slate-900 dark:text-white">
                        {formatDate(payment.createdAt, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        {payment.processedAt ? 'Processed Date' : 'Due Date'}
                      </label>
                      <p className="text-slate-900 dark:text-white">
                        {formatDate(payment.processedAt, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {payment.notes && (
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Notes
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
                    {payment.notes}
                  </p>
                </div>
              )}
            </div>

            {/* Right Column - Actions & Summary */}
            <div className="space-y-6">
              {/* Actions Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Actions
                </h2>
                <div className="space-y-3">
                  {payment.status === 'pending' && (
                    <button
                      onClick={handleMarkAsPaid}
                      disabled={processingAction}
                      className="w-full flex items-center justify-center px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      {processingAction ? 'Processing...' : 'Mark as Paid'}
                    </button>
                  )}
                  {payment.status === 'completed' && (
                    <button
                      onClick={handleRefund}
                      disabled={processingAction}
                      className="w-full flex items-center justify-center px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      {processingAction ? 'Processing...' : 'Process Refund'}
                    </button>
                  )}
                  <button
                    onClick={handleSendReceipt}
                    className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Send Receipt
                  </button>
                  <button
                    onClick={handleDownloadInvoice}
                    className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Invoice
                  </button>
                  <button className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                    <Printer className="w-4 h-4 mr-2" />
                    Print
                  </button>
                </div>
              </div>

              {/* Summary Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Payment Summary
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Subtotal</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {formatCurrency(payment.amount, payment.currency, 0)}
                    </span>
                  </div>
                  {payment.metadata?.tax && (
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Tax</span>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {formatCurrency(payment.metadata.tax, payment.currency, 0)}
                      </span>
                    </div>
                  )}
                  {payment.metadata?.fee && (
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Processing Fee</span>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {formatCurrency(payment.metadata.fee, payment.currency, 0)}
                      </span>
                    </div>
                  )}
                  <div className="border-t border-slate-200 dark:border-slate-700 pt-3">
                    <div className="flex justify-between">
                      <span className="font-semibold text-slate-900 dark:text-white">Total Amount</span>
                      <span className="font-bold text-lg text-slate-900 dark:text-white">
                        {formatCurrency(payment.amount, payment.currency, 0)}
                      </span>
                    </div>
                    {payment.metadata?.netAmount && (
                      <div className="flex justify-between mt-1">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Net Amount</span>
                        <span className="text-sm font-medium text-slate-900 dark:text-white">
                          {formatCurrency(payment.metadata.netAmount, payment.currency, 0)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Provider Info */}
              {payment.metadata?.provider && (
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Payment Provider
                  </h2>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm text-slate-600 dark:text-slate-400">Provider</span>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {payment.metadata.provider}
                      </p>
                    </div>
                    {payment.metadata.providerId && (
                      <div>
                        <span className="text-sm text-slate-600 dark:text-slate-400">Provider ID</span>
                        <p className="font-mono text-sm text-slate-900 dark:text-white">
                          {payment.metadata.providerId}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export const getServerSideProps = async () => {
  return { props: {} };
};