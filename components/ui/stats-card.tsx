'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

type StatsCardProps = {
  icon: LucideIcon;
  title: string;
  value: number | string;
  change?: number;
  changeLabel?: string;
  iconColor: string;
  iconBgColor: string;
};

export function StatsCard({
  icon: Icon,
  title,
  value,
  change,
  changeLabel,
  iconColor,
  iconBgColor,
}: StatsCardProps) {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-primary-900 border border-primary-800 rounded-lg p-6 hover:border-primary-700 transition-colors"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className={`p-2 rounded-lg ${iconBgColor}`}>
              <Icon className={`w-5 h-5 ${iconColor}`} />
            </div>
            <span className="text-sm text-primary-400">{title}</span>
          </div>
          
          <div className="mt-3">
            <div className="text-3xl font-bold text-primary-100">
              {typeof value === 'number' ? value.toLocaleString() : value}
            </div>
            
            {change !== undefined && (
              <div className="flex items-center gap-1 mt-2">
                <span
                  className={`text-sm font-medium ${
                    isPositive ? 'text-green-500' : isNegative ? 'text-red-500' : 'text-primary-400'
                  }`}
                >
                  {isPositive && '↑'} {isNegative && '↓'} {Math.abs(change)}%
                </span>
                <span className="text-xs text-primary-500">{changeLabel || 'From last week'}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
