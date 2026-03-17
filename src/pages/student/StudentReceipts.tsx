import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ReceiptIcon,
  DownloadIcon,
  QrCodeIcon,
  SearchIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  CopyIcon,
  DollarSignIcon,
  ClockIcon,
  FileTextIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { StatsCard } from '../../components/ui/StatsCard';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { QRCode } from '../../components/ui/QRCode';
import { useAuth } from '../../contexts/AuthContext';
import { getPaymentsByStudent, getUniversityById } from '../../data/mockData';
// Deterministic receipt ID generator
const getReceiptId = (paymentId: string) => {
  let hash = 0;
  for (let i = 0; i < paymentId.length; i++) {
    hash = (hash << 5) - hash + paymentId.charCodeAt(i);
    hash |= 0;
  }
  const suffix = Math.abs(hash).
  toString(36).
  substring(0, 4).
  toUpperCase().
  padStart(4, '0');
  return `RCP-${paymentId.toUpperCase()}-${suffix}`;
};
export const StudentReceipts = () => {
  const { currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const payments = getPaymentsByStudent(currentUser?.id || 's1');
  const successfulPayments = payments.filter((p) => p.status === 'success');
  const pendingPayments = payments.filter((p) => p.status === 'pending');
  const totalPaid = successfulPayments.reduce((sum, p) => sum + p.amount, 0);
  const totalPending = pendingPayments.reduce((sum, p) => sum + p.amount, 0);
  const filteredReceipts = successfulPayments.filter(
    (payment) =>
    payment.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    getReceiptId(payment.id).
    toLowerCase().
    includes(searchQuery.toLowerCase())
  );
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };
  const handleCopyLink = (receiptId: string) => {
    const url = `${window.location.origin}/verify/${receiptId}`;
    navigator.clipboard.writeText(url);
    showToast('Verification link copied to clipboard');
  };
  const handleDownloadPdf = () => {
    showToast('Preparing PDF download...');
    setTimeout(() => showToast('Receipt downloaded successfully'), 1500);
  };
  const columns = [
  {
    header: 'Receipt ID',
    accessor: (row: any) =>
    <span className="font-mono text-xs text-slate-500">
          {getReceiptId(row.id)}
        </span>

  },
  {
    header: 'Date',
    accessor: (row: any) => new Date(row.date).toLocaleDateString(),
    sortable: true
  },
  {
    header: 'Description',
    accessor: 'description'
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
    header: 'Actions',
    accessor: (row: any) =>
    <div className="flex space-x-3">
          <button
        onClick={() => setSelectedReceipt(row)}
        className="text-indigo-600 hover:text-indigo-800 flex items-center text-sm font-medium transition-colors">
        
            <ReceiptIcon className="w-4 h-4 mr-1" /> View
          </button>
          <button
        onClick={() => {
          setSelectedReceipt(row);
          setIsVerifyModalOpen(true);
        }}
        className="text-slate-500 hover:text-slate-700 flex items-center text-sm font-medium transition-colors">
        
            <QrCodeIcon className="w-4 h-4 mr-1" /> Verify
          </button>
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
      
      <AnimatePresence>
        {toastMessage &&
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
          className="fixed top-20 right-8 bg-slate-800 text-white px-4 py-3 rounded-lg shadow-lg flex items-center z-50 text-sm font-medium">
          
            <CheckCircleIcon className="w-4 h-4 mr-2 text-emerald-400" />
            {toastMessage}
          </motion.div>
        }
      </AnimatePresence>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Digital Receipts & Payment Tracking
        </h1>
        <p className="text-slate-500 mt-1">
          View, download, and verify your official payment receipts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Total Paid"
          value={`$${totalPaid.toLocaleString()}`}
          icon={<DollarSignIcon className="w-6 h-6" />}
          change={successfulPayments.length}
          changeType="positive" />
        
        <StatsCard
          title="Pending Balance"
          value={`$${totalPending.toLocaleString()}`}
          icon={<ClockIcon className="w-6 h-6" />}
          change={pendingPayments.length > 0 ? pendingPayments.length : 0}
          changeType={pendingPayments.length > 0 ? 'negative' : 'neutral'} />
        
        <StatsCard
          title="Official Receipts"
          value={successfulPayments.length}
          icon={<FileTextIcon className="w-6 h-6" />}
          change={0}
          changeType="neutral" />
        
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search receipts by description or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable
          columns={columns}
          data={filteredReceipts}
          emptyMessage="No receipts found." />
        
      </div>

      {/* Payment Timeline Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mt-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-6">
          Payment Timeline
        </h2>
        <div className="relative border-l-2 border-slate-100 ml-3 space-y-8">
          {payments.
          sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
          ).
          map((payment, index) =>
          <div key={payment.id} className="relative pl-6">
                <div
              className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white ${payment.status === 'success' ? 'bg-emerald-500' : payment.status === 'pending' ? 'bg-amber-500' : 'bg-rose-500'}`}>
            </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {payment.description}
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(payment.date).toLocaleDateString()} at{' '}
                      {new Date(payment.date).toLocaleTimeString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-900">
                      ${payment.amount.toLocaleString()}
                    </span>
                    <StatusBadge status={payment.status} />
                  </div>
                </div>
                {payment.status === 'success' &&
            <button
              onClick={() => setSelectedReceipt(payment)}
              className="mt-2 text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
              
                    <ReceiptIcon className="w-3 h-3 mr-1" /> View Receipt
                  </button>
            }
              </div>
          )}
        </div>
      </div>

      {/* Receipt Detail Modal */}
      <Modal
        isOpen={!!selectedReceipt && !isVerifyModalOpen}
        onClose={() => setSelectedReceipt(null)}
        title="Official Digital Receipt"
        maxWidth="max-w-2xl">
        
        {selectedReceipt &&
        (() => {
          const uni = getUniversityById(selectedReceipt.universityId);
          const receiptId = getReceiptId(selectedReceipt.id);
          return (
            <div className="space-y-6">
                <div className="bg-slate-50 p-6 sm:p-8 rounded-xl border border-slate-200">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-8 border-b border-slate-200 pb-6 gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-1">
                        {uni?.name || 'University'}
                      </h2>
                      <p className="text-slate-500 text-sm">
                        {uni?.location || 'Location'}
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <h3 className="text-xl font-bold text-indigo-600 mb-1 tracking-wider">
                        RECEIPT
                      </h3>
                      <p className="text-slate-500 text-sm font-mono bg-white px-2 py-1 rounded border border-slate-200 inline-block">
                        #{receiptId}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">
                        Billed To
                      </p>
                      <p className="font-medium text-slate-900 text-lg">
                        {currentUser?.name}
                      </p>
                      <p className="text-sm text-slate-600 mb-1">
                        ID: {currentUser?.id}
                      </p>
                      <p className="text-sm text-slate-600">
                        {currentUser?.email}
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">
                        Payment Details
                      </p>
                      <p className="font-medium text-slate-900">
                        {new Date(selectedReceipt.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-slate-600 mb-2">
                        {new Date(selectedReceipt.date).toLocaleTimeString()}
                      </p>
                      <StatusBadge status={selectedReceipt.status} />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-8">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="px-4 py-3 font-semibold text-slate-900">
                            Description
                          </th>
                          <th className="px-4 py-3 font-semibold text-slate-900 text-right">
                            Amount
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr>
                          <td className="px-4 py-4 text-slate-700">
                            {selectedReceipt.description}
                          </td>
                          <td className="px-4 py-4 text-slate-900 font-medium text-right">
                            ${selectedReceipt.amount.toLocaleString()}
                          </td>
                        </tr>
                      </tbody>
                      <tfoot className="bg-slate-50 border-t border-slate-200">
                        <tr>
                          <td className="px-4 py-4 font-bold text-slate-900 text-right uppercase tracking-wider text-xs">
                            Total Paid
                          </td>
                          <td className="px-4 py-4 font-bold text-indigo-600 text-right text-xl">
                            ${selectedReceipt.amount.toLocaleString()}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-xl border border-slate-200 gap-4">
                    <div className="flex items-center space-x-3 text-emerald-600">
                      <CheckCircleIcon className="w-6 h-6 shrink-0" />
                      <div>
                        <p className="font-bold text-sm">Payment Verified</p>
                        <p className="text-xs text-slate-500 text-emerald-700/70">
                          Recorded in secure database
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0">
                      <QRCode receiptId={receiptId} size="sm" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                  onClick={() => handleCopyLink(receiptId)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center justify-center">
                  
                    <CopyIcon className="w-4 h-4 mr-2 text-slate-400" /> Copy
                    Link
                  </button>
                  <button
                  onClick={handleDownloadPdf}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center shadow-sm">
                  
                    <DownloadIcon className="w-4 h-4 mr-2" /> Download PDF
                  </button>
                </div>
              </div>);

        })()}
      </Modal>

      {/* Verify QR Modal */}
      <Modal
        isOpen={isVerifyModalOpen}
        onClose={() => setIsVerifyModalOpen(false)}
        title="Verify Receipt Authenticity"
        maxWidth="max-w-sm">
        
        {selectedReceipt &&
        (() => {
          const receiptId = getReceiptId(selectedReceipt.id);
          const verifyUrl = `${window.location.origin}/verify/${receiptId}`;
          return (
            <div className="space-y-6 text-center">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 inline-block mx-auto">
                  <QRCode receiptId={receiptId} size="lg" />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">
                    Scan to Verify
                  </h3>
                  <p className="text-sm text-slate-500 px-4">
                    Anyone can scan this QR code with their smartphone camera to
                    instantly verify this payment.
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left space-y-3">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">
                      Receipt ID
                    </p>
                    <p className="font-mono text-sm text-slate-900 bg-white px-2 py-1 rounded border border-slate-200 inline-block">
                      {receiptId}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">
                      Verification URL
                    </p>
                    <div className="flex items-center gap-2">
                      <input
                      type="text"
                      readOnly
                      value={verifyUrl}
                      className="flex-1 text-xs text-slate-600 bg-white px-2 py-1.5 rounded border border-slate-200 truncate outline-none" />
                    
                      <button
                      onClick={() => handleCopyLink(receiptId)}
                      className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                      title="Copy Link">
                      
                        <CopyIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                  <Link
                  to={`/verify/${receiptId}`}
                  target="_blank"
                  className="w-full px-4 py-2.5 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors flex items-center justify-center">
                  
                    Open Verification Page{' '}
                    <ExternalLinkIcon className="w-4 h-4 ml-2" />
                  </Link>
                  <button
                  onClick={() => setIsVerifyModalOpen(false)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                  
                    Close
                  </button>
                </div>
              </div>);

        })()}
      </Modal>
    </motion.div>);

};