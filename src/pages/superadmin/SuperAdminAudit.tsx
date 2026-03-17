import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileTextIcon,
  SearchIcon,
  DownloadIcon,
  FilterIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
const mockAuditLogs = [
{
  id: 'log_1',
  user: 'Alex Super',
  role: 'Super Admin',
  action: 'Updated Global Security Settings',
  target: 'System',
  date: '2023-10-25T14:30:00Z',
  ip: '192.168.1.100'
},
{
  id: 'log_2',
  user: 'Sarah Admin',
  role: 'Admin (Stanford)',
  action: 'Approved Document',
  target: 'Student: John Doe',
  date: '2023-10-25T13:15:00Z',
  ip: '10.0.0.5'
},
{
  id: 'log_3',
  user: 'System',
  role: 'System',
  action: 'Automated Backup Completed',
  target: 'Database',
  date: '2023-10-25T02:00:00Z',
  ip: 'localhost'
},
{
  id: 'log_4',
  user: 'David Chen',
  role: 'Admin (MIT)',
  action: 'Processed Refund',
  target: 'Payment: p5',
  date: '2023-10-24T16:45:00Z',
  ip: '10.0.0.12'
},
{
  id: 'log_5',
  user: 'Alex Super',
  role: 'Super Admin',
  action: 'Created New University',
  target: 'University: NYU',
  date: '2023-10-24T11:20:00Z',
  ip: '192.168.1.100'
},
{
  id: 'log_6',
  user: 'Maria Garcia',
  role: 'Admin (Harvard)',
  action: 'Failed Login Attempt',
  target: 'Auth',
  date: '2023-10-24T09:05:00Z',
  ip: '172.16.0.4'
}];

export const SuperAdminAudit = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredLogs = mockAuditLogs.filter(
    (log) =>
    log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.target.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const columns = [
  {
    header: 'Date & Time',
    accessor: (row: any) => new Date(row.date).toLocaleString(),
    sortable: true
  },
  {
    header: 'User',
    accessor: (row: any) =>
    <div>
          <div className="font-medium text-slate-900">{row.user}</div>
          <div className="text-xs text-slate-500">{row.role}</div>
        </div>

  },
  {
    header: 'Action',
    accessor: (row: any) =>
    <span className="font-medium text-slate-900">{row.action}</span>

  },
  {
    header: 'Target',
    accessor: 'target'
  },
  {
    header: 'IP Address',
    accessor: (row: any) =>
    <span className="font-mono text-xs text-slate-500">{row.ip}</span>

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
            Audit & Compliance Logs
          </h1>
          <p className="text-slate-500 mt-1">
            Immutable record of all system activities and modifications.
          </p>
        </div>
        <button className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
          <DownloadIcon className="w-4 h-4 mr-2" />
          Export Logs (CSV)
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search logs by user, action, or target..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
        <div className="flex space-x-2 w-full sm:w-auto">
          <input
            type="date"
            className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white"
            title="Start Date" />
          
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200">
            <FilterIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable
          columns={columns}
          data={filteredLogs}
          emptyMessage="No audit logs found matching criteria." />
        
      </div>
    </motion.div>);

};