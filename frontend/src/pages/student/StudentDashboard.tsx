import React, { useState, useEffect } from 'react';
import { useAuth } from '../../store/authContext';
import { mockDb } from '../../services/supabaseClient';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  Award, 
  BookOpen, 
  Calendar, 
  AlertTriangle, 
  Clock, 
  Camera, 
  FileDown 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    overall: 0,
    totalSessions: 0,
    presentCount: 0,
    warningSubjects: [] as string[]
  });
  const [subjectAttendance, setSubjectAttendance] = useState<any[]>([]);
  const [recentLogs, setRecentLogs] = useState<any[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    // Load data from mock database
    const allSessions = mockDb.getSessions();
    const allAttendance = mockDb.getAttendance();
    const allSubjects = mockDb.getSubjects();

    // Filter sessions and attendance for this student
    const studentLogs = allAttendance.filter((a: any) => a.student_id === user.id);
    
    // Calculate subject-wise attendance
    const userClassSubjects = allSubjects.filter((s: any) => s.class_id === 'c1'); // alex class c1
    
    const subjectList: any[] = [];
    let presentSum = 0;
    let warningList: string[] = [];

    userClassSubjects.forEach((sub: any) => {
      const subSessions = allSessions.filter((sess: any) => sess.subject_id === sub.subject_id);
      const totalSub = subSessions.length;
      
      const studentSubLogs = studentLogs.filter((log: any) => {
        const sess = subSessions.find(s => s.session_id === log.session_id);
        return sess && log.status === 'present';
      });
      const presentSub = studentSubLogs.length;
      
      const percentage = totalSub === 0 ? 100 : Math.round((presentSub / totalSub) * 100);
      
      subjectList.push({
        id: sub.subject_id,
        name: sub.subject_name,
        code: sub.subject_code,
        percentage,
        totalClasses: totalSub,
        present: presentSub
      });

      if (percentage < 75) {
        warningList.push(sub.subject_name);
      }
      presentSum += percentage;
    });

    setSubjectAttendance(subjectList);

    const avgOverall = subjectList.length > 0 ? Math.round(presentSum / subjectList.length) : 0;
    setStats({
      overall: avgOverall,
      totalSessions: studentLogs.length,
      presentCount: studentLogs.filter((l: any) => l.status === 'present').length,
      warningSubjects: warningList
    });

    const logsDetailed = studentLogs.map((log: any) => {
      const session = allSessions.find((s: any) => s.session_id === log.session_id);
      const subject = allSubjects.find((sub: any) => sub.subject_id === (session?.subject_id || log.subject_id));
      return {
        id: log.attendance_id,
        subject: subject?.subject_name || 'Class',
        date: log.date,
        time: log.time,
        status: log.status,
        verifiedBy: log.verified_by
      };
    }).sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time)).slice(0, 5);

    setRecentLogs(logsDetailed);

    setChartData([
      { name: 'Jan', rate: 82 },
      { name: 'Feb', rate: 78 },
      { name: 'Mar', rate: 85 },
      { name: 'Apr', rate: avgOverall - 3 },
      { name: 'May', rate: avgOverall }
    ]);

  }, [user]);

  const handleExportCSV = () => {
    if (subjectAttendance.length === 0) {
      alert("No attendance data available to export.");
      return;
    }

    let csvContent = "Subject Code,Subject Name,Conducted Classes,Classes Present,Attendance Percentage\n";
    subjectAttendance.forEach(sub => {
      csvContent += `"${sub.code}","${sub.name}",${sub.totalClasses},${sub.present},"${sub.percentage}%"\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${user.name.replace(/\s+/g, '_')}_attendance_summary_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!user) return null;

  return (
    <div className="space-y-8">
      {/* HEADER CARD */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
            Student Dashboard
          </h1>
          <p className="text-slate-400 text-sm mt-1">Real-time AI attendance stats and schedules</p>
        </div>
        <div className="flex gap-3">
          {!user.face_registered && (
            <Link
              to="/student/register-face"
              className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-violet-600 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 hover:scale-[1.02] transition-all"
            >
              <Camera className="w-4 h-4" />
              <span>Face Registration Required</span>
            </Link>
          )}
          <button 
            onClick={handleExportCSV} 
            className="flex items-center space-x-2 bg-white/5 border border-white/5 hover:bg-white/10 text-slate-300 hover:text-slate-100 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* STATS OVERVIEW GRIDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Details Card */}
        <div className="glass-card p-6 rounded-3xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-[-10%] right-[-10%] w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500"></div>
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-indigo-600/25">
                {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="font-bold text-slate-50 text-lg">{user.name}</h3>
                <p className="text-xs text-indigo-400 font-semibold">{user.reg_number}</p>
              </div>
            </div>
            
            <div className="space-y-2 mt-2 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Department:</span>
                <span className="text-slate-100 font-medium truncate max-w-[150px]">Computer Science</span>
              </div>
              <div className="flex justify-between">
                <span>Academic Year:</span>
                <span className="text-slate-100 font-medium">{user.year}rd Year</span>
              </div>
              <div className="flex justify-between">
                <span>Biometrics:</span>
                <span className={`font-semibold ${user.face_registered ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {user.face_registered ? 'Face Registered' : 'Not Registered'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Circular Overall Attendance Progress */}
        <div className="glass-card p-6 rounded-3xl flex items-center justify-between relative overflow-hidden">
          <div className="space-y-1">
            <h4 className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Overall Attendance</h4>
            <p className="text-3xl font-extrabold text-slate-50 mt-2">{stats.overall}%</p>
            <p className="text-xs text-slate-400 mt-1">Required: 75% min</p>
            <span className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full mt-2 ${
              stats.overall >= 75 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
            }`}>
              {stats.overall >= 75 ? 'Eligible' : 'Deported Warning'}
            </span>
          </div>

          <div className="relative w-24 h-24">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-indigo-500 transition-all duration-1000"
                strokeDasharray={`${stats.overall}, 100`}
                strokeWidth="3.2"
                strokeLinecap="round"
                stroke="url(#radialGradient)"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <defs>
                <linearGradient id="radialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#818cf8" />
                  <stop offset="50%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Award className="w-6 h-6 text-indigo-400" />
            </div>
          </div>
        </div>

        {/* Low Attendance Warning Indicators */}
        <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Attendance Status</h4>
              <p className="text-xl font-bold text-slate-50 mt-1.5">
                {stats.warningSubjects.length === 0 ? 'Good Standing' : 'Risk Warning'}
              </p>
            </div>
            <div className={`p-2.5 rounded-xl ${
              stats.warningSubjects.length === 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
            }`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>

          <div className="mt-3">
            {stats.warningSubjects.length === 0 ? (
              <p className="text-xs text-slate-400">All subject lectures are safely above the 75% university requirement guidelines.</p>
            ) : (
              <div className="space-y-1.5">
                <p className="text-xs text-red-400 font-semibold">Low attendance: ({stats.warningSubjects.length})</p>
                <div className="flex flex-wrap gap-1.5 max-h-16 overflow-y-auto">
                  {stats.warningSubjects.map((sub, i) => (
                    <span key={i} className="text-[10px] bg-red-500/10 border border-red-500/20 text-red-400 px-2 py-0.5 rounded-md font-semibold">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* TREND CHART AND SUBJECTS DETAILS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recharts Area Chart */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-base text-slate-50">Attendance Trend</h3>
              <p className="text-xs text-slate-400">Monthly breakdown of scan verification rate</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[50, 100]} stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                    borderColor: 'rgba(255,255,255,0.1)', 
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#818cf8' }}
                />
                <Area type="monotone" dataKey="rate" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRate)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject-Wise Progression Bars */}
        <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base text-slate-50 mb-6">Subject Breakdown</h3>
            <div className="space-y-4 max-h-[250px] overflow-y-auto pr-1">
              {subjectAttendance.map((sub: any) => (
                <div key={sub.id} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-300 truncate max-w-[170px]">{sub.name}</span>
                    <span className={sub.percentage >= 75 ? 'text-cyan-400' : 'text-red-400'}>
                      {sub.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-800/50 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${
                        sub.percentage >= 75 
                          ? 'from-indigo-500 to-cyan-400' 
                          : 'from-red-600 to-violet-500'
                      }`}
                      style={{ width: `${sub.percentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>{sub.code}</span>
                    <span>{sub.present} / {sub.totalClasses} classes</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RECENT ACTIVITY LOGS */}
      <div className="glass-card p-6 rounded-3xl">
        <h3 className="font-bold text-base text-slate-50 mb-6">Recent Activity Logs</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="text-slate-500 border-b border-white/5 pb-2">
                <th className="font-semibold pb-3 pl-2">Subject Course</th>
                <th className="font-semibold pb-3">Date</th>
                <th className="font-semibold pb-3">Time Marked</th>
                <th className="font-semibold pb-3">Verification</th>
                <th className="font-semibold pb-3 pr-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recentLogs.map((log: any) => (
                <tr key={log.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5 pl-2 font-medium text-slate-100">{log.subject}</td>
                  <td className="py-3.5 text-slate-400">{log.date}</td>
                  <td className="py-3.5 text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      {log.time}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-md capitalize ${
                      log.verifiedBy === 'face' 
                        ? 'bg-cyan-500/10 text-cyan-400' 
                        : log.verifiedBy === 'qr'
                        ? 'bg-amber-500/10 text-amber-400'
                        : 'bg-indigo-500/10 text-indigo-400'
                    }`}>
                      {log.verifiedBy} check
                    </span>
                  </td>
                  <td className="py-3.5 pr-2">
                    <span className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      log.status === 'present' 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : 'bg-red-500/10 text-red-400'
                    }`}>
                      {log.status}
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
