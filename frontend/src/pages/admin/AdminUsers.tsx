import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../store/authContext';
import { mockDb } from '../../services/supabaseClient';
import { 
  Users, 
  UserCheck, 
  Check, 
  X, 
  Trash2, 
  AlertCircle, 
  Plus, 
  ShieldAlert, 
  PlusCircle, 
  BookOpen, 
  GraduationCap, 
  School 
} from 'lucide-react';

export const AdminUsers: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  
  const [activeTab, setActiveTab] = useState<'approvals' | 'students' | 'faculty' | 'courses'>('approvals');
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);

  // Form states for creating courses
  const [newClass, setNewClass] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [newSubjectCode, setNewSubjectCode] = useState('');
  const [subjectFaculty, setSubjectFaculty] = useState('');
  const [subjectClass, setSubjectClass] = useState('');
  const [classDept, setClassDept] = useState('');

  useEffect(() => {
    if (!user) return;
    loadData();
  }, [user]);

  useEffect(() => {
    const hash = location.hash;
    if (hash === '#students') setActiveTab('students');
    else if (hash === '#faculty') setActiveTab('faculty');
    else if (hash === '#courses') setActiveTab('courses');
    else if (hash === '#approvals') setActiveTab('approvals');
  }, [location]);

  const loadData = () => {
    setAllUsers(mockDb.getUsers());
    setDepartments(mockDb.getDepartments());
    setClasses(mockDb.getClasses());
    setSubjects(mockDb.getSubjects());

    // Set defaults for forms
    const depts = mockDb.getDepartments();
    const cls = mockDb.getClasses();
    const facs = mockDb.getUsers().filter((u: any) => u.role === 'faculty');

    if (depts.length > 0) setClassDept(depts[0].dept_id);
    if (cls.length > 0) setSubjectClass(cls[0].class_id);
    if (facs.length > 0) setSubjectFaculty(facs[0].id);
  };

  const handleApprove = (userId: string) => {
    const updated = allUsers.map(u => {
      if (u.id === userId) return { ...u, status: 'approved' };
      return u;
    });
    setAllUsers(updated);
    mockDb.setUsers(updated);
    alert("User account registration has been approved successfully.");
  };

  const handleReject = (userId: string) => {
    if (window.confirm("Are you sure you want to reject and delete this registration request?")) {
      const updated = allUsers.filter(u => u.id !== userId);
      setAllUsers(updated);
      mockDb.setUsers(updated);
    }
  };

  const handleSuspend = (userId: string, suspend: boolean) => {
    const updated = allUsers.map(u => {
      if (u.id === userId) return { ...u, status: suspend ? 'suspended' : 'approved' };
      return u;
    });
    setAllUsers(updated);
    mockDb.setUsers(updated);
  };

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClass) return;

    const newClsRecord = {
      class_id: 'c_' + Math.random().toString(36).substr(2, 9),
      class_name: newClass,
      dept_id: classDept
    };

    const updated = [...classes, newClsRecord];
    setClasses(updated);
    mockDb.setClasses(updated);
    setNewClass('');
    alert("New class section created successfully.");
    loadData();
  };

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject || !newSubjectCode) return;

    const newSubRecord = {
      subject_id: 's_' + Math.random().toString(36).substr(2, 9),
      subject_name: newSubject,
      subject_code: newSubjectCode.toUpperCase(),
      faculty_id: subjectFaculty,
      class_id: subjectClass
    };

    const updated = [...subjects, newSubRecord];
    setSubjects(updated);
    mockDb.setSubjects(updated);
    setNewSubject('');
    setNewSubjectCode('');
    alert("New subject mapped to class & faculty successfully.");
  };

  if (!user) return null;

  const pendingApprovals = allUsers.filter(u => u.status === 'pending');
  const students = allUsers.filter(u => u.role === 'student' && u.status !== 'pending');
  const faculty = allUsers.filter(u => u.role === 'faculty' && u.status !== 'pending');

  return (
    <div className="space-y-8">
      {/* HEADER SECTION */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">User Directory</h1>
        <p className="text-slate-400 text-sm mt-1">Approve registrations, manage student logs, and edit courses</p>
      </div>

      {/* TAB SELECTOR BUTTONS */}
      <div className="flex border-b border-white/5 space-x-6 text-sm font-semibold mb-6">
        <button
          onClick={() => setActiveTab('approvals')}
          className={`pb-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'approvals' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          <UserCheck className="w-4.5 h-4.5" />
          Pending Approvals
          {pendingApprovals.length > 0 && (
            <span className="bg-red-500/10 text-red-400 text-[10px] px-2 py-0.5 rounded-full font-bold ml-1 animate-pulse">
              {pendingApprovals.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('students')}
          className={`pb-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'students' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          <GraduationCap className="w-4.5 h-4.5" />
          Students ({students.length})
        </button>
        <button
          onClick={() => setActiveTab('faculty')}
          className={`pb-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'faculty' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          <School className="w-4.5 h-4.5" />
          Faculty ({faculty.length})
        </button>
        <button
          onClick={() => setActiveTab('courses')}
          className={`pb-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'courses' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          <BookOpen className="w-4.5 h-4.5" />
          Classes & Subjects
        </button>
      </div>

      {/* TAB CONTENT panels */}
      <div className="space-y-6">
        {/* approvals Queue tab */}
        {activeTab === 'approvals' && (
          <div className="glass-panel rounded-3xl overflow-hidden border border-white/5 shadow">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-white/2 border-b border-white/5 text-slate-400">
                    <th className="font-semibold py-4 pl-6">Name</th>
                    <th className="font-semibold py-4">College Email</th>
                    <th className="font-semibold py-4">Assigned Role</th>
                    <th className="font-semibold py-4">Detail</th>
                    <th className="font-semibold py-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {pendingApprovals.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-12 text-slate-500">
                        No pending registration requests
                      </td>
                    </tr>
                  ) : (
                    pendingApprovals.map(u => (
                      <tr key={u.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-4 pl-6 font-bold text-slate-100">{u.name}</td>
                        <td className="py-4 text-slate-400">{u.email}</td>
                        <td className="py-4 capitalize font-semibold text-slate-300">{u.role}</td>
                        <td className="py-4 text-slate-500">
                          {u.role === 'student' ? `Reg No: ${u.reg_number}` : `Dept Id: ${u.dept_id}`}
                        </td>
                        <td className="py-4 pr-6 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleReject(u.id)}
                              className="p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-md transition-colors"
                              title="Reject Signup"
                            >
                              <X className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleApprove(u.id)}
                              className="p-1.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-md transition-colors"
                              title="Approve Signup"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Students list tab */}
        {activeTab === 'students' && (
          <div className="glass-panel rounded-3xl overflow-hidden border border-white/5 shadow">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-white/2 border-b border-white/5 text-slate-400">
                    <th className="font-semibold py-4 pl-6">Reg No</th>
                    <th className="font-semibold py-4">Student Name</th>
                    <th className="font-semibold py-4">College Email</th>
                    <th className="font-semibold py-4">Biometrics</th>
                    <th className="font-semibold py-4">Status</th>
                    <th className="font-semibold py-4 pr-6 text-right">Suspend/Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {students.map(u => (
                    <tr key={u.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 pl-6 font-bold text-indigo-400">{u.reg_number}</td>
                      <td className="py-4 font-semibold text-slate-100">{u.name}</td>
                      <td className="py-4 text-slate-400">{u.email}</td>
                      <td className="py-4">
                        <span className={`text-[10px] font-semibold ${u.face_registered ? 'text-emerald-400' : 'text-slate-500'}`}>
                          {u.face_registered ? 'Face Enrolled' : 'Pending Enrollment'}
                        </span>
                      </td>
                      <td className="py-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          u.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="py-4 pr-6 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleSuspend(u.id, u.status !== 'suspended')}
                            className="bg-white/5 border border-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 px-2 py-1 rounded text-[10px] font-semibold"
                          >
                            {u.status === 'suspended' ? 'Activate' : 'Suspend'}
                          </button>
                          <button
                            onClick={() => handleReject(u.id)}
                            className="p-1 hover:bg-red-500/10 text-red-400 rounded-md"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Faculty list tab */}
        {activeTab === 'faculty' && (
          <div className="glass-panel rounded-3xl overflow-hidden border border-white/5 shadow">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-white/2 border-b border-white/5 text-slate-400">
                    <th className="font-semibold py-4 pl-6">Prof Name</th>
                    <th className="font-semibold py-4">College Email</th>
                    <th className="font-semibold py-4">Department Branch</th>
                    <th className="font-semibold py-4">Status</th>
                    <th className="font-semibold py-4 pr-6 text-right">Suspend/Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {faculty.map(u => {
                    const dept = departments.find(d => d.dept_id === u.dept_id);
                    return (
                      <tr key={u.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-4 pl-6 font-bold text-slate-100">{u.name}</td>
                        <td className="py-4 text-slate-400">{u.email}</td>
                        <td className="py-4 text-slate-500 font-semibold">{dept?.dept_name || 'General Faculty'}</td>
                        <td className="py-4">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            u.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                          }`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="py-4 pr-6 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleSuspend(u.id, u.status !== 'suspended')}
                              className="bg-white/5 border border-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 px-2 py-1 rounded text-[10px] font-semibold"
                            >
                              {u.status === 'suspended' ? 'Activate' : 'Suspend'}
                            </button>
                            <button
                              onClick={() => handleReject(u.id)}
                              className="p-1 hover:bg-red-500/10 text-red-400 rounded-md"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Classes and subjects tab */}
        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Create Class Section Form */}
            <div className="glass-card p-6 rounded-3xl space-y-6">
              <div>
                <h3 className="font-bold text-slate-50 text-base">Create Class Section</h3>
                <p className="text-xs text-slate-400 mt-1">Add class sections like CSE Section A</p>
              </div>

              <form onSubmit={handleCreateClass} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Class Section Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. IT Section B - 3rd Year"
                    value={newClass}
                    onChange={e => setNewClass(e.target.value)}
                    className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Department Branch</label>
                  <select
                    value={classDept}
                    onChange={e => setClassDept(e.target.value)}
                    className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
                  >
                    {departments.map(d => (
                      <option key={d.dept_id} value={d.dept_id}>
                        {d.dept_name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 text-xs shadow shadow-indigo-600/10"
                >
                  <PlusCircle className="w-4.5 h-4.5" />
                  Create Class Section
                </button>
              </form>
            </div>

            {/* Create Subject Course Form */}
            <div className="glass-card p-6 rounded-3xl space-y-6">
              <div>
                <h3 className="font-bold text-slate-50 text-base">Add Subject Course</h3>
                <p className="text-xs text-slate-400 mt-1">Register courses and map them to class & faculty</p>
              </div>

              <form onSubmit={handleCreateSubject} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Subject Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Deep Learning"
                      value={newSubject}
                      onChange={e => setNewSubject(e.target.value)}
                      className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Course Code</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. CS405"
                      value={newSubjectCode}
                      onChange={e => setNewSubjectCode(e.target.value)}
                      className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Target Class Section</label>
                    <select
                      value={subjectClass}
                      onChange={e => setSubjectClass(e.target.value)}
                      className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
                    >
                      {classes.map(c => (
                        <option key={c.class_id} value={c.class_id}>
                          {c.class_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 pl-1">Assign Professor</label>
                    <select
                      value={subjectFaculty}
                      onChange={e => setSubjectFaculty(e.target.value)}
                      className="w-full bg-slate-900 border border-white/5 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-slate-200 outline-none"
                    >
                      {allUsers.filter(u => u.role === 'faculty').map(f => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 text-xs shadow shadow-indigo-600/10"
                >
                  <PlusCircle className="w-4.5 h-4.5" />
                  Map Subject Course
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
