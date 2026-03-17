import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LifeBuoyIcon,
  PlusIcon,
  MessageSquareIcon,
  SearchIcon,
  ChevronDownIcon,
  ChevronUpIcon } from
'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getTicketsByStudent } from '../../data/mockData';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
const faqs = [
{
  question: 'How do I request a tuition refund?',
  answer:
  'Tuition refunds can be requested through the Payments tab. Select the specific payment and click "Request Refund". Refunds are typically processed within 5-7 business days according to the university policy.'
},
{
  question: 'Why is my document verification pending?',
  answer:
  'Document verification usually takes 24-48 hours. During peak enrollment periods, it may take up to 5 business days. You will receive a notification once the status changes.'
},
{
  question: 'How do I change my major?',
  answer:
  'To change your major, you must submit a "Major Change Request" form through the Documents tab. Once approved by your academic advisor, your profile will be updated.'
},
{
  question: 'I forgot my password, how do I reset it?',
  answer:
  'You can reset your password from the login screen by clicking "Forgot Password". A reset link will be sent to your registered email address.'
}];

export const StudentSupport = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'tickets' | 'faq'>('tickets');
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const tickets = getTicketsByStudent(currentUser?.id || 's1');
  const ticketColumns = [
  {
    header: 'Ticket ID',
    accessor: (row: any) =>
    <span className="font-mono text-xs text-slate-500">
          {row.id.toUpperCase()}
        </span>

  },
  {
    header: 'Subject',
    accessor: (row: any) =>
    <span className="font-medium text-slate-900">{row.subject}</span>

  },
  {
    header: 'Category',
    accessor: 'category'
  },
  {
    header: 'Status',
    accessor: (row: any) =>
    <StatusBadge status={row.status.replace('_', ' ')} />

  },
  {
    header: 'Last Updated',
    accessor: (row: any) => new Date(row.updatedAt).toLocaleDateString()
  }];

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsTicketModalOpen(false);
      alert('Ticket submitted successfully. Support will respond shortly.');
    }, 1000);
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Support & Helpdesk
          </h1>
          <p className="text-slate-500 mt-1">
            Get help with technical issues, billing, or academic inquiries.
          </p>
        </div>
        <button
          onClick={() => setIsTicketModalOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          
          <PlusIcon className="w-4 h-4 mr-2" />
          Submit Ticket
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-200 px-4 flex space-x-6 bg-slate-50">
              <button
                onClick={() => setActiveTab('tickets')}
                className={`py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'tickets' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                
                My Tickets
              </button>
              <button
                onClick={() => setActiveTab('faq')}
                className={`py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'faq' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                
                Knowledge Base & FAQ
              </button>
            </div>

            <div className="p-0">
              {activeTab === 'tickets' &&
              <motion.div
                initial={{
                  opacity: 0
                }}
                animate={{
                  opacity: 1
                }}
                className="p-4">
                
                  <DataTable
                  columns={ticketColumns}
                  data={tickets}
                  emptyMessage="You have no support tickets." />
                
                </motion.div>
              }

              {activeTab === 'faq' &&
              <motion.div
                initial={{
                  opacity: 0
                }}
                animate={{
                  opacity: 1
                }}
                className="p-6 space-y-4">
                
                  <div className="relative mb-6">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <SearchIcon className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                    type="text"
                    placeholder="Search for answers..."
                    className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-50" />
                  
                  </div>

                  <div className="space-y-3">
                    {faqs.map((faq, index) =>
                  <div
                    key={index}
                    className="border border-slate-200 rounded-lg overflow-hidden transition-colors hover:border-indigo-200">
                    
                        <button
                      className="w-full px-4 py-4 text-left bg-white flex justify-between items-center focus:outline-none"
                      onClick={() =>
                      setOpenFaqIndex(
                        openFaqIndex === index ? null : index
                      )
                      }>
                      
                          <span className="font-medium text-slate-900 text-sm">
                            {faq.question}
                          </span>
                          {openFaqIndex === index ?
                      <ChevronUpIcon className="w-4 h-4 text-indigo-500" /> :

                      <ChevronDownIcon className="w-4 h-4 text-slate-400" />
                      }
                        </button>
                        {openFaqIndex === index &&
                    <div className="px-4 pb-4 pt-2 bg-slate-50 text-sm text-slate-600 border-t border-slate-100">
                            {faq.answer}
                          </div>
                    }
                      </div>
                  )}
                  </div>
                </motion.div>
              }
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl shadow-sm p-6 text-white">
            <LifeBuoyIcon className="w-10 h-10 text-indigo-200 mb-4" />
            <h3 className="text-xl font-bold mb-2">Need immediate help?</h3>
            <p className="text-indigo-100 text-sm mb-6">
              Our support team is available 24/7. For urgent matters regarding
              payments or enrollment, please call our hotline.
            </p>
            <div className="space-y-3">
              <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm border border-white/20">
                <p className="text-xs text-indigo-200 uppercase tracking-wider font-semibold mb-1">
                  Support Hotline
                </p>
                <p className="font-mono text-lg">+1 (800) 555-0199</p>
              </div>
              <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm border border-white/20">
                <p className="text-xs text-indigo-200 uppercase tracking-wider font-semibold mb-1">
                  Email Support
                </p>
                <p className="font-medium">help@unipay.edu</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isTicketModalOpen}
        onClose={() => !isSubmitting && setIsTicketModalOpen(false)}
        title="Submit a Support Ticket"
        maxWidth="max-w-lg">
        
        <form onSubmit={handleSubmitTicket} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Category
            </label>
            <select
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
              
              <option value="">Select a category...</option>
              <option value="billing">Billing & Payments</option>
              <option value="technical">Technical Support</option>
              <option value="academic">Academic & Enrollment</option>
              <option value="documents">Document Verification</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              required
              placeholder="Brief summary of your issue"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description
            </label>
            <textarea
              required
              rows={5}
              placeholder="Please provide as much detail as possible..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm resize-none">
            </textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Priority
            </label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
              <option value="low">Low - General inquiry</option>
              <option value="medium">Medium - Issue affecting my work</option>
              <option value="high">High - Urgent, cannot access system</option>
            </select>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsTicketModalOpen(false)}
              disabled={isSubmitting}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors disabled:opacity-50">
              
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center disabled:opacity-70">
              
              {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
            </button>
          </div>
        </form>
      </Modal>
    </div>);

};