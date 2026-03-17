import React, { useEffect, useState, createContext, useContext } from 'react';
import { Notification } from '../types';
import { mockNotifications } from '../data/mockData';
import { useAuth } from './AuthContext';
interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (
  notification: Omit<Notification, 'id' | 'date' | 'read'>)
  => void;
}
const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);
export const NotificationProvider = ({ children }: {children: ReactNode;}) => {
  const { currentUser } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  useEffect(() => {
    if (currentUser) {
      // Load mock notifications for the current user
      const userNotifs = mockNotifications.filter(
        (n) => n.userId === currentUser.id
      );
      setNotifications(userNotifs);
    } else {
      setNotifications([]);
    }
  }, [currentUser]);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const markAsRead = (id: string) => {
    setNotifications((prev) =>
    prev.map((n) =>
    n.id === id ?
    {
      ...n,
      read: true
    } :
    n
    )
    );
  };
  const markAllAsRead = () => {
    setNotifications((prev) =>
    prev.map((n) => ({
      ...n,
      read: true
    }))
    );
  };
  const addNotification = (
  notification: Omit<Notification, 'id' | 'date' | 'read'>) =>
  {
    const newNotification: Notification = {
      ...notification,
      id: `n_${Date.now()}`,
      date: new Date().toISOString(),
      read: false
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };
  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        addNotification
      }}>
      
      {children}
    </NotificationContext.Provider>);

};
export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error(
      'useNotifications must be used within a NotificationProvider'
    );
  }
  return context;
};