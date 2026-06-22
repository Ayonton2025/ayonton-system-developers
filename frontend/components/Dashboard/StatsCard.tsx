// C:\Users\User\Documents\ayonton-system-developers\frontend\components\Dashboard\StatsCard.tsx

'use client';

import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
  };
  loading?: boolean;
  delay?: number;
  onClick?: () => void;
  subtitle?: string;
  trend?: {
    value: number;
    label: string;
  };
  animate?: boolean;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  iconColor,
  iconBg,
  change,
  loading = false,
  delay = 0,
  onClick,
  subtitle,
  trend,
  animate = true
}: StatsCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [displayValue, setDisplayValue] = useState<string | number>('');

  // Format numeric values
  useEffect(() => {
    if (typeof value === 'number') {
      if (value >= 1000) {
        setDisplayValue(value.toLocaleString());
      } else {
        setDisplayValue(value.toString());
      }
    } else {
      setDisplayValue(value);
    }
  }, [value]);

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 animate-pulse">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-xl"></div>
          <div className="w-16 h-6 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
        </div>
        <div>
          <div className="h-8 w-24 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
          <div className="h-4 w-32 bg-slate-200 dark:bg-slate-700 rounded"></div>
        </div>
      </div>
    );
  }

  const cardContent = (
    <div
      className={`bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 transition-all duration-300 ${
        onClick 
          ? 'cursor-pointer hover:shadow-lg hover:border-primary-500 dark:hover:border-primary-500' 
          : ''
      } ${isHovered && onClick ? 'transform scale-[1.02]' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${iconBg} ${onClick && isHovered ? 'transform scale-110 transition-transform duration-300' : ''}`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
        
        {change && (
          <div className={`px-3 py-1.5 rounded-full text-sm font-medium flex items-center ${
            change.type === 'increase'
              ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
              : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
          }`}>
            <span className={`mr-1 ${change.type === 'increase' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {change.type === 'increase' ? '↗' : '↘'}
            </span>
            {change.type === 'increase' ? '+' : '-'}{Math.abs(change.value)}%
          </div>
        )}
        
        {trend && !change && (
          <div className="text-sm text-slate-600 dark:text-slate-400">
            {trend.label}
          </div>
        )}
      </div>
      
      <div>
        <div className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-1">
          {displayValue}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600 dark:text-slate-400">
            {title}
          </div>
          
          {subtitle && (
            <div className="text-xs text-slate-500 dark:text-slate-500">
              {subtitle}
            </div>
          )}
        </div>
        
        {trend && (
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {trend.label}
            </div>
            <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full ${trend.value > 0 ? 'bg-green-500' : 'bg-red-500'}`}
                style={{ width: `${Math.min(Math.abs(trend.value), 100)}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>
      
      {onClick && (
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
            View details →
          </div>
        </div>
      )}
    </div>
  );

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
      >
        {cardContent}
      </motion.div>
    );
  }

  return cardContent;
}

// Export a compact version for dashboard grids
export function CompactStatsCard({
  title,
  value,
  icon: Icon,
  iconColor,
  iconBg,
  loading = false
}: Omit<StatsCardProps, 'change' | 'delay' | 'onClick' | 'subtitle' | 'trend' | 'animate'>) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 animate-pulse">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-lg mr-3"></div>
          <div className="flex-1">
            <div className="h-4 w-20 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
            <div className="h-6 w-16 bg-slate-200 dark:bg-slate-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
      <div className="flex items-center">
        <div className={`p-2 rounded-lg ${iconBg} mr-3`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <div>
          <div className="text-lg font-bold text-slate-900 dark:text-white">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400">
            {title}
          </div>
        </div>
      </div>
    </div>
  );
}