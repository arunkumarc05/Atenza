import React from 'react';
import { Brain, TrendingDown, Sparkles, ShieldAlert, ArrowRight } from 'lucide-react';

export const AdminInsights: React.FC = () => {
  const predictionRisks = [
    { name: 'Alex Johnson', dept: 'Computer Science', rate: '65%', risk: 'High', details: 'Missed consecutive 3 lectures in Data Structures.' },
    { name: 'Olivia Martinez', dept: 'Information Tech', rate: '68%', risk: 'High', details: 'Fails to check-in on morning sessions regularly.' },
    { name: 'Daniel Wilson', dept: 'Electronics Comm', rate: '70%', risk: 'Medium', details: 'Late checks in ECE labs frequently.' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
          <Brain className="w-8 h-8 text-purple-400" />
          AI Attendance Insights
        </h1>
        <p className="text-slate-400 text-sm mt-1">Predictive analysis and deportation risk mitigation dashboard</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Alerts */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl space-y-6">
          <div>
            <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
              High Risk Deportation Predictions
            </h3>
            <p className="text-xs text-slate-400 mt-1">Students predicted to drop below the mandatory 75% threshold</p>
          </div>

          <div className="space-y-4">
            {predictionRisks.map((stud, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-slate-200">{stud.name}</span>
                    <span className="text-[10px] text-slate-400">• {stud.dept}</span>
                  </div>
                  <p className="text-xs text-slate-400">{stud.details}</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-bold block">Current Rate</span>
                    <span className="text-xs font-black text-rose-400">{stud.rate}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    stud.risk === 'High' ? 'bg-red-500/10 text-red-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {stud.risk} Risk
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="lg:col-span-1 glass-card p-6 rounded-3xl space-y-6">
          <div>
            <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              AI Recommendations
            </h3>
            <p className="text-xs text-slate-400 mt-1">Automated actions proposed by AI Engine</p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 space-y-2">
              <h4 className="font-bold text-indigo-400">Trigger Alert Email</h4>
              <p className="text-slate-300 leading-relaxed">Send warning notifications to students with rate &lt; 70% automatically.</p>
              <button className="flex items-center gap-1 text-[10px] font-bold text-indigo-300 hover:text-indigo-200 cursor-pointer pt-1">
                Configure Rule <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-purple-500/5 border border-purple-500/10 space-y-2">
              <h4 className="font-bold text-purple-400">Parent Consultations</h4>
              <p className="text-slate-300 leading-relaxed">Schedule consultations for 4 students with high risk status flags.</p>
              <button className="flex items-center gap-1 text-[10px] font-bold text-purple-300 hover:text-purple-200 cursor-pointer pt-1">
                View Schedule <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
