import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  BuildingIcon,
  UsersIcon,
  DollarSignIcon,
  ShieldCheckIcon,
  ActivityIcon,
  ServerIcon,
  DatabaseIcon,
  SettingsIcon,
  DownloadIcon,
  AlertTriangleIcon,
  InfoIcon,
  AlertCircleIcon,
  XIcon } from
'lucide-react';
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell } from
'recharts';
import { StatsCard } from '../../components/ui/StatsCard';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import {
  mockUniversities,
  mockNotifications,
  getAllAdmins } from
'../../data/mockData';
const enrollmentData = [
{
  name: 'Jan',
  students: 48000
},
{
  name: 'Feb',
  students: 48500
},
{
  name: 'Mar',
  students: 49200
},
{
  name: 'Apr',
  students: 49800
},
{
  name: 'May',
  students: 50100
},
{
  name: 'Jun',
  students: 50500
},
{
  name: 'Jul',
  students: 50800
},
{
  name: 'Aug',
  students: 51200
},
{
  name: 'Sep',
  students: 51500
},
{
  name: 'Oct',
  students: 51675
},
{
  name: 'Nov',
  students: 51700
},
{
  name: 'Dec',
  students: 51800
}];

const initialAlerts = [
{
  id: 'a1',
  type: 'warning',
  title: 'Verification Backlog',
  message: 'MIT has 15 pending verifications older than 7 days',
  icon: AlertTriangleIcon,
  color: 'amber'
},
{
  id: 'a2',
  type: 'info',
  title: 'Revenue Milestone',
  message: 'Harvard revenue increased 20% this quarter',
  icon: InfoIcon,
  color: 'indigo'
},
{
  id: 'a3',
  type: 'error',
  title: 'Scheduled Maintenance',
  message: 'System maintenance planned for Sunday 2 AM EST',
  icon: AlertCircleIcon,
  color: 'rose'
}];

