import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpenIcon,
  ClockIcon,
  UsersIcon,
  CheckCircleIcon,
  DownloadIcon,
  SearchIcon,
  PlusCircleIcon } from
'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getCourses, getEnrollmentsByStudent } from '../../data/mockData';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
export const StudentCourses = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'enrolled' | 'browse'>('enrolled');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const allCourses = getCourses();
  const enrollments = getEnrollmentsByStudent(currentUser?.id || 's1');
  const enrolledCourseIds = enrollments.map((e) => e.courseId);
  const enrolledCourses = enrollments.map((enrollment) => {
    const course = allCourses.find((c) => c.id === enrollment.courseId);
    return {
      ...course,
      enrollment
    };
  });
  const availableCourses = allCourses.filter(
    (c) => !enrolledCourseIds.includes(c.id)
  );
  const filteredBrowseCourses = availableCourses.filter(
    (c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const handleEnroll = () => {
    setIsEnrolling(true);
    setTimeout(() => {
      setIsEnrolling(false);
      setIsEnrollModalOpen(false);
      // In a real app, we would update the backend and state here
      alert('Successfully enrolled in ' + selectedCourse?.code);
    }, 1500);
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Course Management
          </h1>
          <p className="text-slate-500 mt-1">
            View your current enrollments and browse new courses.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('enrolled')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'enrolled' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
            
            My Courses
          </button>
          <button
            onClick={() => setActiveTab('browse')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'browse' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
            
            Browse Catalog
          </button>
        </nav>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'enrolled' &&
        <motion.div
          key="enrolled"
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
            {enrolledCourses.length > 0 ?
          enrolledCourses.map((item: any, idx) =>
          <div
            key={idx}
            className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            
                  <div className="h-2 bg-indigo-500"></div>
                  <div className="p-5 flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                        {item.code}
                      </span>
                      <StatusBadge status={item.enrollment.status} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-500 mb-4">
                      {item.instructor}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-slate-600">
                        <ClockIcon className="w-4 h-4 mr-2 text-slate-400" />
                        {item.schedule}
                      </div>
                      <div className="flex items-center text-sm text-slate-600">
                        <BookOpenIcon className="w-4 h-4 mr-2 text-slate-400" />
                        {item.credits} Credits • {item.enrollment.semester}
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex justify-between items-center">
                    {item.enrollment.grade ?
              <span className="text-sm font-semibold text-slate-900">
                        Grade: {item.enrollment.grade}
                      </span> :

              <span className="text-sm text-slate-500">
                        In Progress
                      </span>
              }
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center transition-colors">
                      <DownloadIcon className="w-4 h-4 mr-1" /> Syllabus
                    </button>
                  </div>
                </div>
          ) :

          <div className="col-span-full py-12 text-center bg-white rounded-xl border border-slate-200 border-dashed">
                <BookOpenIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-slate-900">
                  No active enrollments
                </h3>
                <p className="text-slate-500 mt-1">
                  You are not currently enrolled in any courses.
                </p>
                <button
              onClick={() => setActiveTab('browse')}
              className="mt-4 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors">
              
                  Browse Catalog
                </button>
              </div>
          }
          </motion.div>
        }

        {activeTab === 'browse' &&
        <motion.div
          key="browse"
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
          className="space-y-6">
          
            <div className="relative max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-4 w-4 text-slate-400" />
              </div>
              <input
              type="text"
              placeholder="Search courses by name or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white shadow-sm" />
            
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBrowseCourses.length > 0 ?
            filteredBrowseCourses.map((course) =>
            <div
              key={course.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-5 flex flex-col">
              
                    <div className="flex justify-between items-start mb-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                        {course.code}
                      </span>
                      <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded-full border border-slate-100">
                        {course.credits} Credits
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">
                      {course.name}
                    </h3>
                    <p className="text-sm text-slate-500 mb-3">
                      {course.instructor}
                    </p>
                    <p className="text-sm text-slate-600 line-clamp-2 mb-4 flex-1">
                      {course.description}
                    </p>

                    <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                      <div className="flex items-center">
                        <UsersIcon className="w-4 h-4 mr-1.5" />
                        {course.enrolled}/{course.capacity}
                      </div>
                      <div className="flex items-center">
                        <ClockIcon className="w-4 h-4 mr-1.5" />
                        {course.schedule.split(' ')[0]}
                      </div>
                    </div>

                    <button
                onClick={() => {
                  setSelectedCourse(course);
                  setIsEnrollModalOpen(true);
                }}
                disabled={course.enrolled >= course.capacity}
                className="w-full py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center">
                
                      {course.enrolled >= course.capacity ?
                'Waitlist Full' :

                <>
                          <PlusCircleIcon className="w-4 h-4 mr-2" /> Enroll Now
                        </>
                }
                    </button>
                  </div>
            ) :

            <div className="col-span-full py-12 text-center bg-white rounded-xl border border-slate-200 border-dashed">
                  <SearchIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-lg font-medium text-slate-900">
                    No courses found
                  </h3>
                  <p className="text-slate-500 mt-1">
                    Try adjusting your search query.
                  </p>
                </div>
            }
            </div>
          </motion.div>
        }
      </AnimatePresence>

      {/* Enroll Modal */}
      <Modal
        isOpen={isEnrollModalOpen}
        onClose={() => !isEnrolling && setIsEnrollModalOpen(false)}
        title="Confirm Enrollment">
        
        {selectedCourse &&
        <div className="space-y-5">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h3 className="font-bold text-slate-900 text-lg">
                {selectedCourse.code}: {selectedCourse.name}
              </h3>
              <p className="text-slate-600 mt-1 text-sm">
                {selectedCourse.instructor}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-slate-500 block text-xs uppercase tracking-wider">
                    Schedule
                  </span>
                  <span className="font-medium text-slate-900">
                    {selectedCourse.schedule}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs uppercase tracking-wider">
                    Credits
                  </span>
                  <span className="font-medium text-slate-900">
                    {selectedCourse.credits}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-600">
              By enrolling in this course, you agree to the academic policies
              and tuition fee adjustments associated with these credits.
            </p>

            <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
              <button
              onClick={() => setIsEnrollModalOpen(false)}
              disabled={isEnrolling}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors disabled:opacity-50">
              
                Cancel
              </button>
              <button
              onClick={handleEnroll}
              disabled={isEnrolling}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center disabled:opacity-70">
              
                {isEnrolling ?
              <>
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
                  </> :

              'Confirm Enrollment'
              }
              </button>
            </div>
          </div>
        }
      </Modal>
    </div>);

};