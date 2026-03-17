import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CreditCardIcon,
  ReceiptIcon,
  CalendarIcon,
  AlertCircleIcon,
  CheckCircleIcon,
  PlusIcon,
  TrashIcon,
  DollarSignIcon,
  RefreshCwIcon,
  ArrowRightIcon,
  ClockIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { StatsCard } from '../../components/ui/StatsCard';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { getPaymentsByStudent, mockSubscriptions } from '../../data/mockData';
const mockPaymentMethods = [
{
  id: 'pm1',
  type: 'Visa',
  last4: '4242',
  expiry: '12/25',
  isDefault: true
},
{
  id: 'pm2',
  type: 'Mastercard',
  last4: '5555',
  expiry: '08/24',
  isDefault: false
}];

export const StudentPayments = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentDesc, setPaymentDesc] = useState('Tuition Fee Installment');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [savedMethods, setSavedMethods] = useState(mockPaymentMethods);
  const payments = getPaymentsByStudent(currentUser?.id || 's1');
  const subscriptions = mockSubscriptions.filter(
    (s) => s.studentId === (currentUser?.id || 's1')
  );
  const pendingPayments = payments.filter((p) => p.status === 'pending');
  const currentBalance = pendingPayments.reduce((sum, p) => sum + p.amount, 0);
  const upcomingDeadlines = [...pendingPayments].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const nextPaymentDue =
  upcomingDeadlines.length > 0 ?
  new Date(upcomingDeadlines[0].date).toLocaleDateString() :
  'No pending payments';
  const paymentColumns = [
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
    header: 'Status',
    accessor: (row: any) => <StatusBadge status={row.status} />
  },
  {
    header: 'Receipt',
    accessor: (row: any) =>
    row.status === 'success' ?
    <Link
      to="/student/receipts"
      className="text-indigo-600 hover:text-indigo-800 flex items-center text-sm font-medium">
      
            <ReceiptIcon className="w-4 h-4 mr-1" /> View Receipt
          </Link> :

    <span className="text-slate-400 text-sm">-</span>

  }];

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        setIsPaymentModalOpen(false);
        setPaymentSuccess(false);
        setPaymentAmount('');
      }, 2000);
    }, 1500);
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
            Payments & Billing
          </h1>
          <p className="text-slate-500 mt-1">
            Manage your tuition, fees, and subscriptions.
          </p>
        </div>
        <button
          onClick={() => setIsPaymentModalOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          
          <CreditCardIcon className="w-4 h-4 mr-2" />
          Make a Payment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Current Balance"
          value={`$${currentBalance.toLocaleString()}`}
          icon={<DollarSignIcon className="w-6 h-6" />}
          change={pendingPayments.length}
          changeType={currentBalance > 0 ? 'negative' : 'neutral'} />
        
        <StatsCard
          title="Next Payment Due"
          value={nextPaymentDue}
          icon={<CalendarIcon className="w-6 h-6" />} />
        
        <StatsCard
          title="Active Subscriptions"
          value={subscriptions.length}
          icon={<RefreshCwIcon className="w-6 h-6" />}
          change={0}
          changeType="neutral" />
        
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'overview' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
            
            Overview
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'history' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
            
            Payment History
          </button>
          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'subscriptions' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
            
            Subscriptions & Methods
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'overview' &&
        <motion.div
          key="overview"
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -10
          }}
          transition={{
            duration: 0.2
          }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
            {/* Make a Payment Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                <CreditCardIcon className="w-5 h-5 mr-2 text-indigo-600" />
                Quick Payment
              </h2>
              <form
              onSubmit={handlePaymentSubmit}
              className="space-y-4 flex-1 flex flex-col">
              
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Payment For
                  </label>
                  <select
                  value={paymentDesc}
                  onChange={(e) => setPaymentDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
                  
                    <option>
                      Current Balance (${currentBalance.toLocaleString()})
                    </option>
                    <option>Tuition Fee Installment</option>
                    <option>Housing Deposit</option>
                    <option>Library Fine</option>
                    <option>Other Fees</option>
                  </select>
                </div>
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
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="w-full pl-7 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="0.00" />
                  
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div
                    className={`border rounded-lg p-3 cursor-pointer flex items-center justify-center transition-colors ${paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 hover:border-slate-300'}`}
                    onClick={() => setPaymentMethod('card')}>
                    
                      <CreditCardIcon className="w-5 h-5 mr-2" />
                      <span className="text-sm font-medium">Credit Card</span>
                    </div>
                    <div
                    className={`border rounded-lg p-3 cursor-pointer flex items-center justify-center transition-colors ${paymentMethod === 'paypal' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 hover:border-slate-300'}`}
                    onClick={() => setPaymentMethod('paypal')}>
                    
                      <span className="text-sm font-bold italic">PayPal</span>
                    </div>
                  </div>
                </div>
                <div className="mt-auto pt-4">
                  <button
                  type="submit"
                  disabled={isProcessing || !paymentAmount}
                  className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 transition-colors">
                  
                    {isProcessing ?
                  <span className="flex items-center">
                        <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                        Processing...
                      </span> :

                  `Pay ${paymentAmount ? `$${paymentAmount}` : 'Now'}`
                  }
                  </button>
                </div>
              </form>
            </div>

            {/* Upcoming Deadlines Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center">
                  <ClockIcon className="w-5 h-5 mr-2 text-indigo-600" />
                  Upcoming Deadlines
                </h2>
                <Link
                to="/student/payments"
                className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
                
                  View All <ArrowRightIcon className="w-4 h-4 ml-1" />
                </Link>
              </div>
              <div className="space-y-4 flex-1">
                {upcomingDeadlines.length > 0 ?
              upcomingDeadlines.slice(0, 4).map((payment) =>
              <div
                key={payment.id}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                          <AlertCircleIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            {payment.description}
                          </p>
                          <p className="text-xs text-slate-500">
                            Due: {new Date(payment.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-slate-900">
                          ${payment.amount.toLocaleString()}
                        </p>
                        <button
                    onClick={() => {
                      setIsPaymentModalOpen(true);
                      setPaymentAmount(payment.amount.toString());
                      setPaymentDesc(payment.description);
                    }}
                    className="text-xs text-indigo-600 font-medium hover:text-indigo-800 mt-1">
                    
                          Pay Now
                        </button>
                      </div>
                    </div>
              ) :

              <div className="flex flex-col items-center justify-center h-full text-center py-8">
                    <CheckCircleIcon className="w-12 h-12 text-emerald-400 mb-3" />
                    <p className="text-slate-900 font-medium">
                      You're all caught up!
                    </p>
                    <p className="text-slate-500 text-sm mt-1">
                      No upcoming payments due.
                    </p>
                  </div>
              }
              </div>
            </div>
          </motion.div>
        }

        {activeTab === 'history' &&
        <motion.div
          key="history"
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -10
          }}
          transition={{
            duration: 0.2
          }}>
          
            <DataTable columns={paymentColumns} data={payments} />
          </motion.div>
        }

        {activeTab === 'subscriptions' &&
        <motion.div
          key="subscriptions"
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -10
          }}
          transition={{
            duration: 0.2
          }}
          className="space-y-8">
          
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Your Subscriptions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subscriptions.length > 0 ?
              subscriptions.map((sub, idx) =>
              <div
                key={sub.id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
                
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
                          <CalendarIcon className="w-6 h-6" />
                        </div>
                        <StatusBadge status={sub.status} />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {sub.planName}
                      </h3>
                      <div className="mt-2 flex items-baseline text-3xl font-bold text-slate-900">
                        ${sub.amount}
                        <span className="ml-1 text-sm font-medium text-slate-500">
                          /{sub.interval}
                        </span>
                      </div>
                      <div className="mt-4 pt-4 border-t border-slate-100 flex-1">
                        <p className="text-sm text-slate-600 flex items-center">
                          <AlertCircleIcon className="w-4 h-4 mr-2 text-slate-400" />
                          Next billing:{' '}
                          {new Date(sub.nextBillingDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="mt-6">
                        <button className="w-full py-2 px-4 border border-rose-200 text-rose-600 rounded-lg text-sm font-medium hover:bg-rose-50 transition-colors">
                          Cancel Subscription
                        </button>
                      </div>
                    </div>
              ) :

              <div className="col-span-full py-12 text-center bg-white rounded-xl border border-slate-200 border-dashed">
                    <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <h3 className="text-lg font-medium text-slate-900">
                      No active subscriptions
                    </h3>
                    <p className="text-slate-500 mt-1">
                      You don't have any recurring payments set up.
                    </p>
                  </div>
              }
              </div>
            </div>

            {/* Saved Payment Methods Section */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-slate-900">
                  Saved Payment Methods
                </h2>
                <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700 flex items-center">
                  <PlusIcon className="w-4 h-4 mr-1" /> Add Method
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedMethods.map((method) =>
              <div
                key={method.id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center justify-between">
                
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center border border-slate-200">
                        <CreditCardIcon className="w-5 h-5 text-slate-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {method.type} ending in {method.last4}
                        </p>
                        <p className="text-xs text-slate-500">
                          Expires {method.expiry}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {method.isDefault &&
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                          Default
                        </span>
                  }
                      <button
                    onClick={() =>
                    setSavedMethods(
                      savedMethods.filter((m) => m.id !== method.id)
                    )
                    }
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                    title="Remove">
                    
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
              )}
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>

      {/* Make Payment Modal */}
      <Modal
        isOpen={isPaymentModalOpen}
        onClose={() => !isProcessing && setIsPaymentModalOpen(false)}
        title="Make a Payment">
        
        {paymentSuccess ?
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="py-8 text-center">
          
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircleIcon className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Payment Successful!
            </h3>
            <p className="text-slate-500">
              Your receipt has been sent to your email.
            </p>
          </motion.div> :

        <form onSubmit={handlePaymentSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Payment For
              </label>
              <select
              value={paymentDesc}
              onChange={(e) => setPaymentDesc(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
              
                <option>
                  Current Balance (${currentBalance.toLocaleString()})
                </option>
                <option>Tuition Fee Installment</option>
                <option>Housing Deposit</option>
                <option>Library Fine</option>
                <option>Other Fees</option>
              </select>
            </div>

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
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                className="w-full pl-7 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="0.00" />
              
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Payment Method
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div
                className={`border rounded-lg p-3 cursor-pointer flex items-center justify-center transition-colors ${paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 hover:border-slate-300'}`}
                onClick={() => setPaymentMethod('card')}>
                
                  <CreditCardIcon className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium">Credit Card</span>
                </div>
                <div
                className={`border rounded-lg p-3 cursor-pointer flex items-center justify-center transition-colors ${paymentMethod === 'paypal' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 hover:border-slate-300'}`}
                onClick={() => setPaymentMethod('paypal')}>
                
                  <span className="text-sm font-bold italic">PayPal</span>
                </div>
              </div>
            </div>

            {paymentMethod === 'card' &&
          <div className="space-y-3 pt-2 border-t border-slate-100">
                <input
              type="text"
              placeholder="Card Number"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
            
                <div className="grid grid-cols-2 gap-3">
                  <input
                type="text"
                placeholder="MM/YY"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
              
                  <input
                type="text"
                placeholder="CVC"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
              
                </div>
              </div>
          }

            <div className="pt-4 border-t border-slate-100">
              <button
              type="submit"
              disabled={isProcessing || !paymentAmount}
              className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 transition-colors">
              
                {isProcessing ?
              <span className="flex items-center">
                    <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                    Processing...
                  </span> :

              `Pay ${paymentAmount ? `$${paymentAmount}` : ''}`
              }
              </button>
            </div>
          </form>
        }
      </Modal>
    </motion.div>);

};