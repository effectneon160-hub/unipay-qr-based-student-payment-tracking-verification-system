import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3Icon,
  DownloadIcon,
  FilterIcon,
  CalendarIcon } from
'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend } from
'recharts';
const revenueData = [
{
  name: 'Week 1',
  revenue: 45000,
  refunds: 1500
},
{
  name: 'Week 2',
  revenue: 52000,
  refunds: 500
},
{
  name: 'Week 3',
  revenue: 38000,
  refunds: 2000
},
{
  name: 'Week 4',
  revenue: 65000,
  refunds: 0
}];

const qrStatsData = [
{
  name: 'Mon',
  generated: 45,
  scanned: 120,
  invalid: 2
},
{
  name: 'Tue',
  generated: 52,
  scanned: 145,
  invalid: 0
},
{
  name: 'Wed',
  generated: 38,
  scanned: 110,
  invalid: 1
},
{
  name: 'Thu',
  generated: 65,
  scanned: 180,
  invalid: 4
},
{
  name: 'Fri',
  generated: 48,
  scanned: 130,
  invalid: 0
}];

export const FinanceReports = () => {
  const [dateRange, setDateRange] = useState('This Month');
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
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Financial Reports
          </h1>
          <p className="text-slate-500 mt-1">
            Analyze transaction volume, revenue trends, and QR system usage.
          </p>
        </div>
        <div className="flex space-x-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
            
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
            <option>This Quarter</option>
            <option>Year to Date</option>
          </select>
          <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
            <DownloadIcon className="w-4 h-4 mr-2" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            <BarChart3Icon className="w-5 h-5 mr-2 text-indigo-600" />
            Revenue vs Refunds
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={revenueData}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 0
                }}>
                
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
                  '']
                  } />
                
                <Legend />
                <Bar
                  dataKey="revenue"
                  name="Revenue"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]} />
                
                <Bar
                  dataKey="refunds"
                  name="Refunds"
                  fill="#f43f5e"
                  radius={[4, 4, 0, 0]} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* QR Stats Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            <BarChart3Icon className="w-5 h-5 mr-2 text-indigo-600" />
            QR System Activity
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={qrStatsData}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 0
                }}>
                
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
                  }} />
                
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />
                
                <Legend />
                <Line
                  type="monotone"
                  dataKey="generated"
                  name="Receipts Generated"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  dot={{
                    r: 4
                  }} />
                
                <Line
                  type="monotone"
                  dataKey="scanned"
                  name="Successful Scans"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{
                    r: 4
                  }} />
                
                <Line
                  type="monotone"
                  dataKey="invalid"
                  name="Invalid Scans"
                  stroke="#f43f5e"
                  strokeWidth={3}
                  dot={{
                    r: 4
                  }} />
                
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <h3 className="font-semibold text-slate-900">Summary Report</h3>
          <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700 flex items-center">
            <FilterIcon className="w-4 h-4 mr-1" /> Filter Data
          </button>
        </div>
        <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-slate-500 mb-1">Total Payment Volume</p>
            <p className="text-2xl font-bold text-slate-900">$200,000</p>
          </div>
          <div>
            <p className="text-sm text-slate-500 mb-1">Total Refund Volume</p>
            <p className="text-2xl font-bold text-slate-900">$4,000</p>
          </div>
          <div>
            <p className="text-sm text-slate-500 mb-1">Net Revenue</p>
            <p className="text-2xl font-bold text-emerald-600">$196,000</p>
          </div>
          <div>
            <p className="text-sm text-slate-500 mb-1">Dispute Rate</p>
            <p className="text-2xl font-bold text-slate-900">1.2%</p>
          </div>
        </div>
      </div>
    </motion.div>);

};