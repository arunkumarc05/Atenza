import React, { useState, useEffect } from 'react';
import { useAuth } from '../../store/authContext';
import { mockDb } from '../../services/supabaseClient';
import { 
  FileDown, 
  Search, 
  Filter, 
  Calendar, 
  Check, 
  X, 
  Edit2, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';

export const FacultyReports: React.FC = () => {
  const { user } = useAuth();
  
  const [logs, setLogs] = useState<any[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);

  // Filter States
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedClass, setSelectedClass] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Editing States
  const [editingLogId, setEditingLogId] = useState<string | null>(null);
  const [editingStatus, setEditingStatus] = useState<'present' | 'absent' | 'late'>('present');

  useEffect(() => {
    if (!user) return;

    // Load static filters
    const allSubjects = mockDb.getSubjects();
    const facultyCourses = allSubjects.filter((s: any) => s.faculty_id === user.id);
    setSubjects(facultyCourses);

    const allClasses = mockDb.getClasses();
    setClasses(allClasses);

    const allStudents = mockDb.getUsers().filter((u: any) => u.role === 'student');
    setStudents(allStudents);

    loadReportsData();
  }, [user]);

  const loadReportsData = () => {
    const allAttendance = mockDb.getAttendance();
    const allSessions = mockDb.getSessions();
    const allSubjects = mockDb.getSubjects();
    const allStudents = mockDb.getUsers().filter((u: any) => u.role === 'student');

    // Retrieve attendance records for sessions hosted by this faculty
    const facultySessions = allSessions.filter((s: any) => s.faculty_id === user?.id);
    
    const logsList = allAttendance.filter((a: any) => 
      facultySessions.some(fs => fs.session_id === a.session_id)
    ).map((log: any) => {
      const session = facultySessions.find(s => s.session_id === log.session_id);
      const subject = allSubjects.find(sub => sub.subject_id === (session?.subject_id || log.subject_id));
      const student = allStudents.find(s => s.id === log.student_id);
      const matchingClass = mockDb.getClasses().find(c => c.class_id === subject?.class_id);

      return {
        id: log.attendance_id,
        sessionId: log.session_id,
        studentId: log.student_id,
        studentName: student?.name || 'Unknown Student',
        regNumber: student?.reg_number || 'REG000',
        subjectId: subject?.subject_id || '',
        subjectName: subject?.subject_name || 'Class',
        subjectCode: subject?.subject_code || 'CS000',
        classId: subject?.class_id || '',
        className: matchingClass?.class_name || 'General Class',
        date: log.date,
        time: log.time,
        status: log.status,
        verifiedBy: log.verified_by
      };
    }).sort((a: any, b: any) => b.date.localeCompare(a.date));

    setLogs(logsList);
    setFilteredLogs(logsList);
  };

  // Filter application
  useEffect(() => {
    let result = logs;

    if (selectedSubject !== 'all') {
      result = result.filter(l => l.subjectId === selectedSubject);
    }

    if (selectedClass !== 'all') {
      result = result.filter(l => l.classId === selectedClass);
    }

    if (selectedStatus !== 'all') {
      result = result.filter(l => l.status === selectedStatus);
    }

    if (searchTerm) {
      result = result.filter(l => 
        l.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.regNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredLogs(result);
  }, [selectedSubject, selectedClass, searchTerm, selectedStatus, logs]);

  const handleEditClick = (log: any) => {
    setEditingLogId(log.id);
    setEditingStatus(log.status);
  };

  const handleSaveClick = (logId: string) => {
    const updatedLogs = logs.map(l => {
      if (l.id === logId) {
        return { ...l, status: editingStatus, verifiedBy: 'manual' };
      }
      return l;
    });
    setLogs(updatedLogs);
    
    // Write back to mockDb
    const allAttendance = mockDb.getAttendance();
    const updatedAttendance = allAttendance.map((a: any) => {
      if (a.attendance_id === logId) {
        return { ...a, status: editingStatus, verified_by: 'manual' };
      }
      return a;
    });
    mockDb.setAttendance(updatedAttendance);
    setEditingLogId(null);
  };

  const handleDeleteClick = (logId: string) => {
    if (window.confirm("Are you sure you want to delete this attendance record?")) {
      const updatedLogs = logs.filter(l => l.id !== logId);
      setLogs(updatedLogs);

      // Write to mockDb
      const allAttendance = mockDb.getAttendance();
      const updatedAttendance = allAttendance.filter((a: any) => a.attendance_id !== logId);
      mockDb.setAttendance(updatedAttendance);
    }
  };

  const handleExportCSV = () => {
    if (filteredLogs.length === 0) {
      alert("No data available to export.");
      return;
    }

    // Generate CSV Content
    let csvContent = "Registration Number,Student Name,Subject Code,Subject Name,Class,Date,Time,Status,Verification Method\n";

    // Append Rows
    filteredLogs.forEach(log => {
      const row = `"${log.regNumber}","${log.studentName}","${log.subjectCode}","${log.subjectName}","${log.className}","${log.date}","${log.time}","${log.status}","${log.verifiedBy}"`;
      csvContent += row + "\n";
    });

    // Trigger browser download via Blob object URL
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `atenza_attendance_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportMock = (type: 'PDF' | 'Excel') => {
    alert(`Generating ${type} report payload... Downloading file to browser cache.`);
  };

  if (!user) return null;

  return (
    <div className="space-y-8">
      {/* HEADER CONTROLLER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports & Ledger</h1>
          <p className="text-slate-400 text-sm mt-1">Audit, correct, and download course attendance databases</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all"
          >
            <FileDown className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => handleExportMock('Excel')}
            className="flex items-center space-x-2 bg-white/5 border border-white/5 hover:bg-white/10 text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all"
          >
            <FileDown className="w-4 h-4" />
            <span>Export Excel</span>
          </button>
          <button
            onClick={() => handleExportMock('PDF')}
            className="flex items-center space-x-2 bg-white/5 border border-white/5 hover:bg-white/10 text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all"
          >
            <FileDown className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* FILTER PANEL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 glass-card rounded-2xl">
        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 pl-1">Course Subject</label>
          <select
            value={selectedSubject}
            onChange={e => setSelectedSubject(e.target.value)}
            className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-2.5 px-3.5 text-xs text-slate-200 outline-none"
          >
            <option value="all">All Subjects</option>
            {subjects.map(s => (
              <option key={s.subject_id} value={s.subject_id}>
                {s.subject_code} - {s.subject_name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 pl-1">Class Section</label>
          <select
            value={selectedClass}
            onChange={e => setSelectedClass(e.target.value)}
            className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-2.5 px-3.5 text-xs text-slate-200 outline-none"
          >
            <option value="all">All Classes</option>
            {classes.map(c => (
              <option key={c.class_id} value={c.class_id}>
                {c.class_name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 pl-1">Status Filter</label>
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-2.5 px-3.5 text-xs text-slate-200 outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="late">Late</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 pl-1">Search Student</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Name or Reg No..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-2.5 pl-9 pr-4 text-xs text-slate-200 outline-none"
            />
          </div>
        </div>
      </div>

      {/* REPORTS DATA TABLE */}
      <div className="glass-panel rounded-3xl overflow-hidden border border-white/5 shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-white/2 border-b border-white/5 text-slate-400">
                <th className="font-semibold py-4 pl-6">Reg Number</th>
                <th className="font-semibold py-4">Student Name</th>
                <th className="font-semibold py-4">Subject</th>
                <th className="font-semibold py-4">Class</th>
                <th className="font-semibold py-4">Date</th>
                <th className="font-semibold py-4">Auth Type</th>
                <th className="font-semibold py-4">Status</th>
                <th className="font-semibold py-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-slate-500">
                    No attendance records match the selected filters
                  </td>
                </tr>
              ) : (
                filteredLogs.map(log => (
                  <tr key={log.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 pl-6 font-bold text-indigo-400">{log.regNumber}</td>
                    <td className="py-4 font-semibold text-slate-200">{log.studentName}</td>
                    <td className="py-4 text-slate-400">{log.subjectCode}</td>
                    <td className="py-4 text-slate-400 truncate max-w-[130px]">{log.className}</td>
                    <td className="py-4 text-slate-400">{log.date}</td>
                    <td className="py-4">
                      <span className="capitalize text-[10px] bg-white/5 border border-white/5 px-2 py-0.5 rounded font-medium">
                        {log.verifiedBy}
                      </span>
                    </td>
                    <td className="py-4">
                      {editingLogId === log.id ? (
                        <select
                          value={editingStatus}
                          onChange={e => setEditingStatus(e.target.value as any)}
                          className="bg-slate-900 border border-white/10 rounded px-1.5 py-0.5 text-[10px] text-white focus:outline-none"
                        >
                          <option value="present">Present</option>
                          <option value="absent">Absent</option>
                          <option value="late">Late</option>
                        </select>
                      ) : (
                        <span className={`inline-flex items-center text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                          log.status === 'present' 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : log.status === 'absent'
                            ? 'bg-red-500/10 text-red-400'
                            : 'bg-amber-500/10 text-amber-400'
                        }`}>
                          {log.status}
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      {editingLogId === log.id ? (
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => handleSaveClick(log.id)}
                            className="p-1 hover:bg-emerald-500/10 text-emerald-400 rounded-md"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setEditingLogId(null)}
                            className="p-1 hover:bg-red-500/10 text-red-400 rounded-md"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => handleEditClick(log)}
                            className="p-1.5 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 rounded-md transition-colors"
                            title="Edit Status"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(log.id)}
                            className="p-1.5 bg-red-500/5 hover:bg-red-500/10 text-red-400 hover:text-red-300 rounded-md transition-colors"
                            title="Delete Record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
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
