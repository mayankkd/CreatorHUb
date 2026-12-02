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
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Creators Directory', path: '/creators', icon: Users },
        { name: 'Global Content', path: '/content', icon: Eye },
        { name: 'Analytics', path: '/analytics', icon: BarChart3 },
        { name: 'Profile & Security', path: '/profile', icon: User },
      ]
    : [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'My Content', path: '/content', icon: FileText },
        { name: 'Calendar', path: '/calendar', icon: CalendarDays },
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
          className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden transition-opacity"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r border-slate-200 bg-white transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col flex-1 px-4 py-5">
          <div className="flex items-center gap-2.5 px-2.5 mb-7">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                isAdmin ? 'bg-slate-900 text-white' : 'bg-indigo-600 text-white'
              }`}
            >
              {isAdmin ? <Shield className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight text-slate-900 leading-tight">
                CreatorHub
              </h2>
              <span className="text-[11px] font-medium text-slate-500">
                {isAdmin ? 'Admin Console' : 'Creator Suite'}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              {isAdmin ? 'Monitoring' : 'Workspace'}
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
                    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 font-semibold'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? 'text-indigo-600' : 'text-slate-400'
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
          <div className="flex items-center gap-3 px-2 py-1.5">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                isAdmin ? 'bg-slate-900 text-white' : 'bg-indigo-100 text-indigo-700'
              } font-semibold text-xs`}
            >
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="overflow-hidden">
              <div className="flex items-center gap-1.5">
                <p className="text-xs font-semibold text-slate-800 truncate">
                  {user?.name || 'User'}
                </p>
                <span className="text-[10px] font-medium text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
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
            className="flex items-center gap-2.5 w-full rounded-lg px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
