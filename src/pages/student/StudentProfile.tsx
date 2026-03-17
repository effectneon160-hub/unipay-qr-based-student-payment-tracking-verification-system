import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  UserIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  BookOpenIcon,
  ShieldIcon,
  CheckCircleIcon,
  BellIcon,
  CreditCardIcon,
  ActivityIcon,
  AlertTriangleIcon } from
'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getStudentById } from '../../data/mockData';
import { Modal } from '../../components/ui/Modal';
export const StudentProfile = () => {
  const { currentUser } = useAuth();
  const studentData = getStudentById(currentUser?.id || 's1');
  const [isEditing, setIsEditing] = useState(false);
  const [showToast, setShowToast] = useState(false);
  // New states for added functionality
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [paymentAlerts, setPaymentAlerts] = useState(true);
  const [docUpdates, setDocUpdates] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const handleSave = () => {
    setIsEditing(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };
  return (
    <div className="max-w-4xl mx-auto space-y-6 relative">
      {/* Toast Notification */}
      {showToast &&
      <motion.div
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          y: -20
        }}
        className="fixed top-20 right-8 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg shadow-lg flex items-center z-50">
        
          <CheckCircleIcon className="w-5 h-5 mr-2 text-emerald-600" />
          Profile updated successfully
        </motion.div>
      }

      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
          <p className="text-slate-500 mt-1">
            Manage your personal and academic information.
          </p>
        </div>
        <button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm ${isEditing ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}`}>
          
          {isEditing ? 'Save Changes' : 'Edit Profile'}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Header Cover */}
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>

        <div className="px-6 sm:px-8 pb-8 relative">
          {/* Avatar */}
          <div className="-mt-12 mb-6 flex items-end">
            <img
              src={
              currentUser?.avatar ||
              `https://ui-avatars.com/api/?name=${currentUser?.name}&size=128`
              }
              alt="Profile"
              className="w-24 h-24 rounded-xl border-4 border-white shadow-md bg-white object-cover" />
            
            <div className="ml-4 pb-2">
              <h2 className="text-2xl font-bold text-slate-900">
                {currentUser?.name}
              </h2>
              <p className="text-slate-500 font-medium">
                {studentData?.studentId || 'STU-XXXXX'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Personal Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-900 flex items-center border-b border-slate-100 pb-2">
                <UserIcon className="w-5 h-5 mr-2 text-indigo-500" />
                Personal Information
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  {isEditing ?
                  <input
                    type="text"
                    defaultValue={currentUser?.name}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-indigo-500 focus:border-indigo-500" /> :


                  <p className="text-slate-900 font-medium">
                      {currentUser?.name}
                    </p>
                  }
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  {isEditing ?
                  <input
                    type="email"
                    defaultValue={currentUser?.email}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-indigo-500 focus:border-indigo-500" /> :


                  <p className="text-slate-900 font-medium flex items-center">
                      <MailIcon className="w-4 h-4 mr-2 text-slate-400" />
                      {currentUser?.email}
                    </p>
                  }
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
                    Phone Number
                  </label>
                  {isEditing ?
                  <input
                    type="tel"
                    defaultValue="+1 (555) 123-4567"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-indigo-500 focus:border-indigo-500" /> :


                  <p className="text-slate-900 font-medium flex items-center">
                      <PhoneIcon className="w-4 h-4 mr-2 text-slate-400" />
                      +1 (555) 123-4567
                    </p>
                  }
                </div>
              </div>
            </div>

            {/* Academic Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-900 flex items-center border-b border-slate-100 pb-2">
                <BookOpenIcon className="w-5 h-5 mr-2 text-indigo-500" />
                Academic Information
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
                    Major / Program
                  </label>
                  <p className="text-slate-900 font-medium">
                    {studentData?.major || 'Undeclared'}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
                    Enrollment Year
                  </label>
                  <p className="text-slate-900 font-medium">
                    {studentData?.enrollmentYear || '2023'}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
                    Current Status
                  </label>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                    Active Student
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center mb-4">
              <ShieldIcon className="w-5 h-5 mr-2 text-indigo-500" />
              Security & Authentication
            </h3>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex justify-between items-center">
              <div>
                <p className="font-medium text-slate-900">Password</p>
                <p className="text-sm text-slate-500">
                  Last changed 3 months ago
                </p>
              </div>
              <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                Change Password
              </button>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center mb-4">
              <BellIcon className="w-5 h-5 mr-2 text-indigo-500" />
              Notification Preferences
            </h3>
            <div className="space-y-4">
              {[
              {
                id: 'emailNotifs',
                label: 'Email Notifications',
                desc: 'Receive email updates for payments and documents',
                state: emailNotifs,
                setter: setEmailNotifs
              },
              {
                id: 'paymentAlerts',
                label: 'Payment Alerts',
                desc: 'Get notified about upcoming and failed payments',
                state: paymentAlerts,
                setter: setPaymentAlerts
              },
              {
                id: 'docUpdates',
                label: 'Document Updates',
                desc: 'Alerts when document status changes',
                state: docUpdates,
                setter: setDocUpdates
              },
              {
                id: 'marketing',
                label: 'Marketing',
                desc: 'Product updates and newsletter',
                state: marketing,
                setter: setMarketing
              }].
              map((item) =>
              <div
                key={item.id}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                
                  <div>
                    <p className="font-medium text-slate-900">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={item.state}
                    onChange={() => item.setter(!item.state)} />
                  
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Connected Payment Methods */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center mb-4">
              <CreditCardIcon className="w-5 h-5 mr-2 text-indigo-500" />
              Payment Methods
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center font-bold text-slate-600 text-xs border border-slate-200">
                    VISA
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 flex items-center">
                      Visa ending in 4242
                      <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                        Default
                      </span>
                    </p>
                    <p className="text-sm text-slate-500">Expires 12/25</p>
                  </div>
                </div>
                <button
                  onClick={() => window.confirm('Remove this payment method?')}
                  className="text-sm font-medium text-rose-600 hover:text-rose-700">
                  
                  Remove
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center font-bold text-slate-600 text-xs border border-slate-200">
                    MC
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">
                      Mastercard ending in 8888
                    </p>
                    <p className="text-sm text-slate-500">Expires 06/26</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                    Set Default
                  </button>
                  <button
                    onClick={() =>
                    window.confirm('Remove this payment method?')
                    }
                    className="text-sm font-medium text-rose-600 hover:text-rose-700">
                    
                    Remove
                  </button>
                </div>
              </div>
              <button className="w-full py-3 border-2 border-dashed border-slate-300 rounded-xl text-sm font-medium text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors flex items-center justify-center">
                <CreditCardIcon className="w-4 h-4 mr-2" />
                Add Payment Method
              </button>
            </div>
          </div>

          {/* Recent Activity Log */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center mb-4">
              <ActivityIcon className="w-5 h-5 mr-2 text-indigo-500" />
              Recent Activity
            </h3>
            <div className="relative pl-4 border-l-2 border-slate-100 space-y-6 ml-2">
              {[
              {
                action: 'Logged in from Chrome on Mac',
                time: '2 hours ago',
                color: 'bg-blue-500'
              },
              {
                action: 'Uploaded Medical_Clearance.pdf',
                time: 'Yesterday',
                color: 'bg-emerald-500'
              },
              {
                action: 'Paid $15,000 for Fall Tuition',
                time: '3 days ago',
                color: 'bg-emerald-500'
              },
              {
                action: 'Updated profile information',
                time: '1 week ago',
                color: 'bg-amber-500'
              },
              {
                action: 'Changed password',
                time: '2 weeks ago',
                color: 'bg-blue-500'
              }].
              map((item, idx) =>
              <div key={idx} className="relative">
                  <div
                  className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full ${item.color} ring-4 ring-white`} />
                
                  <p className="text-sm font-medium text-slate-900">
                    {item.action}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.time}</p>
                </div>
              )}
            </div>
          </div>

          {/* Danger Zone */}
          <div className="mt-12 pt-6 border-t border-slate-100">
            <div className="bg-rose-50/50 border border-rose-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-rose-900 flex items-center mb-2">
                <AlertTriangleIcon className="w-5 h-5 mr-2 text-rose-600" />
                Danger Zone
              </h3>
              <p className="text-sm text-rose-700 mb-4">
                Once you delete your account, there is no going back. Please be
                certain.
              </p>
              <button
                onClick={() => setIsDeleteModalOpen(true)}
                className="px-4 py-2 bg-rose-600 text-white rounded-lg text-sm font-medium hover:bg-rose-700 transition-colors shadow-sm">
                
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Account Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeleteConfirmText('');
        }}
        title="Delete Account">
        
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to delete your account? This action cannot be
            undone.
          </p>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Type <span className="font-bold text-rose-600">DELETE</span> to
              confirm
            </label>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-rose-500 focus:border-rose-500 sm:text-sm"
              placeholder="DELETE" />
            
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => {
                setIsDeleteModalOpen(false);
                setDeleteConfirmText('');
              }}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              
              Cancel
            </button>
            <button
              disabled={deleteConfirmText !== 'DELETE'}
              onClick={() => alert('Account deleted')}
              className="px-4 py-2 bg-rose-600 text-white rounded-lg text-sm font-medium hover:bg-rose-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              
              Confirm Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>);

};