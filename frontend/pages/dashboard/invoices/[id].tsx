'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  ArrowLeft,
  Download,
  Printer,
  Share2,
  Mail,
  FileText,
  DollarSign,
  Calendar,
  User,
  Building,
  CheckCircle,
  Clock,
  AlertCircle,
  Edit,
  MoreHorizontal,
  Copy,
  QrCode,
  CreditCard,
  Smartphone,
  Globe
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../../utils/helpers/format';

interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface Invoice {
  id: string;
  number: string;
  client: {
    name: string;
    company?: string;
    email: string;
    phone?: string;
    address?: string;
  };
  project: string;
  amount: number;
  tax: number;
  total: number;
  issuedDate: Date;
  dueDate: Date;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  items: InvoiceItem[];
  notes?: string;
  paymentMethod?: string;
  paidDate?: Date;
  downloadUrl: string;
}

export default function InvoiceDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Mock data - Replace with API call
  useEffect(() => {
    if (id) {
      // Simulate API call
      setTimeout(() => {
        setInvoice({
          id: id as string,
          number: 'INV-2024-001',
          client: {
            name: 'John Smith',
            company: 'TechCorp Inc.',
            email: 'john@techcorp.com',
            phone: '+1 (555) 123-4567',
            address: '123 Business St, Suite 100\nNew York, NY 10001'
          },
          project: 'E-commerce Platform',
          amount: 7500,
          tax: 750,
          total: 8250,
          issuedDate: new Date(2024, 3, 1),
          dueDate: new Date(2024, 3, 15),
          status: 'paid',
          items: [
            { description: 'Frontend Development', quantity: 40, unitPrice: 100, total: 4000 },
            { description: 'Backend API Development', quantity: 35, unitPrice: 100, total: 3500 },
            { description: 'Project Management', quantity: 5, unitPrice: 150, total: 750 },
          ],
          notes: 'Initial payment for project kickoff. Please review the attached project scope document for details.',
          paymentMethod: 'Credit Card',
          paidDate: new Date(2024, 3, 10),
          downloadUrl: '#'
        });
        setLoading(false);
      }, 500);
    }
  }, [id]);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'paid': return 'bg-green-500 text-white';
      case 'sent': return 'bg-blue-500 text-white';
      case 'overdue': return 'bg-red-500 text-white';
      case 'draft': return 'bg-yellow-500 text-white';
      case 'cancelled': return 'bg-gray-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'paid': return CheckCircle;
      case 'sent': return Clock;
      case 'overdue': return AlertCircle;
      default: return FileText;
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleSendEmail = () => {
    // Implement email sending logic
    alert('Invoice sent to client via email');
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined' && typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      alert('Invoice link copied to clipboard');
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Invoice Details" subtitle="Loading invoice information...">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading invoice details...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!invoice) {
    return (
      <DashboardLayout title="Invoice Not Found" subtitle="The requested invoice could not be found">
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Invoice Not Found</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            The invoice you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => router.push('/dashboard/invoices')}
            className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            <ArrowLeft className="w-4 h-4 inline mr-2" />
            Back to Invoices
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const StatusIcon = getStatusIcon(invoice.status);
  const isOverdue = new Date(invoice.dueDate) < new Date() && invoice.status !== 'paid';

  return (
    <>
      <Head>
        <title>{invoice.number} | Invoice Details</title>
        <meta name="description" content={`Invoice ${invoice.number} details`} />
      </Head>

      <DashboardLayout
        title={`Invoice ${invoice.number}`}
        subtitle={`Issued to ${invoice.client.name} for ${invoice.project}`}
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => router.push('/dashboard/invoices')}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print
            </button>
            {invoice.status !== 'paid' && invoice.status !== 'cancelled' && (
              <button
                onClick={() => setShowPaymentModal(true)}
                className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Pay Now
              </button>
            )}
          </div>
        }
      >
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Invoice Details */}
          <div className="lg:col-span-2">
            {/* Invoice Header */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
                <div>
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-xl bg-primary-500/10 mr-4">
                      <FileText className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{invoice.number}</h2>
                      <p className="text-slate-600 dark:text-slate-400">Professional Invoice</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 md:mt-0 text-right">
                  <span className={`inline-flex items-center px-4 py-2 rounded-full font-semibold ${getStatusColor(invoice.status)}`}>
                    <StatusIcon className="w-4 h-4 mr-2" />
                    {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                  </span>
                  {isOverdue && (
                    <div className="text-red-600 dark:text-red-400 text-sm mt-2">
                      Overdue by {Math.floor((new Date().getTime() - new Date(invoice.dueDate).getTime()) / (1000 * 60 * 60 * 24))} days
                    </div>
                  )}
                </div>
              </div>

              {/* Company & Client Info */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4">From:</h3>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                    <div className="font-bold text-lg text-slate-900 dark:text-white mb-2">Ayonton Systems</div>
                    <div className="text-slate-600 dark:text-slate-400 space-y-1">
                      <div>123 Development Ave</div>
                      <div>San Francisco, CA 94107</div>
                      <div>United States</div>
                      <div>contact@ayonton.com</div>
                      <div>+1 (555) 987-6543</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Bill To:</h3>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                    <div className="font-bold text-lg text-slate-900 dark:text-white mb-2">{invoice.client.name}</div>
                    {invoice.client.company && (
                      <div className="text-slate-600 dark:text-slate-400 mb-2">{invoice.client.company}</div>
                    )}
                    <div className="text-slate-600 dark:text-slate-400 space-y-1">
                      <div>{invoice.client.email}</div>
                      {invoice.client.phone && <div>{invoice.client.phone}</div>}
                      {invoice.client.address && (
                        <div className="whitespace-pre-line">{invoice.client.address}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Invoice Dates */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <Calendar className="w-5 h-5 text-slate-400 mx-auto mb-2" />
                  <div className="text-sm text-slate-600 dark:text-slate-400">Issued Date</div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {formatDate(invoice.issuedDate, { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <Calendar className="w-5 h-5 text-slate-400 mx-auto mb-2" />
                  <div className="text-sm text-slate-600 dark:text-slate-400">Due Date</div>
                  <div className={`font-semibold ${isOverdue ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-white'}`}>
                    {formatDate(invoice.dueDate, { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <DollarSign className="w-5 h-5 text-slate-400 mx-auto mb-2" />
                  <div className="text-sm text-slate-600 dark:text-slate-400">Total Amount</div>
                  <div className="font-bold text-2xl text-slate-900 dark:text-white">
                    {formatCurrency(invoice.total, 'USD', 0)}
                  </div>
                </div>
              </div>

              {/* Invoice Items Table */}
              <div className="mb-8">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Invoice Items</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        <th className="text-left p-4 font-semibold text-slate-900 dark:text-white">Description</th>
                        <th className="text-left p-4 font-semibold text-slate-900 dark:text-white">Quantity</th>
                        <th className="text-left p-4 font-semibold text-slate-900 dark:text-white">Unit Price</th>
                        <th className="text-left p-4 font-semibold text-slate-900 dark:text-white">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoice.items.map((item, index) => (
                        <tr key={index} className="border-b border-slate-200 dark:border-slate-700">
                          <td className="p-4">
                            <div className="font-medium text-slate-900 dark:text-white">{item.description}</div>
                          </td>
                          <td className="p-4">
                            <div className="text-slate-900 dark:text-white">{item.quantity}</div>
                          </td>
                          <td className="p-4">
                            <div className="text-slate-900 dark:text-white">{formatCurrency(item.unitPrice, 'USD', 0)}</div>
                          </td>
                          <td className="p-4">
                            <div className="font-medium text-slate-900 dark:text-white">{formatCurrency(item.total, 'USD', 0)}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-slate-50 dark:bg-slate-700/30 rounded-lg p-6">
                <div className="flex justify-between mb-4">
                  <span className="text-slate-600 dark:text-slate-400">Subtotal:</span>
                  <span className="font-medium text-slate-900 dark:text-white">{formatCurrency(invoice.amount, 'USD', 0)}</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span className="text-slate-600 dark:text-slate-400">Tax (10%):</span>
                  <span className="font-medium text-slate-900 dark:text-white">{formatCurrency(invoice.tax, 'USD', 0)}</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-lg font-semibold text-slate-900 dark:text-white">Total:</span>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">{formatCurrency(invoice.total, 'USD', 0)}</span>
                </div>
              </div>

              {/* Notes */}
              {invoice.notes && (
                <div className="mt-8">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Notes</h3>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                    <p className="text-slate-600 dark:text-slate-400">{invoice.notes}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Payment History */}
            {invoice.status === 'paid' && invoice.paidDate && (
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Payment Details</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700">
                    <div className="flex items-center mb-3">
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mr-3" />
                      <div className="font-semibold text-slate-900 dark:text-white">Payment Received</div>
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      Paid on {formatDate(invoice.paidDate, { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                      Method: {invoice.paymentMethod}
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                    <div className="font-semibold text-slate-900 dark:text-white mb-2">Transaction ID</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 font-mono">TX-{invoice.id.toUpperCase()}-PAYMENT</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Actions & Info */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={handlePrint}
                  className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <Printer className="w-5 h-5 mr-2" />
                  Print Invoice
                </button>
                <button
                  onClick={handleSendEmail}
                  className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Send to Client
                </button>
                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <Copy className="w-5 h-5 mr-2" />
                  Copy Link
                </button>
                <button
                  onClick={() => router.push(`/dashboard/invoices/${invoice.id}/edit`)}
                  className="w-full flex items-center justify-center px-4 py-3 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-500/20 transition-colors"
                >
                  <Edit className="w-5 h-5 mr-2" />
                  Edit Invoice
                </button>
              </div>
            </div>

            {/* Project Info */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Project Information</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Project</div>
                  <div className="font-medium text-slate-900 dark:text-white">{invoice.project}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Client</div>
                  <div className="font-medium text-slate-900 dark:text-white">{invoice.client.name}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">{invoice.client.email}</div>
                </div>
                <button
                  onClick={() => router.push(`/dashboard/projects/1`)}
                  className="w-full text-center py-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                >
                  View Project Details →
                </button>
              </div>
            </div>

            {/* Payment Methods */}
            {invoice.status !== 'paid' && invoice.status !== 'cancelled' && (
              <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl border border-primary-500/20 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Payment Methods</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary-500 transition-colors">
                    <div className="flex items-center">
                      <CreditCard className="w-5 h-5 text-slate-400 mr-3" />
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">Credit Card</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">Pay with Visa, MasterCard</div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">
                      {formatCurrency(invoice.total, 'USD', 0)}
                    </div>
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary-500 transition-colors">
                    <div className="flex items-center">
                      <Smartphone className="w-5 h-5 text-slate-400 mr-3" />
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">Mobile Money</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">M-Pesa, Airtel Money</div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">
                      {formatCurrency(invoice.total, 'USD', 0)}
                    </div>
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary-500 transition-colors">
                    <div className="flex items-center">
                      <Globe className="w-5 h-5 text-slate-400 mr-3" />
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">PayPal</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">Global payments</div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">
                      {formatCurrency(invoice.total, 'USD', 0)}
                    </div>
                  </button>
                </div>
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full mt-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Proceed to Payment
                </button>
              </div>
            )}

            {/* Invoice QR Code */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Quick Pay</h3>
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-slate-400" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Scan to view invoice on mobile or make payment
                </p>
                <div className="text-xs text-slate-500 dark:text-slate-500">
                  Invoice ID: {invoice.id}
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}