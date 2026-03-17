import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquareIcon,
  SearchIcon,
  PlusIcon,
  MailIcon,
  UsersIcon,
  ClockIcon,
  SendIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import {
  getAdminMessagesByUniversity,
  getUniversityById } from
'../../data/mockData';
import { AdminMessage } from '../../types';
export const AdminMessaging = () => {
  const { currentUser } = useAuth();
  const universityId = currentUser?.universityId || 'u1';
  const university = getUniversityById(universityId);
  const [searchQuery, setSearchQuery] = useState('');
  const [isComposeModalOpen, setIsComposeModalOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<AdminMessage | null>(
    null
  );
  const messages = getAdminMessagesByUniversity(universityId);
  const filteredMessages = messages.filter(
    (m) =>
    m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.body.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const columns = [
  {
    header: 'Subject',
    accessor: (row: AdminMessage) =>
    <div className="flex items-center space-x-3">
          <div
        className={`p-2 rounded-lg ${row.type === 'email' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
        
            {row.type === 'email' ?
        <MailIcon className="w-4 h-4" /> :

        <MessageSquareIcon className="w-4 h-4" />
        }
          </div>
          <span className="font-medium text-slate-900">{row.subject}</span>
        </div>,

    sortable: true
  },
  {
    header: 'Recipients',
    accessor: (row: AdminMessage) => {
      if (row.recipientIds.includes('all_students')) return 'All Students';
      if (row.recipientIds.includes('all_staff')) return 'All Staff';
      return `${row.recipientIds.length} Users`;
    }
  },
  {
    header: 'Date',
    accessor: (row: AdminMessage) =>
    new Date(row.sentAt).toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    sortable: true
  },
  {
    header: 'Status',
    accessor: (row: AdminMessage) => <StatusBadge status={row.status} />
  }];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setIsComposeModalOpen(false);
    alert('Message queued for sending');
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
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Communication & Notifications
          </h1>
          <p className="text-slate-500 mt-1">
            Send announcements and manage automated alerts for{' '}
            {university?.name}.
          </p>
        </div>
        <button
          onClick={() => setIsComposeModalOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          
          <PlusIcon className="w-4 h-4 mr-2" />
          Compose Message
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <SendIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">
              Messages Sent (30d)
            </p>
            <p className="text-xl font-bold text-slate-900">1,248</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <UsersIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Reach Rate</p>
            <p className="text-xl font-bold text-slate-900">98.5%</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <ClockIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Scheduled</p>
            <p className="text-xl font-bold text-slate-900">
              {messages.filter((m) => m.status === 'scheduled').length}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search messages by subject or content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
        <div className="flex space-x-2 w-full sm:w-auto">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm whitespace-nowrap">
            Automated Triggers
          </button>
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm whitespace-nowrap">
            Templates
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredMessages}
        emptyMessage="No messages found."
        onRowClick={(row) => setSelectedMessage(row)} />
      

      {/* Compose Modal */}
      <Modal
        isOpen={isComposeModalOpen}
        onClose={() => setIsComposeModalOpen(false)}
        title="Compose Message"
        maxWidth="max-w-2xl">
        
        <form onSubmit={handleSendMessage} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                To
              </label>
              <select
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
                
                <option value="all_students">All Students</option>
                <option value="all_staff">All Staff</option>
                <option value="pending_payments">
                  Students with Pending Payments
                </option>
                <option value="pending_docs">
                  Students with Pending Documents
                </option>
                <option value="custom">Custom Selection...</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Delivery Method
              </label>
              <select
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
                
                <option value="email">Email</option>
                <option value="in_app">In-App Notification</option>
                <option value="both">Both Email & In-App</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              required
              placeholder="Message subject"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Message Body
            </label>
            <textarea
              required
              rows={6}
              placeholder="Type your message here..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm resize-none">
            </textarea>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="schedule"
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
            
            <label
              htmlFor="schedule"
              className="ml-2 block text-sm text-slate-700">
              
              Schedule for later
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
              
              <SendIcon className="w-4 h-4 mr-2" />
              Send Message
            </button>
          </div>
        </form>
      </Modal>

      {/* View Message Modal */}
      <Modal
        isOpen={!!selectedMessage}
        onClose={() => setSelectedMessage(null)}
        title="Message Details"
        maxWidth="max-w-2xl">
        
        {selectedMessage &&
        <div className="space-y-6">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {selectedMessage.subject}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    To:{' '}
                    {selectedMessage.recipientIds.includes('all_students') ?
                  'All Students' :
                  selectedMessage.recipientIds.includes('all_staff') ?
                  'All Staff' :
                  `${selectedMessage.recipientIds.length} Users`}
                  </p>
                </div>
                <StatusBadge status={selectedMessage.status} />
              </div>
              <div className="flex items-center text-sm text-slate-500 mb-4">
                <ClockIcon className="w-4 h-4 mr-1" />
                {new Date(selectedMessage.sentAt).toLocaleString()}
                <span className="mx-2">•</span>
                <span className="uppercase">
                  {selectedMessage.type.replace('_', '-')}
                </span>
              </div>
              <div className="bg-white p-4 rounded-lg border border-slate-200 text-slate-700 whitespace-pre-wrap text-sm">
                {selectedMessage.body}
              </div>
            </div>
            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
              onClick={() => setSelectedMessage(null)}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              
                Close
              </button>
            </div>
          </div>
        }
      </Modal>
    </motion.div>);

};