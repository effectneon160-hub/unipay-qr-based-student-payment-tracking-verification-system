import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquareIcon, SearchIcon, SendIcon } from 'lucide-react';
import { getStudentById } from '../../data/mockData';
const mockQueries = [
{
  id: 'q1',
  studentId: 's1',
  subject: 'Missing Receipt',
  status: 'open',
  date: '2023-10-25T10:00:00Z',
  messages: [
  {
    sender: 'student',
    text: 'I paid my tuition yesterday but havent received the QR receipt yet.'
  }]

},
{
  id: 'q2',
  studentId: 's2',
  subject: 'Refund Status',
  status: 'open',
  date: '2023-10-24T14:30:00Z',
  messages: [
  {
    sender: 'student',
    text: 'When will my housing deposit refund be processed?'
  }]

},
{
  id: 'q3',
  studentId: 's4',
  subject: 'Payment Failed',
  status: 'resolved',
  date: '2023-10-23T09:15:00Z',
  messages: [
  {
    sender: 'student',
    text: 'My card was declined but I have funds.'
  },
  {
    sender: 'agent',
    text: 'Please contact your bank, the transaction was blocked by them.'
  }]

}];

export const FinanceMessaging = () => {
  const [activeQuery, setActiveQuery] = useState(mockQueries[0]);
  const [replyText, setReplyText] = useState('');
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    alert('Reply sent to student. Automated notification triggered.');
    setReplyText('');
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
      className="h-[calc(100vh-8rem)] flex flex-col space-y-4">
      
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Student Queries</h1>
        <p className="text-slate-500 mt-1">
          Respond to questions regarding payments, receipts, and refunds.
        </p>
      </div>

      <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex">
        {/* Sidebar List */}
        <div className="w-1/3 border-r border-slate-200 flex flex-col bg-slate-50">
          <div className="p-4 border-b border-slate-200">
            <div className="relative">
              <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search queries..."
                className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-indigo-500 focus:border-indigo-500" />
              
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {mockQueries.map((query) => {
              const student = getStudentById(query.studentId);
              return (
                <div
                  key={query.id}
                  onClick={() => setActiveQuery(query)}
                  className={`p-4 border-b border-slate-100 cursor-pointer transition-colors ${activeQuery.id === query.id ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : 'hover:bg-white border-l-4 border-l-transparent'}`}>
                  
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-semibold text-slate-900 text-sm truncate">
                      {student?.name}
                    </span>
                    <span className="text-xs text-slate-500">
                      {new Date(query.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-700 truncate">
                    {query.subject}
                  </p>
                  <div className="mt-2 flex items-center">
                    <span
                      className={`w-2 h-2 rounded-full mr-2 ${query.status === 'open' ? 'bg-amber-500' : 'bg-emerald-500'}`}>
                    </span>
                    <span className="text-xs text-slate-500 capitalize">
                      {query.status}
                    </span>
                  </div>
                </div>);

            })}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {activeQuery ?
          <>
              <div className="p-4 border-b border-slate-200 bg-white flex justify-between items-center">
                <div>
                  <h2 className="font-bold text-slate-900">
                    {activeQuery.subject}
                  </h2>
                  <p className="text-sm text-slate-500">
                    Student: {getStudentById(activeQuery.studentId)?.name} (
                    {getStudentById(activeQuery.studentId)?.studentId})
                  </p>
                </div>
                <button className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                  Mark Resolved
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                {activeQuery.messages.map((msg, idx) =>
              <div
                key={idx}
                className={`flex ${msg.sender === 'student' ? 'justify-start' : 'justify-end'}`}>
                
                    <div
                  className={`max-w-[70%] rounded-2xl p-4 ${msg.sender === 'student' ? 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm' : 'bg-indigo-600 text-white rounded-tr-none shadow-md'}`}>
                  
                      <p className="text-sm">{msg.text}</p>
                    </div>
                  </div>
              )}
              </div>

              <div className="p-4 border-t border-slate-200 bg-white">
                <div className="mb-3 flex space-x-2 overflow-x-auto">
                  <button
                  onClick={() =>
                  setReplyText(
                    'Your payment has been verified and the QR receipt is now available in your dashboard.'
                  )
                  }
                  className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium hover:bg-slate-200 whitespace-nowrap">
                  
                    Template: Receipt Generated
                  </button>
                  <button
                  onClick={() =>
                  setReplyText(
                    'We have processed your refund. It should appear in your account within 5-7 business days.'
                  )
                  }
                  className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium hover:bg-slate-200 whitespace-nowrap">
                  
                    Template: Refund Processed
                  </button>
                </div>
                <form onSubmit={handleSend} className="flex space-x-3">
                  <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your response..."
                  className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                
                  <button
                  type="submit"
                  disabled={!replyText.trim()}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center">
                  
                    <SendIcon className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </> :

          <div className="flex-1 flex items-center justify-center text-slate-400">
              Select a query to view details
            </div>
          }
        </div>
      </div>
    </motion.div>);

};