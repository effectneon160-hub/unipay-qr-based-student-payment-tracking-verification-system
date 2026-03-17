import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import {
  MenuIcon,
  BellIcon,
  SearchIcon,
  LogOutIcon,
  UserIcon } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';
export const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const navigate = useNavigate();
  if (!currentUser) return null;
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar
        role={currentUser.role}
        isMobileOpen={isSidebarOpen}
        onCloseMobile={() => setIsSidebarOpen(false)} />
      

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-10">
          <div className="flex items-center">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 mr-3 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
              
              <MenuIcon className="w-6 h-6" />
            </button>

            {/* Search Bar (Hidden on small mobile) */}
            <div className="hidden sm:flex items-center bg-slate-100 rounded-lg px-3 py-2 w-64 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:bg-white transition-all">
              <SearchIcon className="w-4 h-4 text-slate-400 mr-2" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder-slate-400" />
              
            </div>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsNotificationOpen(!isNotificationOpen);
                  setIsProfileMenuOpen(false);
                }}
                className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
                
                <BellIcon className="w-5 h-5" />
                {unreadCount > 0 &&
                <motion.span
                  initial={{
                    scale: 0
                  }}
                  animate={{
                    scale: 1
                  }}
                  className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white" />

                }
              </button>

              <AnimatePresence>
                {isNotificationOpen &&
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                    scale: 0.95
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1
                  }}
                  exit={{
                    opacity: 0,
                    y: 10,
                    scale: 0.95
                  }}
                  className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-50">
                  
                    <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                      <h3 className="text-sm font-semibold text-slate-900">
                        Notifications
                      </h3>
                      <span className="text-xs text-indigo-600 font-medium bg-indigo-50 px-2 py-1 rounded-full">
                        {unreadCount} new
                      </span>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length > 0 ?
                    notifications.map((notif) =>
                    <div
                      key={notif.id}
                      className={`px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer ${!notif.read ? 'bg-indigo-50/30' : ''}`}
                      onClick={() => markAsRead(notif.id)}>
                      
                            <div className="flex justify-between items-start mb-1">
                              <h4 className="text-sm font-medium text-slate-900">
                                {notif.title}
                              </h4>
                              {!notif.read &&
                        <span className="w-2 h-2 rounded-full bg-indigo-600 mt-1.5" />
                        }
                            </div>
                            <p className="text-xs text-slate-500 line-clamp-2">
                              {notif.message}
                            </p>
                            <span className="text-[10px] text-slate-400 mt-2 block">
                              {new Date(notif.date).toLocaleDateString()}
                            </span>
                          </div>
                    ) :

                    <div className="px-4 py-8 text-center text-slate-500 text-sm">
                          No notifications
                        </div>
                    }
                    </div>
                    <div className="p-2 border-t border-slate-100 bg-slate-50 text-center">
                      <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
                        View all notifications
                      </button>
                    </div>
                  </motion.div>
                }
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsProfileMenuOpen(!isProfileMenuOpen);
                  setIsNotificationOpen(false);
                }}
                className="flex items-center space-x-2 p-1 rounded-full hover:bg-slate-100 transition-colors">
                
                <img
                  src={
                  currentUser.avatar ||
                  `https://ui-avatars.com/api/?name=${currentUser.name}&background=4f46e5&color=fff`
                  }
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-full border border-slate-200 object-cover" />
                
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-slate-700 leading-tight">
                    {currentUser.name}
                  </p>
                  <p className="text-xs text-slate-500 capitalize">
                    {currentUser.role}
                  </p>
                </div>
              </button>

              <AnimatePresence>
                {isProfileMenuOpen &&
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                    scale: 0.95
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1
                  }}
                  exit={{
                    opacity: 0,
                    y: 10,
                    scale: 0.95
                  }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-50 py-1">
                  
                    <div className="px-4 py-3 border-b border-slate-100 md:hidden">
                      <p className="text-sm font-medium text-slate-900">
                        {currentUser.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {currentUser.email}
                      </p>
                    </div>
                    <button
                    onClick={() => {
                      setIsProfileMenuOpen(false);
                      navigate(`/${currentUser.role}/profile`);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center">
                    
                      <UserIcon className="w-4 h-4 mr-2 text-slate-400" />
                      Your Profile
                    </button>
                    <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center">
                    
                      <LogOutIcon className="w-4 h-4 mr-2 text-rose-500" />
                      Sign out
                    </button>
                  </motion.div>
                }
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -10
              }}
              transition={{
                duration: 0.2
              }}
              className="max-w-7xl mx-auto">
              
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>);

};