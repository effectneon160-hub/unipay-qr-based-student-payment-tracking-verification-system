import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SettingsIcon,
  CreditCardIcon,
  MailIcon,
  SaveIcon,
  CheckCircleIcon } from
'lucide-react';
export const SuperAdminSettings = () => {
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
        
          <CheckCircleIcon className="w-5 h-5 mr-2 text-emerald-600" /> Platform
          settings saved.
        </motion.div>
      }

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Platform Configuration
        </h1>
        <p className="text-slate-500 mt-1">
          Manage global system settings and integrations.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <SettingsIcon className="w-5 h-5 text-indigo-600 mr-2" />
            <h2 className="text-lg font-semibold text-slate-900">
              General Platform Settings
            </h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Platform Name
              </label>
              <input
                type="text"
                defaultValue="UniPay Platform"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Support Email
              </label>
              <input
                type="email"
                defaultValue="support@unipay.example.com"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Default Currency
              </label>
              <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
                <option value="USD" selected>
                  USD ($)
                </option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Timezone
              </label>
              <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
                <option value="UTC">UTC</option>
                <option value="EST" selected>
                  Eastern Time (EST)
                </option>
                <option value="PST">Pacific Time (PST)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <CreditCardIcon className="w-5 h-5 text-indigo-600 mr-2" />
            <h2 className="text-lg font-semibold text-slate-900">
              Global Payment Gateways
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-500 mb-4">
              Configure the default gateways available to all universities.
              Universities can override these with their own credentials if
              permitted.
            </p>
            <div className="p-4 border border-slate-200 rounded-xl flex items-center justify-between bg-slate-50">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center font-bold text-indigo-600">
                  Stripe
                </div>
                <div>
                  <h3 className="font-medium text-slate-900">
                    Stripe (Global)
                  </h3>
                  <p className="text-sm text-slate-500">
                    Primary card processor
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
                
                Configure API Keys
              </button>
            </div>
            <div className="p-4 border border-slate-200 rounded-xl flex items-center justify-between bg-slate-50">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center font-bold text-blue-600 italic">
                  PayPal
                </div>
                <div>
                  <h3 className="font-medium text-slate-900">
                    PayPal (Global)
                  </h3>
                  <p className="text-sm text-slate-500">
                    Alternative payment method
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
                
                Configure API Keys
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <MailIcon className="w-5 h-5 text-indigo-600 mr-2" />
            <h2 className="text-lg font-semibold text-slate-900">
              Email & SMTP Configuration
            </h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                SMTP Host
              </label>
              <input
                type="text"
                defaultValue="smtp.sendgrid.net"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                SMTP Port
              </label>
              <input
                type="number"
                defaultValue={587}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                SMTP Username
              </label>
              <input
                type="text"
                defaultValue="apikey"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                SMTP Password
              </label>
              <input
                type="password"
                defaultValue="********"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              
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
                <SaveIcon className="w-4 h-4 mr-2" /> Save Platform
                Configuration
              </>
            }
          </button>
        </div>
      </form>
    </motion.div>);

};