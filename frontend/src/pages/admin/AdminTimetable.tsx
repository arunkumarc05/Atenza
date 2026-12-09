import React from 'react';
import { Calendar, Clock, BookOpen } from 'lucide-react';

export const AdminTimetable: React.FC = () => {
  const timetable = [
    { day: 'Monday', slots: [
      { name: 'Data Structures', prof: 'Dr. Sarah Jenkins', time: '09:30 AM - 10:30 AM', room: 'Room 301', color: 'border-purple-500/30 bg-purple-500/5 text-purple-400' },
      { name: 'Operating Systems', prof: 'Dr. Michael Chen', time: '11:00 AM - 12:00 PM', room: 'Room 202', color: 'border-blue-500/30 bg-blue-500/5 text-blue-400' },
      { name: 'Database Management', prof: 'Dr. Emily Watson', time: '02:00 PM - 03:00 PM', room: 'Room 401', color: 'border-cyan-500/30 bg-cyan-500/5 text-cyan-400' },
    ]},
    { day: 'Tuesday', slots: [
      { name: 'Algorithms Analysis', prof: 'Dr. Sarah Jenkins', time: '09:30 AM - 10:30 AM', room: 'Room 301', color: 'border-purple-500/30 bg-purple-500/5 text-purple-400' },
      { name: 'Computer Networks', prof: 'Dr. Michael Chen', time: '01:00 PM - 02:00 PM', room: 'Room 202', color: 'border-blue-500/30 bg-blue-500/5 text-blue-400' },
    ]},
    { day: 'Wednesday', slots: [
      { name: 'Software Engineering', prof: 'Dr. Emily Watson', time: '10:00 AM - 11:00 AM', room: 'Room 401', color: 'border-cyan-500/30 bg-cyan-500/5 text-cyan-400' },
      { name: 'Artificial Intelligence', prof: 'Dr. Sarah Jenkins', time: '02:00 PM - 03:00 PM', room: 'Room 301', color: 'border-purple-500/30 bg-purple-500/5 text-purple-400' },
    ]},
    { day: 'Thursday', slots: [
      { name: 'Data Structures', prof: 'Dr. Sarah Jenkins', time: '09:30 AM - 10:30 AM', room: 'Room 301', color: 'border-purple-500/30 bg-purple-500/5 text-purple-400' },
      { name: 'Operating Systems', prof: 'Dr. Michael Chen', time: '11:00 AM - 12:00 PM', room: 'Room 202', color: 'border-blue-500/30 bg-blue-500/5 text-blue-400' },
    ]},
    { day: 'Friday', slots: [
      { name: 'Database Management', prof: 'Dr. Emily Watson', time: '09:30 AM - 10:30 AM', room: 'Room 401', color: 'border-cyan-500/30 bg-cyan-500/5 text-cyan-400' },
      { name: 'Cyber Security', prof: 'Dr. Michael Chen', time: '01:00 PM - 02:00 PM', room: 'Room 202', color: 'border-blue-500/30 bg-blue-500/5 text-blue-400' },
    ]}
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
          Class Timetable
        </h1>
        <p className="text-slate-400 text-sm mt-1">Weekly curriculum and lecture slots schedule</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {timetable.map((dayData, idx) => (
          <div key={idx} className="glass-card p-6 rounded-3xl border border-white/5 space-y-4">
            <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-400" />
              {dayData.day}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {dayData.slots.map((slot, sIdx) => (
                <div key={sIdx} className={`p-4 rounded-2xl border ${slot.color} flex flex-col justify-between space-y-3`}>
                  <div>
                    <h4 className="font-bold text-xs">{slot.name}</h4>
                    <p className="text-[10px] opacity-80 mt-1">{slot.prof}</p>
                  </div>
                  
                  <div className="flex items-center justify-between text-[9px] opacity-75 font-semibold pt-2 border-t border-current/10">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {slot.time}
                    </span>
                    <span className="px-1.5 py-0.5 bg-white/10 rounded border border-white/10">
                      {slot.room}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
