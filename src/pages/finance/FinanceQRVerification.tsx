import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  QrCodeIcon,
  SearchIcon,
  CheckCircleIcon,
  XCircleIcon,
  AlertTriangleIcon } from
'lucide-react';
import { getPaymentsByStudent, getStudentById } from '../../data/mockData';
export const FinanceQRVerification = () => {
  const [receiptId, setReceiptId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<'idle' | 'valid' | 'invalid'>('idle');
  const [verifiedData, setVerifiedData] = useState<any>(null);
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiptId) return;
    setIsVerifying(true);
    setResult('idle');
    setTimeout(() => {
      setIsVerifying(false);
      // Mock verification logic: if it contains 'p1' or 'p2', it's valid
      if (
      receiptId.toLowerCase().includes('p1') ||
      receiptId.toLowerCase().includes('p2'))
      {
        const student = getStudentById('s1');
        setVerifiedData({
          studentName: student?.name,
          studentId: student?.studentId,
          amount: 15000,
          date: new Date().toISOString(),
          description: 'Fall 2023 Tuition',
          receiptNumber: receiptId.toUpperCase()
        });
        setResult('valid');
      } else {
        setResult('invalid');
      }
    }, 1000);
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
      className="max-w-3xl mx-auto space-y-6">
      
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <QrCodeIcon className="w-8 h-8 text-indigo-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">
          QR Receipt Verification
        </h1>
        <p className="text-slate-500 mt-2 max-w-lg mx-auto">
          Scan a student's QR code or enter the receipt ID manually to verify
          the authenticity of a payment.
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <form
          onSubmit={handleVerify}
          className="flex flex-col sm:flex-row gap-3">
          
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="w-5 h-5 text-slate-400" />
            </div>
            <input
              type="text"
              required
              placeholder="Enter Receipt ID (e.g., RCP-P1-4829)"
              value={receiptId}
              onChange={(e) => setReceiptId(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-base" />
            
          </div>
          <button
            type="submit"
            disabled={isVerifying || !receiptId}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-70 shadow-sm whitespace-nowrap">
            
            {isVerifying ? 'Verifying...' : 'Verify Receipt'}
          </button>
        </form>
      </div>

      {result === 'valid' && verifiedData &&
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        className="bg-emerald-50 border border-emerald-200 rounded-xl overflow-hidden shadow-sm">
        
          <div className="bg-emerald-600 p-4 text-white flex items-center justify-center">
            <CheckCircleIcon className="w-6 h-6 mr-2" />
            <h2 className="text-lg font-bold">Valid Official Receipt</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-emerald-700 uppercase tracking-wider font-semibold mb-1">
                Student Details
              </p>
              <p className="font-bold text-slate-900 text-lg">
                {verifiedData.studentName}
              </p>
              <p className="text-slate-600">{verifiedData.studentId}</p>
            </div>
            <div>
              <p className="text-xs text-emerald-700 uppercase tracking-wider font-semibold mb-1">
                Payment Details
              </p>
              <p className="font-bold text-slate-900 text-lg">
                ${verifiedData.amount.toLocaleString()}
              </p>
              <p className="text-slate-600">{verifiedData.description}</p>
            </div>
            <div className="col-span-full border-t border-emerald-200/50 pt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-emerald-700 uppercase tracking-wider font-semibold mb-1">
                  Receipt Number
                </p>
                <p className="font-mono text-slate-800">
                  {verifiedData.receiptNumber}
                </p>
              </div>
              <div>
                <p className="text-xs text-emerald-700 uppercase tracking-wider font-semibold mb-1">
                  Date Issued
                </p>
                <p className="text-slate-800">
                  {new Date(verifiedData.date).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      }

      {result === 'invalid' &&
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        className="bg-rose-50 border border-rose-200 rounded-xl overflow-hidden shadow-sm">
        
          <div className="bg-rose-600 p-4 text-white flex items-center justify-center">
            <XCircleIcon className="w-6 h-6 mr-2" />
            <h2 className="text-lg font-bold">Invalid Receipt</h2>
          </div>
          <div className="p-6 text-center">
            <AlertTriangleIcon className="w-12 h-12 text-rose-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-slate-900 mb-1">
              Record Not Found
            </h3>
            <p className="text-slate-600 mb-4">
              This receipt ID does not exist in the system or has been
              invalidated. Do not accept this as proof of payment.
            </p>
            <p className="text-sm font-mono text-slate-500 bg-white p-2 rounded border border-rose-100 inline-block">
              Attempted ID: {receiptId}
            </p>
          </div>
        </motion.div>
      }

      <div className="mt-12">
        <h3 className="text-sm font-semibold text-slate-900 mb-3 uppercase tracking-wider">
          Recent Verification Logs
        </h3>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-900">Time</th>
                <th className="px-4 py-3 font-semibold text-slate-900">
                  Receipt ID
                </th>
                <th className="px-4 py-3 font-semibold text-slate-900">
                  Result
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-3 text-slate-600">10 mins ago</td>
                <td className="px-4 py-3 font-mono text-slate-500">
                  RCP-P1-9928
                </td>
                <td className="px-4 py-3">
                  <span className="text-emerald-600 font-medium flex items-center">
                    <CheckCircleIcon className="w-3 h-3 mr-1" /> Valid
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-slate-600">1 hour ago</td>
                <td className="px-4 py-3 font-mono text-slate-500">
                  RCP-FAKE-123
                </td>
                <td className="px-4 py-3">
                  <span className="text-rose-600 font-medium flex items-center">
                    <XCircleIcon className="w-3 h-3 mr-1" /> Invalid
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>);

};