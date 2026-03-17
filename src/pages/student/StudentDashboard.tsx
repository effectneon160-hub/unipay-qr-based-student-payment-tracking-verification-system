import React from 'react';
import { motion } from 'framer-motion';
import {
  CreditCardIcon,
  FileTextIcon,
  ClockIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  CalendarIcon,
  AlertCircleIcon } from
'lucide-react';
import { Link } from 'react-router-dom';
import { StatsCard } from '../../components/ui/StatsCard';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../contexts/AuthContext';
import {
  getPaymentsByStudent,
  getDocumentsByStudent,
  getNotificationsByUser } from
'../../data/mockData';
// Mock deadlines data
const mockDeadlines = [
{
  id: 1,
  title: 'Spring 2024 Tuition Due',
  date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
  type: 'payment'
},
{
  id: 2,
  title: 'Medical Clearance Upload',
  date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
  type: 'document'
},
{
  id: 3,
  title: 'Housing Application',
  date: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
  type: 'general'
} // 45 days
];
export const StudentDashboard = () => {
  const { currentUser } = useAuth();
  // In a real app, we'd fetch this data. Using mock data for now.
  const payments = getPaymentsByStudent(currentUser?.id || 's1');
  const documents = getDocumentsByStudent(currentUser?.id || 's1');
  const notifications = getNotificationsByUser(currentUser?.id || 's1').slice(
    0,
    4
  );
  const totalPaid = payments.
  filter((p) => p.status === 'success').
  reduce((acc, curr) => acc + curr.amount, 0);
  const pendingPayments = payments.filter((p) => p.status === 'pending').length;
  const verifiedDocs = documents.filter((d) => d.status === 'verified').length;
  const pendingDocs = documents.filter((d) => d.status === 'pending').length;
  const recentPayments = payments.slice(0, 5);
  const getDaysUntil = (dateString: string) => {
    const diffTime = Math.abs(
      new Date(dateString).getTime() - new Date().getTime()
    );
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };
  const getUrgencyColor = (days: number) => {
    if (days <= 7) return 'text-rose-600 bg-rose-50 border-rose-200';
    if (days <= 30) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-emerald-600 bg-emerald-50 border-emerald-200';
  };
  const paymentColumns = [
  {
    header: 'Description',
    accessor: 'description' as const
  },
  {
    header: 'Date',
    accessor: (row: any) => new Date(row.date).toLocaleDateString()
  },
  {
    header: 'Amount',
    accessor: (row: any) => `$${row.amount.toLocaleString()}`
  },
  {
    header: 'Status',
    accessor: (row: any) => <StatusBadge status={row.status} />
  }];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {currentUser?.name.split(' ')[0]}!
          </h1>
          <p className="text-slate-500 mt-1">
            Here's an overview of your account status.
          </p>
        </div>
        <div className="flex space-x-3">
          <Link
            to="/student/documents"
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            
            Upload Document
          </Link>
          <Link
            to="/student/payments"
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
            
            Make Payment
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Paid"
          value={`$${totalPaid.toLocaleString()}`}
          icon={<CreditCardIcon className="w-6 h-6" />}
          delay={0.1} />
        
        <StatsCard
          title="Pending Payments"
          value={pendingPayments}
          icon={<ClockIcon className="w-6 h-6" />}
          change={pendingPayments > 0 ? 1 : 0}
          changeType={pendingPayments > 0 ? 'negative' : 'neutral'}
          delay={0.2} />
        
        <StatsCard
          title="Verified Documents"
          value={verifiedDocs}
          icon={<CheckCircleIcon className="w-6 h-6" />}
          delay={0.3} />
        
        <StatsCard
          title="Pending Documents"
          value={pendingDocs}
          icon={<FileTextIcon className="w-6 h-6" />}
          delay={0.4} />
        
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
            delay: 0.5
          }}
          className="lg:col-span-2 space-y-4">
          
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Payments
            </h2>
            <Link
              to="/student/payments"
              className="text-sm text-indigo-600 font-medium hover:text-indigo-700 flex items-center">
              
              View all <ArrowRightIcon className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <DataTable columns={paymentColumns} data={recentPayments} />
        </motion.div>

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
            delay: 0.6
          }}
          className="space-y-6">
          
          {/* Notifications Widget */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-900">
                Recent Notifications
              </h2>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              {notifications.length > 0 ?
              <div className="divide-y divide-slate-100">
                  {notifications.map((notif) =>
                <div
                  key={notif.id}
                  className="p-4 hover:bg-slate-50 transition-colors">
                  
                      <div className="flex items-start space-x-3">
                        <div
                      className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${notif.type === 'success' ? 'bg-emerald-500' : notif.type === 'warning' ? 'bg-amber-500' : notif.type === 'error' ? 'bg-rose-500' : 'bg-indigo-500'}`} />
                    
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            {notif.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                            {notif.message}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-2">
                            {new Date(notif.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                )}
                </div> :

              <div className="p-8 text-center text-slate-500 text-sm">
                  No recent notifications
                </div>
              }
            </div>
          </div>

          {/* Upcoming Deadlines Widget */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-900 flex items-center">
                <CalendarIcon className="w-5 h-5 mr-2 text-indigo-600" />
                Upcoming Deadlines
              </h2>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-4 space-y-3">
              {mockDeadlines.map((deadline) => {
                const days = getDaysUntil(deadline.date);
                return (
                  <div
                    key={deadline.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors">
                    
                    <div className="flex items-center space-x-3">
                      <div
                        className={`p-2 rounded-md ${deadline.type === 'payment' ? 'bg-indigo-100 text-indigo-600' : deadline.type === 'document' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-600'}`}>
                        
                        {deadline.type === 'payment' ?
                        <CreditCardIcon className="w-4 h-4" /> :
                        deadline.type === 'document' ?
                        <FileTextIcon className="w-4 h-4" /> :

                        <AlertCircleIcon className="w-4 h-4" />
                        }
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {deadline.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {new Date(deadline.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getUrgencyColor(days)}`}>
                      
                      {days} days left
                    </div>
                  </div>);

              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>);

};