export const SuperAdminDashboard = () => {
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set());
  const totalStudents = mockUniversities.reduce(
    (acc, curr) => acc + curr.studentCount,
    0
  );
  const totalRevenue = mockUniversities.reduce(
    (acc, curr) => acc + curr.revenue,
    0
  );
  const activeAdmins = getAllAdmins().length;
  const chartData = mockUniversities.map((u) => ({
    name: u.name.split(' ')[0],
    revenue: u.revenue,
    color: '#4f46e5'
  }));
  const columns = [
  {
    header: 'University',
    accessor: 'name',
    sortable: true
  },
  {
    header: 'Students',
    accessor: (row: any) => row.studentCount.toLocaleString(),
    sortable: true
  },
  {
    header: 'Admins',
    accessor: 'adminCount'
  },
  {
    header: 'Revenue',
    accessor: (row: any) =>
    <span className="font-medium text-slate-900">
          ${row.revenue.toLocaleString()}
        </span>,

    sortable: true
  },
  {
    header: 'Status',
    accessor: (row: any) => <StatusBadge status={row.status} />
  }];

  const activeAlerts = initialAlerts.filter((a) => !dismissedAlerts.has(a.id));
  const dismissAlert = (id: string) => {
    setDismissedAlerts((prev) => {
      const newSet = new Set(prev);
      newSet.add(id);
      return newSet;
    });
  };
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
            Platform Overview
          </h1>
          <p className="text-slate-500 mt-1">
            Global metrics across all registered universities.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Universities"
          value={mockUniversities.length}
          icon={<BuildingIcon className="w-6 h-6" />}
          change={1}
          changeType="positive"
          delay={0.1} />
        
        <StatsCard
          title="Total Students"
          value={totalStudents.toLocaleString()}
          icon={<UsersIcon className="w-6 h-6" />}
          change={12}
          changeType="positive"
          delay={0.2} />
        
        <StatsCard
          title="Total Revenue"
          value={`$${(totalRevenue / 1000000).toFixed(1)}M`}
          icon={<DollarSignIcon className="w-6 h-6" />}
          change={8}
          changeType="positive"
          delay={0.3} />
        
        <StatsCard
          title="Active Admins"
          value={activeAdmins}
          icon={<ShieldCheckIcon className="w-6 h-6" />}
          change={3}
          changeType="positive"
          delay={0.4} />
        
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/superadmin/universities"
          className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center space-x-4 cursor-pointer">
          
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-full shrink-0">
            <BuildingIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Add University</h3>
            <p className="text-xs text-slate-500">Register new institution</p>
          </div>
        </Link>
        <div
          onClick={() =>
          alert(`There are currently ${activeAdmins} active admins.`)
          }
          className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center space-x-4 cursor-pointer">
          
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full shrink-0">
            <ShieldCheckIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">View All Admins</h3>
            <p className="text-xs text-slate-500">Manage platform admins</p>
          </div>
        </div>
        <div
          onClick={() => alert('Platform Settings coming soon')}
          className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center space-x-4 cursor-pointer">
          
          <div className="p-3 bg-amber-50 text-amber-600 rounded-full shrink-0">
            <SettingsIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Platform Settings</h3>
            <p className="text-xs text-slate-500">Configure platform</p>
          </div>
        </div>
        <div
          onClick={() => alert('Exporting platform data...')}
          className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center space-x-4 cursor-pointer">
          
          <div className="p-3 bg-slate-100 text-slate-600 rounded-full shrink-0">
            <DownloadIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Export Data</h3>
            <p className="text-xs text-slate-500">Download platform report</p>
          </div>
        </div>
      </div>

      {/* Enrollment Growth Chart */}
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
          delay: 0.45
        }}
        className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Student Enrollment Growth
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={enrollmentData}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 0
              }}>
              
              <defs>
                <linearGradient
                  id="colorEnrollment"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1">
                  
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
                tickFormatter={(value) => `${value / 1000}k`}
                domain={['dataMin - 1000', 'dataMax + 1000']} />
              
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                formatter={(value: number) => [
                value.toLocaleString(),
                'Students']
                } />
              
              <Area
                type="monotone"
                dataKey="students"
                stroke="#4f46e5"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorEnrollment)" />
              
            </AreaChart>
          </ResponsiveContainer>
        </div>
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
            delay: 0.5
          }}
          className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Revenue by University
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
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
                  tickFormatter={(value) => `$${value / 1000000}M`} />
                
                <Tooltip
                  cursor={{
                    fill: '#f8fafc'
                  }}
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number) => [
                  `$${value.toLocaleString()}`,
                  'Revenue']
                  } />
                
                <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) =>
                  <Cell key={`cell-${index}`} fill={entry.color} />
                  )}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* System Health */}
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
          className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            System Health
          </h2>
          <div className="space-y-4 flex-1">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-100 text-emerald-600 rounded-md">
                  <ActivityIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    API Uptime
                  </p>
                  <p className="text-xs text-slate-500">Last 30 days</p>
                </div>
              </div>
              <span className="font-bold text-emerald-600">99.99%</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-md">
                  <ServerIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    Response Time
                  </p>
                  <p className="text-xs text-slate-500">Global average</p>
                </div>
              </div>
              <span className="font-bold text-indigo-600">45ms</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-amber-100 text-amber-600 rounded-md">
                  <DatabaseIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    Storage Used
                  </p>
                  <p className="text-xs text-slate-500">AWS S3</p>
                </div>
              </div>
              <span className="font-bold text-amber-600">67%</span>
            </div>
          </div>
        </motion.div>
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
            delay: 0.7
          }}
          className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">
              University Health
            </h2>
          </div>
          <DataTable columns={columns} data={mockUniversities} />
        </motion.div>

        <div className="space-y-6">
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
            className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">
                Recent Platform Activity
              </h2>
            </div>
            <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
              {mockNotifications.slice(0, 8).map((notif) =>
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
            </div>
          </motion.div>

          {/* Platform Alerts */}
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
            className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h2 className="text-lg font-semibold text-slate-900">
                Platform Alerts
              </h2>
              {activeAlerts.length > 0 &&
              <span className="bg-rose-100 text-rose-700 text-xs font-bold px-2 py-1 rounded-full">
                  {activeAlerts.length}
                </span>
              }
            </div>
            <div className="p-4">
              <AnimatePresence>
                {activeAlerts.length > 0 ?
                <div className="space-y-3">
                    {activeAlerts.map((alert) => {
                    const Icon = alert.icon;
                    return (
                      <motion.div
                        key={alert.id}
                        initial={{
                          opacity: 0,
                          height: 0
                        }}
                        animate={{
                          opacity: 1,
                          height: 'auto'
                        }}
                        exit={{
                          opacity: 0,
                          height: 0,
                          marginBottom: 0
                        }}
                        className={`relative pl-4 pr-10 py-3 bg-white border border-slate-200 rounded-lg shadow-sm border-l-4 ${alert.color === 'amber' ? 'border-l-amber-500' : alert.color === 'indigo' ? 'border-l-indigo-500' : 'border-l-rose-500'}`}>
                        
                          <div className="flex items-start space-x-3">
                            <Icon
                            className={`w-5 h-5 mt-0.5 ${alert.color === 'amber' ? 'text-amber-500' : alert.color === 'indigo' ? 'text-indigo-500' : 'text-rose-500'}`} />
                          
                            <div>
                              <h4 className="text-sm font-semibold text-slate-900">
                                {alert.title}
                              </h4>
                              <p className="text-xs text-slate-600 mt-0.5">
                                {alert.message}
                              </p>
                            </div>
                          </div>
                          <button
                          onClick={() => dismissAlert(alert.id)}
                          className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 transition-colors">
                          
                            <XIcon className="w-4 h-4" />
                          </button>
                        </motion.div>);

                  })}
                  </div> :

                <motion.div
                  initial={{
                    opacity: 0
                  }}
                  animate={{
                    opacity: 1
                  }}
                  className="text-center py-6 text-slate-500 text-sm">
                  
                    No active alerts
                  </motion.div>
                }
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>);

};