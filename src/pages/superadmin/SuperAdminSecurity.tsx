import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldIcon,
  KeyIcon,
  LockIcon,
  SaveIcon,
  CheckCircleIcon } from
'lucide-react';
export const SuperAdminSecurity = () => {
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
        
          <CheckCircleIcon className="w-5 h-5 mr-2 text-emerald-600" /> Security
          settings updated globally.
        </motion.div>
      }

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Security & Access Control
        </h1>
        <p className="text-slate-500 mt-1">
          Configure global security policies and authentication requirements.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <ShieldIcon className="w-5 h-5 text-indigo-600 mr-2" />
            <h2 className="text-lg font-semibold text-slate-900">
              Authentication Policies
            </h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-900">
                  Enforce Two-Factor Authentication (2FA)
                </p>
                <p className="text-sm text-slate-500">
                  Require 2FA for all administrative roles globally.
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
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-900">
                  Global Session Timeout
                </p>
                <p className="text-sm text-slate-500">
                  Automatically log out inactive users across the platform.
                </p>
              </div>
              <select className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white">
                <option>15 minutes</option>
                <option selected>30 minutes</option>
                <option>1 hour</option>
                <option>4 hours</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <KeyIcon className="w-5 h-5 text-indigo-600 mr-2" />
            <h2 className="text-lg font-semibold text-slate-900">
              Password Requirements
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Minimum Password Length
                </label>
                <input
                  type="number"
                  defaultValue={12}
                  min={8}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Password Expiration (Days)
                </label>
                <input
                  type="number"
                  defaultValue={90}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                
              </div>
            </div>
            <div className="space-y-2 pt-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
                
                <span className="ml-2 text-sm text-slate-700">
                  Require at least one uppercase letter
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
                
                <span className="ml-2 text-sm text-slate-700">
                  Require at least one number
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
                
                <span className="ml-2 text-sm text-slate-700">
                  Require at least one special character
                </span>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <LockIcon className="w-5 h-5 text-indigo-600 mr-2" />
            <h2 className="text-lg font-semibold text-slate-900">
              Network Security
            </h2>
          </div>
          <div className="p-6">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Super Admin IP Whitelist (One per line)
            </label>
            <textarea
              rows={4}
              placeholder="e.g. 192.168.1.1"
              defaultValue="192.168.1.100&#10;10.0.0.5"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm font-mono">
            </textarea>
            <p className="text-xs text-slate-500 mt-1">
              Leave blank to allow access from any IP address.
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-70 shadow-sm">
            
            {isSaving ?
            'Saving...' :

            <>
                <SaveIcon className="w-4 h-4 mr-2" /> Save Global Security
                Settings
              </>
            }
          </button>
        </div>
      </form>
    </motion.div>);

};