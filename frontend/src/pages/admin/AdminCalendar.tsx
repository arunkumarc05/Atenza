import React from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, Award } from 'lucide-react';

export const AdminCalendar: React.FC = () => {
  const events = [
    { title: 'Final Exams CSE Dept', date: 'Nov 20, 2026', time: '09:00 AM', loc: 'Examination Hall 1', type: 'Exam', color: 'border-red-500/30 bg-red-500/5 text-red-400' },
    { title: 'Biometrics Re-enrollment Campaign', date: 'Nov 25, 2026', time: '10:00 AM', loc: 'Seminar Block A', type: 'Activity', color: 'border-indigo-500/30 bg-indigo-500/5 text-indigo-400' },
    { title: 'AI Guest Lecture Series', date: 'Dec 02, 2026', time: '02:00 PM', loc: 'Auditorium 2', type: 'Lecture', color: 'border-purple-500/30 bg-purple-500/5 text-purple-400' },
    { title: 'Industrial Visit CS Section A', date: 'Dec 05, 2026', time: '08:00 AM', loc: 'Tech Park Outing', type: 'Trip', color: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
          Academic Calendar
        </h1>
        <p className="text-slate-400 text-sm mt-1">Calendar schedule of examinations, events, and holidays</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar visual layout mockup */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h3 className="font-bold text-slate-100 text-base">November 2026</h3>
            <div className="flex space-x-2 text-xs font-bold text-slate-400">
              <button className="bg-slate-900 border border-white/5 px-3 py-1.5 rounded-xl hover:text-slate-200 cursor-pointer">&lt;</button>
              <button className="bg-slate-900 border border-white/5 px-3 py-1.5 rounded-xl hover:text-slate-200 cursor-pointer">Today</button>
              <button className="bg-slate-900 border border-white/5 px-3 py-1.5 rounded-xl hover:text-slate-200 cursor-pointer">&gt;</button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold text-slate-500">
            <span>SUN</span><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {/* Days placeholder for November 2026 starting on Sunday */}
            {Array.from({ length: 30 }).map((_, i) => {
              const day = i + 1;
              const hasEvent = day === 20 || day === 25;
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center text-xs font-semibold border ${
                    hasEvent
                      ? 'border-indigo-500 bg-indigo-500/10 text-white font-bold'
                      : 'border-white/5 hover:border-slate-700 hover:bg-white/5 text-slate-400'
                  }`}
                >
                  <span>{day}</span>
                  {hasEvent && <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-1"></span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Calendar details list */}
        <div className="lg:col-span-1 glass-card p-6 rounded-3xl space-y-6">
          <div>
            <h3 className="font-bold text-slate-100 text-base">Upcoming Events</h3>
            <p className="text-xs text-slate-400 mt-1">Details of scheduled events</p>
          </div>

          <div className="space-y-4">
            {events.map((ev, i) => (
              <div key={i} className={`p-4 rounded-2xl border ${ev.color} space-y-2`}>
                <span className="text-[9px] font-bold uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded border border-white/10">
                  {ev.type}
                </span>
                <h4 className="font-bold text-xs text-slate-100 pt-1">{ev.title}</h4>
                
                <div className="flex flex-col space-y-1 text-[9px] opacity-75 font-semibold pt-2 border-t border-current/10">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    {ev.date} at {ev.time}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" />
                    {ev.loc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
