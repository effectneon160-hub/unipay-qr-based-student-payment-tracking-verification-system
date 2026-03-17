import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SearchIcon,
  UserPlusIcon,
  EditIcon,
  PowerIcon,
  ShieldIcon,
  MailIcon,
  ActivityIcon,
  DollarSignIcon,
  FileTextIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import {
  getUsersByUniversity,
  getUniversityById,
  getStudentById,
  getPaymentsByStudent,
  getDocumentsByStudent } from
'../../data/mockData';
import { User, UserRole } from '../../types';
export const AdminUsers = () => {
  const { currentUser } = useAuth();
  const universityId = currentUser?.universityId || 'u1';
  const university = getUniversityById(universityId);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isEditRoleModalOpen, setIsEditRoleModalOpen] = useState(false);
  // New states
  const [isUserDetailModalOpen, setIsUserDetailModalOpen] = useState(false);
  const [deactivatedUsers, setDeactivatedUsers] = useState<Set<string>>(
    new Set()
  );
  const [inviteEmail, setInviteEmail] = useState('');
  // Mock data
  const allUsers = getUsersByUniversity(universityId);
  const studentsCount = allUsers.filter(
    (u) => u.role === UserRole.STUDENT
  ).length;
  const adminsCount = allUsers.filter((u) => u.role === UserRole.ADMIN).length;
  const toggleUserStatus = (userId: string) => {
    setDeactivatedUsers((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(userId)) {
        newSet.delete(userId);
      } else {
        newSet.add(userId);
      }
      return newSet;
    });
  };
  // Filter logic
  const filteredUsers = allUsers.filter((user) => {
    const matchesTab = activeTab === 'all' || user.role === activeTab;
    const matchesSearch =
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });
  const columns = [
  {
    header: 'User',
    accessor: (row: User) =>
    <div className="flex items-center space-x-3">
          <img
        src={row.avatar || `https://ui-avatars.com/api/?name=${row.name}`}
        alt={row.name}
        className="w-8 h-8 rounded-full border border-slate-200" />
      
          <div>
            <div className="font-medium text-slate-900">{row.name}</div>
            <div className="text-xs text-slate-500">{row.email}</div>
          </div>
        </div>,

    sortable: true
  },
  {
    header: 'Role',
    accessor: (row: User) =>
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${row.role === UserRole.ADMIN ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
      
          {row.role === UserRole.ADMIN &&
      <ShieldIcon className="w-3 h-3 mr-1" />
      }
          {row.role.charAt(0).toUpperCase() + row.role.slice(1)}
        </span>

  },
  {
    header: 'Joined',
    accessor: () => 'Oct 12, 2023' // Mock date
  },
  {
    header: 'Status',
    accessor: (row: User) =>
    <StatusBadge
      status={deactivatedUsers.has(row.id) ? 'inactive' : 'active'} />


  },
  {
    header: 'Actions',
    accessor: (row: User) =>
    <div className="flex space-x-2">
          <button
        onClick={(e) => {
          e.stopPropagation();
          setSelectedUser(row);
          setIsEditRoleModalOpen(true);
        }}
        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
        title="Edit Role">
        
            <EditIcon className="w-4 h-4" />
          </button>
          <button
        onClick={(e) => {
          e.stopPropagation();
          toggleUserStatus(row.id);
        }}
        className={`p-1.5 rounded transition-colors ${deactivatedUsers.has(row.id) ? 'text-emerald-600 hover:bg-emerald-50' : 'text-slate-400 hover:text-rose-600 hover:bg-rose-50'}`}
        title={deactivatedUsers.has(row.id) ? 'Activate' : 'Deactivate'}>
        
            <PowerIcon className="w-4 h-4" />
          </button>
        </div>

  }];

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
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500 mt-1">
            Manage students and staff for {university?.name}.
          </p>
        </div>
        <button
          onClick={() => setIsAddUserModalOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          
          <UserPlusIcon className="w-4 h-4 mr-2" />
          Add User
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-full sm:w-auto overflow-x-auto">
          {[
          {
            id: 'all',
            label: `All (${allUsers.length})`
          },
          {
            id: UserRole.STUDENT,
            label: `Student (${studentsCount})`
          },
          {
            id: UserRole.ADMIN,
            label: `Admin (${adminsCount})`
          }].
          map((tab) =>
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
            
              {tab.label}
            </button>
          )}
        </div>

        <div className="relative w-full sm:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredUsers}
        emptyMessage="No users found matching your criteria."
        onRowClick={(row) => {
          setSelectedUser(row);
          setIsUserDetailModalOpen(true);
        }} />
      

      {/* User Detail Modal */}
      <Modal
        isOpen={isUserDetailModalOpen}
        onClose={() => setIsUserDetailModalOpen(false)}
        title="User Details"
        maxWidth="max-w-2xl">
        
        {selectedUser &&
        (() => {
          const isStudent = selectedUser.role === UserRole.STUDENT;
          const studentDetails = isStudent ?
          getStudentById(selectedUser.id) :
          null;
          const studentPayments = isStudent ?
          getPaymentsByStudent(selectedUser.id) :
          [];
          const studentDocs = isStudent ?
          getDocumentsByStudent(selectedUser.id) :
          [];
          const totalPaid = studentPayments.
          filter((p) => p.status === 'success').
          reduce((sum, p) => sum + p.amount, 0);
          return (
            <div className="space-y-6">
                <div className="flex items-start justify-between p-6 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center space-x-4">
                    <img
                    src={
                    selectedUser.avatar ||
                    `https://ui-avatars.com/api/?name=${selectedUser.name}&size=128`
                    }
                    alt={selectedUser.name}
                    className="w-16 h-16 rounded-full border-2 border-white shadow-sm" />
                  
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {selectedUser.name}
                      </h3>
                      <p className="text-slate-500 flex items-center mt-1">
                        <MailIcon className="w-4 h-4 mr-1.5" />
                        {selectedUser.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${selectedUser.role === UserRole.ADMIN ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                    
                      {selectedUser.role === UserRole.ADMIN &&
                    <ShieldIcon className="w-3 h-3 mr-1" />
                    }
                      {selectedUser.role.charAt(0).toUpperCase() +
                    selectedUser.role.slice(1)}
                    </span>
                    <StatusBadge
                    status={
                    deactivatedUsers.has(selectedUser.id) ?
                    'inactive' :
                    'active'
                    } />
                  
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500 mb-1">University</p>
                    <p className="font-medium text-slate-900">
                      {university?.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1">Joined Date</p>
                    <p className="font-medium text-slate-900">Oct 12, 2023</p>
                  </div>
                  {isStudent && studentDetails &&
                <>
                      <div>
                        <p className="text-slate-500 mb-1">Student ID</p>
                        <p className="font-medium text-slate-900">
                          {studentDetails.studentId}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500 mb-1">Major</p>
                        <p className="font-medium text-slate-900">
                          {studentDetails.major}
                        </p>
                      </div>
                    </>
                }
                </div>

                {isStudent &&
              <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border border-slate-200 rounded-xl bg-white shadow-sm flex items-center space-x-4">
                      <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
                        <DollarSignIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">
                          Total Paid
                        </p>
                        <p className="text-xl font-bold text-slate-900">
                          ${totalPaid.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="p-4 border border-slate-200 rounded-xl bg-white shadow-sm flex items-center space-x-4">
                      <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                        <FileTextIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">
                          Documents
                        </p>
                        <p className="text-xl font-bold text-slate-900">
                          {studentDocs.length} Submitted
                        </p>
                      </div>
                    </div>
                  </div>
              }

                <div>
                  <h4 className="font-semibold text-slate-900 flex items-center mb-4 border-b border-slate-100 pb-2">
                    <ActivityIcon className="w-4 h-4 mr-2 text-indigo-500" />
                    Recent Activity
                  </h4>
                  <div className="space-y-4 pl-2 border-l-2 border-slate-100 ml-2">
                    {[
                  {
                    action: 'Logged in to portal',
                    time: '2 hours ago'
                  },
                  {
                    action: isStudent ?
                    'Viewed payment history' :
                    'Approved a document',
                    time: 'Yesterday'
                  },
                  {
                    action: 'Updated profile settings',
                    time: '3 days ago'
                  },
                  {
                    action: 'Account created',
                    time: 'Oct 12, 2023'
                  }].
                  map((item, idx) =>
                  <div key={idx} className="relative pl-4">
                        <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-white" />
                        <p className="text-sm font-medium text-slate-900">
                          {item.action}
                        </p>
                        <p className="text-xs text-slate-500">{item.time}</p>
                      </div>
                  )}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <button
                  onClick={() => {
                    toggleUserStatus(selectedUser.id);
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${deactivatedUsers.has(selectedUser.id) ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-rose-50 text-rose-700 hover:bg-rose-100'}`}>
                  
                    {deactivatedUsers.has(selectedUser.id) ?
                  'Activate User' :
                  'Deactivate User'}
                  </button>
                  <div className="flex space-x-3">
                    <button
                    onClick={() => setIsUserDetailModalOpen(false)}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                    
                      Close
                    </button>
                    <button
                    onClick={() => {
                      setIsUserDetailModalOpen(false);
                      setIsEditRoleModalOpen(true);
                    }}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                    
                      Edit Role
                    </button>
                  </div>
                </div>
              </div>);

        })()}
      </Modal>

      {/* Add User Modal */}
      <Modal
        isOpen={isAddUserModalOpen}
        onClose={() => setIsAddUserModalOpen(false)}
        title="Add New User">
        
        <div className="space-y-6">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setIsAddUserModalOpen(false);
              alert('User added successfully');
            }}>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Role
              </label>
              <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
                <option value={UserRole.STUDENT}>Student</option>
                <option value={UserRole.ADMIN}>Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                University
              </label>
              <input
                type="text"
                disabled
                value={university?.name}
                className="w-full px-3 py-2 border border-slate-200 bg-slate-50 rounded-lg text-slate-500 sm:text-sm" />
              
            </div>
            <div className="pt-4 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setIsAddUserModalOpen(false)}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                
                Add User
              </button>
            </div>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-slate-500">
                Or invite via email
              </span>
            </div>
          </div>

          <div className="flex space-x-2">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MailIcon className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="email"
                placeholder="colleague@university.edu"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <button
              onClick={() => {
                if (inviteEmail) {
                  alert(`Invite sent to ${inviteEmail}`);
                  setInviteEmail('');
                }
              }}
              className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors whitespace-nowrap">
              
              Send Invite
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Role Modal */}
      <Modal
        isOpen={isEditRoleModalOpen}
        onClose={() => setIsEditRoleModalOpen(false)}
        title="Edit User Role">
        
        {selectedUser &&
        <div className="space-y-6">
            <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <img
              src={
              selectedUser.avatar ||
              `https://ui-avatars.com/api/?name=${selectedUser.name}`
              }
              alt={selectedUser.name}
              className="w-12 h-12 rounded-full border border-slate-200" />
            
              <div>
                <h3 className="font-semibold text-slate-900">
                  {selectedUser.name}
                </h3>
                <p className="text-sm text-slate-500">{selectedUser.email}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Assign Role
              </label>
              <div className="space-y-2">
                <label className="flex items-center p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                  <input
                  type="radio"
                  name="role"
                  defaultChecked={selectedUser.role === UserRole.STUDENT}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300" />
                
                  <span className="ml-3 block text-sm font-medium text-slate-900">
                    Student
                  </span>
                </label>
                <label className="flex items-center p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                  <input
                  type="radio"
                  name="role"
                  defaultChecked={selectedUser.role === UserRole.ADMIN}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300" />
                
                  <span className="ml-3 block text-sm font-medium text-slate-900">
                    Admin
                  </span>
                </label>
              </div>
            </div>
            <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
              <button
              onClick={() => setIsEditRoleModalOpen(false)}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              
                Cancel
              </button>
              <button
              onClick={() => {
                setIsEditRoleModalOpen(false);
                alert('Role updated');
              }}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              
                Save Changes
              </button>
            </div>
          </div>
        }
      </Modal>
    </motion.div>);

};