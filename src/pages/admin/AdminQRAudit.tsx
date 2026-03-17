import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  QrCodeIcon,
  SearchIcon,
  ShieldAlertIcon,
  CheckCircleIcon,
  XCircleIcon,
  DownloadIcon,
  EyeIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { StatsCard } from '../../components/ui/StatsCard';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import {
  getQRLogsByUniversity,
  mockPayments,
  getStudentById } from
'../../data/mockData';
import { QRCode } from '../../components/ui/QRCode';
export const AdminQRAudit = () => {
  const { currentUser } = useAuth();
  const universityId = currentUser?.universityId || 'u1';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const qrLogs = getQRLogsByUniversity(universityId);
  const validScans = qrLogs.filter((l) => l.status === 'valid').length;
  const invalidScans = qrLogs.filter((l) => l.status === 'invalid').length;
  const filteredLogs = qrLogs.filter(
    (log) =>
    log.receiptId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.scannedByIp.includes(searchQuery)
  );
  const columns = [
  {
    header: 'Timestamp',
    accessor: (row: any) => new Date(row.scannedAt).toLocaleString(),
    sortable: true
  },
  {
    header: 'Receipt ID',
    accessor: (row: any) =>
    <span className="font-mono text-xs text-slate-500">
          {row.receiptId}
        </span>

  },
  {
    header: 'Status',
    accessor: (row: any) =>
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${row.status === 'valid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}>
      
          {row.status === 'valid' ?
      <CheckCircleIcon className="w-3 h-3 mr-1" /> :

      <XCircleIcon className="w-3 h-3 mr-1" />
      }
          {row.status.toUpperCase()}
        </span>

  },
  {
    header: 'IP Address',
    accessor: 'scannedByIp'
  },
  {
    header: 'Actions',
    accessor: (row: any) =>
    <button
      onClick={() => setSelectedLog(row)}
      className="text-indigo-600 hover:text-indigo-800 flex items-center text-sm font-medium transition-colors">
      
          <EyeIcon className="w-4 h-4 mr-1" /> Details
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
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            QR Receipt Audit Logs
          </h1>
          <p className="text-slate-500 mt-1">
            Monitor receipt verification activity and detect suspicious scans.
          </p>
        </div>
        <button className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
          <DownloadIcon className="w-4 h-4 mr-2" />
          Export Audit Log
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Total Scans (30d)"
          value={qrLogs.length}
          icon={<QrCodeIcon className="w-6 h-6" />}
          change={12}
          changeType="positive" />
        
        <StatsCard
          title="Valid Verifications"
          value={validScans}
          icon={<CheckCircleIcon className="w-6 h-6" />}
          change={15}
          changeType="positive" />
        
        <StatsCard
          title="Invalid Attempts"
          value={invalidScans}
          icon={<ShieldAlertIcon className="w-6 h-6" />}
          change={invalidScans > 0 ? 5 : 0}
          changeType={invalidScans > 0 ? 'negative' : 'neutral'} />
        
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <h2 className="text-lg font-semibold text-slate-900">
            Verification Activity
          </h2>
          <div className="relative w-full sm:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search by Receipt ID or IP..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>
        </div>
        <DataTable
          columns={columns}
          data={filteredLogs}
          emptyMessage="No verification logs found." />
        
      </div>

      <Modal
        isOpen={!!selectedLog}
        onClose={() => setSelectedLog(null)}
        title="Verification Event Details"
        maxWidth="max-w-2xl">
        
        {selectedLog &&
        (() => {
          const payment = mockPayments.find(
            (p) => p.id === selectedLog.paymentId
          );
          const student = payment ? getStudentById(payment.studentId) : null;
          return (
            <div className="space-y-6">
                <div
                className={`p-4 rounded-xl border flex items-start space-x-4 ${selectedLog.status === 'valid' ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
                
                  <div
                  className={`p-2 rounded-full ${selectedLog.status === 'valid' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                  
                    {selectedLog.status === 'valid' ?
                  <CheckCircleIcon className="w-6 h-6" /> :

                  <XCircleIcon className="w-6 h-6" />
                  }
                  </div>
                  <div>
                    <h3
                    className={`text-lg font-bold ${selectedLog.status === 'valid' ? 'text-emerald-900' : 'text-rose-900'}`}>
                    
                      {selectedLog.status === 'valid' ?
                    'Successful Verification' :
                    'Failed Verification Attempt'}
                    </h3>
                    <p
                    className={`text-sm ${selectedLog.status === 'valid' ? 'text-emerald-700' : 'text-rose-700'}`}>
                    
                      Scanned on{' '}
                      {new Date(selectedLog.scannedAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3 border-b border-slate-100 pb-2">
                      Scan Metadata
                    </h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">
                          Receipt ID Scanned
                        </p>
                        <p className="font-mono text-sm text-slate-900 bg-slate-100 px-2 py-1 rounded inline-block mt-1">
                          {selectedLog.receiptId}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">
                          IP Address
                        </p>
                        <p className="font-medium text-slate-900">
                          {selectedLog.scannedByIp}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">
                          Device Info
                        </p>
                        <p className="font-medium text-slate-900">
                          {selectedLog.deviceInfo}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3 border-b border-slate-100 pb-2">
                      Associated Record
                    </h4>
                    {payment && student ?
                  <div className="space-y-3">
                        <div>
                          <p className="text-xs text-slate-500 uppercase tracking-wider">
                            Student
                          </p>
                          <p className="font-medium text-slate-900">
                            {student.name} ({student.studentId})
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase tracking-wider">
                            Payment Amount
                          </p>
                          <p className="font-medium text-slate-900">
                            ${payment.amount.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase tracking-wider">
                            Payment Date
                          </p>
                          <p className="font-medium text-slate-900">
                            {new Date(payment.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div> :

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-center">
                        <AlertTriangleIcon className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                        <p className="text-sm text-slate-600">
                          No matching payment record found in the database.
                        </p>
                      </div>
                  }
                  </div>
                </div>

                {selectedLog.status === 'valid' &&
              <div className="flex justify-center pt-4 border-t border-slate-100">
                    <div className="text-center">
                      <p className="text-xs text-slate-500 mb-2">QR Pattern</p>
                      <QRCode receiptId={selectedLog.receiptId} size="sm" />
                    </div>
                  </div>
              }

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                  onClick={() => setSelectedLog(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                  
                    Close
                  </button>
                </div>
              </div>);

        })()}
      </Modal>
    </motion.div>);

};