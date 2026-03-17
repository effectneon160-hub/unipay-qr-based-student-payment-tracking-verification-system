import React from 'react';
import { motion } from 'framer-motion';
import { BookOpenIcon, EditIcon } from 'lucide-react';
const feeStructures = [
{
  program: 'Computer Science (B.S.)',
  tuition: 15000,
  labFee: 500,
  techFee: 250
},
{
  program: 'Business Administration (B.B.A.)',
  tuition: 14000,
  labFee: 0,
  techFee: 150
},
{
  program: 'Mechanical Engineering (B.S.)',
  tuition: 16000,
  labFee: 800,
  techFee: 250
}];

export const FinanceCourseFees = () => {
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
        <h1 className="text-2xl font-bold text-slate-900">Programs & Fees</h1>
        <p className="text-slate-500 mt-1">
          Manage fee structures for different academic programs.
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3">
        <div className="shrink-0 mt-0.5">
          <BookOpenIcon className="w-5 h-5 text-amber-600" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-amber-900">
            Approval Required
          </h3>
          <p className="text-sm text-amber-700 mt-1">
            Changes to fee structures require University Admin approval before
            taking effect for students.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-900">
                Program
              </th>
              <th className="px-6 py-4 font-semibold text-slate-900">
                Base Tuition
              </th>
              <th className="px-6 py-4 font-semibold text-slate-900">
                Lab Fees
              </th>
              <th className="px-6 py-4 font-semibold text-slate-900">
                Tech Fees
              </th>
              <th className="px-6 py-4 font-semibold text-slate-900">Total</th>
              <th className="px-6 py-4 font-semibold text-slate-900">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {feeStructures.map((fee, idx) => {
              const total = fee.tuition + fee.labFee + fee.techFee;
              return (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {fee.program}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    ${fee.tuition.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    ${fee.labFee.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    ${fee.techFee.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 font-bold text-indigo-600">
                    ${total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() =>
                      alert(
                        'Editing fee structure requires admin approval workflow.'
                      )
                      }
                      className="text-indigo-600 hover:text-indigo-800 flex items-center font-medium">
                      
                      <EditIcon className="w-4 h-4 mr-1" /> Edit
                    </button>
                  </td>
                </tr>);

            })}
          </tbody>
        </table>
      </div>
    </motion.div>);

};