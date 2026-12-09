import React, { useState } from 'react';
import { History, Search, ShieldCheck } from 'lucide-react';

export const AdminLogs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const logs = [
    { time: '2026-07-07 21:45:12', user: 'Admin Sarah', action: 'Sign In Approved', detail: 'Admin session established successfully.', status: 'SUCCESS' },
    { time: '2026-07-07 21:40:05', user: 'Backend API', action: 'Model Load successful', detail: 'face_recognition models loaded.', status: 'SUCCESS' },
    { time: '2026-07-07 21:35:50', user: 'System daemon', action: 'Database Auto-Backup', detail: 'Atenza SQLite snapshot compressed and copied.', status: 'SUCCESS' },
    { time: '2026-07-07 21:15:30', user: 'Faculty Chen', action: 'Created Session', detail: 'Class IT Section B attendance session active.', status: 'SUCCESS' },
    { time: '2026-07-07 20:50:11', user: 'Student Watson', action: 'Registered Face', detail: 'Facial descriptor array stored.', status: 'SUCCESS' },
    { time: '2026-07-07 20:45:00', user: 'Admin Sarah', action: 'Modified Config', detail: 'Liveness checking requirement enabled.', status: 'WARNING' }
  ];

  const filteredLogs = logs.filter(l => 
    l.user.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.detail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
          System Activity Logs
        </h1>
        <p className="text-slate-400 text-sm mt-1">Audit log of system events, logins, and API activity</p>
      </div>

      <div className="glass-card p-6 rounded-3xl space-y-4">
        {/* Search bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search action logs, users, or status codes..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/50 border border-white/5 focus:border-indigo-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 outline-none"
          />
        </div>

        {/* Audit list */}
        <div className="space-y-3">
          {filteredLogs.map((log, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-slate-500">{log.time}</span>
                  <span className="font-bold text-slate-300">[{log.user}]</span>
                  <span className="font-semibold text-indigo-400">{log.action}</span>
                </div>
                <p className="text-slate-400">{log.detail}</p>
              </div>

              <span className={`text-[9px] font-bold px-2 py-0.5 rounded border self-start sm:self-center ${
                log.status === 'SUCCESS'
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                  : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
              }`}>
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
