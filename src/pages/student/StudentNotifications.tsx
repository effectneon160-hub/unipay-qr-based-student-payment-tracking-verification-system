import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BellIcon,
  CheckIcon,
  TrashIcon,
  InfoIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  XCircleIcon } from
'lucide-react';
import { useNotifications } from '../../contexts/NotificationContext';
export const StudentNotifications = () => {
  const { notifications, markAsRead, markAllAsRead } = useNotifications();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const filteredNotifications = notifications.filter(
    (n) => filter === 'all' || !n.read
  );
  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircleIcon className="w-5 h-5 text-emerald-500" />;
      case 'warning':
        return <AlertTriangleIcon className="w-5 h-5 text-amber-500" />;
      case 'error':
        return <XCircleIcon className="w-5 h-5 text-rose-500" />;
      case 'info':
      default:
        return <InfoIcon className="w-5 h-5 text-indigo-500" />;
    }
  };
  const getBgColor = (type: string, read: boolean) => {
    if (read) return 'bg-white';
    switch (type) {
      case 'success':
        return 'bg-emerald-50/50';
      case 'warning':
        return 'bg-amber-50/50';
      case 'error':
        return 'bg-rose-50/50';
      case 'info':
      default:
        return 'bg-indigo-50/50';
    }
  };
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Notification Center
          </h1>
          <p className="text-slate-500 mt-1">
            Stay updated with your latest alerts and messages.
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={markAllAsRead}
            className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            
            <CheckIcon className="w-4 h-4 mr-2" />
            Mark all as read
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col min-h-[500px]">
        <div className="border-b border-slate-200 px-4 flex space-x-6 bg-slate-50">
          <button
            onClick={() => setFilter('all')}
            className={`py-4 text-sm font-medium border-b-2 transition-colors ${filter === 'all' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
            
            All Notifications
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center ${filter === 'unread' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
            
            Unread
            {notifications.filter((n) => !n.read).length > 0 &&
            <span className="ml-2 bg-indigo-100 text-indigo-600 py-0.5 px-2 rounded-full text-xs">
                {notifications.filter((n) => !n.read).length}
              </span>
            }
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          <AnimatePresence mode="popLayout">
            {filteredNotifications.length > 0 ?
            <div className="space-y-2">
                {filteredNotifications.map((notif) =>
              <motion.div
                key={notif.id}
                layout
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
                  scale: 0.95
                }}
                onClick={() => !notif.read && markAsRead(notif.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${notif.read ? 'border-slate-100 hover:border-slate-200' : 'border-indigo-100 shadow-sm'} ${getBgColor(notif.type, notif.read)}`}>
                
                    <div className="flex items-start space-x-4">
                      <div
                    className={`p-2 rounded-full shrink-0 ${notif.read ? 'bg-slate-100 grayscale opacity-60' : 'bg-white shadow-sm'}`}>
                    
                        {getIcon(notif.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h3
                        className={`text-sm font-semibold truncate pr-4 ${notif.read ? 'text-slate-700' : 'text-slate-900'}`}>
                        
                            {notif.title}
                          </h3>
                          <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
                            {new Date(notif.date).toLocaleString([], {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                          </span>
                        </div>
                        <p
                      className={`text-sm mt-1 ${notif.read ? 'text-slate-500' : 'text-slate-700'}`}>
                      
                          {notif.message}
                        </p>
                      </div>
                      {!notif.read &&
                  <div className="shrink-0 flex items-center justify-center pt-2">
                          <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>
                        </div>
                  }
                    </div>
                  </motion.div>
              )}
              </div> :

            <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              className="flex flex-col items-center justify-center h-full py-20 text-center">
              
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <BellIcon className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-medium text-slate-900">
                  You're all caught up!
                </h3>
                <p className="text-slate-500 mt-1">
                  No {filter === 'unread' ? 'unread ' : ''}notifications to
                  show.
                </p>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </div>
    </div>);

};