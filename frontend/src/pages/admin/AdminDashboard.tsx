import React, { useState, useEffect } from 'react';
import { useAuth } from '../../store/authContext';
import { mockDb } from '../../services/supabaseClient';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { 
  Users, 
  School, 
  BookOpen, 
  Flame, 
  ShieldCheck, 
  AlertTriangle,
  TrendingDown 
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalFaculty: 0,
    totalClasses: 0,
    activeSessions: 0
  });

  const [deptChartData, setDeptChartData] = useState<any[]>([]);
  const [lowAttendanceStudents, setLowAttendanceStudents] = useState<any[]>([]);

  // Heatmap mock grid data representing daily attendance rates for 4 weeks (Mon-Fri)
  const [heatmapData] = useState([
    [88, 92, 85, 78, 82], // Week 1
    [90, 88, 76, 84, 86], // Week 2
    [92, 95, 89, 74, 80], // Week 3
    [85, 91, 88, 79, 83]  // Week 4
  ]);

  useEffect(() => {
    if (!user) return;

    // Fetch details
    const allUsers = mockDb.getUsers();
    const students = allUsers.filter((u: any) => u.role === 'student');
    const faculty = allUsers.filter((u: any) => u.role === 'faculty');
    const classes = mockDb.getClasses();
    const sessions = mockDb.getSessions();
    const activeSess = sessions.filter((s: any) => s.status === 'active');

    setStats({
      totalStudents: students.length,
      totalFaculty: faculty.length,
      totalClasses: classes.length,
      activeSessions: activeSess.length
    });

    // Department rates chart mock
    setDeptChartData([
      { name: 'Computer Science', Attendance: 88 },
      { name: 'Information Tech', Attendance: 82 },
      { name: 'Electronics Comm', Attendance: 79 }
    ]);

    // Gather students with attendance < 75%
    // Alex (u4) has 88%, John (u5) has 50%
    setLowAttendanceStudents([
      { name: 'John Doe', reg: 'RA2311047010002', dept: 'Computer Science', rate: 50 },
      { name: 'Jane Doe', reg: 'RA2311047010003', dept: 'Information Tech', rate: 68 }
    ]);

  }, [user]);

  if (!user) return null;

  return (
    <div className="space-y-8">
      {/* HEADER SECTION */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Console</h1>
        <p className="text-slate-400 text-sm mt-1">Institutional analytics and control panels</p>
      </div>

      {/* OVERVIEW STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Students Enrolled</p>
            <p className="text-2xl font-extrabold text-white mt-1">{stats.totalStudents}</p>
            <p className="text-[10px] text-slate-400 mt-1">Verified user records</p>
          </div>
          <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
            <Users className="w-5.5 h-5.5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Faculty Active</p>
            <p className="text-2xl font-extrabold text-white mt-1">{stats.totalFaculty}</p>
            <p className="text-[10px] text-slate-400 mt-1">Instructors approved</p>
          </div>
          <div className="p-3 bg-violet-500/10 rounded-xl text-violet-400">
            <School className="w-5.5 h-5.5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Class Rooms</p>
            <p className="text-2xl font-extrabold text-white mt-1">{stats.totalClasses}</p>
            <p className="text-[10px] text-slate-400 mt-1">Course sections linked</p>
          </div>
          <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
            <BookOpen className="w-5.5 h-5.5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Live Lectures</p>
            <p className="text-2xl font-extrabold text-white mt-1">{stats.activeSessions}</p>
            <p className="text-[10px] text-emerald-400 mt-1 flex items-center">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1 animate-ping"></span>
              Sessions active
            </p>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
            <Flame className="w-5.5 h-5.5" />
          </div>
        </div>
      </div>

      {/* CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department chart */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base text-white">Department Comparison</h3>
            <p className="text-xs text-slate-400 mb-6">Average attendance records per department</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '11px'
                  }}
                  itemStyle={{ color: '#a78bfa' }}
                />
                <Bar dataKey="Attendance" fill="url(#barGradient)" radius={[6, 6, 0, 0]} barSize={40} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#818cf8" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance Heatmap */}
        <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base text-white">Attendance Heatmap</h3>
            <p className="text-xs text-slate-400 mb-6">Daily activity trends (Mon - Fri)</p>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-5 gap-2">
              <span className="text-[9px] text-slate-500 text-center font-bold">M</span>
              <span className="text-[9px] text-slate-500 text-center font-bold">T</span>
              <span className="text-[9px] text-slate-500 text-center font-bold">W</span>
              <span className="text-[9px] text-slate-500 text-center font-bold">T</span>
              <span className="text-[9px] text-slate-500 text-center font-bold">F</span>
            </div>

            <div className="space-y-2">
              {heatmapData.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-cols-5 gap-2 items-center">
                  {week.map((rate, rIdx) => {
                    let color = 'bg-slate-800'; // Low / absent
                    if (rate >= 90) color = 'bg-emerald-500';
                    else if (rate >= 80) color = 'bg-indigo-500';
                    else if (rate >= 75) color = 'bg-violet-600';
                    else if (rate >= 60) color = 'bg-amber-600';
                    else color = 'bg-rose-600';

                    return (
                      <div
                        key={rIdx}
                        className={`aspect-square rounded-lg flex items-center justify-center text-[10px] font-bold text-white shadow shadow-black/20 ${color}`}
                        title={`Attendance rate: ${rate}%`}
                      >
                        {rate}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center text-[9px] text-slate-500 pt-2 border-t border-white/5 font-semibold">
              <span className="text-rose-400 font-bold">&lt; 75% Risk</span>
              <span className="text-emerald-400 font-bold">&gt; 90% Stable</span>
            </div>
          </div>
        </div>
      </div>

      {/* CRITICAL ATTENDANCE ALERTS LIST */}
      <div className="glass-card p-6 rounded-3xl">
        <div className="flex items-center space-x-2 mb-6">
          <AlertTriangle className="w-5 h-5 text-rose-500" />
          <h3 className="font-bold text-base text-white">Mandatory Attendance Drops (Deport Risk)</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="text-slate-500 border-b border-white/5 pb-2">
                <th className="font-semibold pb-3 pl-2">Student Name</th>
                <th className="font-semibold pb-3">Reg Number</th>
                <th className="font-semibold pb-3">Department Branch</th>
                <th className="font-semibold pb-3">Attendance Rate</th>
                <th className="font-semibold pb-3 pr-2 text-right">Status Flag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {lowAttendanceStudents.map((stud, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5 pl-2 font-bold text-slate-200">{stud.name}</td>
                  <td className="py-3.5 text-slate-400">{stud.reg}</td>
                  <td className="py-3.5 text-slate-500">{stud.dept}</td>
                  <td className="py-3.5 text-rose-400 font-extrabold">{stud.rate}%</td>
                  <td className="py-3.5 pr-2 text-right">
                    <span className="inline-flex items-center text-[9px] font-bold bg-rose-500/10 border border-rose-500/20 text-rose-400 px-2 py-0.5 rounded-full animate-pulse">
                      Critical Risk
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
