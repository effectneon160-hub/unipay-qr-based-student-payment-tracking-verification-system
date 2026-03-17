import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SearchIcon,
  DownloadIcon,
  DollarSignIcon,
  ClockIcon,
  AlertCircleIcon,
  RotateCcwIcon,
  EyeIcon,
  CheckCircleIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { StatsCard } from '../../components/ui/StatsCard';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { getPaymentsByUniversity, getStudentById } from '../../data/mockData';
import { Payment, PaymentStatus } from '../../types';
export const AdminPayments = () => {
  const { currentUser } = useAuth();
  const universityId = currentUser?.universityId || 'u1';
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  // New states
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [showExportToast, setShowExportToast] = useState(false);
  const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);
  const [refundSuccess, setRefundSuccess] = useState(false);
  // Mock data
  const allPayments = getPaymentsByUniversity(universityId);
  const totalCollected = allPayments.
  filter((p) => p.status === PaymentStatus.SUCCESS).
  reduce((acc, curr) => acc + curr.amount, 0);
  const pendingAmount = allPayments.
  filter((p) => p.status === PaymentStatus.PENDING).
  reduce((acc, curr) => acc + curr.amount, 0);
  const failedCount = allPayments.filter(
    (p) => p.status === PaymentStatus.FAILED
  ).length;
  // Filter logic
  const filteredPayments = allPayments.filter((payment) => {
    const student = getStudentById(payment.studentId);
    const matchesTab = activeTab === 'all' || payment.status === activeTab;
    const matchesSearch =
    student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.description.toLowerCase().includes(searchQuery.toLowerCase());
    let matchesDate = true;
    if (fromDate || toDate) {
      const paymentDate = new Date(payment.date).getTime();
      const from = fromDate ? new Date(fromDate).getTime() : 0;
      const to = toDate ? new Date(toDate).getTime() + 86400000 : Infinity; // Add 1 day to include end date
      matchesDate = paymentDate >= from && paymentDate <= to;
    }
    return matchesTab && matchesSearch && matchesDate;
  });
  const columns = [
  {
    header: 'Student',
    accessor: (row: Payment) => {
      const student = getStudentById(row.studentId);
      return (
        <div>
            <div className="font-medium text-slate-900">{student?.name}</div>
            <div className="text-xs text-slate-500">{student?.studentId}</div>
          </div>);

    },
    sortable: true
  },
  {
    header: 'Description',
    accessor: 'description'
  },
  {
    header: 'Amount',
    accessor: (row: Payment) =>
    <span className="font-medium text-slate-900">
          ${row.amount.toLocaleString()}
        </span>,

    sortable: true
  },
  {
    header: 'Date',
    accessor: (row: Payment) => new Date(row.date).toLocaleDateString(),
    sortable: true
  },
  {
    header: 'Status',
    accessor: (row: Payment) => <StatusBadge status={row.status} />
  },
  {
    header: 'Type',
    accessor: (row: Payment) =>
    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
          {row.type === 'one_time' ? 'One-time' : 'Subscription'}
        </span>

  },
  {
    header: 'Actions',
    accessor: (row: Payment) =>
    <div className="flex space-x-2">
          <button
        onClick={(e) => {
          e.stopPropagation();
          setSelectedPayment(row);
        }}
        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
        title="View Details">
        
            <EyeIcon className="w-4 h-4" />
          </button>
          {row.status === PaymentStatus.FAILED &&
      <button
        onClick={(e) => {
          e.stopPropagation();
          alert('Retry payment initiated');
        }}
        className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded transition-colors"
        title="Retry Payment">
        
              <RotateCcwIcon className="w-4 h-4" />
            </button>
      }
        </div>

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
      className="space-y-6 relative">
      
      {/* Export Toast */}
      {showExportToast &&
      <motion.div
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          y: -20
        }}
        className="fixed top-20 right-8 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg shadow-lg flex items-center z-50">
        
          <CheckCircleIcon className="w-5 h-5 mr-2 text-emerald-600" />
          Export complete! File downloaded.
        </motion.div>
      }

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Payment Monitoring
          </h1>
          <p className="text-slate-500 mt-1">
            Track and manage student transactions.
          </p>
        </div>
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm disabled:opacity-70">
          
          {isExporting ?
          <>
              <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-slate-700"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24">
              
                <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4">
              </circle>
                <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
              </path>
              </svg>
              Exporting...
            </> :

          <>
              <DownloadIcon className="w-4 h-4 mr-2" />
              Export CSV
            </>
          }
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Total Collected"
          value={`$${totalCollected.toLocaleString()}`}
          icon={<DollarSignIcon className="w-6 h-6" />}
          change={12}
          changeType="positive"
          delay={0.1} />
        
        <StatsCard
          title="Pending Amount"
          value={`$${pendingAmount.toLocaleString()}`}
          icon={<ClockIcon className="w-6 h-6" />}
          change={5}
          changeType="negative"
          delay={0.2} />
        
        <StatsCard
          title="Failed Transactions"
          value={failedCount}
          icon={<AlertCircleIcon className="w-6 h-6" />}
          change={2}
          changeType="negative"
          delay={0.3} />
        
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-full lg:w-auto overflow-x-auto">
          {[
          'all',
          PaymentStatus.SUCCESS,
          PaymentStatus.PENDING,
          PaymentStatus.FAILED].
          map((tab) =>
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize whitespace-nowrap transition-all ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
            
              {tab}
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <div className="flex items-center space-x-2">
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              title="From Date" />
            
            <span className="text-slate-400">-</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              title="To Date" />
            
            {(fromDate || toDate) &&
            <button
              onClick={() => {
                setFromDate('');
                setToDate('');
              }}
              className="text-xs text-slate-500 hover:text-slate-700 underline">
              
                Clear
              </button>
            }
          </div>
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search student or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredPayments}
        emptyMessage="No payments found matching your criteria."
        onRowClick={(row) => setSelectedPayment(row)} />
      

      {/* Payment Detail Modal */}
      <Modal
        isOpen={!!selectedPayment}
        onClose={() => {
          setSelectedPayment(null);
          setIsRefundModalOpen(false);
        }}
        title="Payment Details">
        
        {selectedPayment &&
        (() => {
          const student = getStudentById(selectedPayment.studentId);
          if (isRefundModalOpen) {
            return (
              <div className="space-y-6 py-4">
                  {refundSuccess ?
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.9
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1
                  }}
                  className="text-center py-8">
                  
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircleIcon className="w-8 h-8 text-emerald-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        Refund Initiated Successfully
                      </h3>
                    </motion.div> :

                <>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <RotateCcwIcon className="w-8 h-8 text-rose-600" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">
                          Confirm Refund
                        </h3>
                        <p className="text-slate-600">
                          Are you sure you want to refund{' '}
                          <span className="font-bold text-slate-900">
                            ${selectedPayment.amount.toLocaleString()}
                          </span>{' '}
                          to{' '}
                          <span className="font-bold text-slate-900">
                            {student?.name}
                          </span>
                          ?
                        </p>
                      </div>
                      <div className="flex justify-center space-x-3 pt-4">
                        <button
                      onClick={() => setIsRefundModalOpen(false)}
                      className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                      
                          Cancel
                        </button>
                        <button
                      onClick={handleRefund}
                      className="px-6 py-2 bg-rose-600 text-white rounded-lg text-sm font-medium hover:bg-rose-700 transition-colors">
                      
                          Confirm Refund
                        </button>
                      </div>
                    </>
                }
                </div>);

          }
          return (
            <div className="space-y-6">
                <div className="flex justify-between items-start p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {student?.name}
                    </h3>
                    <p className="text-sm text-slate-500">{student?.email}</p>
                  </div>
                  <StatusBadge status={selectedPayment.status} />
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500 mb-1">Transaction ID</p>
                    <p className="font-medium text-slate-900 font-mono text-xs">
                      {selectedPayment.id}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1">Date & Time</p>
                    <p className="font-medium text-slate-900">
                      {new Date(selectedPayment.date).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1">Description</p>
                    <p className="font-medium text-slate-900">
                      {selectedPayment.description}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1">Payment Type</p>
                    <p className="font-medium text-slate-900 capitalize">
                      {selectedPayment.type.replace('_', '-')}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex justify-between items-center">
                  <span className="font-medium text-indigo-900">
                    Total Amount
                  </span>
                  <span className="text-2xl font-bold text-indigo-700">
                    ${selectedPayment.amount.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
                  <button
                  onClick={() => setSelectedPayment(null)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                  
                    Close
                  </button>
                  {selectedPayment.status === PaymentStatus.SUCCESS &&
                <>
                      <button
                    onClick={() => setIsRefundModalOpen(true)}
                    className="px-4 py-2 bg-rose-50 text-rose-600 border border-rose-200 rounded-lg text-sm font-medium hover:bg-rose-100 transition-colors flex items-center">
                    
                        <RotateCcwIcon className="w-4 h-4 mr-2" />
                        Issue Refund
                      </button>
                      <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center">
                        <DownloadIcon className="w-4 h-4 mr-2" />
                        Download Receipt
                      </button>
                    </>
                }
                  {selectedPayment.status === PaymentStatus.FAILED &&
                <button className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors flex items-center">
                      <RotateCcwIcon className="w-4 h-4 mr-2" />
                      Retry Payment
                    </button>
                }
                </div>
              </div>);

        })()}
      </Modal>
    </motion.div>);

};