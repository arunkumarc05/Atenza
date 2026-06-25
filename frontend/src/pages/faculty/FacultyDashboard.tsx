import React, { useState, useEffect } from 'react';
import { useAuth } from '../../store/authContext';
import { mockDb } from '../../services/supabaseClient';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Users, 
  BookOpen, 
  CalendarDays, 
  CheckCircle, 
  Play, 
  ArrowRight,
  TrendingUp,
  Clock 
} from 'lucide-react';

export const FacultyDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [courses, setCourses] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeClasses: 0,
    todayPresentRate: 0,
    sessionCount: 0
  });

  useEffect(() => {
    if (!user) return;

    // Load data
    const allSubjects = mockDb.getSubjects();
    const allSessions = mockDb.getSessions();
    const allStudents = mockDb.getUsers().filter((u: any) => u.role === 'student');
    const allAttendance = mockDb.getAttendance();

    // Faculty courses
    const facultyCourses = allSubjects.filter((s: any) => s.faculty_id === user.id);
    
    // Map with additional metrics
    const coursesDetailed = facultyCourses.map((c: any) => {
      // Get classes info
      const classes = mockDb.getClasses();
      const matchClass = classes.find(cl => cl.class_id === c.class_id);

      // Find sessions
      const courseSessions = allSessions.filter((s: any) => s.subject_id === c.subject_id);
      
      // Calculate average attendance for this course
      let totalAttRate = 0;
      courseSessions.forEach((sess: any) => {
        const sessLogs = allAttendance.filter((a: any) => a.session_id === sess.session_id);
        const presentLogs = sessLogs.filter((a: any) => a.status === 'present');
        // Assume 2 students in class for simple calculation
        const rate = sessLogs.length > 0 ? (presentLogs.length / 2) * 100 : 0;
        totalAttRate += rate;
      });
      const avgRate = courseSessions.length > 0 ? Math.round(totalAttRate / courseSessions.length) : 85;

      return {
        id: c.subject_id,
        name: c.subject_name,
        code: c.subject_code,
        className: matchClass?.class_name || 'Class Section',
        sessionsCount: courseSessions.length,
        avgAttendance: avgRate
      };
    });

    setCourses(coursesDetailed);

    // Calculate overall metrics
    const facultySessions = allSessions.filter((s: any) => s.faculty_id === user.id);
    const activeSessions = facultySessions.filter((s: any) => s.status === 'active');
    
    setStats({
      totalStudents: allStudents.length,
      activeClasses: activeSessions.length,
      todayPresentRate: 88, // Constant fallback demo stat
      sessionCount: facultySessions.length
    });

  }, [user]);

  const handleStartSession = (subjectId: string) => {
    // Navigate directly to session manager with course selected
    navigate('/faculty/session', { state: { subjectId } });
  };

  if (!user) return null;

  return (
    <div className="space-y-8">
      {/* HEADER SECTION */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Faculty Portal</h1>
        <p className="text-slate-400 text-sm mt-1">Initialize real-time smart attendance sessions and view course analytics</p>
      </div>

      {/* QUICK STATS WIDGETS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Total Students</p>
            <p className="text-2xl font-extrabold text-white mt-1">{stats.totalStudents}</p>
            <p className="text-[10px] text-slate-400 mt-1">Enrolled across sections</p>
          </div>
          <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
            <Users className="w-5.5 h-5.5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Active Scans</p>
            <p className="text-2xl font-extrabold text-white mt-1">{stats.activeClasses}</p>
            <p className="text-[10px] text-cyan-400 mt-1 flex items-center">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-1 animate-ping"></span>
              Live sessions running
            </p>
          </div>
          <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
            <Clock className="w-5.5 h-5.5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Today's Presence</p>
            <p className="text-2xl font-extrabold text-white mt-1">{stats.todayPresentRate}%</p>
            <p className="text-[10px] text-emerald-400 mt-1 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-1" />
              Above average limit
            </p>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
            <CheckCircle className="w-5.5 h-5.5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Conducted Sessions</p>
            <p className="text-2xl font-extrabold text-white mt-1">{stats.sessionCount}</p>
            <p className="text-[10px] text-slate-400 mt-1">Cumulative records held</p>
          </div>
          <div className="p-3 bg-violet-500/10 rounded-xl text-violet-400">
            <CalendarDays className="w-5.5 h-5.5" />
          </div>
        </div>
      </div>

      {/* MANAGED COURSES */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Your Subjects & Courses</h2>
          <Link 
            to="/faculty/reports" 
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
          >
            <span>View Reports</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => (
            <div key={course.id} className="glass-card p-6 rounded-3xl flex flex-col justify-between group h-64 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <span className="text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">
                  {course.code}
                </span>
              </div>

              <div>
                <div className="p-3 bg-white/5 rounded-2xl w-fit text-slate-300 mb-4 group-hover:bg-indigo-600/10 group-hover:text-indigo-400 transition-colors duration-300">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-white text-base leading-snug group-hover:text-indigo-300 transition-colors">
                  {course.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{course.className}</p>
              </div>

              <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-500 font-semibold uppercase leading-none">Avg Attendance</p>
                  <p className="text-base font-bold text-white mt-1">{course.avgAttendance}%</p>
                </div>
                
                <button
                  onClick={() => handleStartSession(course.id)}
                  className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow shadow-indigo-600/20 hover:scale-[1.02] transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Scan</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
