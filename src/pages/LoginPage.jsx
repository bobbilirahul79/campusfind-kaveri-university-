import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, ShieldCheck, UserPlus } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

export default function LoginPage() {
  const { login, registerStudent, demoSignIn } = usePortal();
  const navigate = useNavigate();

  const [tab, setTab] = useState('signin'); // 'signin' | 'register' | 'admin'
  const [error, setError] = useState('');

  const [loginForm, setLoginForm] = useState({
    email: 'ananya.sharma@kaveri.edu.in',
    password: 'password123',
  });

  const [regForm, setRegForm] = useState({
    fullName: '',
    universityId: '',
    email: '',
    department: 'B.Tech Computer Science',
    password: '',
  });

  const handleSignIn = async (e, expectedRole) => {
    e.preventDefault();
    setError('');
    const res = await login({
      email: loginForm.email,
      password: loginForm.password,
      expectedRole,
    });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(res.user.role === 'admin' ? '/admin' : '/student-dashboard');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (!regForm.fullName.trim() || !regForm.universityId.trim() || !regForm.email.trim()) {
      setError('Please complete all required Kaveri University student fields.');
      return;
    }
    if (regForm.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    const res = await registerStudent(regForm);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/student-dashboard');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <div className="campus-gradient px-6 py-6 text-white">
          <h1 className="text-2xl font-extrabold">CampusFind Sign In</h1>
          <p className="mt-1 text-xs text-blue-100">
            Role-based access for Kaveri University students, staff, and administrators.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 p-1.5 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setTab('signin');
              setError('');
              setLoginForm({ email: 'ananya.sharma@kaveri.edu.in', password: 'password123' });
            }}
            className={`rounded-xl py-2 transition ${
              tab === 'signin' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
            }`}
          >
            Student Login
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setError('');
            }}
            className={`rounded-xl py-2 transition ${
              tab === 'register' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
            }`}
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('admin');
              setError('');
              setLoginForm({ email: 'admin.lostfound@kaveri.edu.in', password: 'KaveriAdmin2026' });
            }}
            className={`rounded-xl py-2 transition ${
              tab === 'admin' ? 'bg-white text-purple-700 shadow-sm' : 'text-slate-500'
            }`}
          >
            Admin Login
          </button>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}

          {(tab === 'signin' || tab === 'admin') && (
            <form
              onSubmit={(e) => handleSignIn(e, tab === 'admin' ? 'admin' : 'student')}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-slate-700">University Email</label>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Password</label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl campus-gradient py-2.5 text-sm font-bold text-white shadow"
              >
                {tab === 'admin' ? (
                  <ShieldCheck className="h-4 w-4" />
                ) : (
                  <LogIn className="h-4 w-4" />
                )}
                {tab === 'admin' ? 'Sign In as Admin' : 'Sign In as Student'}
              </button>

              {tab === 'signin' && (
                <p className="mt-3 text-center text-xs text-slate-500">
                  Forgot your password?{' '}
                  <a
                    href="/forgot-password"
                    className="text-blue-600 font-semibold hover:underline"
                  >
                    Reset it here
                  </a>
                </p>
              )}
            </form>
          )}

          {tab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700">Full Name</label>
                <input
                  type="text"
                  value={regForm.fullName}
                  onChange={(e) => setRegForm((p) => ({ ...p, fullName: e.target.value }))}
                  placeholder="e.g., Siddharth Menon"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Kaveri University ID
                </label>
                <input
                  type="text"
                  value={regForm.universityId}
                  onChange={(e) => setRegForm((p) => ({ ...p, universityId: e.target.value }))}
                  placeholder="KU2025CSE104"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm uppercase outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">University Email</label>
                <input
                  type="email"
                  value={regForm.email}
                  onChange={(e) => setRegForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="name@kaveri.edu.in"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">Department</label>
                <input
                  type="text"
                  value={regForm.department}
                  onChange={(e) => setRegForm((p) => ({ ...p, department: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">Password</label>
                <input
                  type="password"
                  value={regForm.password}
                  onChange={(e) => setRegForm((p) => ({ ...p, password: e.target.value }))}
                  placeholder="Minimum 6 characters"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl campus-gradient py-2.5 text-sm font-bold text-white shadow"
              >
                <UserPlus className="h-4 w-4" /> Create Student Account
              </button>
            </form>
          )}

          {/* Quick Demo Switchers */}
          <div className="mt-6 border-t border-slate-100 pt-4">
            <p className="text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Quick Demo Access
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  demoSignIn('student');
                  navigate('/student-dashboard');
                }}
                className="rounded-xl border border-blue-200 bg-blue-50 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100"
              >
                Demo Student
              </button>
              <button
                type="button"
                onClick={() => {
                  demoSignIn('admin');
                  navigate('/admin');
                }}
                className="rounded-xl border border-purple-200 bg-purple-50 py-2 text-xs font-bold text-purple-700 hover:bg-purple-100"
              >
                Demo Admin
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
