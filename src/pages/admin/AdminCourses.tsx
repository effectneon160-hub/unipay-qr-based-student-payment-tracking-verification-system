import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SearchIcon,
  PlusIcon,
  EditIcon,
  UsersIcon,
  BookOpenIcon,
  TrashIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { getCourses, getUniversityById } from '../../data/mockData';
import { Course } from '../../types';
export const AdminCourses = () => {
  const { currentUser } = useAuth();
  const universityId = currentUser?.universityId || 'u1';
  const university = getUniversityById(universityId);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const allCourses = getCourses(); // In a real app, filter by universityId
  const filteredCourses = allCourses.filter(
    (c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const columns = [
  {
    header: 'Course Code',
    accessor: (row: Course) =>
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
          {row.code}
        </span>,

    sortable: true
  },
  {
    header: 'Course Name',
    accessor: (row: Course) =>
    <span className="font-medium text-slate-900">{row.name}</span>,

    sortable: true
  },
  {
    header: 'Instructor',
    accessor: 'instructor'
  },
  {
    header: 'Credits',
    accessor: 'credits'
  },
  {
    header: 'Enrollment',
    accessor: (row: Course) =>
    <div className="flex items-center">
          <div className="w-full bg-slate-200 rounded-full h-2 mr-2 max-w-[60px]">
            <div
          className={`h-2 rounded-full ${row.enrolled >= row.capacity ? 'bg-rose-500' : 'bg-emerald-500'}`}
          style={{
            width: `${Math.min(row.enrolled / row.capacity * 100, 100)}%`
          }}>
        </div>
          </div>
          <span className="text-xs text-slate-600">
            {row.enrolled}/{row.capacity}
          </span>
        </div>

  },
  {
    header: 'Actions',
    accessor: (row: Course) =>
    <div className="flex space-x-2">
          <button
        onClick={(e) => {
          e.stopPropagation();
          setSelectedCourse(row);
          setIsCourseModalOpen(true);
        }}
        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
        title="Edit Course">
        
            <EditIcon className="w-4 h-4" />
          </button>
          <button
        onClick={(e) => {
          e.stopPropagation();
          alert('Delete course initiated');
        }}
        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
        title="Delete Course">
        
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>

  }];

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCourseModalOpen(false);
    alert('Course saved successfully');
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
            Course & Program Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage academic offerings and track enrollments for{' '}
            {university?.name}.
          </p>
        </div>
        <button
          onClick={() => {
            setSelectedCourse(null);
            setIsCourseModalOpen(true);
          }}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <BookOpenIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Courses</p>
            <p className="text-xl font-bold text-slate-900">
              {allCourses.length}
            </p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <UsersIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">
              Total Enrollments
            </p>
            <p className="text-xl font-bold text-slate-900">
              {allCourses.reduce((acc, curr) => acc + curr.enrolled, 0)}
            </p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <UsersIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Avg. Fill Rate</p>
            <p className="text-xl font-bold text-slate-900">
              {Math.round(
                allCourses.reduce((acc, curr) => acc + curr.enrolled, 0) /
                allCourses.reduce((acc, curr) => acc + curr.capacity, 0) *
                100
              )}
              %
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search courses by name, code, or instructor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
        <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm whitespace-nowrap">
          Batch Upload
        </button>
      </div>

      <DataTable
        columns={columns}
        data={filteredCourses}
        emptyMessage="No courses found matching your criteria."
        onRowClick={(row) => {
          setSelectedCourse(row);
          setIsCourseModalOpen(true);
        }} />
      

      <Modal
        isOpen={isCourseModalOpen}
        onClose={() => setIsCourseModalOpen(false)}
        title={selectedCourse ? 'Edit Course' : 'Add New Course'}
        maxWidth="max-w-2xl">
        
        <form onSubmit={handleSaveCourse} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Course Code
              </label>
              <input
                type="text"
                required
                defaultValue={selectedCourse?.code}
                placeholder="e.g. CS101"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Credits
              </label>
              <input
                type="number"
                required
                min="1"
                max="6"
                defaultValue={selectedCourse?.credits}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Course Name
            </label>
            <input
              type="text"
              required
              defaultValue={selectedCourse?.name}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Instructor
              </label>
              <input
                type="text"
                required
                defaultValue={selectedCourse?.instructor}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Capacity
              </label>
              <input
                type="number"
                required
                min="1"
                defaultValue={selectedCourse?.capacity}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Schedule
            </label>
            <input
              type="text"
              required
              defaultValue={selectedCourse?.schedule}
              placeholder="e.g. Mon/Wed 10:00 AM - 11:30 AM"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description
            </label>
            <textarea
              required
              rows={3}
              defaultValue={selectedCourse?.description}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm resize-none">
            </textarea>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsCourseModalOpen(false)}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              
              {selectedCourse ? 'Save Changes' : 'Create Course'}
            </button>
          </div>
        </form>
      </Modal>
    </motion.div>);

};