import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircleIcon,
  XCircleIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
  AlertTriangleIcon } from
'lucide-react';
import {
  mockPayments,
  getStudentById,
  getUniversityById } from
'../data/mockData';
import { QRCode } from '../components/ui/QRCode';
export const VerifyReceipt = () => {
  const { receiptId } = useParams<{
    receiptId: string;
  }>();
  const [isVerifying, setIsVerifying] = useState(true);
  const [result, setResult] = useState<'valid' | 'invalid' | null>(null);
  const [paymentData, setPaymentData] = useState<any>(null);
  const [studentData, setStudentData] = useState<any>(null);
  const [universityData, setUniversityData] = useState<any>(null);
  useEffect(() => {
    // Simulate network request
    const timer = setTimeout(() => {
      if (!receiptId) {
        setResult('invalid');
        setIsVerifying(false);
        return;
      }
      // Mock logic: Extract payment ID from receipt ID (e.g., RCP-P1-4829 -> p1)
      const parts = receiptId.split('-');
      let paymentId = '';
      if (parts.length >= 2 && parts[0].toUpperCase() === 'RCP') {
        paymentId = parts[1].toLowerCase();
      } else {
        // Fallback for simple testing if they just pass 'p1'
        paymentId = receiptId.toLowerCase();
      }
      const payment = mockPayments.find(
        (p) => p.id === paymentId && p.status === 'success'
      );
      if (payment) {
        setPaymentData(payment);
        setStudentData(getStudentById(payment.studentId));
        setUniversityData(getUniversityById(payment.universityId));
        setResult('valid');
      } else {
        setResult('invalid');
      }
      setIsVerifying(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [receiptId]);
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Public Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sm:px-8">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:bg-indigo-700 transition-colors">
              <GraduationCapIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              UniPay
            </span>
          </Link>
          <div className="flex items-center text-slate-500 text-sm font-medium">
            <ShieldCheckIcon className="w-4 h-4 mr-1.5 text-emerald-500" />
            Secure Verification Portal
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-lg">
          {isVerifying ?
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            className="bg-white p-12 rounded-2xl shadow-xl border border-slate-200 text-center">
            
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                <ShieldCheckIcon className="w-8 h-8 text-indigo-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Verifying Receipt...
              </h2>
              <p className="text-slate-500">
                Checking secure database records for{' '}
                <span className="font-mono text-slate-700">{receiptId}</span>
              </p>
            </motion.div> :
          result === 'valid' && paymentData ?
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            
              <div className="bg-emerald-600 p-6 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSI+PC9yZWN0Pgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2Utb3BhY2l0eT0iMC4xIj48L3BhdGg+Cjwvc3ZnPg==')]"></div>
                <CheckCircleIcon className="w-16 h-16 mx-auto mb-3 relative z-10" />
                <h2 className="text-2xl font-bold relative z-10">
                  Valid Official Receipt
                </h2>
                <p className="text-emerald-100 mt-1 relative z-10">
                  This payment record has been verified.
                </p>
              </div>

              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold text-slate-900">
                    {universityData?.name}
                  </h3>
                  <p className="text-slate-500 text-sm">
                    {universityData?.location}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                    <span className="text-slate-500">Amount Paid</span>
                    <span className="text-2xl font-bold text-slate-900">
                      ${paymentData.amount.toLocaleString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                        Student Name
                      </p>
                      <p className="font-medium text-slate-900">
                        {studentData?.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                        Student ID
                      </p>
                      <p className="font-medium text-slate-900">
                        {studentData?.studentId}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                        Payment Date
                      </p>
                      <p className="font-medium text-slate-900">
                        {new Date(paymentData.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                        Description
                      </p>
                      <p className="font-medium text-slate-900">
                        {paymentData.description}
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                        Receipt ID
                      </p>
                      <p className="font-mono text-sm text-slate-700">
                        {receiptId}
                      </p>
                    </div>
                    <div className="shrink-0 ml-4">
                      <QRCode receiptId={receiptId || 'valid'} size="sm" />
                    </div>
                  </div>
                </div>

                <div className="mt-8 text-center text-xs text-slate-400">
                  <p>Verified on {new Date().toLocaleString()}</p>
                  <p className="mt-1">
                    This is a secure digital verification provided by UniPay.
                  </p>
                </div>
              </div>
            </motion.div> :

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            
              <div className="bg-rose-600 p-6 text-white text-center">
                <XCircleIcon className="w-16 h-16 mx-auto mb-3" />
                <h2 className="text-2xl font-bold">Invalid Receipt</h2>
                <p className="text-rose-100 mt-1">
                  This record could not be found.
                </p>
              </div>

              <div className="p-8 text-center">
                <AlertTriangleIcon className="w-12 h-12 text-rose-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Verification Failed
                </h3>
                <p className="text-slate-600 mb-6">
                  The receipt ID{' '}
                  <span className="font-mono font-medium text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded">
                    {receiptId}
                  </span>{' '}
                  does not exist in our secure database, or the payment was not
                  successful.
                </p>
                <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl text-sm text-left">
                  <p className="font-semibold mb-1">What does this mean?</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>The receipt may be forged or altered.</li>
                    <li>The payment may have failed or been refunded.</li>
                    <li>The receipt ID may have been typed incorrectly.</li>
                  </ul>
                </div>
                <div className="mt-8">
                  <Link
                  to="/"
                  className="text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
                  
                    Return to Homepage
                  </Link>
                </div>
              </div>
            </motion.div>
          }
        </div>
      </main>
    </div>);

};