import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  RefreshCwIcon,
  SearchIcon,
  CheckCircleIcon,
  XCircleIcon,
  DownloadIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { getStudentById } from '../../data/mockData';
const mockRefundRequests = [
{
  id: 'ref1',
  paymentId: 'p1',
  studentId: 's1',
  amount: 1500,
  reason: 'Overpayment of tuition',
  date: '2023-10-20T10:00:00Z',
  status: 'pending'
},
{
  id: 'ref2',
  paymentId: 'p3',
  studentId: 's2',
  amount: 500,
  reason: 'Housing deposit return',
  date: '2023-10-18T14:30:00Z',
  status: 'pending'
},
{
  id: 'ref3',
  paymentId: 'p6',
  studentId: 's4',
  amount: 250,
  reason: 'Dropped course',
  date: '2023-10-15T09:15:00Z',
  status: 'approved'
}];

export const FinanceRefunds = () => {
  const { currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRefund, setSelectedRefund] = useState<any>(null);
  const filteredRefunds = mockRefundRequests.filter((refund) => {
    const student = getStudentById(refund.studentId);
    return (
      student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      refund.id.toLowerCase().includes(searchQuery.toLowerCase()));

  });
  const handleAction = (action: 'approve' | 'reject') => {
    if (action === 'reject') {
      const explanation = prompt(
        'Please provide an explanation for rejecting this refund:'
      );
      if (!explanation) return;
    }
    alert(
      `Refund ${action}d successfully. Student balance updated and QR receipt marked as refunded.`
    );
    setSelectedRefund(null);
  };
  const columns = [
  {
    header: 'Request ID',
    accessor: (row: any) =>
    <span className="font-mono text-xs text-slate-500">
          {row.id.toUpperCase()}
        </span>

  },
  {
    header: 'Student',
    accessor: (row: any) => {
      const student = getStudentById(row.studentId);
      return (
        <div>
            <div className="font-medium text-slate-900">
              {student?.name || 'Unknown'}
            </div>
            <div className="text-xs text-slate-500">{student?.studentId}</div>
          </div>);

    }
  },
  {
    header: 'Amount',
    accessor: (row: any) =>
    <span className="font-medium text-slate-900">
          ${row.amount.toLocaleString()}
        </span>

  },
  {
    header: 'Reason',
    accessor: 'reason'
  },
  {
    header: 'Status',
    accessor: (row: any) =>
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${row.status === 'approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : row.status === 'rejected' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
      
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </span>

  },
  {
    header: 'Actions',
    accessor: (row: any) =>
    row.status === 'pending' ?
    <button
      onClick={() => setSelectedRefund(row)}
      className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors">
      
            Review
          </button> :

    <span className="text-slate-400 text-sm">Processed</span>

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
            Refund Management
          </h1>
          <p className="text-slate-500 mt-1">
            Review and process student refund requests.
          </p>
        </div>
        <button className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
          <DownloadIcon className="w-4 h-4 mr-2" />
          Export Report
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:max-w-md mb-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search by student name or request ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
        <DataTable
          columns={columns}
          data={filteredRefunds}
          emptyMessage="No refund requests found." />
        
      </div>

      <Modal
        isOpen={!!selectedRefund}
        onClose={() => setSelectedRefund(null)}
        title="Review Refund Request"
        maxWidth="max-w-lg">
        
        {selectedRefund &&
        (() => {
          const student = getStudentById(selectedRefund.studentId);
          return (
            <div className="space-y-5">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start space-x-3">
                  <RefreshCwIcon className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-amber-900">
                      Refund Request: ${selectedRefund.amount.toLocaleString()}
                    </h3>
                    <p className="text-sm text-amber-700 mt-1">
                      Original Payment ID:{' '}
                      <span className="font-mono">
                        {selectedRefund.paymentId.toUpperCase()}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500 mb-1">Student</p>
                    <p className="font-medium text-slate-900">
                      {student?.name}
                    </p>
                    <p className="text-slate-600">{student?.studentId}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1">Date Requested</p>
                    <p className="font-medium text-slate-900">
                      {new Date(selectedRefund.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-slate-500 mb-1">Reason for Refund</p>
                    <p className="font-medium text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-100">
                      {selectedRefund.reason}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm text-slate-600">
                  <p className="font-medium text-slate-900 mb-2">
                    Impact of Approval:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      Student balance will be credited $
                      {selectedRefund.amount.toLocaleString()}
                    </li>
                    <li>Original QR receipt will be marked as "Refunded"</li>
                    <li>
                      Automated email notification will be sent to student
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
                  <button
                  onClick={() => handleAction('reject')}
                  className="px-4 py-2 bg-white border border-rose-200 text-rose-700 rounded-lg text-sm font-medium hover:bg-rose-50 transition-colors flex items-center">
                  
                    <XCircleIcon className="w-4 h-4 mr-2" /> Reject
                  </button>
                  <button
                  onClick={() => handleAction('approve')}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center shadow-sm">
                  
                    <CheckCircleIcon className="w-4 h-4 mr-2" /> Approve Refund
                  </button>
                </div>
              </div>);

        })()}
      </Modal>
    </motion.div>);

};