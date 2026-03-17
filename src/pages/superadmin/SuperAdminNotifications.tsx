import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BellIcon,
  PlusIcon,
  SendIcon,
  ClockIcon,
  SearchIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
const mockGlobalMessages = [
{
  id: '1',
  subject: 'System Maintenance',
  target: 'All Users',
  type: 'Email & In-App',
  date: '2023-10-15T10:00:00Z',
  status: 'scheduled'
},
{
  id: '2',
  subject: 'New Feature: Mobile App',
  target: 'Students',
  type: 'In-App',
  date: '2023-09-01T09:00:00Z',
  status: 'sent'
},
{
  id: '3',
  subject: 'Compliance Update',
  target: 'University Admins',
  type: 'Email',
  date: '2023-08-15T14:30:00Z',
  status: 'sent'
}];

export const SuperAdminNotifications = () => {
  const [isComposeModalOpen, setIsComposeModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const columns = [
  {
    header: 'Subject',
    accessor: (row: any) =>
    <span className="font-medium text-slate-900">{row.subject}</span>

  },
  {
    header: 'Target Audience',
    accessor: 'target'
  },
  {
    header: 'Delivery Method',
    accessor: 'type'
  },
  {
    header: 'Date',
    accessor: (row: any) => new Date(row.date).toLocaleString()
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
            Global Notifications
          </h1>
          <p className="text-slate-500 mt-1">
            Manage system-wide announcements and alerts.
          </p>
        </div>
        <button
          onClick={() => setIsComposeModalOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          
          <PlusIcon className="w-4 h-4 mr-2" />
          Create Announcement
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <SendIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Sent (30d)</p>
            <p className="text-xl font-bold text-slate-900">12</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <ClockIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Scheduled</p>
            <p className="text-xl font-bold text-slate-900">1</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <BellIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Avg Open Rate</p>
            <p className="text-xl font-bold text-slate-900">68%</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:max-w-md mb-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search announcements..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
        <DataTable columns={columns} data={mockGlobalMessages} />
      </div>

      <Modal
        isOpen={isComposeModalOpen}
        onClose={() => setIsComposeModalOpen(false)}
        title="Create Global Announcement"
        maxWidth="max-w-2xl">
        
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setIsComposeModalOpen(false);
            alert('Announcement scheduled');
          }}>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Target Audience
            </label>
            <select
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
              
              <option value="all">All Platform Users</option>
              <option value="students">All Students</option>
              <option value="admins">All University Admins</option>
              <option value="specific">Specific University...</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              required
              placeholder="Announcement subject"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Message
            </label>
            <textarea
              required
              rows={6}
              placeholder="Type your message here..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm resize-none">
            </textarea>
          </div>
          <div className="flex items-center space-x-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
              
              <span className="ml-2 text-sm text-slate-700">
                Send via Email
              </span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
              
              <span className="ml-2 text-sm text-slate-700">Send In-App</span>
            </label>
          </div>
          <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsComposeModalOpen(false)}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center">
              
              <SendIcon className="w-4 h-4 mr-2" /> Send Announcement
            </button>
          </div>
        </form>
      </Modal>
    </motion.div>);

};