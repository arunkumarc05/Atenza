import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ScanFace, 
  Mail, 
  ShieldAlert, 
  QrCode, 
  BarChart3, 
  CheckCircle, 
  HelpCircle, 
  ArrowRight,
  TrendingUp,
  Fingerprint
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden font-sans relative">
      {/* Background grid overlay */}
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-40 z-0"></div>
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-indigo-500/10 to-violet-500/0 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-[40%] right-10 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/10 to-indigo-500/0 rounded-full blur-3xl pointer-events-none"></div>

      {/* FLOAT NAVBAR */}
      <nav className="fixed top-4 inset-x-0 max-w-5xl mx-auto px-6 h-14 flex items-center justify-between glass-panel border border-white/10 rounded-2xl z-50">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <ScanFace className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-cyan-300">
            ATENZA
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-6 text-sm text-slate-400 font-medium">
          <a href="#features" className="hover:text-indigo-400 transition-colors">Features</a>
          <a href="#ai-tech" className="hover:text-indigo-400 transition-colors">AI Tech</a>
          <a href="#faq" className="hover:text-indigo-400 transition-colors">FAQ</a>
        </div>
        <div className="flex items-center space-x-3">
          <Link to="/login" className="text-sm font-semibold px-4 py-2 text-slate-300 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link to="/register" className="text-sm font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-4 py-2 rounded-xl transition-all shadow-md shadow-indigo-600/20 hover:shadow-indigo-600/30">
            Get Started
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-6 shadow-sm"
        >
          <Fingerprint className="w-3.5 h-3.5" />
          <span>Next-Generation Attendance Automation</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-bold tracking-tight max-w-4xl leading-[1.1] mb-6 font-sans"
        >
          Automate College Attendance with <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400">AI Face Recognition</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed mb-8"
        >
          Atenza is a smart attendance platform for colleges. It uses advanced Face Recognition, Liveness Detection, and secure email workflows to track attendance in seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-16"
        >
          <Link
            to="/register"
            className="inline-flex items-center justify-center bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/40 hover:scale-[1.02] transition-all"
          >
            <span>Deploy as Student/Faculty</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded-xl hover:scale-[1.02] transition-all"
          >
            Live Demo Login
          </Link>
        </motion.div>

        {/* Hero Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-5xl rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl p-2 relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 via-transparent to-transparent pointer-events-none"></div>
          <div className="w-full bg-slate-950/80 rounded-2xl p-6 border border-white/5 relative">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="text-xs text-slate-500">dashboard.atenza.college/faculty</span>
            </div>
            
            {/* Simulated Live Face Feed */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
              <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-white/5 p-4 flex flex-col justify-between aspect-video relative overflow-hidden group">
                <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                  <div className="w-full h-full bg-cover bg-center opacity-60 filter blur-xs" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800')` }}></div>
                  
                  {/* Bounding box 1 */}
                  <div className="absolute border-2 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)] rounded-lg p-2" style={{ top: '25%', left: '30%', width: '120px', height: '120px' }}>
                    <div className="absolute bottom-[-24px] left-0 bg-cyan-400 text-slate-950 font-bold text-[9px] px-1.5 py-0.5 rounded">
                      Alex Rivera: 98% (LIVE)
                    </div>
                  </div>
                  {/* Bounding box 2 */}
                  <div className="absolute border-2 border-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.5)] rounded-lg p-2" style={{ top: '35%', left: '60%', width: '110px', height: '110px' }}>
                    <div className="absolute bottom-[-24px] left-0 bg-indigo-400 text-white font-bold text-[9px] px-1.5 py-0.5 rounded">
                      Professor: Alan Turing
                    </div>
                  </div>
                </div>
                <div className="relative z-10 flex justify-between items-start">
                  <span className="bg-red-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                    LIVE STREAM
                  </span>
                  <span className="text-[10px] text-slate-400 bg-black/60 px-2 py-1 rounded">
                    FPS: 30 | Resolution: 1080p
                  </span>
                </div>
              </div>
              <div className="flex flex-col space-y-4">
                <div className="glass-card p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500">Scan Activity</p>
                    <p className="text-2xl font-bold text-white mt-1">48 / 50</p>
                    <p className="text-[10px] text-cyan-400 flex items-center mt-1">
                      <TrendingUp className="w-3.5 h-3.5 mr-1" />
                      96% Present rate
                    </p>
                  </div>
                  <div className="p-3 bg-cyan-500/10 rounded-xl">
                    <CheckCircle className="w-6 h-6 text-cyan-400" />
                  </div>
                </div>
                
                <div className="glass-card p-4 rounded-2xl flex-1 flex flex-col justify-between">
                  <p className="text-xs font-semibold text-slate-400 mb-2">Detected Students Logs</p>
                  <div className="space-y-2.5 overflow-y-auto max-h-40">
                    <div className="flex items-center justify-between text-xs py-1 border-b border-white/5">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                        <span className="font-medium text-slate-300">Alex Rivera</span>
                      </div>
                      <span className="text-slate-500 text-[10px]">09:05:12 AM</span>
                    </div>
                    <div className="flex items-center justify-between text-xs py-1 border-b border-white/5">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                        <span className="font-medium text-slate-300">Marcus Vance</span>
                      </div>
                      <span className="text-slate-500 text-[10px]">09:05:22 AM</span>
                    </div>
                    <div className="flex items-center justify-between text-xs py-1">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                        <span className="font-medium text-slate-300">Jane Smith</span>
                      </div>
                      <span className="text-slate-500 text-[10px]">09:06:01 AM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CORE FEATURES */}
      <section id="features" className="py-24 px-6 max-w-6xl mx-auto relative z-10 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Engineered for Academic Speed & Security
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Traditional attendance is slow and prone to proxy records. Atenza leverages AI technology to automate operations securely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl">
            <div className="p-3.5 bg-indigo-500/10 rounded-2xl w-fit mb-4">
              <ScanFace className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">Face Recognition</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Scan, identify, and register multiple faces at once within milliseconds. High-accuracy 128D embeddings matching.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <div className="p-3.5 bg-violet-500/10 rounded-2xl w-fit mb-4">
              <ShieldAlert className="w-6 h-6 text-violet-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">Anti-Proxy Protection</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Dynamic eye-blink metrics and head angle tracking ensure only real physical students are marked present, preventing photo spoofs.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <div className="p-3.5 bg-cyan-500/10 rounded-2xl w-fit mb-4">
              <Mail className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">College Domains</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Restrict student logins to official institutional email servers (e.g. `@college.edu`). Prevent unauthorized external user registrations.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <div className="p-3.5 bg-amber-500/10 rounded-2xl w-fit mb-4">
              <QrCode className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">QR Code Backup</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Offline or failed camera backup? Instantly project a rotating, timestamped QR code for students to scan in-app.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <div className="p-3.5 bg-rose-500/10 rounded-2xl w-fit mb-4">
              <BarChart3 className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">AI Trend Predictions</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Receive smart flags for students projected to drop below mandatory 75% attendance limits, allowing timely notification interventions.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <div className="p-3.5 bg-emerald-500/10 rounded-2xl w-fit mb-4">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">Export Ready Reports</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Generate faculty records for university submission. Downscale or export directly to Excel, PDF, or raw CSV sheets.
            </p>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-20 bg-slate-900/50 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-extrabold text-white text-gradient font-sans">99.8%</p>
            <p className="text-slate-400 text-xs mt-1.5 font-medium">Recognition Accuracy</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold text-white text-gradient font-sans">2 sec</p>
            <p className="text-slate-400 text-xs mt-1.5 font-medium">Average Match Speed</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold text-white text-gradient font-sans">0%</p>
            <p className="text-slate-400 text-xs mt-1.5 font-medium">Successful Proxy Hacks</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold text-white text-gradient font-sans">10k+</p>
            <p className="text-slate-400 text-xs mt-1.5 font-medium">Marked Records Daily</p>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 px-6 max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-400">Everything you need to know about setting up Atenza.</p>
        </div>

        <div className="space-y-4">
          <div className="glass-card p-6 rounded-2xl">
            <h4 className="text-base font-bold flex items-center gap-2 mb-2">
              <HelpCircle className="w-4 h-4 text-indigo-400 flex-shrink-0" />
              How does the face liveness check prevent photo spoofs?
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed pl-6">
              Atenza's ML engine estimates the 3D surface depth profile and tracks micro-movements including pupil dilation, blink rates, and slight head rotations. A printed flat photo does not have these dynamic responses and is instantly flagged as a proxy attempt.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h4 className="text-base font-bold flex items-center gap-2 mb-2">
              <HelpCircle className="w-4 h-4 text-indigo-400 flex-shrink-0" />
              What if a student does not have their face registered?
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed pl-6">
              On first login, students are prompted to register their face by capturing 20–30 frames in a guided webcam session. Until their face profile is registered, they can use the temporary secure QR scan backup provided on the professor's dashboard.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h4 className="text-base font-bold flex items-center gap-2 mb-2">
              <HelpCircle className="w-4 h-4 text-indigo-400 flex-shrink-0" />
              Can the system work with existing college directories?
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed pl-6">
              Yes. Atenza mounts onto Supabase Auth, which can be linked with Active Directory or college SAML single-sign-on providers, ensuring only users with official `@college.edu` emails are approved.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-white/5 text-center text-slate-500 text-xs relative z-10 max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-md bg-indigo-500/20 flex items-center justify-center">
            <ScanFace className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <span className="font-bold text-slate-300">ATENZA</span>
        </div>
        <p>© 2026 Atenza AI Attendance Systems. Built with premium design standards.</p>
        <div className="flex space-x-4">
          <Link to="/login" className="hover:text-slate-300 transition-colors">Faculty Portal</Link>
          <span>•</span>
          <Link to="/register" className="hover:text-slate-300 transition-colors">Enroll</Link>
        </div>
      </footer>
    </div>
  );
};
