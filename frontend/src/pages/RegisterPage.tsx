import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../store/authContext';
import { mockDb } from '../services/supabaseClient';
import { ScanFace, User, Mail, ArrowLeft, GraduationCap, School, BookOpen, AlertTriangle } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { register, user } = useAuth();
  const navigate = useNavigate();
  
  const [role, setRole] = useState<'student' | 'faculty'>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [deptId, setDeptId] = useState('');
  const [year, setYear] = useState('1');
  const [departments, setDepartments] = useState<any[]>([]);

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === 'student') navigate('/student');
      else if (user.role === 'faculty') navigate('/faculty');
      else if (user.role === 'admin') navigate('/admin');
    }
  }, [user, navigate]);

  // Load Departments
  useEffect(() => {
    const depts = mockDb.getDepartments();
    setDepartments(depts);
    if (depts.length > 0) {
      setDeptId(depts[0].dept_id);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await register({
        email,
        password,
        name,
        role,
        reg_number: role === 'student' ? regNumber.toUpperCase() : undefined,
        dept_id: deptId,
        year: role === 'student' ? Number(year) : undefined,
      });

      if (result.success) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } else {
        setError(result.error || 'Registration failed.');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 relative font-sans">
      {/* Background grids */}
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-40 z-0"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-lg z-10 py-6">
        <Link to="/" className="inline-flex items-center text-xs text-slate-500 hover:text-slate-300 mb-6 transition-colors group">
          <ArrowLeft className="w-3.5 h-3.5 mr-1 group-hover:-translate-x-0.5 transition-transform" />
          Back to Homepage
        </Link>

        <div className="glass-panel p-8 rounded-3xl shadow-2xl relative overflow-hidden border border-white/10">
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-indigo-500 via-violet-600 to-cyan-400"></div>

          <div className="flex flex-col items-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-600/30 mb-3">
              <ScanFace className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Institutional Enrollment</h2>
            <p className="text-xs text-slate-400 mt-1">Register your academic credential profile</p>
          </div>

          {success ? (
            <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm rounded-2xl text-center space-y-2">
              <p className="font-bold">Registration Request Submitted!</p>
              {role === 'faculty' ? (
                <p className="text-xs text-slate-400">Faculty accounts require Admin approval before signing in. Redirecting to login...</p>
              ) : (
                <p className="text-xs text-slate-400">Student registration completed successfully. Redirecting to login...</p>
              )}
            </div>
          ) : (
            <>
              {error && (
                <div className="mb-5 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Role Toggle Selector */}
              <div className="grid grid-cols-2 gap-3 mb-6 p-1.5 bg-slate-900 rounded-2xl border border-white/5">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`py-3 rounded-xl font-semibold text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
                    role === 'student'
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/15'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <GraduationCap className="w-4.5 h-4.5" />
                  Student Enrollment
                </button>
                <button
                  type="button"
                  onClick={() => setRole('faculty')}
                  className={`py-3 rounded-xl font-semibold text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
                    role === 'faculty'
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/15'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <School className="w-4.5 h-4.5" />
                  Faculty Enrollment
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Full Name</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                        <User className="w-4.5 h-4.5" />
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Enter full name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">College Email (@college.edu)</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                        <Mail className="w-4.5 h-4.5" />
                      </span>
                      <input
                        type="email"
                        required
                        placeholder="e.g. name@college.edu"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Department</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                        <BookOpen className="w-4.5 h-4.5" />
                      </span>
                      <select
                        value={deptId}
                        onChange={e => setDeptId(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-200 outline-none transition-all appearance-none"
                      >
                        {departments.map(d => (
                          <option key={d.dept_id} value={d.dept_id}>
                            {d.dept_name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Password</label>
                    <input
                      type="password"
                      required
                      placeholder="Minimum 6 characters"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all"
                    />
                  </div>
                </div>

                {role === 'student' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 border-t border-white/5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Registration Number</label>
                      <input
                        type="text"
                        required={role === 'student'}
                        placeholder="e.g. RA2311047010131"
                        value={regNumber}
                        onChange={e => setRegNumber(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Current Academic Year</label>
                      <select
                        value={year}
                        onChange={e => setYear(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-sm text-slate-200 outline-none transition-all"
                      >
                        <option value="1">1st Year (Freshman)</option>
                        <option value="2">2nd Year (Sophomore)</option>
                        <option value="3">3rd Year (Junior)</option>
                        <option value="4">4th Year (Senior)</option>
                      </select>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 hover:opacity-95 text-white font-semibold py-3.5 rounded-xl transition-all shadow-md shadow-indigo-600/20 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                  {loading ? 'Submitting Registration...' : 'Complete Registration'}
                </button>
              </form>

              <div className="text-center mt-6 text-xs text-slate-500">
                Already registered?{' '}
                <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold">
                  Sign in here
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
