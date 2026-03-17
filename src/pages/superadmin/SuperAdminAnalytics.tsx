import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3Icon,
  DownloadIcon,
  UsersIcon,
  BuildingIcon,
  ActivityIcon } from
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
import { StatsCard } from '../../components/ui/StatsCard';
const userGrowthData = [
{
  name: 'Jan',
  students: 48000,
  admins: 120
},
{
  name: 'Feb',
  students: 48500,
  admins: 125
},
{
  name: 'Mar',
  students: 49200,
  admins: 130
},
{
  name: 'Apr',
  students: 49800,
  admins: 135
},
{
  name: 'May',
  students: 50100,
  admins: 140
},
{
  name: 'Jun',
  students: 51800,
  admins: 150
}];

const paymentSuccessData = [
{
  name: 'Stanford',
  success: 95,
  failed: 5
},
{
  name: 'MIT',
  success: 92,
  failed: 8
},
{
  name: 'Harvard',
  success: 98,
  failed: 2
}];

export const SuperAdminAnalytics = () => {
  const [timeRange, setTimeRange] = useState('6m');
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
            Platform Analytics
          </h1>
          <p className="text-slate-500 mt-1">
            Deep dive into system usage and performance metrics.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
            
            <option value="1m">Last 30 Days</option>
            <option value="6m">Last 6 Months</option>
            <option value="1y">Last Year</option>
            <option value="all">All Time</option>
          </select>
          <button className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            <DownloadIcon className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard
          title="Active Users"
          value="51,950"
          icon={<UsersIcon className="w-5 h-5" />}
          change={12}
          changeType="positive" />
        
        <StatsCard
          title="API Requests"
          value="2.4M"
          icon={<ActivityIcon className="w-5 h-5" />}
          change={8}
          changeType="positive" />
        
        <StatsCard
          title="Avg Session Time"
          value="14m 20s"
          icon={<BarChart3Icon className="w-5 h-5" />}
          change={2}
          changeType="negative" />
        
        <StatsCard
          title="Universities"
          value="3"
          icon={<BuildingIcon className="w-5 h-5" />}
          change={0}
          changeType="neutral" />
        
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            User Growth Trend
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={userGrowthData}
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
                  yAxisId="left"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  tickFormatter={(value) => `${value / 1000}k`} />
                
                <YAxis
                  yAxisId="right"
                  orientation="right"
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
                  yAxisId="left"
                  type="monotone"
                  dataKey="students"
                  name="Students"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  dot={{
                    r: 4
                  }}
                  activeDot={{
                    r: 6
                  }} />
                
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="admins"
                  name="Admins"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{
                    r: 4
                  }}
                  activeDot={{
                    r: 6
                  }} />
                
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Payment Success Rates by University
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={paymentSuccessData}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 0
                }}
                layout="vertical">
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#f1f5f9" />
                
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  tickFormatter={(value) => `${value}%`} />
                
                <YAxis
                  dataKey="name"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  width={80} />
                
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number) => [`${value}%`, '']} />
                
                <Legend />
                <Bar
                  dataKey="success"
                  name="Success Rate"
                  stackId="a"
                  fill="#10b981"
                  radius={[0, 0, 0, 0]} />
                
                <Bar
                  dataKey="failed"
                  name="Failure Rate"
                  stackId="a"
                  fill="#f43f5e"
                  radius={[0, 4, 4, 0]} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>);

};