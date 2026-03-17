import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DownloadIcon,
  FileTextIcon,
  BarChart3Icon,
  DollarSignIcon,
  ActivityIcon,
  PercentIcon,
  TrendingUpIcon } from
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
  ResponsiveContainer } from
'recharts';
import { StatsCard } from '../../components/ui/StatsCard';
import { DataTable } from '../../components/ui/DataTable';
import { useAuth } from '../../contexts/AuthContext';
import { getPaymentsByUniversity } from '../../data/mockData';
const mockChartData = [
{
  name: 'Jan',
  revenue: 120000,
  previousRevenue: 95000
},
{
  name: 'Feb',
  revenue: 150000,
  previousRevenue: 110000
},
{
  name: 'Mar',
  revenue: 180000,
  previousRevenue: 140000
},
{
  name: 'Apr',
  revenue: 220000,
  previousRevenue: 180000
},
{
  name: 'May',
  revenue: 280000,
  previousRevenue: 210000
},
{
  name: 'Jun',
  revenue: 350000,
  previousRevenue: 290000
}];

export const AdminReports = () => {
  const { currentUser } = useAuth();
  const universityId = currentUser?.universityId || 'u1';
  const [reportType, setReportType] = useState('monthly');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showReport, setShowReport] = useState(false);
  // New states
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const [isComparing, setIsComparing] = useState(false);
  const allPayments = getPaymentsByUniversity(universityId);
  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowReport(true);
    }, 1000);
  };
  const columns = [
  {
    header: 'Date',
    accessor: (row: any) => new Date(row.date).toLocaleDateString()
  },
  {
    header: 'Description',
    accessor: 'description'
  },
  {
    header: 'Amount',
    accessor: (row: any) => `$${row.amount.toLocaleString()}`
  },
  {
    header: 'Status',
    accessor: 'status'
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
            Financial Reports
          </h1>
          <p className="text-slate-500 mt-1">
            Generate and export detailed financial analytics.
          </p>
        </div>
      </div>

      {/* Report Configuration */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Report Type
            </label>
            <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-full overflow-x-auto">
              {['daily', 'monthly', 'yearly', 'custom'].map((tab) =>
              <button
                key={tab}
                onClick={() => setReportType(tab)}
                className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md capitalize whitespace-nowrap transition-all ${reportType === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
                
                  {tab}
                </button>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Start Date
            </label>
            <input
              type="date"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              End Date
            </label>
            <input
              type="date"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>
          <div>
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 transition-colors">
              
              {isGenerating ? 'Generating...' : 'Generate Report'}
            </button>
          </div>
        </div>
      </div>

      {/* Generated Report Content */}
      {showReport &&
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
        
          <div className="flex justify-end space-x-3">
            <button
            onClick={() => alert('Downloading PDF...')}
            className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            
              <FileTextIcon className="w-4 h-4 mr-2" /> PDF
            </button>
            <button
            onClick={() => alert('Downloading CSV...')}
            className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            
              <DownloadIcon className="w-4 h-4 mr-2" /> CSV
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
            title="Total Revenue"
            value="$1,300,000"
            icon={<DollarSignIcon className="w-5 h-5" />}
            change={15}
            changeType="positive" />
          
            <StatsCard
            title="Transactions"
            value="1,245"
            icon={<ActivityIcon className="w-5 h-5" />}
            change={8}
            changeType="positive" />
          
            <StatsCard
            title="Avg. Amount"
            value="$1,044"
            icon={<BarChart3Icon className="w-5 h-5" />}
            change={2}
            changeType="neutral" />
          
            <StatsCard
            title="Success Rate"
            value="92%"
            icon={<PercentIcon className="w-5 h-5" />}
            change={1}
            changeType="positive" />
          
          </div>

          {/* Report Summary */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
            <p className="text-indigo-900 text-sm leading-relaxed">
              <strong>Summary:</strong> Revenue increased 15% compared to the
              previous period. 92% of 1,245 transactions were successful, with
              an average transaction value of $1,044. Overall growth remains
              strong across all key metrics.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Revenue Trend
              </h2>
              <div className="flex items-center space-x-4">
                <label className="flex items-center cursor-pointer">
                  <span className="mr-2 text-sm text-slate-600 font-medium">
                    Compare with previous period
                  </span>
                  <div className="relative">
                    <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={isComparing}
                    onChange={() => setIsComparing(!isComparing)} />
                  
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </div>
                </label>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  <button
                  onClick={() => setChartType('bar')}
                  className={`p-1.5 rounded-md transition-colors ${chartType === 'bar' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                  title="Bar Chart">
                  
                    <BarChart3Icon className="w-4 h-4" />
                  </button>
                  <button
                  onClick={() => setChartType('line')}
                  className={`p-1.5 rounded-md transition-colors ${chartType === 'line' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                  title="Line Chart">
                  
                    <TrendingUpIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'bar' ?
              <BarChart
                data={mockChartData}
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
                  cursor={{
                    fill: '#f8fafc'
                  }}
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number, name: string) => [
                  `$${value.toLocaleString()}`,
                  name === 'revenue' ?
                  'Current Period' :
                  'Previous Period']
                  } />
                
                    {isComparing &&
                <Bar
                  dataKey="previousRevenue"
                  fill="#94a3b8"
                  radius={[4, 4, 0, 0]} />

                }
                    <Bar
                  dataKey="revenue"
                  fill="#4f46e5"
                  radius={[4, 4, 0, 0]} />
                
                  </BarChart> :

              <LineChart
                data={mockChartData}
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
                  formatter={(value: number, name: string) => [
                  `$${value.toLocaleString()}`,
                  name === 'revenue' ?
                  'Current Period' :
                  'Previous Period']
                  } />
                
                    {isComparing &&
                <Line
                  type="monotone"
                  dataKey="previousRevenue"
                  stroke="#94a3b8"
                  strokeWidth={3}
                  dot={{
                    r: 4
                  }}
                  activeDot={{
                    r: 6
                  }} />

                }
                    <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  dot={{
                    r: 4
                  }}
                  activeDot={{
                    r: 6
                  }} />
                
                  </LineChart>
              }
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">
                Transaction Details
              </h2>
            </div>
            <DataTable columns={columns} data={allPayments.slice(0, 5)} />
          </div>
        </motion.div>
      }
    </motion.div>);

};