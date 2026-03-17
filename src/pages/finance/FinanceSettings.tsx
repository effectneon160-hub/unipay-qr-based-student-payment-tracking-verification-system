import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SettingsIcon, SaveIcon, CheckCircleIcon } from 'lucide-react';
export const FinanceSettings = () => {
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
      className="space-y-6 relative max-w-4xl">
      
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
        
          <CheckCircleIcon className="w-5 h-5 mr-2 text-emerald-600" /> Finance
          settings saved.
        </motion.div>
      }

      <div>
        <h1 className="text-2xl font-bold text-slate-900">Finance Settings</h1>
        <p className="text-slate-500 mt-1">
          Configure payment gateways, automated reminders, and refund policies.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <SettingsIcon className="w-5 h-5 text-indigo-600 mr-2" />
            <h2 className="text-lg font-semibold text-slate-900">
              Automated Reminders
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-900">
                  Pending Payment Reminders
                </p>
                <p className="text-sm text-slate-500">
                  Automatically email students with pending payments.
                </p>
              </div>
              <select className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white">
                <option>Every 3 days</option>
                <option selected>Every 7 days</option>
                <option>Every 14 days</option>
                <option>Disabled</option>
              </select>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div>
                <p className="font-medium text-slate-900">
                  QR Receipt Generation Notification
                </p>
                <p className="text-sm text-slate-500">
                  Email student immediately when a QR receipt is generated.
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
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <SettingsIcon className="w-5 h-5 text-indigo-600 mr-2" />
            <h2 className="text-lg font-semibold text-slate-900">
              Refund Policy Configuration
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Standard Processing Time (Days)
              </label>
              <input
                type="number"
                defaultValue={7}
                className="w-full max-w-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Auto-Approve Refunds Under ($)
              </label>
              <input
                type="number"
                defaultValue={0}
                className="w-full max-w-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
              <p className="text-xs text-slate-500 mt-1">
                Set to 0 to require manual approval for all refunds.
              </p>
            </div>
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
                <SaveIcon className="w-4 h-4 mr-2" /> Save Settings
              </>
            }
          </button>
        </div>
      </form>
    </motion.div>);

};