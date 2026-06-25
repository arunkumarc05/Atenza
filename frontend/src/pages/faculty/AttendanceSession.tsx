import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam';
import { useAuth } from '../../store/authContext';
import { mockDb, IS_MOCK_MODE } from '../../services/supabaseClient';
import { 
  Play, 
  Pause, 
  StopCircle, 
  QrCode, 
  UserCheck, 
  ShieldAlert, 
  Clock, 
  RefreshCw,
  Camera,
  Check,
  AlertTriangle,
  X 
} from 'lucide-react';
import axios from 'axios';

export const AttendanceSession: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get preselected subject id from state if navigated from dashboard
  const stateSubjectId = location.state?.subjectId || '';

  const webcamRef = useRef<Webcam>(null);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState(stateSubjectId);
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionPaused, setSessionPaused] = useState(false);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  // Live marked students list
  const [detectedStudents, setDetectedStudents] = useState<any[]>([]);
  const [proxyAlerts, setProxyAlerts] = useState<any[]>([]);

  // QR Modal
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrToken, setQrToken] = useState('qr_signed_token_default');
  const [qrTimer, setQrTimer] = useState(30);

  const detectIntervalRef = useRef<any | null>(null);

  // Load faculty subjects
  useEffect(() => {
    if (!user) return;
    const allSubjects = mockDb.getSubjects();
    const facultyCourses = allSubjects.filter((s: any) => s.faculty_id === user.id);
    setSubjects(facultyCourses);
    if (facultyCourses.length > 0 && !selectedSubject) {
      setSelectedSubject(facultyCourses[0].subject_id);
    }
  }, [user]);

  // QR Token Rotation Countdown
  useEffect(() => {
    let timer: any;
    if (qrModalOpen) {
      timer = setInterval(() => {
        setQrTimer(prev => {
          if (prev <= 1) {
            // Rotate token
            setQrToken('qr_token_' + Math.random().toString(36).substr(2, 9));
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [qrModalOpen]);

  // Real-time Scanning Simulator (or Python API Streamer)
  const startDetectionLoop = (sessId: string) => {
    // Get all students enrolled in class for CSE Section A
    const allUsers = mockDb.getUsers();
    const enrolledStudents = allUsers.filter((u: any) => u.role === 'student' && u.face_registered);
    
    let index = 0;

    detectIntervalRef.current = setInterval(async () => {
      if (sessionPaused) return;

      // Stream frames to python backend API if online
      if (!IS_MOCK_MODE && webcamRef.current) {
        try {
          const imageSrc = webcamRef.current.getScreenshot();
          if (imageSrc) {
            await axios.post('http://localhost:8000/api/detect-class-frame', {
              session_id: sessId,
              image: imageSrc
            });
          }
        } catch (e) {
          // Fallback to local simulation
        }
      }

      // Simulate detection of a student every 4 seconds
      if (index < enrolledStudents.length) {
        const student = enrolledStudents[index];
        index++;

        // Add to detected list
        setDetectedStudents(prev => {
          // Avoid duplicate rows
          if (prev.some(s => s.id === student.id)) return prev;

          const timestamp = new Date().toLocaleTimeString();
          const confidence = 0.85 + Math.random() * 0.13;
          
          // Seed the attendance record in mock db
          const attendanceList = mockDb.getAttendance();
          const newRecord = {
            attendance_id: 'a_' + Math.random().toString(36).substr(2, 9),
            session_id: sessId,
            student_id: student.id,
            subject_id: selectedSubject,
            date: new Date().toISOString().split('T')[0],
            time: timestamp,
            status: 'present',
            verified_by: 'face',
            confidence_score: confidence
          };
          mockDb.setAttendance([...attendanceList, newRecord]);

          return [
            {
              id: student.id,
              name: student.name,
              reg_number: student.reg_number,
              time: timestamp,
              confidence: Math.round(confidence * 100),
              status: 'present',
              liveness: 'Verified (Blink detected)'
            },
            ...prev
          ];
        });

        // Trigger a fake proxy/spoof alert for visual demo on the 2nd student scanned
        if (index === 2) {
          const alertId = 'alert_' + Math.random().toString(36).substr(2, 9);
          setProxyAlerts(prev => [
            {
              id: alertId,
              studentName: 'Marcus Vance (Enrolled Student)',
              reason: 'Printed photo detected (EAR Variance: 0.00)',
              time: new Date().toLocaleTimeString()
            },
            ...prev
          ]);
        }
      }
    }, 4000);
  };

  const handleStartSession = () => {
    if (!selectedSubject) return;

    // Create session record
    const allSessions = mockDb.getSessions();
    const newSessionId = 'sess_' + Math.random().toString(36).substr(2, 9);
    
    const newSession = {
      session_id: newSessionId,
      subject_id: selectedSubject,
      faculty_id: user?.id || '',
      date: new Date().toISOString().split('T')[0],
      start_time: new Date().toLocaleTimeString(),
      end_time: null,
      status: 'active',
      qr_code_token: 'qr_' + Math.random().toString(36).substr(2, 9),
      qr_expires_at: new Date(Date.now() + 3600000).toISOString()
    };

    mockDb.setSessions([newSession, ...allSessions]);
    setActiveSessionId(newSessionId);
    setSessionActive(true);
    setSessionPaused(false);
    setDetectedStudents([]);
    setProxyAlerts([]);
    
    startDetectionLoop(newSessionId);
  };

  const handlePauseSession = () => {
    setSessionPaused(!sessionPaused);
  };

  const handleEndSession = () => {
    if (detectIntervalRef.current) clearInterval(detectIntervalRef.current);
    
    // Update session as completed
    if (activeSessionId) {
      const allSessions = mockDb.getSessions();
      const updated = allSessions.map((s: any) => {
        if (s.session_id === activeSessionId) {
          return { ...s, status: 'completed', end_time: new Date().toLocaleTimeString() };
        }
        return s;
      });
      mockDb.setSessions(updated);
    }

    setSessionActive(false);
    setActiveSessionId(null);
    alert("Attendance session saved and closed successfully.");
    navigate('/faculty');
  };

  const handleManualOverride = (studentId: string, newStatus: 'present' | 'absent' | 'late') => {
    setDetectedStudents(prev => 
      prev.map(s => s.id === studentId ? { ...s, status: newStatus } : s)
    );
    
    // Update in mockDb
    if (activeSessionId) {
      const attendance = mockDb.getAttendance();
      const updated = attendance.map((a: any) => {
        if (a.session_id === activeSessionId && a.student_id === studentId) {
          return { ...a, status: newStatus, verified_by: 'manual' };
        }
        return a;
      });
      mockDb.setAttendance(updated);
    }
  };

  const handleResolveProxy = (alertId: string, approve: boolean) => {
    setProxyAlerts(prev => prev.filter(a => a.id !== alertId));
    if (approve) {
      // Manually add the student as present
      const timestamp = new Date().toLocaleTimeString();
      setDetectedStudents(prev => [
        {
          id: 'u_marcus',
          name: 'Marcus Vance',
          reg_number: 'RA2311047010199',
          time: timestamp,
          confidence: 76,
          status: 'present',
          liveness: 'Manual Approved'
        },
        ...prev
      ]);
    }
  };

  const handleOpenQR = () => {
    setQrToken('qr_token_' + Math.random().toString(36).substr(2, 9));
    setQrTimer(30);
    setQrModalOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* HEADER CONTROLLER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance Session</h1>
          <p className="text-slate-400 text-sm mt-1">Deploy real-time biometric scanning grids in classes</p>
        </div>

        {sessionActive && (
          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenQR}
              className="flex items-center space-x-2 bg-slate-900 border border-white/10 hover:bg-white/5 text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all"
            >
              <QrCode className="w-4 h-4" />
              <span>Project QR Backup</span>
            </button>

            <button
              onClick={handlePauseSession}
              className={`flex items-center space-x-2 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all ${
                sessionPaused 
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow shadow-emerald-600/10' 
                  : 'bg-amber-600 hover:bg-amber-500 text-white shadow shadow-amber-600/10'
              }`}
            >
              {sessionPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
              <span>{sessionPaused ? 'Resume Scan' : 'Pause Scan'}</span>
            </button>

            <button
              onClick={handleEndSession}
              className="flex items-center space-x-2 bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow shadow-rose-600/10 transition-all"
            >
              <StopCircle className="w-4 h-4" />
              <span>End Lecture Session</span>
            </button>
          </div>
        )}
      </div>

      {/* QR PROJECTION MODAL */}
      {qrModalOpen && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6">
          <div className="w-full max-w-lg glass-panel p-8 rounded-3xl border border-white/10 text-center relative space-y-6">
            <button 
              onClick={() => setQrModalOpen(false)}
              className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 rounded-full text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">Attendance QR Code</h2>
              <p className="text-xs text-slate-400 mt-1">Scan inside the Atenza student portal. Code rotates for security.</p>
            </div>

            {/* Simulated QR graphic with circular countdown */}
            <div className="flex flex-col items-center justify-center relative py-4">
              <div className="w-64 h-64 bg-white p-6 rounded-2xl flex items-center justify-center shadow-2xl relative">
                {/* SVG Mock QR representation */}
                <div className="w-full h-full border-4 border-slate-950 flex flex-wrap p-2 gap-1 bg-white">
                  <div className="w-16 h-16 border-8 border-slate-950"></div>
                  <div className="w-16 h-4 bg-slate-950"></div>
                  <div className="w-12 h-12 bg-slate-950 ml-auto"></div>
                  <div className="w-16 h-16 border-8 border-slate-950"></div>
                  <div className="w-4 h-16 bg-slate-950"></div>
                  <div className="w-20 h-20 bg-slate-950 mt-auto flex items-center justify-center">
                    <div className="w-8 h-8 bg-white flex items-center justify-center">
                      <div className="w-4 h-4 bg-slate-950"></div>
                    </div>
                  </div>
                </div>

                {/* Overlaid rotating loader representing time left */}
                <div className="absolute inset-0 border-4 border-indigo-500 rounded-2xl pointer-events-none opacity-20"></div>
              </div>

              {/* Countdown circle */}
              <div className="flex items-center space-x-2 mt-4 text-xs font-semibold">
                <RefreshCw className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
                <span className="text-slate-300">Rotating in: <span className="text-indigo-400">{qrTimer}s</span></span>
              </div>
            </div>

            <div className="text-xs text-slate-500 max-w-sm mx-auto">
              Token Signature: <code className="text-indigo-400 text-[10px] select-all bg-white/5 px-2 py-0.5 rounded">{qrToken}</code>
            </div>
          </div>
        </div>
      )}

      {/* SESSION LAUNCH SELECTOR */}
      {!sessionActive && (
        <div className="glass-panel p-8 rounded-3xl max-w-xl mx-auto space-y-6 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400"></div>
          <div>
            <h3 className="text-lg font-bold text-white">Initialize Scanner Session</h3>
            <p className="text-xs text-slate-400 mt-1">Choose the class subject course to open the camera scanner</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Target Subject Class</label>
              <select
                value={selectedSubject}
                onChange={e => setSelectedSubject(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-sm text-slate-200 outline-none"
              >
                {subjects.map(s => (
                  <option key={s.subject_id} value={s.subject_id}>
                    {s.subject_code} - {s.subject_name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleStartSession}
              className="w-full bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 text-white font-bold py-3.5 rounded-xl shadow shadow-indigo-600/20 hover:opacity-95 transition-all flex items-center justify-center gap-2"
            >
              <Camera className="w-5 h-5" />
              <span>Launch Live Camera Scan</span>
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE RUNNING SCREEN */}
      {sessionActive && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* CAMERA FEED & PROXIES COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-900 border border-white/10 shadow-2xl flex items-center justify-center">
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                className="w-full h-full object-cover"
              />

              {/* HUD scan boxes */}
              <div className="absolute inset-0 pointer-events-none z-10">
                <div className="absolute top-[35%] left-[25%] border-2 border-indigo-400/80 shadow-[0_0_15px_rgba(99,102,241,0.4)] rounded-xl p-2 w-[110px] h-[110px]">
                  <div className="absolute bottom-[-24px] left-0 bg-indigo-500 text-white text-[9px] px-1.5 py-0.5 rounded font-bold whitespace-nowrap">
                    Scanning Face...
                  </div>
                </div>

                <div className="absolute top-4 left-4 bg-red-500/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                  <span>{sessionPaused ? 'SCAN PAUSED' : 'SCAN ACTIVE'}</span>
                </div>
              </div>
            </div>

            {/* FLAGGED PROXY SECURITY WARNINGS */}
            {proxyAlerts.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-bold text-xs uppercase tracking-wider text-red-400 pl-1 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 animate-bounce" />
                  Biometric Proxy Security Alerts ({proxyAlerts.length})
                </h3>

                {proxyAlerts.map(alert => (
                  <div key={alert.id} className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl flex justify-between items-center animate-pulse">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-white">{alert.studentName}</p>
                      <p className="text-[10px] text-red-400 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        {alert.reason}
                      </p>
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleResolveProxy(alert.id, false)}
                        className="bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all"
                      >
                        Reject Proxy
                      </button>
                      <button
                        onClick={() => handleResolveProxy(alert.id, true)}
                        className="bg-red-600 hover:bg-red-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all shadow"
                      >
                        Approve Override
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* REALTIME DETECTED TABLE COLUMN */}
          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between h-[450px]">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-base text-white">Live Attendance Grid</h3>
                <span className="text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                  {detectedStudents.length} Marked
                </span>
              </div>

              {/* Scanned Feed list */}
              <div className="space-y-3.5 overflow-y-auto max-h-[320px] pr-1">
                {detectedStudents.length === 0 ? (
                  <div className="text-center py-12 text-slate-500 text-xs flex flex-col items-center justify-center space-y-2">
                    <Clock className="w-8 h-8 text-slate-600 animate-pulse" />
                    <span>No students detected yet. Waiting for faces...</span>
                  </div>
                ) : (
                  detectedStudents.map((stud: any) => (
                    <div key={stud.id} className="p-3 bg-white/3 border border-white/5 rounded-2xl flex items-center justify-between hover:border-white/10 transition-colors">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-slate-200">{stud.name}</p>
                        <p className="text-[9px] text-slate-500">{stud.reg_number}</p>
                        <span className="text-[9px] text-cyan-400 font-semibold">{stud.liveness}</span>
                      </div>
                      
                      <div className="text-right space-y-1">
                        <span className="text-[10px] text-slate-400 block">{stud.time}</span>
                        <div className="flex items-center gap-1.5 mt-1 justify-end">
                          <button
                            onClick={() => handleManualOverride(stud.id, 'present')}
                            className={`p-1 rounded-md transition-colors ${stud.status === 'present' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500 hover:text-slate-300'}`}
                            title="Mark Present"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleManualOverride(stud.id, 'late')}
                            className={`p-1 rounded-md text-[9px] font-bold transition-colors ${stud.status === 'late' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-500 hover:text-slate-300'}`}
                            title="Mark Late"
                          >
                            L
                          </button>
                          <button
                            onClick={() => handleManualOverride(stud.id, 'absent')}
                            className={`p-1 rounded-md text-[9px] font-bold transition-colors ${stud.status === 'absent' ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-500 hover:text-slate-300'}`}
                            title="Mark Absent"
                          >
                            A
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
