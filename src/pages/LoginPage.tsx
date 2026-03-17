import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCapIcon,
  MailIcon,
  LockIcon,
  ArrowRightIcon } from
'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types';
export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<UserRole>(UserRole.STUDENT);
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    try {
      await login(email);
      // The redirect is handled in App.tsx ProtectedRoute, but we can force it here
      const role = email.includes('superadmin') ?
      'superadmin' :
      email.includes('finance') ?
      'finance' :
      email.includes('admin') ?
      'admin' :
      'student';
      navigate(`/${role}/dashboard`);
    } catch (err) {
      setError('Invalid credentials');
    }
  };
  const handleDemoLogin = (role: UserRole) => {
    let demoEmail = '';
    if (role === UserRole.STUDENT) demoEmail = 'student@demo.com';
    if (role === UserRole.ADMIN) demoEmail = 'admin@demo.com';
    if (role === UserRole.FINANCE) demoEmail = 'finance@demo.com';
    if (role === UserRole.SUPERADMIN) demoEmail = 'superadmin@demo.com';
    setEmail(demoEmail);
    setPassword('password123');
  };
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-96 bg-indigo-600 rounded-b-[100px] opacity-10 -z-10 transform -translate-y-1/2"></div>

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
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Or{' '}
          <Link
            to="/register"
            className="font-medium text-indigo-600 hover:text-indigo-500">
            
            create a new account
          </Link>
        </p>
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-2xl sm:px-10 border border-slate-100">
          {/* Role Tabs */}
          <div className="flex p-1 bg-slate-100 rounded-xl mb-8">
            {[
            UserRole.STUDENT,
            UserRole.ADMIN,
            UserRole.FINANCE,
            UserRole.SUPERADMIN].
            map((role) =>
            <button
              key={role}
              onClick={() => {
                setActiveTab(role);
                handleDemoLogin(role);
              }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all capitalize ${activeTab === role ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
              
                {role}
              </button>
            )}
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            {error &&
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-600 text-sm rounded-lg">
                {error}
              </div>
            }

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Email address
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MailIcon className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  placeholder="you@example.com" />
                
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockIcon className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  placeholder="••••••••" />
                
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
                
                <label
                  htmlFor="remember-me"
                  className="ml-2 block text-sm text-slate-700">
                  
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a
                  href="#"
                  className="font-medium text-indigo-600 hover:text-indigo-500">
                  
                  Forgot password?
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-70">
                
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-500">
                  Demo Credentials
                </span>
              </div>
            </div>

            <div className="mt-6 text-center text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="font-medium mb-1">Click a tab above to auto-fill</p>
              <p>
                Email:{' '}
                <span className="font-mono text-indigo-600">
                  {activeTab}@demo.com
                </span>
              </p>
              <p>
                Password:{' '}
                <span className="font-mono text-indigo-600">password123</span>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>);

};