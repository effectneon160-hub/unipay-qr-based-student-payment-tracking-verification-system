import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCardIcon,
  SearchIcon,
  CheckCircleIcon,
  QrCodeIcon,
  DownloadIcon,
  MailIcon } from
'lucide-react';
import { QRCode } from '../../components/ui/QRCode';
import { useAuth } from '../../contexts/AuthContext';
import { mockStudents } from '../../data/mockData';
export const FinanceRecordPayment = () => {
  const { currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('Tuition Fee');
  const [method, setMethod] = useState('Bank Transfer');
  const [reference, setReference] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [receiptGenerated, setReceiptGenerated] = useState<any>(null);
  const filteredStudents = mockStudents.
  filter(
    (s) =>
    s.universityId === currentUser?.universityId && (
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.studentId.toLowerCase().includes(searchQuery.toLowerCase()))
  ).
  slice(0, 5);
  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !amount || !reference) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setReceiptGenerated({
        id: `RCP-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        student: selectedStudent,
        amount: parseFloat(amount),
        description,
        method,
        reference,
        date: new Date().toISOString()
      });
    }, 1500);
  };
  const resetForm = () => {
    setReceiptGenerated(null);
    setSelectedStudent(null);
    setAmount('');
    setReference('');
    setSearchQuery('');
  };
  if (receiptGenerated) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        className="max-w-2xl mx-auto space-y-6">
        
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircleIcon className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            Payment Recorded Successfully
          </h2>
          <p className="text-slate-500 mb-8">
            Official digital receipt with QR code has been generated.
          </p>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left mb-8">
            <div className="flex justify-between items-start mb-6 border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-bold text-slate-900">RECEIPT</h3>
                <p className="text-sm text-slate-500 font-mono">
                  #{receiptGenerated.id}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">
                  {new Date(receiptGenerated.date).toLocaleDateString()}
                </p>
                <p className="text-xs text-slate-500">
                  {new Date(receiptGenerated.date).toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                  Student
                </p>
                <p className="font-medium text-slate-900">
                  {receiptGenerated.student.name}
                </p>
                <p className="text-sm text-slate-600">
                  {receiptGenerated.student.studentId}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                  Payment Details
                </p>
                <p className="font-medium text-slate-900">
                  {receiptGenerated.description}
                </p>
                <p className="text-sm text-slate-600">
                  {receiptGenerated.method} (Ref: {receiptGenerated.reference})
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-lg border border-indigo-100">
              <span className="font-semibold text-indigo-900">Total Paid</span>
              <span className="text-xl font-bold text-indigo-700">
                ${receiptGenerated.amount.toLocaleString()}
              </span>
            </div>

            <div className="mt-6 flex justify-center">
              <div className="text-center">
                <QRCode receiptId={receiptGenerated.id} size="lg" />
                <p className="text-xs text-slate-500 mt-2">
                  Scan to verify authenticity
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center">
              <DownloadIcon className="w-4 h-4 mr-2" /> Download PDF
            </button>
            <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center justify-center">
              <MailIcon className="w-4 h-4 mr-2" /> Email to Student
            </button>
            <button
              onClick={resetForm}
              className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
              
              Record Another
            </button>
          </div>
        </div>
      </motion.div>);

  }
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
      
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Record Manual Payment
        </h1>
        <p className="text-slate-500 mt-1">
          Log bank transfers, cash, or external payments and generate a QR
          receipt.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50">
          <h2 className="text-lg font-semibold text-slate-900">
            1. Select Student
          </h2>
          {!selectedStudent &&
          <div className="mt-4 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="w-5 h-5 text-slate-400" />
              </div>
              <input
              type="text"
              placeholder="Search by name or student ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
            </div>
          }

          {searchQuery && !selectedStudent &&
          <div className="mt-2 bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
              {filteredStudents.length > 0 ?
            <ul className="divide-y divide-slate-100">
                  {filteredStudents.map((student) =>
              <li
                key={student.id}
                className="p-3 hover:bg-slate-50 cursor-pointer flex justify-between items-center"
                onClick={() => setSelectedStudent(student)}>
                
                      <div>
                        <p className="font-medium text-slate-900">
                          {student.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {student.studentId} • {student.major}
                        </p>
                      </div>
                      <button className="text-sm text-indigo-600 font-medium">
                        Select
                      </button>
                    </li>
              )}
                </ul> :

            <div className="p-4 text-center text-sm text-slate-500">
                  No students found.
                </div>
            }
            </div>
          }

          {selectedStudent &&
          <div className="mt-4 p-4 bg-white border border-indigo-200 rounded-lg flex justify-between items-center shadow-sm">
              <div className="flex items-center space-x-4">
                <img
                src={selectedStudent.avatar}
                alt={selectedStudent.name}
                className="w-10 h-10 rounded-full border border-slate-200" />
              
                <div>
                  <p className="font-bold text-slate-900">
                    {selectedStudent.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    {selectedStudent.studentId} • {selectedStudent.major}
                  </p>
                </div>
              </div>
              <button
              onClick={() => setSelectedStudent(null)}
              className="text-sm text-slate-500 hover:text-slate-700 underline">
              
                Change
              </button>
            </div>
          }
        </div>

        <div
          className={`p-6 transition-opacity ${!selectedStudent ? 'opacity-50 pointer-events-none' : ''}`}>
          
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            2. Payment Details
          </h2>
          <form onSubmit={handleRecordPayment} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Amount (USD)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 sm:text-sm">$</span>
                  </div>
                  <input
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="block w-full pl-7 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="0.00" />
                  
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Payment For
                </label>
                <select
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
                  
                  <option>Tuition Fee</option>
                  <option>Housing Fee</option>
                  <option>Library Fine</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Payment Method
                </label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
                  
                  <option>Bank Transfer</option>
                  <option>Cash Deposit</option>
                  <option>Cheque</option>
                  <option>External Gateway</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Bank Reference / Cheque No.
                </label>
                <input
                  type="text"
                  required
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="e.g. TRF-987654321" />
                
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                disabled={
                isProcessing || !selectedStudent || !amount || !reference
                }
                className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center disabled:opacity-70 shadow-sm">
                
                {isProcessing ?
                'Processing...' :

                <>
                    <QrCodeIcon className="w-4 h-4 mr-2" /> Generate QR Receipt
                  </>
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>);

};