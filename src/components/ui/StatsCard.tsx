import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUpIcon, TrendingDownIcon, MinusIcon } from 'lucide-react';
interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: React.ReactNode;
  delay?: number;
}
export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  changeType = 'neutral',
  icon,
  delay = 0
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.4,
        delay
      }}
      whileHover={{
        y: -4,
        transition: {
          duration: 0.2
        }
      }}
      className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 flex flex-col">
      
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
          {icon}
        </div>
        {change !== undefined &&
        <div
          className={`flex items-center text-sm font-medium px-2 py-1 rounded-full ${changeType === 'positive' ? 'text-emerald-700 bg-emerald-50' : changeType === 'negative' ? 'text-rose-700 bg-rose-50' : 'text-slate-600 bg-slate-100'}`}>
          
            {changeType === 'positive' &&
          <TrendingUpIcon className="w-3 h-3 mr-1" />
          }
            {changeType === 'negative' &&
          <TrendingDownIcon className="w-3 h-3 mr-1" />
          }
            {changeType === 'neutral' && <MinusIcon className="w-3 h-3 mr-1" />}
            {Math.abs(change)}%
          </div>
        }
      </div>
      <div>
        <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
      </div>
    </motion.div>);

};