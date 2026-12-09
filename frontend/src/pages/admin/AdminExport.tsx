import React, { useState } from 'react';
import { Download, Database, Users, ShieldAlert, ArrowDownToLine } from 'lucide-react';

export const AdminExport: React.FC = () => {
  const [exportStudents, setExportStudents] = useState(true);
  const [exportAttendance, setExportAttendance] = useState(true);
  const [exportFaculty, setExportFaculty] = useState(false);

  const handleBulkExport = () => {
    let content = "";
    if (exportStudents) content += "--- STUDENTS DATABASE ---\nName,RegNumber,Email,Status\nJames Anderson,RA2311047010131,james@college.edu,approved\n";
    if (exportAttendance) content += "\n--- ATTENDANCE DATA ---\nRegNumber,Date,Time,Status\nRA2311047010131,2026-07-07,09:15 AM,Present\n";
    if (exportFaculty) content += "\n--- FACULTY RECORDS ---\nName,Email,DeptID,Status\nDr. Sarah Jenkins,sarah@college.edu,CS,approved\n";

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "Atenza_Bulk_System_Export.txt");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
          Bulk Export Utility
        </h1>
        <p className="text-slate-400 text-sm mt-1">Export full database tables in structured text and CSV bundles</p>
      </div>

      <div className="glass-card p-6 rounded-3xl max-w-xl space-y-6">
        <div>
          <h3 className="font-bold text-slate-100 text-base">Select Export Data Sources</h3>
          <p className="text-xs text-slate-400 mt-1">Toggle sections to include in download package</p>
        </div>

        <div className="space-y-4">
          <label className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl cursor-pointer hover:bg-white/10 transition-colors">
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-indigo-400" />
              <div>
                <p className="text-xs font-bold text-slate-200">Students Table Records</p>
                <p className="text-[10px] text-slate-500">Includes names, registration numbers, departments</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={exportStudents}
              onChange={e => setExportStudents(e.target.checked)}
              className="w-4 h-4 rounded accent-indigo-600 outline-none"
            />
          </label>

          <label className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl cursor-pointer hover:bg-white/10 transition-colors">
            <div className="flex items-center space-x-3">
              <Database className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-xs font-bold text-slate-200">Attendance Database</p>
                <p className="text-[10px] text-slate-500">Includes scan timestamps, device locations, verification status</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={exportAttendance}
              onChange={e => setExportAttendance(e.target.checked)}
              className="w-4 h-4 rounded accent-indigo-600 outline-none"
            />
          </label>

          <label className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl cursor-pointer hover:bg-white/10 transition-colors">
            <div className="flex items-center space-x-3">
              <ShieldAlert className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-xs font-bold text-slate-200">Faculty Records (Protected)</p>
                <p className="text-[10px] text-slate-500">Includes staff list, department maps, sign-up records</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={exportFaculty}
              onChange={e => setExportFaculty(e.target.checked)}
              className="w-4 h-4 rounded accent-indigo-600 outline-none"
            />
          </label>

          <button
            onClick={handleBulkExport}
            className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-bold py-3.5 rounded-xl shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer"
          >
            <ArrowDownToLine className="w-4.5 h-4.5" />
            Trigger Bulk Export
          </button>
        </div>
      </div>
    </div>
  );
};
