import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon, XCircleIcon, EyeIcon, SearchIcon } from 'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { mockPayments, getStudentById } from '../../data/mockData';
export const FinancePendingPayments = () => {
  const { currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<any>(null);
  const pendingPayments = mockPayments.filter(
    (p) =>
    p.universityId === currentUser?.universityId && p.status === 'pending'
  );
  const filteredPayments = pendingPayments.filter((payment) => {
    const student = getStudentById(payment.studentId);
    return (
      student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.id.toLowerCase().includes(searchQuery.toLowerCase()));

  });
  const handleAction = (action: 'approve' | 'reject') => {
    if (action === 'reject') {
      const reason = prompt('Please enter a reason for rejection:');
      if (!reason) return;
    }
    alert(`Payment ${action}d successfully.`);
    setSelectedPayment(null);
  };
  const columns = [
  {
    header: 'Transaction ID',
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
    header: 'Actions',
    accessor: (row: any) =>
    <button
      onClick={() => setSelectedPayment(row)}
      className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-md text-xs font-medium hover:bg-indigo-100 transition-colors flex items-center">
      
          <EyeIcon className="w-3 h-3 mr-1" /> Review
        </button>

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
      
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Pending Payments Review
        </h1>
        <p className="text-slate-500 mt-1">
          Manually verify bank transfers and external payments.
        </p>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:max-w-md mb-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search by student name or transaction ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
        <DataTable
          columns={columns}
          data={filteredPayments}
          emptyMessage="No pending payments to review." />
        
      </div>

      <Modal
        isOpen={!!selectedPayment}
        onClose={() => setSelectedPayment(null)}
        title="Review Payment"
        maxWidth="max-w-2xl">
        
        {selectedPayment &&
        (() => {
          const student = getStudentById(selectedPayment.studentId);
          return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-2">
                        Student Information
                      </h3>
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                        <p className="font-medium text-slate-900">
                          {student?.name}
                        </p>
                        <p className="text-sm text-slate-600">
                          {student?.studentId}
                        </p>
                        <p className="text-sm text-slate-600">
                          {student?.email}
                        </p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-2">
                        Payment Details
                      </h3>
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-slate-500">Amount</span>
                          <span className="text-sm font-bold text-slate-900">
                            ${selectedPayment.amount.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-slate-500">
                            Description
                          </span>
                          <span className="text-sm text-slate-900">
                            {selectedPayment.description}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-slate-500">
                            Date Submitted
                          </span>
                          <span className="text-sm text-slate-900">
                            {new Date(selectedPayment.date).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-slate-500">
                            Transaction ID
                          </span>
                          <span className="text-sm font-mono text-slate-900">
                            {selectedPayment.id.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 mb-2">
                      Proof of Payment
                    </h3>
                    <div className="bg-slate-100 rounded-lg border border-slate-200 h-48 flex items-center justify-center border-dashed">
                      <div className="text-center">
                        <EyeIcon className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                        <p className="text-sm text-slate-500">
                          Bank Transfer Receipt.pdf
                        </p>
                        <button className="mt-2 text-xs text-indigo-600 font-medium hover:underline">
                          View Document
                        </button>
                      </div>
                    </div>
                    <div className="mt-3">
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Bank Reference Number
                      </label>
                      <input
                      type="text"
                      readOnly
                      value="TRF-2023-987654"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-sm font-mono" />
                    
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
                  <button
                  onClick={() => handleAction('reject')}
                  className="px-4 py-2 bg-white border border-rose-200 text-rose-700 rounded-lg text-sm font-medium hover:bg-rose-50 transition-colors flex items-center">
                  
                    <XCircleIcon className="w-4 h-4 mr-2" /> Reject Payment
                  </button>
                  <button
                  onClick={() => handleAction('approve')}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center shadow-sm">
                  
                    <CheckCircleIcon className="w-4 h-4 mr-2" /> Approve &
                    Generate QR Receipt
                  </button>
                </div>
              </div>);

        })()}
      </Modal>
    </motion.div>);

};