import React from 'react';
interface StatusBadgeProps {
  status: string;
  className?: string;
}
export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className = ''
}) => {
  const getStatusStyles = (s: string) => {
    const normalizedStatus = s.toLowerCase();
    switch (normalizedStatus) {
      case 'verified':
      case 'success':
      case 'active':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'pending':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'rejected':
      case 'failed':
      case 'inactive':
      case 'canceled':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };
  const getStatusDot = (s: string) => {
    const normalizedStatus = s.toLowerCase();
    switch (normalizedStatus) {
      case 'verified':
      case 'success':
      case 'active':
        return 'bg-emerald-500';
      case 'pending':
        return 'bg-amber-500';
      case 'rejected':
      case 'failed':
      case 'inactive':
      case 'canceled':
        return 'bg-rose-500';
      default:
        return 'bg-slate-500';
    }
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusStyles(status)} ${className}`}>
      
      <span
        className={`w-1.5 h-1.5 rounded-full mr-1.5 ${getStatusDot(status)}`} />
      
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>);

};