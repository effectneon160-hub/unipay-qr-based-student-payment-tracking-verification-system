import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCapIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  FileTextIcon,
  DownloadIcon,
  CreditCardIcon,
  BookOpenIcon,
  LockIcon } from
'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import {
  getPaymentsByStudent,
  getDocumentsByStudent,
  getEnrollmentsByStudent,
  getStudentById } from
'../../data/mockData';
import { StatsCard } from '../../components/ui/StatsCard';
export const StudentClearance = () => {
  const { currentUser } = useAuth();
  const studentData = getStudentById(currentUser?.id || 's1');
  const payments = getPaymentsByStudent(currentUser?.id || 's1');
  const documents = getDocumentsByStudent(currentUser?.id || 's1');
  const enrollments = getEnrollmentsByStudent(currentUser?.id || 's1');
  // Calculate clearance status
  const hasPendingPayments = payments.some(
    (p) => p.status === 'pending' || p.status === 'failed'
  );
  const hasPendingDocs = documents.some(
    (d) => d.status === 'pending' || d.status === 'rejected'
  );
  const requiredCredits = 120; // Mock requirement
  const earnedCredits =
  enrollments.filter((e) => e.status === 'completed').length * 3; // Mock 3 credits per completed course
  const hasRequiredCredits = earnedCredits >= requiredCredits;
  const isFullyCleared =
  !hasPendingPayments && !hasPendingDocs && hasRequiredCredits;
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
      className="space-y-6 max-w-5xl mx-auto">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Graduation Clearance
          </h1>
          <p className="text-slate-500 mt-1">
            Track your progress towards graduation and final clearance.
          </p>
        </div>
      </div>

      {/* Main Status Banner */}
      <div
        className={`p-6 rounded-2xl border ${isFullyCleared ? 'bg-emerald-50 border-emerald-200' : 'bg-indigo-50 border-indigo-200'} flex flex-col md:flex-row items-center md:items-start gap-6 shadow-sm`}>
        
        <div
          className={`p-4 rounded-full shrink-0 ${isFullyCleared ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-100 text-indigo-600'}`}>
          
          <GraduationCapIcon className="w-12 h-12" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2
            className={`text-2xl font-bold mb-2 ${isFullyCleared ? 'text-emerald-900' : 'text-indigo-900'}`}>
            
            {isFullyCleared ?
            'Congratulations! You are cleared for graduation.' :
            'Clearance in Progress'}
          </h2>
          <p
            className={`text-sm md:text-base ${isFullyCleared ? 'text-emerald-700' : 'text-indigo-700'}`}>
            
            {isFullyCleared ?
            'All financial, academic, and administrative requirements have been met. You can now download your final transcripts and graduation certificate.' :
            'You still have pending requirements to complete before you can be cleared for graduation. Please review the checklist below.'}
          </p>
        </div>
        {isFullyCleared &&
        <div className="shrink-0 flex flex-col gap-3 w-full md:w-auto">
            <button className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm flex items-center justify-center">
              <DownloadIcon className="w-4 h-4 mr-2" /> Official Transcript
            </button>
            <button className="px-6 py-2.5 bg-white border border-emerald-200 text-emerald-700 rounded-xl text-sm font-medium hover:bg-emerald-50 transition-colors shadow-sm flex items-center justify-center">
              <DownloadIcon className="w-4 h-4 mr-2" /> Digital Diploma
            </button>
          </div>
        }
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Earned Credits"
          value={`${earnedCredits} / ${requiredCredits}`}
          icon={<BookOpenIcon className="w-6 h-6" />}
          change={Math.round(earnedCredits / requiredCredits * 100)}
          changeType={hasRequiredCredits ? 'positive' : 'neutral'} />
        
        <StatsCard
          title="Pending Payments"
          value={payments.filter((p) => p.status === 'pending').length}
          icon={<CreditCardIcon className="w-6 h-6" />}
          changeType={hasPendingPayments ? 'negative' : 'positive'} />
        
        <StatsCard
          title="Pending Documents"
          value={
          documents.filter(
            (d) => d.status === 'pending' || d.status === 'rejected'
          ).length
          }
          icon={<FileTextIcon className="w-6 h-6" />}
          changeType={hasPendingDocs ? 'negative' : 'positive'} />
        
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="text-lg font-semibold text-slate-900">
            Clearance Checklist
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {/* Financial Clearance */}
          <div className="p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div
              className={`p-3 rounded-full shrink-0 ${!hasPendingPayments ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
              
              {!hasPendingPayments ?
              <CheckCircleIcon className="w-6 h-6" /> :

              <AlertCircleIcon className="w-6 h-6" />
              }
            </div>
            <div className="flex-1">
              <h4 className="text-base font-semibold text-slate-900 mb-1">
                Financial Clearance
              </h4>
              <p className="text-sm text-slate-500">
                All tuition, housing, and library fees must be paid in full.
              </p>
            </div>
            <div className="shrink-0">
              {!hasPendingPayments ?
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Cleared
                </span> :

              <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors">
                  Pay Balance
                </button>
              }
            </div>
          </div>

          {/* Academic Clearance */}
          <div className="p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div
              className={`p-3 rounded-full shrink-0 ${hasRequiredCredits ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
              
              {hasRequiredCredits ?
              <CheckCircleIcon className="w-6 h-6" /> :

              <AlertCircleIcon className="w-6 h-6" />
              }
            </div>
            <div className="flex-1">
              <h4 className="text-base font-semibold text-slate-900 mb-1">
                Academic Clearance
              </h4>
              <p className="text-sm text-slate-500">
                Complete all required credits for your major (
                {studentData?.major || 'Undeclared'}).
              </p>
            </div>
            <div className="shrink-0">
              {hasRequiredCredits ?
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Cleared
                </span> :

              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-amber-50 text-amber-700 border border-amber-200">
                  In Progress
                </span>
              }
            </div>
          </div>

          {/* Administrative Clearance */}
          <div className="p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div
              className={`p-3 rounded-full shrink-0 ${!hasPendingDocs ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
              
              {!hasPendingDocs ?
              <CheckCircleIcon className="w-6 h-6" /> :

              <AlertCircleIcon className="w-6 h-6" />
              }
            </div>
            <div className="flex-1">
              <h4 className="text-base font-semibold text-slate-900 mb-1">
                Administrative Clearance
              </h4>
              <p className="text-sm text-slate-500">
                All required documents verified and no outstanding disciplinary
                actions.
              </p>
            </div>
            <div className="shrink-0">
              {!hasPendingDocs ?
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Cleared
                </span> :

              <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors">
                  View Documents
                </button>
              }
            </div>
          </div>
        </div>
      </div>

      {/* Locked Documents Section */}
      {!isFullyCleared &&
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-8 text-center shadow-inner">
          <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <LockIcon className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            Final Documents Locked
          </h3>
          <p className="text-slate-500 max-w-md mx-auto">
            Your official transcript and digital diploma will be available to
            download here once all clearance requirements are met.
          </p>
        </div>
      }
    </motion.div>);

};