import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../store/authContext';
import { mockDb } from '../services/supabaseClient';
import { 
  LayoutDashboard, 
  UserCheck, 
  Calendar, 
  Bell, 
  Sun, 
  Moon, 
  LogOut, 
  Menu, 
  X, 
  Users, 
  BookOpen, 
  CheckSquare, 
  ChevronDown, 
  Shield, 
  QrCode 
} from 'lucide-react';

interface SidebarItem {
  name: string;
  path: string;
  icon: React.ComponentType<any>;
  roles: ('student' | 'faculty' | 'admin')[];
}

const sidebarItems: SidebarItem[] = [
  // Student Links
  { name: 'Dashboard', path: '/student', icon: LayoutDashboard, roles: ['student'] },
  { name: 'Register Face', path: '/student/register-face', icon: UserCheck, roles: ['student'] },
  { name: 'Attendance Logs', path: '/student/history', icon: Calendar, roles: ['student'] },
  
  // Faculty Links
  { name: 'Faculty Panel', path: '/faculty', icon: LayoutDashboard, roles: ['faculty'] },
  { name: 'New Session', path: '/faculty/session', icon: CheckSquare, roles: ['faculty'] },
  { name: 'Reports & Export', path: '/faculty/reports', icon: BookOpen, roles: ['faculty'] },
  
  // Admin Links
  { name: 'Admin Control', path: '/admin', icon: Shield, roles: ['admin'] },
  { name: 'User Management', path: '/admin/users', icon: Users, roles: ['admin'] },
];

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  // Toggle Dark Theme
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (darkMode) {
      root.classList.add('dark');
      body.classList.remove('light');
    } else {
      root.classList.remove('dark');
      body.classList.add('light');
    }
  }, [darkMode]);

  // Load Notifications
  useEffect(() => {
    if (user) {
      const allNotifs = mockDb.getNotifications();
      const userNotifs = allNotifs.filter((n: any) => n.user_id === user.id);
      setNotifications(userNotifs);
    }
  }, [user]);

  const markAllNotificationsRead = () => {
    if (user) {
      const allNotifs = mockDb.getNotifications();
      const updated = allNotifs.map((n: any) => {
        if (n.user_id === user.id) return { ...n, is_read: true };
        return n;
      });
      mockDb.setNotifications(updated);
      setNotifications(userNotifs => userNotifs.map((n: any) => ({ ...n, is_read: true })));
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  const activeSidebarItems = sidebarItems.filter(item => item.roles.includes(user.role));
  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100 dark:bg-slate-950 dark:text-slate-100 light:bg-slate-50 light:text-slate-900 transition-colors duration-300">
      {/* Background radial glows */}
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-40 z-0"></div>
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] radial-glow-cyan pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] radial-glow-violet pointer-events-none z-0"></div>

      {/* MOBILE SIDEBAR MODAL */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 lg:hidden" onClick={() => setSidebarOpen(false)}>
          <div className="w-64 max-w-xs h-full bg-slate-900/90 border-r border-slate-800 p-6 flex flex-col justify-between" onClick={e => e.stopPropagation()}>
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-2xl font-bold tracking-wider text-gradient font-sans">ATENZA</span>
                <button onClick={() => setSidebarOpen(false)} className="p-1 hover:bg-slate-800 rounded">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              <nav className="space-y-2">
                {activeSidebarItems.map(item => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                        isActive 
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/20' 
                          : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium text-sm">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-colors duration-200"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium text-sm">Logout</span>
            </button>
          </div>
        </div>
      )}

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex flex-col justify-between w-64 glass-panel border-r border-white/5 p-6 z-10">
        <div>
          <div className="flex items-center space-x-3 mb-10 mt-2 px-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-600/30">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-wider font-sans bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-violet-300 to-cyan-300">
              ATENZA
            </span>
          </div>

          <nav className="space-y-1.5">
            {activeSidebarItems.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/20 translate-x-1' 
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-semibold text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 px-4 py-3.5 rounded-xl text-red-400 hover:bg-red-500/5 hover:text-red-300 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-semibold text-sm">Logout</span>
        </button>
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 z-10 relative">
        {/* HEADER */}
        <header className="h-16 flex items-center justify-between px-6 lg:px-8 border-b border-white/5 glass-panel z-20">
          <div className="flex items-center">
            <button 
              onClick={() => setSidebarOpen(true)} 
              className="lg:hidden p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-slate-200"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden lg:flex items-center space-x-2 text-xs text-slate-400">
              <span className="capitalize">{user.role} Portal</span>
              <span>/</span>
              <span className="text-slate-200 font-medium">
                {activeSidebarItems.find(item => item.path === location.pathname)?.name || 'Overview'}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-100 transition-all duration-200"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileMenu(false);
                }}
                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-100 transition-all duration-200 relative"
              >
                <Bell className="w-4.5 h-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full animate-ping"></span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 glass-panel bg-slate-900/95 border border-white/10 rounded-2xl shadow-xl py-2 z-50">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
                    <span className="font-semibold text-sm">Notifications</span>
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllNotificationsRead} 
                        className="text-xs text-indigo-400 hover:text-indigo-300"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-6 text-center text-slate-500 text-xs">No notifications</div>
                    ) : (
                      notifications.map(n => (
                        <div key={n.notification_id} className={`px-4 py-3 hover:bg-white/5 border-b border-white/5 last:border-0 ${!n.is_read ? 'bg-indigo-500/5' : ''}`}>
                          <p className="text-xs font-semibold text-slate-200">{n.title}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{n.message}</p>
                          <span className="text-[10px] text-slate-500 block mt-1">
                            {new Date(n.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
                className="flex items-center space-x-2.5 p-1.5 pr-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-200 text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 flex items-center justify-center font-bold text-white text-sm shadow">
                  {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-semibold leading-tight text-slate-200">{user.name}</p>
                  <p className="text-[10px] text-slate-500 leading-none capitalize">{user.role}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-48 glass-panel bg-slate-900/95 border border-white/10 rounded-2xl shadow-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-white/5">
                    <p className="text-xs font-semibold text-slate-200 truncate">{user.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                  </div>
                  {user.role === 'student' && (
                    <div className="px-4 py-2 text-[10px] text-slate-400 border-b border-white/5">
                      <p>Reg No: {user.reg_number}</p>
                      <p>Year: {user.year}</p>
                    </div>
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-4 py-2 w-full text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* PAGE CONTENT CONTAINER */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
