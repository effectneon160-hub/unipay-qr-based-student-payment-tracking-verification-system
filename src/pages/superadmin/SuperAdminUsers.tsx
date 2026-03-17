import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SearchIcon,
  PlusIcon,
  EditIcon,
  TrashIcon,
  ShieldIcon,
  UserIcon,
  UsersIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { mockUsers, getUniversityById } from '../../data/mockData';
import { User, UserRole } from '../../types';
export const SuperAdminUsers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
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
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${row.role === UserRole.SUPERADMIN ? 'bg-purple-50 text-purple-700 border-purple-200' : row.role === UserRole.ADMIN ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
      
          {row.role === UserRole.SUPERADMIN &&
      <ShieldIcon className="w-3 h-3 mr-1" />
      }
          {row.role === UserRole.ADMIN &&
      <ShieldIcon className="w-3 h-3 mr-1" />
      }
          {row.role === UserRole.STUDENT &&
      <UserIcon className="w-3 h-3 mr-1" />
      }
          {row.role.charAt(0).toUpperCase() + row.role.slice(1)}
        </span>

  },
  {
    header: 'University',
    accessor: (row: User) => {
      if (!row.universityId)
      return <span className="text-slate-400 italic">Global</span>;
      const uni = getUniversityById(row.universityId);
      return <span className="text-slate-700">{uni?.name || 'Unknown'}</span>;
    }
  },
  {
    header: 'Status',
    accessor: () => <StatusBadge status="active" />
  },
  {
    header: 'Actions',
    accessor: (row: User) =>
    <div className="flex space-x-2">
          <button
        onClick={(e) => {
          e.stopPropagation();
          setSelectedUser(row);
          setIsUserModalOpen(true);
        }}
        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
        title="Edit User">
        
            <EditIcon className="w-4 h-4" />
          </button>
          <button
        onClick={(e) => {
          e.stopPropagation();
          alert('Delete user initiated');
        }}
        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
        title="Delete User">
        
            <TrashIcon className="w-4 h-4" />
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
          <h1 className="text-2xl font-bold text-slate-900">
            User & Role Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage global access and roles across all universities.
          </p>
        </div>
        <button
          onClick={() => {
            setSelectedUser(null);
            setIsUserModalOpen(true);
          }}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          
          <PlusIcon className="w-4 h-4 mr-2" />
          Create User
        </button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-full sm:w-auto overflow-x-auto">
          {[
          {
            id: 'all',
            label: 'All Users'
          },
          {
            id: UserRole.SUPERADMIN,
            label: 'Super Admins'
          },
          {
            id: UserRole.ADMIN,
            label: 'University Admins'
          },
          {
            id: UserRole.STUDENT,
            label: 'Students'
          }].
          map((tab) =>
          <button
            key={tab.id}
            onClick={() => setRoleFilter(tab.id)}
            className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize whitespace-nowrap transition-all ${roleFilter === tab.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
            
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
        emptyMessage="No users found."
        onRowClick={(row) => {
          setSelectedUser(row);
          setIsUserModalOpen(true);
        }} />
      

      <Modal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        title={selectedUser ? 'Edit User' : 'Create New User'}
        maxWidth="max-w-md">
        
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setIsUserModalOpen(false);
            alert('User saved');
          }}>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              defaultValue={selectedUser?.name}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              defaultValue={selectedUser?.email}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Role
            </label>
            <select
              required
              defaultValue={selectedUser?.role || UserRole.ADMIN}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
              
              <option value={UserRole.SUPERADMIN}>Super Admin</option>
              <option value={UserRole.ADMIN}>University Admin</option>
              <option value={UserRole.STUDENT}>Student</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              University Assignment
            </label>
            <select
              defaultValue={selectedUser?.universityId || ''}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
              
              <option value="">Global (No specific university)</option>
              <option value="u1">Stanford University</option>
              <option value="u2">Massachusetts Institute of Technology</option>
              <option value="u3">Harvard University</option>
            </select>
          </div>
          <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsUserModalOpen(false)}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              
              Save User
            </button>
          </div>
        </form>
      </Modal>
    </motion.div>);

};