'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Filter,
  Download,
  Search,
  Eye,
  Edit,
  MoreHorizontal,
  Calendar,
  User,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  CreditCard,
  Smartphone,
  Building,
  Globe,
  ChevronRight,
  Plus,
  RefreshCw
} from 'lucide-react';
import Sidebar from '../../../../components/Dashboard/Sidebar';
import Topbar from '../../../../components/Dashboard/Topbar';
import StatsCard from '../../../../components/StatsCard';
import { formatCurrency, formatDate } from '../../../../utils/helpers/format';
import { paymentService } from '../../../../utils/api/payments';

interface Payment {
  _id: string;
  invoiceId: string;
  projectId: string;
  projectName: string;
  client: {
    userId: string;
    name: string;
    email: string;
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
    fee?: number;
    tax?: number;
  };
}

export default function AdminPaymentsPage() {
  const router = useRouter();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    pendingPayments: 0,
    completedPayments: 0,
    averagePayment: 0
  });
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPayments, setSelectedPayments] = useState<string[]>([]);
  const [filterDate, setFilterDate] = useState<string>('all');

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/payments');
      if (!response.ok) {
        throw new Error('Failed to fetch payments');
      }
      const data = await response.json();
      const fetchedPayments = Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []);
      
      setPayments(fetchedPayments);

      // Calculate stats
      const totalRevenue = fetchedPayments
        .filter(p => p.status === 'completed')
        .reduce((sum, p) => sum + p.amount, 0);
      const pendingPayments = fetchedPayments.filter(p => p.status === 'pending').length;
      const completedPayments = fetchedPayments.filter(p => p.status === 'completed').length;
      const averagePayment = completedPayments > 0 ? totalRevenue / completedPayments : 0;

      setStats({
        totalRevenue,
        pendingPayments,
        completedPayments,
        averagePayment
      });
    } catch (error) {
      console.error('Error loading payments:', error);
    } finally {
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

  const filteredPayments = payments.filter(payment => {
    if (selectedStatus !== 'all' && payment.status !== selectedStatus) return false;
    if (searchQuery && !payment.invoiceId.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !payment.client.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !payment.projectName.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  const handleSelectAll = () => {
    if (selectedPayments.length === filteredPayments.length) {
      setSelectedPayments([]);
    } else {
      setSelectedPayments(filteredPayments.map(p => p._id));
    }
  };

  const handleSelectPayment = (id: string) => {
    setSelectedPayments(prev =>
      prev.includes(id)
        ? prev.filter(p => p !== id)
        : [...prev, id]
    );
  };

  const handleExport = () => {
    // TODO: Implement export functionality
    console.log('Exporting payments:', selectedPayments);
  };

  const handleRefresh = () => {
    loadPayments();
  };

  const handleCreateInvoice = () => {
    router.push('/dashboard/admin/invoices/create');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="admin" />
      <Topbar 
        title="Payment Management"
        subtitle="View and manage all payment transactions"
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={handleRefresh}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Refresh"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <button
              onClick={handleCreateInvoice}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Invoice
            </button>
          </div>
        }
      />

      <main className="lg:ml-64 pt-20 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Revenue"
              value={formatCurrency(stats.totalRevenue, 'USD', 0)}
              icon={DollarSign}
              iconColor="text-green-600 dark:text-green-400"
              iconBg="bg-green-500/10"
              change={{ value: 12.5, type: 'increase' }}
              loading={loading}
            />
            <StatsCard
              title="Pending Payments"
              value={stats.pendingPayments}
              icon={AlertCircle}
              iconColor="text-yellow-600 dark:text-yellow-400"
              iconBg="bg-yellow-500/10"
              loading={loading}
            />
            <StatsCard
              title="Completed Payments"
              value={stats.completedPayments}
              icon={CheckCircle}
              iconColor="text-green-600 dark:text-green-400"
              iconBg="bg-green-500/10"
              loading={loading}
            />
            <StatsCard
              title="Average Payment"
              value={formatCurrency(stats.averagePayment, 'USD', 0)}
              icon={TrendingUp}
              iconColor="text-blue-600 dark:text-blue-400"
              iconBg="bg-blue-500/10"
              loading={loading}
            />
          </div>

          {/* Filters */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="relative flex-1 md:flex-none">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search payments..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full md:w-64"
                  />
                </div>

                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                  <option value="refunded">Refunded</option>
                </select>

                <select
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                </select>
              </div>

              <div className="flex items-center space-x-3">
                {selectedPayments.length > 0 && (
                  <button
                    onClick={handleExport}
                    className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export ({selectedPayments.length})
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Payments Table */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="text-left p-6">
                      <input
                        type="checkbox"
                        checked={selectedPayments.length === filteredPayments.length && filteredPayments.length > 0}
                        onChange={handleSelectAll}
                        className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500"
                      />
                    </th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Invoice</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Client</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Project</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Amount</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Method</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Status</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Date</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <tr key={i} className="border-b border-slate-200 dark:border-slate-700">
                        {Array.from({ length: 9 }).map((_, j) => (
                          <td key={j} className="p-6">
                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
                          </td>
                        ))}
                      </tr>
                    ))
                  ) : filteredPayments.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="p-12 text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                          <DollarSign className="w-8 h-8 text-slate-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                          No payments found
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400">
                          {searchQuery ? 'Try a different search' : 'No payments have been made yet'}
                        </p>
                      </td>
                    </tr>
                  ) : (
                    filteredPayments.map((payment, index) => {
                      const MethodIcon = getPaymentMethodIcon(payment.paymentMethod);
                      return (
                        <motion.tr
                          key={payment._id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                        >
                          <td className="p-6">
                            <input
                              type="checkbox"
                              checked={selectedPayments.includes(payment._id)}
                              onChange={() => handleSelectPayment(payment._id)}
                              className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500"
                            />
                          </td>
                          <td className="p-6">
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {payment.invoiceId}
                            </div>
                            {payment.transactionId && (
                              <div className="text-sm text-slate-600 dark:text-slate-400">
                                TXN: {payment.transactionId}
                              </div>
                            )}
                          </td>
                          <td className="p-6">
                            <div className="flex items-center">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                                <span className="font-bold text-white text-sm">
                                  {payment.client.name.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <div className="font-medium text-slate-900 dark:text-white">
                                  {payment.client.name}
                                </div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                  {payment.client.email}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="p-6">
                            <div className="font-medium text-slate-900 dark:text-white">
                              {payment.projectName}
                            </div>
                          </td>
                          <td className="p-6">
                            <div className="font-bold text-slate-900 dark:text-white">
                              {formatCurrency(payment.amount, payment.currency, 0)}
                            </div>
                            {payment.metadata?.fee && (
                              <div className="text-sm text-slate-600 dark:text-slate-400">
                                Fee: {formatCurrency(payment.metadata.fee, payment.currency, 0)}
                              </div>
                            )}
                          </td>
                          <td className="p-6">
                            <div className="flex items-center">
                              <MethodIcon className="w-4 h-4 mr-2 text-slate-400" />
                              <span className="capitalize">{payment.paymentMethod}</span>
                            </div>
                          </td>
                          <td className="p-6">
                            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm ${getStatusColor(payment.status)}`}>
                              {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                            </span>
                          </td>
                          <td className="p-6">
                            <div className="text-slate-600 dark:text-slate-400">
                              {formatDate(payment.createdAt, { month: 'short', day: 'numeric' })}
                            </div>
                            {payment.dueDate && (
                              <div className={`text-sm ${new Date(payment.dueDate) < new Date() && payment.status === 'pending' ? 'text-red-600 dark:text-red-400' : ''}`}>
                                Due: {formatDate(payment.dueDate, { month: 'short', day: 'numeric' })}
                              </div>
                            )}
                          </td>
                          <td className="p-6">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => router.push(`/dashboard/admin/payments/${payment._id}`)}
                                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                title="View Details"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => router.push(`/dashboard/admin/invoices/${payment.invoiceId}`)}
                                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                title="View Invoice"
                              >
                                <DollarSign className="w-4 h-4" />
                              </button>
                              {payment.status === 'pending' && (
                                <button
                                  onClick={() => {/* TODO: Mark as paid */}}
                                  className="p-2 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors"
                                  title="Mark as Paid"
                                >
                                  <CheckCircle className="w-4 h-4 text-green-500" />
                                </button>
                              )}
                              {payment.status === 'completed' && (
                                <button
                                  onClick={() => {/* TODO: Refund */}}
                                  className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                                  title="Refund"
                                >
                                  <RefreshCw className="w-4 h-4 text-red-500" />
                                </button>
                              )}
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6">
            <div className="text-sm text-slate-600 dark:text-slate-400">
              Showing {filteredPayments.length} of {payments.length} payments
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                Previous
              </button>
              <span className="px-3 py-1">1</span>
              <button className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                Next
              </button>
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