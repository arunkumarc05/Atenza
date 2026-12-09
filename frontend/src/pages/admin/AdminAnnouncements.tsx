import React, { useState } from 'react';
import { Megaphone, PlusCircle, Calendar, Trash2 } from 'lucide-react';

export const AdminAnnouncements: React.FC = () => {
  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'Mid-term Examination Schedule', message: 'All departments mid-term examinations start from November 20th. Please collect admit cards.', meta: 'By Admin • 2 hours ago', color: 'bg-amber-500/10 border-amber-500/20 text-amber-400' },
    { id: 2, title: 'Industrial Visit for CS Department', message: 'A campus bus has been arranged for the industrial visit scheduled for tomorrow morning.', meta: 'By Dr. Sarah • 5 hours ago', color: 'bg-rose-500/10 border-rose-500/20 text-rose-400' },
    { id: 3, title: 'Holiday on 15th November', message: 'The university will remain closed on 15th November on account of local festival.', meta: 'By Admin • 1 day ago', color: 'bg-purple-500/10 border-purple-500/20 text-purple-400' }
  ]);

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;

    const newAnn = {
      id: Date.now(),
      title,
      message,
      meta: 'By Admin • Just now',
      color: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
    };

    setAnnouncements([newAnn, ...announcements]);
    setTitle('');
    setMessage('');
  };

  const handleDelete = (id: number) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
          Announcements Panel
        </h1>
        <p className="text-slate-400 text-sm mt-1">Manage and publish official campus notifications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Post Form */}
        <div className="lg:col-span-1 glass-card p-6 rounded-3xl space-y-6">
          <div>
            <h3 className="font-bold text-slate-50 text-base">New Announcement</h3>
            <p className="text-xs text-slate-400 mt-1">Broadcast to all students and faculty</p>
          </div>

          <form onSubmit={handlePost} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Winter Vacation Dates"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Message Content</label>
              <textarea
                required
                rows={4}
                placeholder="Write description message details..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer shadow shadow-indigo-600/10"
            >
              <PlusCircle className="w-4.5 h-4.5" />
              Publish Announcement
            </button>
          </form>
        </div>

        {/* Announcements feed */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl space-y-6">
          <div>
            <h3 className="font-bold text-slate-50 text-base">Active Broadcasts</h3>
            <p className="text-xs text-slate-400 mt-1">Currently visible notifications on client dashboards</p>
          </div>

          <div className="space-y-4">
            {announcements.map(ann => (
              <div key={ann.id} className={`p-5 rounded-2xl border ${ann.color} flex items-start justify-between gap-4`}>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Megaphone className="w-4.5 h-4.5" />
                    <h4 className="font-bold text-sm text-slate-100">{ann.title}</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{ann.message}</p>
                  <p className="text-[10px] text-slate-500 font-semibold">{ann.meta}</p>
                </div>

                <button
                  onClick={() => handleDelete(ann.id)}
                  className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors cursor-pointer"
                  title="Delete Announcement"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
