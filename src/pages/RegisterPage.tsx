import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCapIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  ArrowLeftIcon } from
'lucide-react';
import { mockUniversities } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';
export const RegisterPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    universityId: '',
    studentId: ''
  });
  const { login } = useAuth();
  const navigate = useNavigate();
  const handleNext = () => setStep((s) => Math.min(s + 1, 3));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      handleNext();
      return;
    }
    // Simulate registration
    await login(formData.email || 'student@demo.com');
    navigate('/student/dashboard');
  };
  const isStepValid = () => {
    if (step === 1)
    return (
      formData.firstName &&
      formData.lastName &&
      formData.email &&
      formData.password);

    if (step === 2) return formData.universityId && formData.studentId;
    return true;
  };
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link
          to="/"
          className="flex justify-center items-center space-x-2 mb-6 group">
          
          <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-700 transition-colors">
            <GraduationCapIcon className="w-8 h-8 text-white" />
          </div>
          <span className="text-3xl font-bold text-slate-900 tracking-tight">
            UniPay
          </span>
        </Link>
        <h2 className="text-center text-2xl font-bold text-slate-900">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-indigo-600 hover:text-indigo-500">
            
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-2xl sm:px-10 border border-slate-100">
          {/* Progress Indicator */}
          <div className="mb-8 relative">
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-slate-100">
              <motion.div
                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-600"
                initial={{
                  width: '33%'
                }}
                animate={{
                  width: `${step / 3 * 100}%`
                }}
                transition={{
                  duration: 0.3
                }} />
              
            </div>
            <div className="flex justify-between text-xs font-medium text-slate-500">
              <span className={step >= 1 ? 'text-indigo-600' : ''}>
                Personal
              </span>
              <span className={step >= 2 ? 'text-indigo-600' : ''}>
                Academic
              </span>
              <span className={step >= 3 ? 'text-indigo-600' : ''}>Review</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {step === 1 &&
              <motion.div
                key="step1"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-4">
                
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        First Name
                      </label>
                      <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) =>
                      setFormData({
                        ...formData,
                        firstName: e.target.value
                      })
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Last Name
                      </label>
                      <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) =>
                      setFormData({
                        ...formData,
                        lastName: e.target.value
                      })
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                    
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Email
                    </label>
                    <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value
                    })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                  
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Password
                    </label>
                    <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value
                    })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                  
                  </div>
                </motion.div>
              }

              {step === 2 &&
              <motion.div
                key="step2"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-4">
                
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Select University
                    </label>
                    <select
                    required
                    value={formData.universityId}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      universityId: e.target.value
                    })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
                    
                      <option value="">Select an institution...</option>
                      {mockUniversities.map((u) =>
                    <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                    )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Student ID Number
                    </label>
                    <input
                    type="text"
                    required
                    value={formData.studentId}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      studentId: e.target.value
                    })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="e.g. STU-2023-001" />
                  
                  </div>
                </motion.div>
              }

              {step === 3 &&
              <motion.div
                key="step3"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-6 text-center">
                
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircleIcon className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900">
                    Ready to complete registration
                  </h3>
                  <div className="bg-slate-50 p-4 rounded-xl text-left text-sm space-y-2 border border-slate-100">
                    <p>
                      <span className="text-slate-500">Name:</span>{' '}
                      {formData.firstName} {formData.lastName}
                    </p>
                    <p>
                      <span className="text-slate-500">Email:</span>{' '}
                      {formData.email}
                    </p>
                    <p>
                      <span className="text-slate-500">University:</span>{' '}
                      {
                    mockUniversities.find(
                      (u) => u.id === formData.universityId
                    )?.name
                    }
                    </p>
                    <p>
                      <span className="text-slate-500">Student ID:</span>{' '}
                      {formData.studentId}
                    </p>
                  </div>
                </motion.div>
              }
            </AnimatePresence>

            <div className="mt-8 flex justify-between">
              {
              step > 1 ?
              <button
                type="button"
                onClick={handleBack}
                className="flex items-center px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                
                    <ArrowLeftIcon className="w-4 h-4 mr-2" />
                    Back
                  </button> :

              <div></div>
              // Empty div for spacing
              }

              <button
                type="submit"
                disabled={!isStepValid()}
                className="flex items-center px-6 py-2 border border-transparent shadow-sm text-sm font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                
                {step === 3 ? 'Complete Registration' : 'Next Step'}
                {step < 3 && <ArrowRightIcon className="w-4 h-4 ml-2" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>);

};