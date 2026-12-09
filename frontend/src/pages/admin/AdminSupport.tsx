import React, { useState } from 'react';
import { HelpCircle, Mail, MessageSquare, Send } from 'lucide-react';

export const AdminSupport: React.FC = () => {
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketBody, setTicketBody] = useState('');

  const faqs = [
    { q: 'How does the face recognition liveness detection work?', a: 'Liveness detection uses the webcam feed to analyze blink frequency and subtle facial movements to distinguish a real person from a printed photo or screen.' },
    { q: 'Where are biometric facial templates stored?', a: 'Templates are stored locally in SQLite / Supabase database as numeric float vector embeddings. Raw images are never saved to protect privacy.' },
    { q: 'What happens if a student has trouble checking in?', a: 'Admins can perform a manual attendance override from the User Management panel, or faculty can generate backup QR codes.' }
  ];

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Support request ticket submitted: "${ticketSubject}"`);
    setTicketSubject('');
    setTicketBody('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
          Help & Support Center
        </h1>
        <p className="text-slate-400 text-sm mt-1">Get support, submit tickets, and browse system FAQs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FAQs */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl space-y-6">
          <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-400" />
            Frequently Asked Questions
          </h3>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                <h4 className="font-bold text-xs text-slate-200">{faq.q}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Support Request Form */}
        <div className="lg:col-span-1 glass-card p-6 rounded-3xl space-y-6">
          <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
            <Mail className="w-5 h-5 text-purple-400" />
            Submit Help Ticket
          </h3>

          <form onSubmit={handleSubmitTicket} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Ticket Subject</label>
              <input
                type="text"
                required
                placeholder="e.g. Supabase DB Connection timeout"
                value={ticketSubject}
                onChange={e => setTicketSubject(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Description</label>
              <textarea
                required
                rows={4}
                placeholder="Describe the issue you are facing..."
                value={ticketBody}
                onChange={e => setTicketBody(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer shadow shadow-indigo-600/10"
            >
              <Send className="w-4 h-4" />
              Send Support Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
