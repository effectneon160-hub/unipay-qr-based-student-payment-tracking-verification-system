import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CreditCardIcon,
  ClockIcon,
  AlertTriangleIcon,
  RefreshCwIcon,
  QrCodeIcon,
  ArrowRightIcon } from
'lucide-react';
import { StatsCard } from '../../components/ui/StatsCard';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../contexts/AuthContext';
import { mockPayments, getStudentById } from '../../data/mockData';
export const FinanceDashboard = () => {
  const { currentUser } = useAuth();
  // In a real app, filter by universityId of the finance agent
  const universityPayments = mockPayments.filter(
    (p) => p.universityId === currentUser?.universityId
  );
  const pendingPayments = universityPayments.filter(
    (p) => p.status === 'pending'
  );
  const completedPayments = universityPayments.filter(
    (p) => p.status === 'success'
  );
  const failedPayments = universityPayments.filter((p) => p.status === 'failed');
  const recentPending = pendingPayments.slice(0, 5);
  const columns = [
  {
    header: 'Student',
    accessor: (row: any) => {
      const student = getStudentById(row.studentId);
      return (
        <div>
            <div className="font-medium text-slate-900">
              {student?.name || 'Unknown'}
            </div>
            <div className="text-xs text-slate-500">{student?.studentId}</div>
          </div>);

    }
  },
  {
    header: 'Amount',
    accessor: (row: any) =>
    <span className="font-medium text-slate-900">
          ${row.amount.toLocaleString()}
        </span>

  },
  {
    header: 'Date',
    accessor: (row: any) => new Date(row.date).toLocaleDateString()
  },
  {
    header: 'Status',
    accessor: (row: any) => <StatusBadge status={row.status} />
  }];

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
      className="space-y-6">
      
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Financial Operations
          </h1>
          <p className="text-slate-500 mt-1">
            Overview of daily transactions and pending actions.
          </p>
        </div>
        <Link
          to="/finance/record-payment"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm flex items-center">
          
          <CreditCardIcon className="w-4 h-4 mr-2" />
          Record Payment
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Pending Payments"
          value={pendingPayments.length}
          icon={<ClockIcon className="w-6 h-6" />}
          change={2}
          changeType="negative" />
        
        <StatsCard
          title="Completed Today"
          value={completedPayments.length}
          icon={<CreditCardIcon className="w-6 h-6" />}
          change={15}
          changeType="positive" />
        
        <StatsCard
          title="Payment Disputes"
          value={failedPayments.length}
          icon={<AlertTriangleIcon className="w-6 h-6" />}
          change={1}
          changeType="negative" />
        
        <StatsCard
          title="Refund Requests"
          value="3"
          icon={<RefreshCwIcon className="w-6 h-6" />}
          change={0}
          changeType="neutral" />
        
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-900">
              Payments Awaiting Verification
            </h2>
            <Link
              to="/finance/pending"
              className="text-sm text-indigo-600 font-medium hover:text-indigo-700 flex items-center">
              
              View all <ArrowRightIcon className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <DataTable
              columns={columns}
              data={recentPending}
              emptyMessage="No pending payments." />
            
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
              <QrCodeIcon className="w-5 h-5 mr-2 text-indigo-600" />
              QR System Status
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-sm font-medium text-slate-700">
                  Receipts Generated Today
                </span>
                <span className="text-lg font-bold text-indigo-600">42</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-sm font-medium text-slate-700">
                  Successful Scans
                </span>
                <span className="text-lg font-bold text-emerald-600">128</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-sm font-medium text-slate-700">
                  Invalid Scan Attempts
                </span>
                <span className="text-lg font-bold text-rose-600">2</span>
              </div>
            </div>
            <Link
              to="/finance/qr-verification"
              className="mt-4 w-full py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors flex items-center justify-center">
              
              Verify a Receipt
            </Link>
          </div>
        </div>
      </div>
    </motion.div>);

};