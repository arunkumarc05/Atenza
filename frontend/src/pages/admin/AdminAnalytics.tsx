import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, BarChart3, Users, Flame } from 'lucide-react';

export const AdminAnalytics: React.FC = () => {
  const analyticsData = [
    { month: 'Jan', CSE: 92, IT: 88, ECE: 84 },
    { month: 'Feb', CSE: 94, IT: 89, ECE: 86 },
    { month: 'Mar', CSE: 91, IT: 87, ECE: 82 },
    { month: 'Apr', CSE: 95, IT: 91, ECE: 88 },
    { month: 'May', CSE: 93, IT: 90, ECE: 85 },
    { month: 'Jun', CSE: 96, IT: 93, ECE: 89 }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
          Analytics & Trends
        </h1>
        <p className="text-slate-400 text-sm mt-1">Detailed statistical insights across campus departments</p>
      </div>

      {/* Grid numbers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium">Average Attendance</span>
            <p className="text-2xl font-extrabold text-slate-50">89.4%</p>
            <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +1.2% MoM
            </span>
          </div>
          <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400">
            <BarChart3 className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium">Total Scan Activity</span>
            <p className="text-2xl font-extrabold text-slate-50">14,250</p>
            <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +18.4% MoM
            </span>
          </div>
          <div className="p-3 bg-purple-500/10 rounded-2xl text-purple-400">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium">Peak Scan Hours</span>
            <p className="text-2xl font-extrabold text-slate-50">08:45 AM - 09:15 AM</p>
            <span className="text-[10px] text-slate-400 font-semibold">Classes check-ins</span>
          </div>
          <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-400">
            <Flame className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main chart */}
      <div className="glass-card p-6 rounded-3xl space-y-6">
        <div>
          <h3 className="font-bold text-slate-50 text-base">Semester Growth Comparisons</h3>
          <p className="text-xs text-slate-400">Department attendance metrics (Jan - Jun 2026)</p>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analyticsData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="cseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="itGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis domain={[50, 100]} stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  borderColor: 'rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  fontSize: '11px',
                  color: '#fff'
                }}
              />
              <Area type="monotone" dataKey="CSE" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#cseGrad)" />
              <Area type="monotone" dataKey="IT" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#itGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
