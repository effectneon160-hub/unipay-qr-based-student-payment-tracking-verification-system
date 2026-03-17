import React from 'react';
import { motion } from 'framer-motion';
import {
  UsersIcon,
  FileTextIcon,
  DollarSignIcon,
  AlertCircleIcon,
  TrendingUpIcon,
  CheckCircleIcon,
  ZapIcon,
  MailIcon,
  DownloadIcon,
  ClockIcon } from
'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell } from
'recharts';
import { StatsCard } from '../../components/ui/StatsCard';
import { useAuth } from '../../contexts/AuthContext';
import {
  getUniversityById,
  getStudentsByUniversity,
  getPaymentsByUniversity,
  getDocumentsByUniversity } from
'../../data/mockData';
// Mock recent admin activity
const mockAdminActivity = [
{
  id: 1,
  action: 'Approved Document',
  target: 'John Doe - Transcript',
  time: '10 mins ago',
  icon: CheckCircleIcon,
  color: 'text-emerald-500'
},
{
  id: 2,
  action: 'Generated Report',
  target: 'Monthly Revenue - Oct',
  time: '1 hour ago',
  icon: DownloadIcon,
  color: 'text-indigo-500'
},
{
  id: 3,
  action: 'Sent Reminder',
  target: 'Pending Tuition (45 students)',
  time: '3 hours ago',
  icon: MailIcon,
  color: 'text-amber-500'
},
{
  id: 4,
  action: 'Rejected Document',
  target: 'Jane Smith - ID Proof',
  time: 'Yesterday',
  icon: AlertCircleIcon,
  color: 'text-rose-500'
}];

const revenueData = [
{
  name: 'Jan',
  total: 120000
},
{
  name: 'Feb',
  total: 150000
},
{
  name: 'Mar',
  total: 180000
},
{
  name: 'Apr',
  total: 220000
},
{
  name: 'May',
  total: 280000
},
{
  name: 'Jun',
  total: 350000
},
{
  name: 'Jul',
  total: 420000
},
{
  name: 'Aug',
  total: 850000
},
{
  name: 'Sep',
  total: 480000
},
{
  name: 'Oct',
  total: 320000
},
{
  name: 'Nov',
  total: 250000
},
{
  name: 'Dec',
  total: 190000
}];

const paymentStatusData = [
{
  name: 'Success',
  value: 75,
  color: '#10b981'
},
{
  name: 'Pending',
  value: 15,
  color: '#f59e0b'
},
{
  name: 'Failed',
  value: 10,
  color: '#f43f5e'
}];

export const AdminDashboard = () => {
  const { currentUser } = useAuth();
  const universityId = currentUser?.universityId || 'u1';
  const university = getUniversityById(universityId);
  const students = getStudentsByUniversity(universityId);
  const payments = getPaymentsByUniversity(universityId);
  const documents = getDocumentsByUniversity(universityId);
  const pendingDocs = documents.filter((d) => d.status === 'pending').length;
  const failedPayments = payments.filter((p) => p.status === 'failed').length;
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {university?.name} Admin
          </h1>
          <p className="text-slate-500 mt-1">
            Overview of university operations and finances.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatsCard
          title="Total Students"
          value={students.length.toLocaleString()}
          icon={<UsersIcon className="w-5 h-5" />}
          change={12}
          changeType="positive"
          delay={0.1} />
        
        <StatsCard
          title="Pending Verifications"
          value={pendingDocs}
          icon={<FileTextIcon className="w-5 h-5" />}
          change={5}
          changeType="negative"
          delay={0.2} />
        
        <StatsCard
          title="Total Revenue"
          value={`$${(university?.revenue || 0).toLocaleString()}`}
          icon={<DollarSignIcon className="w-5 h-5" />}
          change={8}
          changeType="positive"
          delay={0.3} />
        
        <StatsCard
          title="Failed Payments"
          value={failedPayments}
          icon={<AlertCircleIcon className="w-5 h-5" />}
          change={2}
          changeType="negative"
          delay={0.4} />
        
        <StatsCard
          title="Active Subscriptions"
          value="1,245"
          icon={<TrendingUpIcon className="w-5 h-5" />}
          change={15}
          changeType="positive"
          delay={0.5} />
        
        <StatsCard
          title="Docs Processed"
          value="8,432"
          icon={<CheckCircleIcon className="w-5 h-5" />}
          change={24}
          changeType="positive"
          delay={0.6} />
        
      </div>

      {/* Quick Actions Row */}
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
          delay: 0.65
        }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <button className="flex items-center justify-center p-3 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-300 hover:bg-indigo-50 transition-all text-sm font-medium text-slate-700 hover:text-indigo-700 group">
          <MailIcon className="w-4 h-4 mr-2 text-slate-400 group-hover:text-indigo-500 transition-colors" />
          Send Announcement
        </button>
        <button className="flex items-center justify-center p-3 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-300 hover:bg-indigo-50 transition-all text-sm font-medium text-slate-700 hover:text-indigo-700 group">
          <FileTextIcon className="w-4 h-4 mr-2 text-slate-400 group-hover:text-indigo-500 transition-colors" />
          Batch Invoices
        </button>
        <button className="flex items-center justify-center p-3 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-300 hover:bg-indigo-50 transition-all text-sm font-medium text-slate-700 hover:text-indigo-700 group">
          <DownloadIcon className="w-4 h-4 mr-2 text-slate-400 group-hover:text-indigo-500 transition-colors" />
          Export Student List
        </button>
        <button className="flex items-center justify-center p-3 bg-indigo-600 border border-transparent rounded-xl shadow-sm hover:bg-indigo-700 transition-all text-sm font-medium text-white">
          <ZapIcon className="w-4 h-4 mr-2" />
          Process Queue ({pendingDocs})
        </button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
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
            delay: 0.7
          }}
          className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Revenue Overview (YTD)
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={revenueData}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 0
                }}>
                
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9" />
                
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  tickFormatter={(value) => `$${value / 1000}k`} />
                
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number) => [
                  `$${value.toLocaleString()}`,
                  'Revenue']
                  } />
                
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorTotal)" />
                
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Payment Status Pie */}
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
            delay: 0.8
          }}
          className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Payment Status
          </h2>
          <div className="flex-1 flex items-center justify-center min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value">
                  
                  {paymentStatusData.map((entry, index) =>
                  <Cell key={`cell-${index}`} fill={entry.color} />
                  )}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`${value}%`, 'Share']}
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />
                
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {paymentStatusData.map((item) =>
            <div key={item.name} className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: item.color
                  }}>
                </span>
                  <span className="text-xs text-slate-500">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-900">
                  {item.value}%
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Recent Admin Activity */}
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
            delay: 0.9
          }}
          className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col lg:col-span-3 xl:col-span-1">
          
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Activity
            </h2>
            <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
              View All
            </button>
          </div>
          <div className="flex-1 overflow-y-auto pr-2">
            <div className="relative border-l border-slate-200 ml-3 space-y-6 pb-4">
              {mockAdminActivity.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="relative pl-6">
                    <span className="absolute -left-3 top-1 bg-white p-1 rounded-full border border-slate-200">
                      <Icon className={`w-3 h-3 ${activity.color}`} />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-900">
                        {activity.action}
                      </span>
                      <span className="text-sm text-slate-600">
                        {activity.target}
                      </span>
                      <span className="text-xs text-slate-400 mt-1 flex items-center">
                        <ClockIcon className="w-3 h-3 mr-1" />
                        {activity.time}
                      </span>
                    </div>
                  </div>);

              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>);

};