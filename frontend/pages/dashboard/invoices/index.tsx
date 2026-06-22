'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import Link from 'next/link';
import DashboardLayout from '../Layout';
import {
  FileText,
  DollarSign,
  Download,
  Printer,
  Share2,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  User,
  Building,
  ChevronRight
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../../utils/helpers/format';

interface Invoice {
  id: string;
  number: string;
  client: {
    name: string;
    company?: string;
    email: string;
  };
  project: string;
  amount: number;
  tax: number;
  total: number;
  issuedDate: Date;
  dueDate: Date;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  items: Array<{
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }>;
  notes?: string;
  paymentMethod?: string;
  paidDate?: Date;
  downloadUrl: string;
}

export default function InvoicesPage() {
  const router = useRouter();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);

  // Mock data - Replace with API call
  useEffect(() => {
    setInvoices([
      {
        id: '1',
        number: 'INV-2024-001',
        client: {
          name: 'John Smith',
          company: 'TechCorp Inc.',
          email: 'john@techcorp.com'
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
        ],
        notes: 'Initial payment for project kickoff',
        paymentMethod: 'Credit Card',
        paidDate: new Date(2024, 3, 10),
        downloadUrl: '#'
      },
      {
        id: '2',
        number: 'INV-2024-002',
        client: {
          name: 'Sarah Johnson',
          company: 'FinancePro',
          email: 'sarah@financepro.com'
        },
        project: 'Mobile Banking App',
        amount: 12000,
        tax: 1200,
        total: 13200,
        issuedDate: new Date(2024, 4, 1),
        dueDate: new Date(2024, 4, 30),
        status: 'sent',
        items: [
          { description: 'Security Implementation', quantity: 60, unitPrice: 150, total: 9000 },
          { description: 'Mobile App Development', quantity: 30, unitPrice: 100, total: 3000 },
        ],
        notes: 'Milestone payment for phase 2',
        downloadUrl: '#'
      },
      {
        id: '3',
        number: 'INV-2024-003',
        client: {
          name: 'Mike Wilson',
          email: 'mike@startup.io'
        },
        project: 'AI Chatbot System',
        amount: 4500,
        tax: 450,
        total: 4950,
        issuedDate: new Date(2024, 4, 10),
        dueDate: new Date(2024, 4, 25),
        status: 'overdue',
        items: [
          { description: 'AI Model Training', quantity: 30, unitPrice: 100, total: 3000 },
          { description: 'Chatbot Integration', quantity: 15, unitPrice: 100, total: 1500 },
        ],
        downloadUrl: '#'
      },
      {
        id: '4',
        number: 'INV-2024-004',
        client: {
          name: 'Emma Davis',
          company: 'Retail Solutions',
          email: 'emma@retailsolutions.com'
        },
        project: 'Inventory Management System',
        amount: 8500,
        tax: 850,
        total: 9350,
        issuedDate: new Date(2024, 5, 1),
        dueDate: new Date(2024, 5, 31),
        status: 'draft',
        items: [
          { description: 'Database Design', quantity: 25, unitPrice: 200, total: 5000 },
          { description: 'Reporting Module', quantity: 35, unitPrice: 100, total: 3500 },
        ],
        downloadUrl: '#'
      },
      {
        id: '5',
        number: 'INV-2024-005',
        client: {
          name: 'Robert Chen',
          company: 'Healthcare Systems',
          email: 'robert@healthcare.com'
        },
        project: 'Patient Portal',
        amount: 15000,
        tax: 1500,
        total: 16500,
        issuedDate: new Date(2024, 4, 15),
        dueDate: new Date(2024, 5, 15),
        status: 'paid',
        items: [
          { description: 'Full-stack Development', quantity: 100, unitPrice: 150, total: 15000 },
        ],
        paymentMethod: 'Bank Transfer',
        paidDate: new Date(2024, 5, 10),
        downloadUrl: '#'
      },
      {
        id: '6',
        number: 'INV-2024-006',
        client: {
          name: 'Lisa Brown',
          email: 'lisa@consulting.com'
        },
        project: 'Consulting Services',
        amount: 3000,
        tax: 300,
        total: 3300,
        issuedDate: new Date(2024, 5, 5),
        dueDate: new Date(2024, 5, 20),
        status: 'cancelled',
        items: [
          { description: 'Technical Consulting', quantity: 20, unitPrice: 150, total: 3000 },
        ],
        notes: 'Project put on hold',
        downloadUrl: '#'
      }
    ]);
  }, []);

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.client.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.project.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'paid': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'sent': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'overdue': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'draft': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'cancelled': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'paid': return CheckCircle;
      case 'sent': return Clock;
      case 'overdue': return AlertCircle;
      case 'draft': return FileText;
      case 'cancelled': return AlertCircle;
      default: return FileText;
    }
  };

  const stats = {
    total: invoices.length,
    paid: invoices.filter(i => i.status === 'paid').length,
    pending: invoices.filter(i => i.status === 'sent').length,
    overdue: invoices.filter(i => i.status === 'overdue').length,
    totalAmount: invoices.reduce((sum, i) => sum + i.total, 0),
    paidAmount: invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.total, 0),
  };

  return (
    <>
      <Head>
        <title>Invoices | Dashboard</title>
        <meta name="description" content="Manage and track all invoices" />
      </Head>

      <DashboardLayout
        title="Invoices"
        subtitle="Create, manage, and track invoices"
        actions={
          <button
            onClick={() => router.push('/dashboard/invoices/new')}
            className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Invoice
          </button>
        }
      >
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-primary-500/10">
                <DollarSign className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {formatCurrency(stats.totalAmount, 'USD', 0)}
              </div>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Total Revenue</div>
            <div className="text-xs text-green-600 dark:text-green-400 mt-2">
              {formatCurrency(stats.paidAmount, 'USD', 0)} paid
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-green-500/10">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{stats.paid}</div>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Paid Invoices</div>
            <div className="text-xs text-green-600 dark:text-green-400 mt-2">All clear</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{stats.pending}</div>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Pending</div>
            <div className="text-xs text-blue-600 dark:text-blue-400 mt-2">Awaiting payment</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-red-500/10">
                <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{stats.overdue}</div>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Overdue</div>
            <div className="text-xs text-red-600 dark:text-red-400 mt-2">Requires attention</div>
          </motion.div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search invoices by number, client, or project..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="draft">Draft</option>
                <option value="sent">Sent</option>
                <option value="paid">Paid</option>
                <option value="overdue">Overdue</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <button className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                statusFilter === 'all' 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              All ({invoices.length})
            </button>
            <button
              onClick={() => setStatusFilter('paid')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                statusFilter === 'paid'
                  ? 'bg-green-500 text-white'
                  : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
              }`}
            >
              Paid ({stats.paid})
            </button>
            <button
              onClick={() => setStatusFilter('sent')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                statusFilter === 'sent'
                  ? 'bg-blue-500 text-white'
                  : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
              }`}
            >
              Pending ({stats.pending})
            </button>
            <button
              onClick={() => setStatusFilter('overdue')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                statusFilter === 'overdue'
                  ? 'bg-red-500 text-white'
                  : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
              }`}
            >
              Overdue ({stats.overdue})
            </button>
          </div>
        </div>

        {/* Invoices Table */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Invoice</th>
                  <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Client</th>
                  <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Project</th>
                  <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Amount</th>
                  <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Issued</th>
                  <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Due Date</th>
                  <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Status</th>
                  <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.map((invoice, index) => {
                  const StatusIcon = getStatusIcon(invoice.status);
                  
                  return (
                    <motion.tr
                      key={invoice.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                    >
                      <td className="p-6">
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">{invoice.number}</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">
                            {formatDate(invoice.issuedDate, { month: 'short', day: 'numeric', year: 'numeric' })}
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <div>
                          <div className="font-medium text-slate-900 dark:text-white">{invoice.client.name}</div>
                          {invoice.client.company && (
                            <div className="text-sm text-slate-600 dark:text-slate-400">{invoice.client.company}</div>
                          )}
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="font-medium text-slate-900 dark:text-white">{invoice.project}</div>
                      </td>
                      <td className="p-6">
                        <div className="font-bold text-slate-900 dark:text-white">
                          {formatCurrency(invoice.total, 'USD', 0)}
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="text-slate-600 dark:text-slate-400">
                          {formatDate(invoice.issuedDate, { month: 'short', day: 'numeric' })}
                        </div>
                      </td>
                      <td className="p-6">
                        <div className={`font-medium ${
                          new Date(invoice.dueDate) < new Date() && invoice.status !== 'paid'
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-slate-900 dark:text-white'
                        }`}>
                          {formatDate(invoice.dueDate, { month: 'short', day: 'numeric' })}
                        </div>
                      </td>
                      <td className="p-6">
                        <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm ${getStatusColor(invoice.status)}`}>
                          <StatusIcon className="w-4 h-4 mr-2" />
                          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        </span>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => router.push(`/dashboard/invoices/${invoice.id}`)}
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                            title="Download"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                            title="More"
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {filteredInvoices.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <FileText className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No invoices found</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              {searchTerm ? 'Try adjusting your search terms' : 'Create your first invoice to get started'}
            </p>
            <button
              onClick={() => router.push('/dashboard/invoices/new')}
              className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              <Plus className="w-4 h-4 inline mr-2" />
              Create Invoice
            </button>
          </div>
        )}

        {/* Summary */}
        {filteredInvoices.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl p-6 border border-primary-500/20">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Invoice Summary</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Total Amount:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(
                      filteredInvoices.reduce((sum, i) => sum + i.total, 0),
                      'USD',
                      0
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Paid Amount:</span>
                  <span className="font-bold text-green-600 dark:text-green-400">
                    {formatCurrency(
                      filteredInvoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.total, 0),
                      'USD',
                      0
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Outstanding:</span>
                  <span className="font-bold text-red-600 dark:text-red-400">
                    {formatCurrency(
                      filteredInvoices.filter(i => i.status !== 'paid').reduce((sum, i) => sum + i.total, 0),
                      'USD',
                      0
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h4>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  <Download className="w-4 h-4 mr-2" />
                  Export All
                </button>
                <button className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  <Printer className="w-4 h-4 mr-2" />
                  Print Selected
                </button>
                <button className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Reports
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Recent Clients</h4>
              <div className="space-y-3">
                {Array.from(new Set(filteredInvoices.map(i => i.client.name)))
                  .slice(0, 3)
                  .map((clientName, index) => {
                    const client = filteredInvoices.find(i => i.client.name === clientName)?.client;
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                            <span className="font-bold text-white text-sm">
                              {clientName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-medium text-slate-900 dark:text-white">{clientName}</div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">{client?.company || 'Individual'}</div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </>
  );
}