import React, { useState } from 'react';
import { LogIn, LogOut, Mail, Lock, User, ShieldCheck, X, CheckCircle2 } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { user, isLoggedIn, login, logout, authNotice } = useFinance();
  const [emailInput, setEmailInput] = useState(user.email || 'hudaakhter09@gmail.com');
  const [nameInput, setNameInput] = useState(user.name || 'Huda Akhter');
  const [passwordInput, setPasswordInput] = useState('••••••••');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await login(emailInput, nameInput);
    setIsSubmitting(false);
  };

  const handleLogoutSubmit = async () => {
    setIsSubmitting(true);
    await logout();
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-amber-500/30 rounded-2xl max-w-md w-full p-6 shadow-2xl relative text-slate-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2.5 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 flex items-center justify-center font-bold shadow-md">
            <ShieldCheck className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">Account Security & Access</h3>
            <p className="text-xs text-amber-400/90">User Authentication & Notifications</p>
          </div>
        </div>

        {authNotice && (
          <div className="p-3 my-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 flex items-start space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>{authNotice}</span>
          </div>
        )}

        {isLoggedIn ? (
          <div className="space-y-5 pt-3">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Active Account</span>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center text-sm">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{user.name}</p>
                  <p className="text-xs text-amber-400 font-mono">{user.email}</p>
                </div>
              </div>
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300">
              <p className="font-semibold mb-1">Gmail Security Notification Enabled:</p>
              <p className="text-[11px] text-slate-300">
                Logging out will automatically send a security notification message to{' '}
                <strong className="text-amber-300 underline">{user.email}</strong>.
              </p>
            </div>

            <button
              onClick={handleLogoutSubmit}
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md transition"
            >
              <LogOut className="w-4 h-4" />
              <span>{isSubmitting ? 'Processing Logout & Dispatching Email...' : 'Logout Account'}</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleLoginSubmit} className="space-y-4 pt-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center space-x-1">
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span>Full Name</span>
              </label>
              <input
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center space-x-1">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>Email Address (Gmail)</span>
              </label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center space-x-1">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Password</span>
              </label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-extrabold text-xs flex items-center justify-center space-x-2 shadow-md transition"
            >
              <LogIn className="w-4 h-4" />
              <span>{isSubmitting ? 'Logging in...' : 'Sign In / Register'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
