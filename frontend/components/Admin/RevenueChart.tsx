'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  TrendingUp,
  DollarSign,
  Calendar,
  Filter,
  Download,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';
import { formatCurrency } from '../../utils/helpers/format';

interface RevenueData {
  date: string;
  revenue: number;
  projects: number;
  averageTicket: number;
}

interface RevenueByService {
  name: string;
  value: number;
  color: string;
  [key: string]: string | number;
}

interface RevenueChartProps {
  data: RevenueData[];
  serviceData: RevenueByService[];
  loading?: boolean;
  period?: 'day' | 'week' | 'month' | 'quarter' | 'year';
  onPeriodChange?: (period: string) => void;
}

export default function RevenueChart({
  data,
  serviceData,
  loading = false,
  period = 'month',
  onPeriodChange
}: RevenueChartProps) {
  const [chartType, setChartType] = useState<'line' | 'bar' | 'area'>('area');
  const [viewType, setViewType] = useState<'revenue' | 'services'>('revenue');

  const periods = [
    { id: 'day', label: 'Daily' },
    { id: 'week', label: 'Weekly' },
    { id: 'month', label: 'Monthly' },
    { id: 'quarter', label: 'Quarterly' },
    { id: 'year', label: 'Yearly' }
  ];

  const chartTypes = [
    { id: 'area', label: 'Area', icon: BarChart3 },
    { id: 'line', label: 'Line', icon: LineChartIcon },
    { id: 'bar', label: 'Bar', icon: BarChart3 }
  ];

  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
  const totalProjects = data.reduce((sum, item) => sum + item.projects, 0);
  const averageRevenue = totalRevenue / (data.length || 1);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
          <p className="font-semibold text-slate-900 dark:text-white mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between mb-1">
              <div className="flex items-center">
                <div
                  className="w-3 h-3 rounded-full mr-2"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {entry.dataKey}:
                </span>
              </div>
              <span className="font-semibold text-slate-900 dark:text-white ml-4">
                {entry.dataKey === 'revenue' || entry.dataKey === 'averageTicket'
                  ? formatCurrency(entry.value, 'USD', 0)
                  : entry.value}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <div className="h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-6"></div>
        <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <div className="flex items-center mb-2">
            <TrendingUp className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              Revenue Analytics
            </h3>
          </div>
          <p className="text-slate-600 dark:text-slate-400">
            Track your revenue and project metrics over time
          </p>
        </div>

        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
            {chartTypes.map(type => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setChartType(type.id as any)}
                  className={`p-2 rounded-md transition-colors ${
                    chartType === type.id
                      ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title={type.label}
                >
                  <Icon className="w-4 h-4" />
                </button>
              );
            })}
          </div>

          <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
            <button
              onClick={() => setViewType('revenue')}
              className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                viewType === 'revenue'
                  ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Revenue
            </button>
            <button
              onClick={() => setViewType('services')}
              className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                viewType === 'services'
                  ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Services
            </button>
          </div>
        </div>
      </div>

      {/* Period Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {periods.map(p => (
          <button
            key={p.id}
            onClick={() => onPeriodChange?.(p.id)}
            className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
              period === p.id
                ? 'bg-primary-500 text-white'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Total Revenue</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {formatCurrency(totalRevenue, 'USD', 0)}
              </div>
            </div>
            <DollarSign className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Last 30 days
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Total Projects</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {totalProjects}
              </div>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Average: {Math.round(averageRevenue)} per project
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Active Period</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </div>
            </div>
            <Calendar className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {data.length} data points
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        {viewType === 'revenue' ? (
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'area' ? (
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="date"
                  stroke="#9CA3AF"
                  fontSize={12}
                />
                <YAxis
                  stroke="#9CA3AF"
                  fontSize={12}
                  tickFormatter={(value) => formatCurrency(value, 'USD', 0)}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8B5CF6"
                  fill="#8B5CF6"
                  fillOpacity={0.3}
                  strokeWidth={2}
                  name="Revenue"
                />
                <Area
                  type="monotone"
                  dataKey="averageTicket"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.3}
                  strokeWidth={2}
                  name="Avg. Ticket"
                />
              </AreaChart>
            ) : chartType === 'line' ? (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="date"
                  stroke="#9CA3AF"
                  fontSize={12}
                />
                <YAxis
                  stroke="#9CA3AF"
                  fontSize={12}
                  tickFormatter={(value) => formatCurrency(value, 'USD', 0)}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  dot={false}
                  name="Revenue"
                />
                <Line
                  type="monotone"
                  dataKey="projects"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={false}
                  name="Projects"
                />
              </LineChart>
            ) : (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="date"
                  stroke="#9CA3AF"
                  fontSize={12}
                />
                <YAxis
                  stroke="#9CA3AF"
                  fontSize={12}
                  tickFormatter={(value) => formatCurrency(value, 'USD', 0)}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar
                  dataKey="revenue"
                  fill="#8B5CF6"
                  radius={[4, 4, 0, 0]}
                  name="Revenue"
                />
                <Bar
                  dataKey="averageTicket"
                  fill="#10B981"
                  radius={[4, 4, 0, 0]}
                  name="Avg. Ticket"
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={serviceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${formatCurrency(entry.value, 'USD', 0)}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {serviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [formatCurrency(Number(value), 'USD', 0), 'Revenue']}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Service Breakdown */}
      {viewType === 'revenue' && (
        <div className="mt-6">
          <h4 className="font-semibold text-slate-900 dark:text-white mb-3">
            Service Breakdown
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {serviceData.map((service, index) => (
              <div
                key={service.name}
                className="p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div
                      className="w-3 h-3 rounded-full mr-3"
                      style={{ backgroundColor: service.color }}
                    />
                    <span className="text-sm font-medium text-slate-900 dark:text-white">
                      {service.name}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {formatCurrency(service.value, 'USD', 0)}
                  </div>
                </div>
                <div className="mt-2 h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    style={{
                      width: `${(service.value / totalRevenue) * 100}%`,
                      backgroundColor: service.color
                    }}
                    className="h-full"
                  ></div>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 text-right">
                  {((service.value / totalRevenue) * 100).toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
        <div className="text-sm text-slate-600 dark:text-slate-400">
          Data updates every 24 hours
        </div>
        <button className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
          <Download className="w-4 h-4 mr-2" />
          Export Data
        </button>
      </div>
    </div>
  );
}