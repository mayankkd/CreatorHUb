import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  FileText,
  CalendarDays,
  BarChart3,
  Share2,
  User,
  LogOut,
  Sparkles,
  Users,
  Shield,
  Eye,
} from 'lucide-react';

const Sidebar = ({ isMobileOpen, onCloseMobile }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';

  const navItems = isAdmin
    ? [
        { name: 'Dashboard (Monitor)', path: '/', icon: LayoutDashboard },
        { name: 'Creators Directory', path: '/creators', icon: Users },
        { name: 'Global Content Feed', path: '/content', icon: Eye },
        { name: 'Platform Analytics', path: '/analytics', icon: BarChart3 },
        { name: 'Profile & Security', path: '/profile', icon: User },
      ]
    : [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'My Content', path: '/content', icon: FileText },
        { name: 'Content Calendar', path: '/calendar', icon: CalendarDays },
        { name: 'Analytics', path: '/analytics', icon: BarChart3 },
        { name: 'Platforms', path: '/platforms', icon: Share2 },
        { name: 'Profile', path: '/profile', icon: User },
      ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>

      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r border-slate-200 bg-white transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col flex-1 px-4 py-6">

          <div className="flex items-center gap-2.5 px-3 mb-6">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                isAdmin
                  ? 'bg-gradient-to-tr from-slate-900 via-indigo-900 to-purple-900'
                  : 'bg-gradient-to-tr from-purple-600 to-indigo-600'
              } text-white shadow-md shadow-purple-500/20`}
            >
              {isAdmin ? <Shield className="h-5 w-5 text-purple-300" /> : <Sparkles className="h-5 w-5" />}
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900">
                CreatorHub
              </h2>
              <span
                className={`inline-block text-[10px] font-bold px-1.5 py-0.2 rounded-md ${
                  isAdmin
                    ? 'bg-slate-900 text-purple-300'
                    : 'bg-purple-100 text-purple-700'
                }`}
              >
                {isAdmin ? 'Admin Console' : 'Creator Suite'}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              {isAdmin ? 'Supervision Navigation' : 'Main Navigation'}
            </p>

            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-purple-50 text-purple-700 shadow-sm font-semibold'
                        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`h-5 w-5 ${
                          isActive ? 'text-purple-600' : 'text-slate-400'
                        }`}
                      />
                      <span>{item.name}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-200 p-4 space-y-2">
          <div className="flex items-center gap-3 px-2 py-2">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full ${
                isAdmin
                  ? 'bg-slate-900 text-purple-300'
                  : 'bg-purple-100 text-purple-700'
              } font-semibold text-sm`}
            >
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="overflow-hidden">
              <div className="flex items-center gap-1.5">
                <p className="text-xs font-semibold text-slate-800 truncate">
                  {user?.name || 'User'}
                </p>
                <span className="text-[9px] uppercase font-bold text-purple-700 bg-purple-50 px-1 py-0.2 rounded">
                  {isAdmin ? 'Admin' : 'Creator'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                {user?.email || 'Logged In'}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full rounded-xl px-3.5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="h-5 w-5 text-red-500" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
