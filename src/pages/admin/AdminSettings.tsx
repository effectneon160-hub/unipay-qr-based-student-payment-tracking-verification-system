import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SettingsIcon,
  BuildingIcon,
  CreditCardIcon,
  ShieldIcon,
  BellIcon,
  SaveIcon,
  CheckCircleIcon } from
'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getUniversityById } from '../../data/mockData';
export const AdminSettings = () => {
  const { currentUser } = useAuth();
  const universityId = currentUser?.universityId || 'u1';
  const university = getUniversityById(universityId);
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1000);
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
      className="space-y-6 relative">
      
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
          Settings saved successfully
        </motion.div>
      }

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">System Settings</h1>
          <p className="text-slate-500 mt-1">
            Manage configurations for {university?.name}.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Settings Sidebar */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <nav className="flex flex-col p-2 space-y-1">
              {[
              {
                id: 'general',
                label: 'General Info',
                icon: BuildingIcon
              },
              {
                id: 'payments',
                label: 'Payment Gateways',
                icon: CreditCardIcon
              },
              {
                id: 'security',
                label: 'Security & Roles',
                icon: ShieldIcon
              },
              {
                id: 'notifications',
                label: 'Notifications',
                icon: BellIcon
              }].
              map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
                    
                    <Icon
                      className={`w-5 h-5 mr-3 ${activeTab === tab.id ? 'text-indigo-600' : 'text-slate-400'}`} />
                    
                    {tab.label}
                  </button>);

              })}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <form onSubmit={handleSave}>
              <div className="p-6">
                {activeTab === 'general' &&
                <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900 mb-4">
                        University Information
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">
                            University Name
                          </label>
                          <input
                          type="text"
                          defaultValue={university?.name}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                        
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">
                            Location
                          </label>
                          <input
                          type="text"
                          defaultValue={university?.location}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                        
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">
                            Support Email
                          </label>
                          <input
                          type="email"
                          defaultValue="support@university.edu"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                        
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">
                            Support Phone
                          </label>
                          <input
                          type="tel"
                          defaultValue="+1 (800) 555-0199"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                        
                        </div>
                      </div>
                    </div>
                    <div className="pt-6 border-t border-slate-100">
                      <h2 className="text-lg font-semibold text-slate-900 mb-4">
                        Branding
                      </h2>
                      <div className="flex items-center space-x-6">
                        <div className="w-24 h-24 bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-center">
                          <BuildingIcon className="w-8 h-8 text-slate-400" />
                        </div>
                        <div>
                          <button
                          type="button"
                          className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm mb-2">
                          
                            Upload Logo
                          </button>
                          <p className="text-xs text-slate-500">
                            Recommended size: 256x256px. PNG or JPG.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                }

                {activeTab === 'payments' &&
                <div className="space-y-6">
                    <h2 className="text-lg font-semibold text-slate-900 mb-4">
                      Payment Gateways
                    </h2>
                    <div className="space-y-4">
                      <div className="p-4 border border-slate-200 rounded-xl flex items-center justify-between bg-slate-50">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center font-bold text-indigo-600">
                            Stripe
                          </div>
                          <div>
                            <h3 className="font-medium text-slate-900">
                              Stripe Integration
                            </h3>
                            <p className="text-sm text-slate-500">
                              Credit cards, Apple Pay, Google Pay
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                            Connected
                          </span>
                          <button
                          type="button"
                          className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
                          
                            Configure
                          </button>
                        </div>
                      </div>
                      <div className="p-4 border border-slate-200 rounded-xl flex items-center justify-between bg-white">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center font-bold text-blue-600 italic">
                            PayPal
                          </div>
                          <div>
                            <h3 className="font-medium text-slate-900">
                              PayPal Integration
                            </h3>
                            <p className="text-sm text-slate-500">
                              PayPal accounts and international payments
                            </p>
                          </div>
                        </div>
                        <button
                        type="button"
                        className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                        
                          Connect
                        </button>
                      </div>
                    </div>
                    <div className="pt-6 border-t border-slate-100">
                      <h2 className="text-lg font-semibold text-slate-900 mb-4">
                        Payment Policies
                      </h2>
                      <div className="space-y-4">
                        <label className="flex items-center">
                          <input
                          type="checkbox"
                          defaultChecked
                          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
                        
                          <span className="ml-2 text-sm text-slate-700">
                            Automatically apply late fees (5%) after 30 days
                          </span>
                        </label>
                        <label className="flex items-center">
                          <input
                          type="checkbox"
                          defaultChecked
                          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
                        
                          <span className="ml-2 text-sm text-slate-700">
                            Allow partial payments for tuition
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                }

                {activeTab === 'security' &&
                <div className="space-y-6">
                    <h2 className="text-lg font-semibold text-slate-900 mb-4">
                      Security Policies
                    </h2>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div>
                          <p className="font-medium text-slate-900">
                            Two-Factor Authentication (2FA)
                          </p>
                          <p className="text-sm text-slate-500">
                            Require 2FA for all admin staff
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                          type="checkbox"
                          defaultChecked
                          className="sr-only peer" />
                        
                          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        </label>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div>
                          <p className="font-medium text-slate-900">
                            Session Timeout
                          </p>
                          <p className="text-sm text-slate-500">
                            Automatically log out inactive users
                          </p>
                        </div>
                        <select className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white">
                          <option>15 minutes</option>
                          <option selected>30 minutes</option>
                          <option>1 hour</option>
                          <option>Never</option>
                        </select>
                      </div>
                    </div>
                  </div>
                }

                {activeTab === 'notifications' &&
                <div className="space-y-6">
                    <h2 className="text-lg font-semibold text-slate-900 mb-4">
                      Automated Notifications
                    </h2>
                    <div className="space-y-4">
                      {[
                    {
                      label: 'Payment Receipts',
                      desc: 'Send email receipt on successful payment',
                      checked: true
                    },
                    {
                      label: 'Failed Payments',
                      desc: 'Notify student immediately on payment failure',
                      checked: true
                    },
                    {
                      label: 'Document Status',
                      desc: 'Notify student when document is verified or rejected',
                      checked: true
                    },
                    {
                      label: 'Enrollment Confirmation',
                      desc: 'Send email when student enrolls in a course',
                      checked: true
                    },
                    {
                      label: 'Admin Daily Digest',
                      desc: 'Send daily summary of pending tasks to admins',
                      checked: false
                    }].
                    map((item, idx) =>
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                      
                          <div>
                            <p className="font-medium text-slate-900">
                              {item.label}
                            </p>
                            <p className="text-sm text-slate-500">
                              {item.desc}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                          type="checkbox"
                          defaultChecked={item.checked}
                          className="sr-only peer" />
                        
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                          </label>
                        </div>
                    )}
                    </div>
                  </div>
                }
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex items-center px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-70 shadow-sm">
                  
                  {isSaving ?
                  'Saving...' :

                  <>
                      <SaveIcon className="w-4 h-4 mr-2" />
                      Save Settings
                    </>
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.div>);

};