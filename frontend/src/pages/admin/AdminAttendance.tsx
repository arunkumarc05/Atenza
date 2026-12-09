import React, { useState } from 'react';
import { mockDb } from '../../services/supabaseClient';
import { Search, Filter, ArrowDownToLine, Calendar, UserCheck } from 'lucide-react';

export const AdminAttendance: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  
  const attendanceLogs = [
    { name: 'James Anderson', reg: 'RA2311047010131', dept: 'Computer Science', date: '2026-07-07', time: '09:15 AM', status: 'Present', liveness: 'Verified' },
    { name: 'Emily Watson', reg: 'RA2311047010132', dept: 'Information Tech', date: '2026-07-07', time: '09:15 AM', status: 'Present', liveness: 'Verified' },
    { name: 'Michael Brown', reg: 'RA2311047010133', dept: 'Electronics Comm', date: '2026-07-07', time: '09:14 AM', status: 'Present', liveness: 'Verified' },
    { name: 'Sophia Davis', reg: 'RA2311047010134', dept: 'Mechanical Eng', date: '2026-07-07', time: '09:14 AM', status: 'Present', liveness: 'Verified' },
    { name: 'William Taylor', reg: 'RA2311047010135', dept: 'Civil Eng', date: '2026-07-07', time: '09:13 AM', status: 'Present', liveness: 'Verified' },
    { name: 'David Miller', reg: 'RA2311047010139', dept: 'Computer Science', date: '2026-07-07', time: '09:35 AM', status: 'Late', liveness: 'Verified' },
    { name: 'Sarah Wilson', reg: 'RA2311047010140', dept: 'Information Tech', date: '2026-07-07', time: '-', status: 'Absent', liveness: 'N/A' },
  ];

  const filteredLogs = attendanceLogs.filter(log => {
    const matchesSearch = log.name.toLowerCase().includes(searchTerm.toLowerCase()) || log.reg.includes(searchTerm);
    const matchesDept = selectedDept === 'All' || log.dept === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-550 flex items-center gap-2">
          Attendance Records
        </h1>
        <p className="text-slate-400 text-sm mt-1">Real-time attendance logs & history stream</p>
      </div>

      <div className="glass-card p-6 rounded-3xl space-y-4">
        {/* Filters bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search student name or registration number..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/50 border border-white/5 focus:border-indigo-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
              <select
                value={selectedDept}
                onChange={e => setSelectedDept(e.target.value)}
                className="bg-slate-900 border border-white/5 text-slate-300 text-xs pl-8 pr-8 py-2 rounded-xl outline-none appearance-none cursor-pointer"
              >
                <option value="All">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Tech">Information Tech</option>
                <option value="Electronics Comm">Electronics Comm</option>
                <option value="Mechanical Eng">Mechanical Eng</option>
                <option value="Civil Eng">Civil Eng</option>
              </select>
            </div>

            <button className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-md shadow-indigo-600/10">
              <ArrowDownToLine className="w-4.5 h-4.5" />
              Export
            </button>
          </div>
        </div>

        {/* Logs Table */}
        <div className="overflow-x-auto border border-white/5 rounded-2xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-white/5 text-slate-400 border-b border-white/5">
                <th className="font-semibold py-4 pl-6">Student Name</th>
                <th className="font-semibold py-4">Reg Number</th>
                <th className="font-semibold py-4">Department</th>
                <th className="font-semibold py-4">Scan Time</th>
                <th className="font-semibold py-4">Liveness</th>
                <th className="font-semibold py-4 pr-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLogs.map((log, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 pl-6 font-bold text-slate-100">{log.name}</td>
                  <td className="py-4 text-slate-400 font-mono">{log.reg}</td>
                  <td className="py-4 text-slate-500">{log.dept}</td>
                  <td className="py-4 text-slate-300">{log.time}</td>
                  <td className="py-4">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      log.liveness === 'Verified' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-500/10 text-slate-400'
                    }`}>
                      {log.liveness}
                    </span>
                  </td>
                  <td className="py-4 pr-6 text-right">
                    <span className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      log.status === 'Present' ? 'bg-emerald-500/10 text-emerald-400' :
                      log.status === 'Late' ? 'bg-amber-500/10 text-amber-400' : 'bg-red-500/10 text-red-400'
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
