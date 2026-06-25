import React, { useState, useEffect } from 'react';
import { useAuth } from '../../store/authContext';
import { mockDb, IS_MOCK_MODE } from '../../services/supabaseClient';
import { 
  Calendar, 
  Search, 
  Filter, 
  Clock, 
  QrCode, 
  Camera, 
  CheckCircle2, 
  AlertCircle,
  FileDown 
} from 'lucide-react';
import Webcam from 'react-webcam';

export const AttendanceHistory: React.FC = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState<any[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<any[]>([]);
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [subjectsList, setSubjectsList] = useState<any[]>([]);

  // QR Scan Scanner state
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
  const [scanMessage, setScanMessage] = useState('');
  const [scannedSession, setScannedSession] = useState<any | null>(null);
  const scannerWebcamRef = React.useRef<Webcam>(null);

  // Load Data
  useEffect(() => {
    if (!user) return;
    loadLogs();
  }, [user]);

  const loadLogs = () => {
    if (!user) return;
    const allAttendance = mockDb.getAttendance();
    const allSessions = mockDb.getSessions();
    const allSubjects = mockDb.getSubjects();

    const studentLogs = allAttendance.filter((a: any) => a.student_id === user.id)
      .map((log: any) => {
        const session = allSessions.find((s: any) => s.session_id === log.session_id);
        const subject = allSubjects.find((sub: any) => sub.subject_id === (session?.subject_id || log.subject_id));
        return {
          id: log.attendance_id,
          subjectId: subject?.subject_id || '',
          subjectName: subject?.subject_name || 'General Class',
          subjectCode: subject?.subject_code || 'CS000',
          date: log.date,
          time: log.time,
          status: log.status,
          verifiedBy: log.verified_by,
          confidence: log.confidence_score
        };
      }).sort((a: any, b: any) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time));

    setLogs(studentLogs);
    setFilteredLogs(studentLogs);

    // Load unique subjects for filter dropdown
    const uniqSubjects = Array.from(new Set(studentLogs.map((l: any) => l.subjectId)))
      .map(id => studentLogs.find((l: any) => l.subjectId === id))
      .filter(Boolean);
    setSubjectsList(uniqSubjects);
  };

  // Perform Filters
  useEffect(() => {
    let result = logs;

    if (searchTerm) {
      result = result.filter(l => 
        l.subjectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.subjectCode.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (subjectFilter !== 'all') {
      result = result.filter(l => l.subjectId === subjectFilter);
    }

    if (statusFilter !== 'all') {
      result = result.filter(l => l.status === statusFilter);
    }

    setFilteredLogs(result);
  }, [searchTerm, subjectFilter, statusFilter, logs]);

  const handleScanQRBackup = () => {
    setScannerOpen(true);
    setScanStatus('scanning');
    setScanMessage('Accessing lens... Align QR inside boundaries');

    // Simulate scanning in 2 seconds
    setTimeout(() => {
      // Find active sessions in database
      const sessions = mockDb.getSessions();
      const activeSession = sessions.find((s: any) => s.status === 'active');

      if (!activeSession) {
        setScanStatus('error');
        setScanMessage('No active attendance sessions found. Check with your professor.');
        return;
      }

      // Check if student already marked present for this session
      const attendanceList = mockDb.getAttendance();
      const isAlreadyMarked = attendanceList.some(
        (a: any) => a.session_id === activeSession.session_id && a.student_id === user?.id
      );

      if (isAlreadyMarked) {
        setScanStatus('error');
        setScanMessage('You have already registered attendance for this active session!');
        return;
      }

      // Mark student attendance
      const subjects = mockDb.getSubjects();
      const subject = subjects.find((s: any) => s.subject_id === activeSession.subject_id);

      const newRecord = {
        attendance_id: 'a_qr_' + Math.random().toString(36).substr(2, 9),
        session_id: activeSession.session_id,
        student_id: user?.id,
        subject_id: activeSession.subject_id,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString(),
        status: 'present',
        verified_by: 'qr',
        confidence_score: null
      };

      // Update mock db
      mockDb.setAttendance([...attendanceList, newRecord]);

      // Add success notification
      const notifications = mockDb.getNotifications();
      const newNotif = {
        notification_id: 'n_qr_' + Math.random().toString(36).substr(2, 9),
        user_id: user?.id || '',
        title: 'QR Attendance Verified',
        message: `Your backup QR attendance for ${subject?.subject_name || 'Class'} was successfully authenticated.`,
        is_read: false,
        created_at: new Date().toISOString()
      };
      mockDb.setNotifications([newNotif, ...notifications]);

      // Refresh log list
      loadLogs();

      setScannedSession(subject);
      setScanStatus('success');
      setScanMessage(`Attendance for ${subject?.subject_name || 'Class'} marked successfully!`);
    }, 2000);
  };

  const handleCloseScanner = () => {
    setScannerOpen(false);
    setScanStatus('idle');
    setScanMessage('');
    setScannedSession(null);
  };

  if (!user) return null;

  return (
    <div className="space-y-8">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance Logs</h1>
          <p className="text-slate-400 text-sm mt-1">Review your daily class ledger and run backup authentication scans</p>
        </div>
        
        <button
          onClick={handleScanQRBackup}
          className="flex items-center space-x-2.5 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-lg shadow-indigo-600/15 hover:scale-[1.02] transition-all"
        >
          <QrCode className="w-4.5 h-4.5" />
          <span>Scan Attendance QR</span>
        </button>
      </div>

      {/* QR SCAN MODAL */}
      {scannerOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-md glass-panel p-6 rounded-3xl border border-white/10 relative shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <span className="font-bold text-sm flex items-center gap-2">
                <QrCode className="w-5 h-5 text-indigo-400" />
                QR Backup Scanner
              </span>
              <button 
                onClick={handleCloseScanner}
                className="text-xs text-slate-500 hover:text-slate-300 font-semibold"
              >
                Close
              </button>
            </div>

            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/10 flex items-center justify-center relative">
              {scanStatus === 'scanning' ? (
                <>
                  <Webcam
                    audio={false}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 border-2 border-indigo-500/30 rounded-2xl flex items-center justify-center">
                    <div className="w-48 h-48 border-2 border-indigo-400 rounded-xl relative shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                      <div className="absolute top-0 inset-x-0 h-0.5 bg-indigo-400 animate-[bounce_2.5s_infinite]"></div>
                    </div>
                  </div>
                </>
              ) : scanStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-white">Attendance Logged</h4>
                  <p className="text-xs text-slate-400">{scanMessage}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-white">Scan Failure</h4>
                  <p className="text-xs text-slate-400">{scanMessage}</p>
                </div>
              )}
            </div>

            <div className="mt-4 text-center">
              {scanStatus === 'scanning' && (
                <div className="flex items-center justify-center space-x-2 text-xs text-slate-400">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></span>
                  <span>Align QR code visible on Faculty screen</span>
                </div>
              )}
              {scanStatus !== 'scanning' && (
                <button
                  onClick={handleScanQRBackup}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold mt-2"
                >
                  Retry Scan
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FILTER CONTROLLERS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 glass-card rounded-2xl">
        <div className="relative md:col-span-2">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search subject course..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/60 border border-white/5 focus:border-indigo-500 rounded-xl py-2.5 pl-9 pr-4 text-xs text-slate-200 outline-none transition-all"
          />
        </div>

        <div>
          <select
            value={subjectFilter}
            onChange={e => setSubjectFilter(e.target.value)}
            className="w-full bg-slate-900/60 border border-white/5 focus:border-indigo-500 rounded-xl py-2.5 px-4 text-xs text-slate-300 outline-none"
          >
            <option value="all">All Subjects</option>
            {subjectsList.map(s => (
              <option key={s.subjectId} value={s.subjectId}>
                {s.subjectCode} - {s.subjectName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full bg-slate-900/60 border border-white/5 focus:border-indigo-500 rounded-xl py-2.5 px-4 text-xs text-slate-300 outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="late">Late</option>
          </select>
        </div>
      </div>

      {/* LOGS TABLE LIST */}
      <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-white/2 border-b border-white/5 text-slate-400">
                <th className="font-semibold py-4 pl-6">Course Code</th>
                <th className="font-semibold py-4">Subject Title</th>
                <th className="font-semibold py-4">Session Date</th>
                <th className="font-semibold py-4">Detection Time</th>
                <th className="font-semibold py-4">Auth Type</th>
                <th className="font-semibold py-4">AI Score</th>
                <th className="font-semibold py-4 pr-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-500">
                    No attendance records found matching filters
                  </td>
                </tr>
              ) : (
                filteredLogs.map(log => (
                  <tr key={log.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 pl-6 font-bold text-indigo-400">{log.subjectCode}</td>
                    <td className="py-4 font-medium text-slate-200">{log.subjectName}</td>
                    <td className="py-4 text-slate-400">{log.date}</td>
                    <td className="py-4 text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        {log.time}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className={`inline-flex items-center text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase ${
                        log.verifiedBy === 'face' 
                          ? 'bg-cyan-500/10 text-cyan-400' 
                          : log.verifiedBy === 'qr'
                          ? 'bg-amber-500/10 text-amber-400'
                          : 'bg-indigo-500/10 text-indigo-400'
                      }`}>
                        {log.verifiedBy}
                      </span>
                    </td>
                    <td className="py-4 text-slate-400 font-medium">
                      {log.confidence ? `${Math.round(log.confidence * 100)}%` : '--'}
                    </td>
                    <td className="py-4 pr-6">
                      <span className={`inline-flex items-center text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        log.status === 'present' 
                          ? 'bg-emerald-500/10 text-emerald-400' 
                          : 'bg-red-500/10 text-red-400'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
