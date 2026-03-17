import React from 'react';
import { motion } from 'framer-motion';
import {
  PieChartIcon,
  TrendingUpIcon,
  DollarSignIcon,
  BookOpenIcon,
  AwardIcon } from
'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend } from
'recharts';
import { StatsCard } from '../../components/ui/StatsCard';
import { useAuth } from '../../contexts/AuthContext';
import {
  getPaymentsByStudent,
  getEnrollmentsByStudent } from
'../../data/mockData';
const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
export const StudentAnalytics = () => {
  const { currentUser } = useAuth();
  const payments = getPaymentsByStudent(currentUser?.id || 's1');
  const enrollments = getEnrollmentsByStudent(currentUser?.id || 's1');
  // Calculate stats
  const totalPaid = payments.
  filter((p) => p.status === 'success').
  reduce((acc, curr) => acc + curr.amount, 0);
  const totalCredits = enrollments.length * 3; // Mocking 3 credits per course
  const averageGrade = 'A-'; // Mocked
  // Prepare chart data
  const paymentHistoryData = [
  {
    name: 'Aug',
    amount: 15000
  },
  {
    name: 'Sep',
    amount: 500
  },
  {
    name: 'Oct',
    amount: 1200
  },
  {
    name: 'Nov',
    amount: 450
  },
  {
    name: 'Dec',
    amount: 0
  },
  {
    name: 'Jan',
    amount: 7500
  }];

  const expenseBreakdownData = [
  {
    name: 'Tuition',
    value: 22500
  },
  {
    name: 'Housing',
    value: 1200
  },
  {
    name: 'Meal Plan',
    value: 450
  },
  {
    name: 'Fees',
    value: 500
  }];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Analytics & Reports
          </h1>
          <p className="text-slate-500 mt-1">
            Insights into your financial and academic progress.
          </p>
        </div>
        <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center">
          <DownloadIcon className="w-4 h-4 mr-2" /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Paid (YTD)"
          value={`$${totalPaid.toLocaleString()}`}
          icon={<DollarSignIcon className="w-6 h-6" />}
          change={12}
          changeType="positive"
          delay={0.1} />
        
        <StatsCard
          title="Total Credits Earned"
          value={totalCredits}
          icon={<BookOpenIcon className="w-6 h-6" />}
          delay={0.2} />
        
        <StatsCard
          title="Current GPA"
          value="3.8"
          icon={<AwardIcon className="w-6 h-6" />}
          change={0.2}
          changeType="positive"
          delay={0.3} />
        
        <StatsCard
          title="Financial Aid Applied"
          value="$5,000"
          icon={<TrendingUpIcon className="w-6 h-6" />}
          delay={0.4} />
        
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
          className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Payment History (Last 6 Months)
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={paymentHistoryData}
                margin={{
                  top: 5,
                  right: 20,
                  bottom: 5,
                  left: 0
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0" />
                
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  dy={10} />
                
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  tickFormatter={(value) =>
                  `$${value >= 1000 ? value / 1000 + 'k' : value}`
                  } />
                
                <Tooltip
                  cursor={{
                    fill: '#f1f5f9'
                  }}
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number) => [
                  `$${value.toLocaleString()}`,
                  'Amount']
                  } />
                
                <Bar
                  dataKey="amount"
                  fill="#4f46e5"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={50} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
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
          className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Expense Breakdown (YTD)
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseBreakdownData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value">
                  
                  {expenseBreakdownData.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]} />

                  )}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [
                  `$${value.toLocaleString()}`,
                  'Amount']
                  }
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />
                
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>);

};
// Helper component for the missing DownloadIcon in this file scope
function DownloadIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round">
      
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>);

}