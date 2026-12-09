import React, { useState } from 'react';
import { Settings, ShieldCheck, Camera, Database, Save } from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const [tolerance, setTolerance] = useState('0.60');
  const [liveness, setLiveness] = useState(true);
  const [cameraDevice, setCameraDevice] = useState('0');
  const [dbBackupInterval, setDbBackupInterval] = useState('24');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Atenza System configuration saved successfully!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 flex items-center gap-2">
          System Settings
        </h1>
        <p className="text-slate-400 text-sm mt-1">Configure global parameters and thresholds</p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Settings Group */}
        <div className="glass-card p-6 rounded-3xl space-y-6">
          <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
            <Camera className="w-5 h-5 text-indigo-400" />
            Biometric Scanning Settings
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">
                Detection Tolerance (Face Match Threshold)
              </label>
              <input
                type="number"
                step="0.01"
                min="0.10"
                max="0.99"
                value={tolerance}
                onChange={e => setTolerance(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
              />
              <p className="text-[10px] text-slate-500 mt-1 pl-1">Lower threshold means strict criteria. Default: 0.60</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Default Camera ID</label>
              <select
                value={cameraDevice}
                onChange={e => setCameraDevice(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
              >
                <option value="0">Default Primary Camera (0)</option>
                <option value="1">Secondary Webcam (1)</option>
                <option value="2">USB Camera Feed (2)</option>
              </select>
            </div>

            <label className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl cursor-pointer">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="text-xs font-bold text-slate-200">Force Liveness Check</p>
                  <p className="text-[10px] text-slate-500">Requires eyes blink detection to prevent spoofing</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={liveness}
                onChange={e => setLiveness(e.target.checked)}
                className="w-4 h-4 rounded accent-indigo-600 outline-none"
              />
            </label>
          </div>
        </div>

        {/* Right Settings Group */}
        <div className="glass-card p-6 rounded-3xl flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
              <Database className="w-5 h-5 text-purple-400" />
              Database & Storage Backups
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Auto-Backup Frequency (Hours)</label>
                <select
                  value={dbBackupInterval}
                  onChange={e => setDbBackupInterval(e.target.value)}
                  className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
                >
                  <option value="12">Every 12 Hours</option>
                  <option value="24">Daily (24 Hours)</option>
                  <option value="168">Weekly (7 Days)</option>
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                <p className="text-xs font-bold text-slate-200">Local Cache Directory</p>
                <p className="text-[10px] text-slate-400 font-mono select-all">C:\Users\arunk\.gemini\antigravity-ide\data\cache</p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-bold py-3.5 rounded-xl shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer mt-4"
          >
            <Save className="w-4.5 h-4.5" />
            Save Configurations
          </button>
        </div>
      </form>
    </div>
  );
};
