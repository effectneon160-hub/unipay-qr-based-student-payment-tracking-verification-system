import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboardIcon,
  FileTextIcon,
  CreditCardIcon,
  UserIcon,
  UsersIcon,
  BarChart3Icon,
  BuildingIcon,
  ActivityIcon,
  SettingsIcon,
  BookOpenIcon,
  BellIcon,
  HelpCircleIcon,
  PieChartIcon,
  MessageSquareIcon,
  DollarSignIcon,
  ShieldIcon,
  ReceiptIcon,
  GraduationCapIcon,
  QrCodeIcon,
  RefreshCwIcon,
  ClockIcon } from
'lucide-react';
import { UserRole } from '../../types';
interface SidebarProps {
  role: UserRole;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}
export const Sidebar: React.FC<SidebarProps> = ({
  role,
  isMobileOpen,
  onCloseMobile
}) => {
  const getNavItems = () => {
    switch (role) {
      case UserRole.STUDENT:
        return [
        {
          name: 'Dashboard',
          path: '/student/dashboard',
          icon: LayoutDashboardIcon
        },
        {
          name: 'Documents',
          path: '/student/documents',
          icon: FileTextIcon
        },
        {
          name: 'Payments',
          path: '/student/payments',
          icon: CreditCardIcon
        },
        {
          name: 'Receipts',
          path: '/student/receipts',
          icon: ReceiptIcon
        },
        {
          name: 'Profile',
          path: '/student/profile',
          icon: UserIcon
        },
        {
          name: 'Courses',
          path: '/student/courses',
          icon: BookOpenIcon
        },
        {
          name: 'Notifications',
          path: '/student/notifications',
          icon: BellIcon
        },
        {
          name: 'Support',
          path: '/student/support',
          icon: HelpCircleIcon
        },
        {
          name: 'Analytics',
          path: '/student/analytics',
          icon: PieChartIcon
        },
        {
          name: 'Clearance',
          path: '/student/clearance',
          icon: GraduationCapIcon
        }];

      case UserRole.ADMIN:
        return [
        {
          name: 'Dashboard',
          path: '/admin/dashboard',
          icon: LayoutDashboardIcon
        },
        {
          name: 'Verifications',
          path: '/admin/verifications',
          icon: FileTextIcon
        },
        {
          name: 'Payments',
          path: '/admin/payments',
          icon: CreditCardIcon
        },
        {
          name: 'Reports',
          path: '/admin/reports',
          icon: BarChart3Icon
        },
        {
          name: 'Users',
          path: '/admin/users',
          icon: UsersIcon
        },
        {
          name: 'Courses',
          path: '/admin/courses',
          icon: BookOpenIcon
        },
        {
          name: 'Messaging',
          path: '/admin/messaging',
          icon: MessageSquareIcon
        },
        {
          name: 'Settings',
          path: '/admin/settings',
          icon: SettingsIcon
        },
        {
          name: 'QR Audit',
          path: '/admin/qr-audit',
          icon: QrCodeIcon
        }];

      case UserRole.FINANCE:
        return [
        {
          name: 'Dashboard',
          path: '/finance/dashboard',
          icon: LayoutDashboardIcon
        },
        {
          name: 'Record Payment',
          path: '/finance/record-payment',
          icon: CreditCardIcon
        },
        {
          name: 'Pending Payments',
          path: '/finance/pending',
          icon: ClockIcon
        },
        {
          name: 'QR Verification',
          path: '/finance/qr-verification',
          icon: QrCodeIcon
        },
        {
          name: 'Refunds',
          path: '/finance/refunds',
          icon: RefreshCwIcon
        },
        {
          name: 'Reports',
          path: '/finance/reports',
          icon: BarChart3Icon
        },
        {
          name: 'Student Queries',
          path: '/finance/messaging',
          icon: MessageSquareIcon
        },
        {
          name: 'Course Fees',
          path: '/finance/course-fees',
          icon: BookOpenIcon
        },
        {
          name: 'Settings',
          path: '/finance/settings',
          icon: SettingsIcon
        }];

      case UserRole.SUPERADMIN:
        return [
        {
          name: 'Dashboard',
          path: '/superadmin/dashboard',
          icon: LayoutDashboardIcon
        },
        {
          name: 'Universities',
          path: '/superadmin/universities',
          icon: BuildingIcon
        },
        {
          name: 'Users',
          path: '/superadmin/users',
          icon: UsersIcon
        },
        {
          name: 'Finance',
          path: '/superadmin/finance',
          icon: DollarSignIcon
        },
        {
          name: 'Analytics',
          path: '/superadmin/analytics',
          icon: BarChart3Icon
        },
        {
          name: 'Notifications',
          path: '/superadmin/notifications',
          icon: BellIcon
        },
        {
          name: 'Security',
          path: '/superadmin/security',
          icon: ShieldIcon
        },
        {
          name: 'Settings',
          path: '/superadmin/settings',
          icon: SettingsIcon
        },
        {
          name: 'Audit Logs',
          path: '/superadmin/audit',
          icon: FileTextIcon
        },
        {
          name: 'QR System',
          path: '/superadmin/qr-system',
          icon: QrCodeIcon
        }];

      default:
        return [];
    }
  };
  const navItems = getNavItems();
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen &&
      <div
        className="fixed inset-0 bg-slate-900/50 z-20 lg:hidden backdrop-blur-sm"
        onClick={onCloseMobile} />

      }

      {/* Sidebar Content */}
      <aside
        className={`
        fixed top-0 left-0 z-30 h-screen w-64 bg-white border-r border-slate-200 shadow-sm
        transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-auto lg:min-h-screen
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        <div className="h-16 flex items-center px-6 border-b border-slate-200">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <BuildingIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">
              {role === UserRole.SUPERADMIN ? 'UniPay Admin' : 'UniPay Portal'}
            </span>
          </div>
        </div>

        <div className="py-6 px-4">
          <p className="px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
            Menu
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => onCloseMobile()}
                  className={({ isActive }) => `
                    flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive ? 'bg-indigo-50 text-indigo-700 relative' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                  `}>
                  
                  {({ isActive }) =>
                  <>
                      {isActive &&
                    <span className="absolute left-0 top-2 bottom-2 w-1 bg-indigo-600 rounded-r-full" />
                    }
                      <Icon
                      className={`w-5 h-5 mr-3 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                    
                      {item.name}
                    </>
                  }
                </NavLink>);

            })}
          </nav>
        </div>
      </aside>
    </>);

};