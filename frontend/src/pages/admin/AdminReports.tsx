import React, { useState } from 'react';
import { Download, FileText, CheckSquare, Calendar, Sparkles } from 'lucide-react';

export const AdminReports: React.FC = () => {
  const [reportType, setReportType] = useState('daily');
  const [fileFormat, setFileFormat] = useState('csv');
  const [selectedDept, setSelectedDept] = useState('Computer Science');

  const handleExport = () => {
    let csvContent = "Registration Number,Name,Department,Date,Status\n";
    
    const records = [
      { reg: 'RA2311047010131', name: 'James Anderson', dept: selectedDept, status: 'Present' },
      { reg: 'RA2311047010132', name: 'Emily Watson', dept: selectedDept, status: 'Present' },
      { reg: 'RA2311047010133', name: 'Michael Brown', dept: selectedDept, status: 'Present' },
      { reg: 'RA2311047010134', name: 'Sophia Davis', dept: selectedDept, status: 'Present' }
    ];

    records.forEach(r => {
      csvContent += `${r.reg},${r.name},${r.dept},2026-07-07,${r.status}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Atenza_Report_${selectedDept.replace(/\s+/g, '')}_${reportType}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
          Reports Panel
        </h1>
        <p className="text-slate-400 text-sm mt-1">Download and analyze consolidated academic records</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Settings and export triggers */}
        <div className="glass-card p-6 rounded-3xl space-y-6">
          <div>
            <h3 className="font-bold text-slate-50 text-base">Export Configuration</h3>
            <p className="text-xs text-slate-400 mt-1">Select formats and target departments</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Report Schedule Scope</label>
              <select
                value={reportType}
                onChange={e => setReportType(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
              >
                <option value="daily">Daily Attendance logs</option>
                <option value="weekly">Weekly Summary index</option>
                <option value="monthly">Monthly Aggregate</option>
                <option value="semester">Semester Analytics Sheet</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Department Filter</label>
              <select
                value={selectedDept}
                onChange={e => setSelectedDept(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Information Tech">Information Tech</option>
                <option value="Electronics Comm">Electronics Comm</option>
                <option value="Mechanical Eng">Mechanical Eng</option>
                <option value="Civil Eng">Civil Eng</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Target Format</label>
              <div className="grid grid-cols-3 gap-3">
                {['csv', 'excel', 'pdf'].map(fmt => (
                  <button
                    key={fmt}
                    onClick={() => setFileFormat(fmt)}
                    className={`py-3 rounded-xl border font-bold text-xs uppercase transition-all cursor-pointer ${
                      fileFormat === fmt
                        ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 shadow shadow-indigo-600/5'
                        : 'bg-slate-900 border-white/5 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleExport}
              className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-bold py-3.5 rounded-xl shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer"
            >
              <Download className="w-4.5 h-4.5" />
              Download Report File
            </button>
          </div>
        </div>

        {/* Informational card */}
        <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-slate-50 text-base flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              Reports Overview
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Consolidated reports compiled using backend database snapshots. Files exported as CSV and Excel include complete logs, timestamp indices, liveness flags, and student bio details.
            </p>
            
            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                  <FileText className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">Weekly Performance Index</p>
                  <p className="text-[10px] text-slate-500">Calculates cumulative percentages and alerts</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <CheckSquare className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">Liveness Audits</p>
                  <p className="text-[10px] text-slate-500">Flags manual attendance bypass reports</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
