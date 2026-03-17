import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSignIcon,
  DownloadIcon,
  SearchIcon,
  TrendingUpIcon,
  AlertCircleIcon,
  CheckCircleIcon } from
'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer } from
'recharts';
import { DataTable } from '../../components/ui/DataTable';
import { StatsCard } from '../../components/ui/StatsCard';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { mockPayments, getUniversityById } from '../../data/mockData';
const revenueData = [
{
  name: 'Jan',
  total: 1200000
},
{
  name: 'Feb',
  total: 1500000
},
{
  name: 'Mar',
  total: 1800000
},
{
  name: 'Apr',
  total: 2200000
},
{
  name: 'May',
  total: 2800000
},
{
  name: 'Jun',
  total: 3500000
}];

export const SuperAdminFinance = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const totalProcessed = mockPayments.
  filter((p) => p.status === 'success').
  reduce((acc, curr) => acc + curr.amount, 0);
  const totalPending = mockPayments.
  filter((p) => p.status === 'pending').
  reduce((acc, curr) => acc + curr.amount, 0);
  const totalFailed = mockPayments.
  filter((p) => p.status === 'failed').
  reduce((acc, curr) => acc + curr.amount, 0);
  const filteredPayments = mockPayments.filter((payment) => {
    const matchesSearch =
    payment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
    statusFilter === 'all' || payment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  const columns = [
  {
    header: 'Transaction ID',
    accessor: (row: any) =>
    <span className="font-mono text-xs text-slate-500">{row.id}</span>

  },
  {
    header: 'University',
    accessor: (row: any) => {
      const uni = getUniversityById(row.universityId);
      return (
        <span className="font-medium text-slate-900">
            {uni?.name || 'Unknown'}
          </span>);

    },
    sortable: true
  },
  {
    header: 'Amount',
    accessor: (row: any) =>
    <span className="font-medium text-slate-900">
          ${row.amount.toLocaleString()}
        </span>,

    sortable: true
  },
  {
    header: 'Date',
    accessor: (row: any) => new Date(row.date).toLocaleDateString(),
    sortable: true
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
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            System-Wide Finance
          </h1>
          <p className="text-slate-500 mt-1">
            Global financial oversight across all universities.
          </p>
        </div>
        <button className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
          <DownloadIcon className="w-4 h-4 mr-2" />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Total Processed (YTD)"
          value={`$${(totalProcessed / 1000000).toFixed(2)}M`}
          icon={<DollarSignIcon className="w-6 h-6" />}
          change={15}
          changeType="positive" />
        
        <StatsCard
          title="Pending Settlements"
          value={`$${totalPending.toLocaleString()}`}
          icon={<AlertCircleIcon className="w-6 h-6" />}
          change={5}
          changeType="negative" />
        
        <StatsCard
          title="Failed Transactions"
          value={`$${totalFailed.toLocaleString()}`}
          icon={<AlertCircleIcon className="w-6 h-6" />}
          change={2}
          changeType="negative" />
        
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Global Revenue Trend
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
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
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
                tickFormatter={(value) => `$${value / 1000000}M`} />
              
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
                stroke="#10b981"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorTotal)" />
              
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-full sm:w-auto overflow-x-auto">
          {['all', 'success', 'pending', 'failed'].map((tab) =>
          <button
            key={tab}
            onClick={() => setStatusFilter(tab)}
            className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize whitespace-nowrap transition-all ${statusFilter === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
            
              {tab}
            </button>
          )}
        </div>

        <div className="relative w-full sm:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search by transaction ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredPayments}
        emptyMessage="No transactions found." />
      
    </motion.div>);

};