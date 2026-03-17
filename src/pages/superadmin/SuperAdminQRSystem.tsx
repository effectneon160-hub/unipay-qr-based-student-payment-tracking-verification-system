import React from 'react';
import { motion } from 'framer-motion';
import {
  QrCodeIcon,
  ShieldCheckIcon,
  ActivityIcon,
  ServerIcon,
  AlertTriangleIcon } from
'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar } from
'recharts';
import { StatsCard } from '../../components/ui/StatsCard';
const systemHealthData = [
{
  time: '00:00',
  latency: 45,
  load: 12
},
{
  time: '04:00',
  latency: 42,
  load: 8
},
{
  time: '08:00',
  latency: 55,
  load: 45
},
{
  time: '12:00',
  latency: 85,
  load: 85
},
{
  time: '16:00',
  latency: 65,
  load: 60
},
{
  time: '20:00',
  latency: 50,
  load: 30
}];

const universityUsageData = [
{
  name: 'Stanford',
  generated: 1250,
  verified: 850,
  invalid: 12
},
{
  name: 'MIT',
  generated: 980,
  verified: 720,
  invalid: 5
},
{
  name: 'Harvard',
  generated: 1450,
  verified: 1100,
  invalid: 18
}];

export const SuperAdminQRSystem = () => {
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
      
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Global QR System Oversight
        </h1>
        <p className="text-slate-500 mt-1">
          Monitor the health, usage, and security of the receipt verification
          infrastructure across all universities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Receipts Generated"
          value="3,680"
          icon={<QrCodeIcon className="w-6 h-6" />}
          change={8}
          changeType="positive" />
        
        <StatsCard
          title="Total Verifications"
          value="2,670"
          icon={<ShieldCheckIcon className="w-6 h-6" />}
          change={12}
          changeType="positive" />
        
        <StatsCard
          title="Avg Verification Latency"
          value="58ms"
          icon={<ActivityIcon className="w-6 h-6" />}
          change={-5}
          changeType="positive" />
        
        <StatsCard
          title="Security Alerts"
          value="35"
          icon={<AlertTriangleIcon className="w-6 h-6" />}
          change={2}
          changeType="negative" />
        
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Health Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            <ServerIcon className="w-5 h-5 mr-2 text-indigo-600" />
            Verification API Health (24h)
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={systemHealthData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 0
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9" />
                
                <XAxis
                  dataKey="time"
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
                  }} />
                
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
                  dataKey="latency"
                  name="Latency (ms)"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  dot={{
                    r: 4
                  }} />
                
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="load"
                  name="Server Load (%)"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{
                    r: 4
                  }} />
                
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* University Usage Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            <QrCodeIcon className="w-5 h-5 mr-2 text-indigo-600" />
            Usage by University (30d)
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={universityUsageData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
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
                <Bar
                  dataKey="generated"
                  name="Generated"
                  fill="#4f46e5"
                  radius={[4, 4, 0, 0]} />
                
                <Bar
                  dataKey="verified"
                  name="Verified"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]} />
                
                <Bar
                  dataKey="invalid"
                  name="Invalid Scans"
                  fill="#f43f5e"
                  radius={[4, 4, 0, 0]} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="font-semibold text-slate-900">
            System Configuration & Security
          </h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-slate-900">
                Encryption Algorithm
              </h4>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded">
                Active
              </span>
            </div>
            <p className="text-sm text-slate-500 mb-4">
              AES-256-GCM used for generating secure receipt payloads.
            </p>
            <button className="text-sm text-indigo-600 font-medium hover:underline">
              Rotate Keys
            </button>
          </div>
          <div className="border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-slate-900">Rate Limiting</h4>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded">
                Active
              </span>
            </div>
            <p className="text-sm text-slate-500 mb-4">
              Verification API limited to 100 requests per minute per IP.
            </p>
            <button className="text-sm text-indigo-600 font-medium hover:underline">
              Configure Limits
            </button>
          </div>
          <div className="border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-slate-900">Fraud Detection</h4>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded">
                Active
              </span>
            </div>
            <p className="text-sm text-slate-500 mb-4">
              Automated alerts for high frequency invalid scans from single IPs.
            </p>
            <button className="text-sm text-indigo-600 font-medium hover:underline">
              View Alert Rules
            </button>
          </div>
        </div>
      </div>
    </motion.div>);

};