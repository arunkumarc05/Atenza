import React, { useState } from 'react';
import { useAuth } from '../../store/authContext';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Users, 
  GraduationCap, 
  Calendar, 
  AlertTriangle,
  Activity,
  Plus,
  Search,
  Bell,
  Sun,
  Moon,
  TrendingUp,
  Clock,
  ArrowUpRight,
  Download,
  LayoutGrid,
  Megaphone,
  BarChart3,
  UserCog,
  ChevronRight,
  CheckCircle2,
  FileSpreadsheet
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  
  // Weekly Line/Area Chart Data
  const lineChartData = [
    { name: 'Mon', 'This Week': 75, 'Last Week': 68 },
    { name: 'Tue', 'This Week': 85, 'Last Week': 78 },
    { name: 'Wed', 'This Week': 80, 'Last Week': 72 },
    { name: 'Thu', 'This Week': 88, 'Last Week': 82 },
    { name: 'Fri', 'This Week': 82, 'Last Week': 85 },
    { name: 'Sat', 'This Week': 90, 'Last Week': 80 },
    { name: 'Sun', 'This Week': 87.6, 'Last Week': 81 }
  ];

  // Department Doughnut Chart Data
  const deptDoughnutData = [
    { name: 'Computer Science', value: 92.3, color: '#a855f7' },
    { name: 'Information Tech', value: 88.9, color: '#3b82f6' },
    { name: 'Electronics', value: 83.4, color: '#06b6d4' },
    { name: 'Mechanical', value: 79.1, color: '#f97316' },
    { name: 'Civil', value: 74.8, color: '#ef4444' }
  ];

  // AI Predicted drops
  const [aiInsights] = useState([
    { name: 'Alex Johnson', class: 'CS-3A', prediction: '65%' },
    { name: 'Olivia Martinez', class: 'IT-2B', prediction: '68%' },
    { name: 'Daniel Wilson', class: 'EC-3C', prediction: '70%' }
  ]);

  // Upcoming Classes
  const [classes] = useState([
    { name: 'Data Structures', professor: 'Dr. Sarah Jenkins', time: '09:30 AM - 10:30 AM', room: 'Room 301', color: 'bg-purple-500/20 text-purple-400' },
    { name: 'Operating Systems', professor: 'Dr. Michael Chen', time: '11:00 AM - 12:00 PM', room: 'Room 202', color: 'bg-slate-500/20 text-slate-400' },
    { name: 'Database Management', professor: 'Dr. Emily Watson', time: '02:00 PM - 03:00 PM', room: 'Room 401', color: 'bg-cyan-500/20 text-cyan-400' }
  ]);

  // Recent Announcements
  const [announcements] = useState([
    { title: 'Mid-term Examination Schedule', meta: 'By Admin • 2 hours ago', color: 'bg-amber-500/20 text-amber-400' },
    { title: 'Industrial Visit for CS Department', meta: 'By Dr. Sarah • 5 hours ago', color: 'bg-rose-500/20 text-rose-400' },
    { title: 'Holiday on 15th November', meta: 'By Admin • 1 day ago', color: 'bg-purple-500/20 text-purple-400' }
  ]);

  // Real-time Attendance Stream
  const [realtimeCheckins] = useState([
    { name: 'James Anderson', reg: 'RA2311047010131', time: '09:15 AM', status: 'Present' },
    { name: 'Emily Watson', reg: 'RA2311047010132', time: '09:15 AM', status: 'Present' },
    { name: 'Michael Brown', reg: 'RA2311047010133', time: '09:14 AM', status: 'Present' },
    { name: 'Sophia Davis', reg: 'RA2311047010134', time: '09:14 AM', status: 'Present' },
    { name: 'William Taylor', reg: 'RA2311047010135', time: '09:13 AM', status: 'Present' }
  ]);

  if (!user) return null;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
      {/* LEFT COLUMN: Main Admin Dashboard Content */}
      <div className="xl:col-span-3 space-y-6">
        {/* Welcome message */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
            Welcome back, Dr. Sarah! 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1">Here's what's happening in your campus today.</p>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Total Students */}
          <div className="glass-card p-5 rounded-2xl flex items-center justify-between hover:scale-[1.01] transition-transform duration-300">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-medium">Total Students</span>
              <p className="text-2xl font-extrabold text-slate-50">2,453</p>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> 12.5% this month
              </span>
            </div>
            <div className="p-3 bg-purple-500/10 rounded-2xl text-purple-400 shadow-md shadow-purple-500/5">
              <Users className="w-6 h-6" />
            </div>
          </div>

          {/* Card 2: Total Faculty */}
          <div className="glass-card p-5 rounded-2xl flex items-center justify-between hover:scale-[1.01] transition-transform duration-300">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-medium">Total Faculty</span>
              <p className="text-2xl font-extrabold text-slate-50">186</p>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> 8.2% this month
              </span>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-400 shadow-md shadow-blue-500/5">
              <GraduationCap className="w-6 h-6" />
            </div>
          </div>

          {/* Card 3: Today's Attendance */}
          <div className="glass-card p-5 rounded-2xl flex items-center justify-between hover:scale-[1.01] transition-transform duration-300">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-medium">Today's Attendance</span>
              <p className="text-2xl font-extrabold text-slate-50">87.6%</p>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> 5.4% vs yesterday
              </span>
            </div>
            <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400 shadow-md shadow-emerald-500/5">
              <Calendar className="w-6 h-6" />
            </div>
          </div>

          {/* Card 4: Low Attendance */}
          <div className="glass-card p-5 rounded-2xl flex items-center justify-between hover:scale-[1.01] transition-transform duration-300">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-medium">Low Attendance</span>
              <p className="text-2xl font-extrabold text-slate-50">148</p>
              <span className="text-[10px] text-rose-400 font-semibold flex items-center gap-1">
                <TrendingUp className="w-3 h-3 rotate-180" /> 3.1% vs yesterday
              </span>
            </div>
            <div className="p-3 bg-rose-500/10 rounded-2xl text-rose-400 shadow-md shadow-rose-500/5">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Attendance Overview AreaChart */}
          <div className="xl:col-span-2 glass-card p-6 rounded-3xl flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-base text-slate-50">Attendance Overview</h3>
                <p className="text-xs text-slate-400">This Week vs Last Week</p>
              </div>
              <div className="relative">
                <select className="bg-slate-900 border border-white/5 text-slate-300 text-xs px-3 py-1.5 rounded-xl outline-none pr-8 appearance-none cursor-pointer">
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 border-l border-white/5 pl-1.5">
                  <ChevronRight className="w-3 h-3 rotate-90" />
                </div>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={lineChartData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="thisWeekGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#a855f7" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="lastWeekGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis domain={[0, 100]} stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      borderColor: 'rgba(255,255,255,0.08)',
                      borderRadius: '16px',
                      fontSize: '11px',
                      color: '#fff'
                    }}
                  />
                  <Area type="monotone" dataKey="This Week" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#thisWeekGrad)" />
                  <Area type="monotone" dataKey="Last Week" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#lastWeekGrad)" strokeDasharray="4 4" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Attendance by Department Doughnut */}
          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-50">Attendance by Department</h3>
              <p className="text-xs text-slate-400">Class performance index</p>
            </div>

            <div className="relative h-48 w-full flex items-center justify-center my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deptDoughnutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {deptDoughnutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-slate-50">87.6%</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Overall</span>
              </div>
            </div>

            {/* Doughnut Legend */}
            <div className="space-y-1.5 text-[11px] font-medium border-t border-white/5 pt-3">
              {deptDoughnutData.map((dept, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dept.color }}></span>
                    <span className="text-slate-300 truncate max-w-[130px]">{dept.name}</span>
                  </div>
                  <span className="text-slate-200 font-semibold">{dept.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Three Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* AI Insights Card */}
          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-sm text-slate-50">AI Insights</h3>
                <span className="text-[10px] text-purple-400 font-semibold px-2 py-0.5 bg-purple-500/10 rounded-full flex items-center gap-1">
                  Predictions
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mb-4">Predicted Low Attendance Students</p>
              
              <div className="space-y-3">
                {aiInsights.map((student, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-white/5 p-2.5 rounded-xl border border-white/5">
                    <div>
                      <p className="text-xs font-semibold text-slate-200">{student.name}</p>
                      <p className="text-[10px] text-slate-400">{student.class}</p>
                    </div>
                    <span className="text-xs font-bold text-rose-400">
                      Predicted: {student.prediction}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <button className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-semibold text-[11px] py-2.5 rounded-xl shadow-lg shadow-indigo-600/15 hover:opacity-95 transition-all mt-4 cursor-pointer">
              View All Insights
            </button>
          </div>

          {/* Upcoming Classes Card */}
          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-sm text-slate-50">Upcoming Classes</h3>
                <button className="text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer">View all</button>
              </div>
              
              <div className="space-y-3">
                {classes.map((cls, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-white/5 p-2.5 rounded-xl border border-white/5">
                    <div className={`p-2 rounded-lg ${cls.color} flex items-center justify-center mt-0.5`}>
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-200 truncate">{cls.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{cls.professor}</p>
                      <div className="flex items-center justify-between text-[9px] text-slate-500 mt-1 font-semibold">
                        <span>{cls.time}</span>
                        <span className="bg-white/5 px-1.5 py-0.5 rounded border border-white/5">{cls.room}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Announcements Card */}
          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-sm text-slate-50">Recent Announcements</h3>
                <button className="text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer">View all</button>
              </div>
              
              <div className="space-y-3">
                {announcements.map((ann, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-white/5 p-2.5 rounded-xl border border-white/5">
                    <div className={`p-2 rounded-lg ${ann.color} flex items-center justify-center mt-0.5`}>
                      <Megaphone className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-200 line-clamp-2 leading-snug">{ann.title}</p>
                      <p className="text-[9px] text-slate-500 mt-1 font-semibold">{ann.meta}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500 font-semibold pt-4 border-t border-white/5 gap-2">
          <span>© 2024 Atenza. All rights reserved.</span>
          <div className="flex items-center space-x-1">
            <span>AI Engine Status:</span>
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse mr-1"></span>
            <span className="text-emerald-400 font-bold">Online</span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Real-time check-in stream & Quick Actions */}
      <div className="xl:col-span-1 space-y-6">
        {/* Real-time Attendance Stream */}
        <div className="glass-card p-6 rounded-3xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm text-slate-50">Real-time Attendance</h3>
            <button className="text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer">View all</button>
          </div>

          <div className="space-y-3">
            {realtimeCheckins.map((student, idx) => (
              <div key={idx} className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/10 flex items-center justify-center font-bold text-indigo-300 text-xs shadow-inner">
                    {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-200 truncate">{student.name}</p>
                    <p className="text-[9px] text-slate-500 font-mono mt-0.5">{student.reg}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[9px] text-slate-400 font-semibold">{student.time}</p>
                  <span className="inline-flex items-center text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/10 px-1.5 py-0.5 rounded-full mt-1">
                    {student.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="glass-card p-6 rounded-3xl flex flex-col">
          <h3 className="font-bold text-sm text-slate-50 mb-4">Quick Actions</h3>

          <div className="grid grid-cols-3 gap-3">
            {/* Mark Attendance */}
            <button className="flex flex-col items-center justify-center p-3 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 text-indigo-400 hover:bg-indigo-500/10 hover:scale-[1.03] transition-all cursor-pointer">
              <CheckCircle2 className="w-5 h-5 mb-1.5" />
              <span className="text-[8px] font-bold uppercase tracking-wider text-slate-300 text-center leading-tight">Mark Attendance</span>
            </button>

            {/* Generate Report */}
            <button className="flex flex-col items-center justify-center p-3 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-amber-400 hover:bg-amber-500/10 hover:scale-[1.03] transition-all cursor-pointer">
              <FileSpreadsheet className="w-5 h-5 mb-1.5" />
              <span className="text-[8px] font-bold uppercase tracking-wider text-slate-300 text-center leading-tight">Generate Report</span>
            </button>

            {/* Add Announcement */}
            <button className="flex flex-col items-center justify-center p-3 rounded-2xl bg-purple-500/5 border border-purple-500/10 text-purple-400 hover:bg-purple-500/10 hover:scale-[1.03] transition-all cursor-pointer">
              <Megaphone className="w-5 h-5 mb-1.5" />
              <span className="text-[8px] font-bold uppercase tracking-wider text-slate-300 text-center leading-tight">Add Announce</span>
            </button>

            {/* View Analytics */}
            <button className="flex flex-col items-center justify-center p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 hover:bg-emerald-500/10 hover:scale-[1.03] transition-all cursor-pointer">
              <BarChart3 className="w-5 h-5 mb-1.5" />
              <span className="text-[8px] font-bold uppercase tracking-wider text-slate-300 text-center leading-tight">View Analytics</span>
            </button>

            {/* Export Data */}
            <button className="flex flex-col items-center justify-center p-3 rounded-2xl bg-rose-500/5 border border-rose-500/10 text-rose-400 hover:bg-rose-500/10 hover:scale-[1.03] transition-all cursor-pointer">
              <Download className="w-5 h-5 mb-1.5" />
              <span className="text-[8px] font-bold uppercase tracking-wider text-slate-300 text-center leading-tight">Export Data</span>
            </button>

            {/* Manage Users */}
            <button className="flex flex-col items-center justify-center p-3 rounded-2xl bg-cyan-500/5 border border-cyan-500/10 text-cyan-400 hover:bg-cyan-500/10 hover:scale-[1.03] transition-all cursor-pointer">
              <UserCog className="w-5 h-5 mb-1.5" />
              <span className="text-[8px] font-bold uppercase tracking-wider text-slate-300 text-center leading-tight">Manage Users</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
