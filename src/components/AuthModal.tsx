/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import {
  X,
  UserPlus,
  LogIn,
  ShieldAlert,
  Church,
  Mail,
  User,
  Phone,
  Camera,
  Check,
  Sparkles,
  Lock,
  HeartHandshake,
  BookOpen
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    registerUser,
    loginUser,
    adminLogin,
    setCurrentView
  } = useApp();

  // Registration fields
  const [role, setRole] = useState<UserRole>('USER');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [church, setChurch] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('');

  // Login fields
  const [loginIdentifier, setLoginIdentifier] = useState('');

  // Admin login fields
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');

  // Status feedback
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isAuthModalOpen) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const res = registerUser({
      name,
      email,
      phone,
      role,
      church,
      bio,
      avatar
    });

    if (!res.success) {
      setErrorMsg(res.message);
    } else {
      setSuccessMsg(res.message);
      setTimeout(() => {
        setIsAuthModalOpen(false);
      }, 1000);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!loginIdentifier.trim()) {
      setErrorMsg('Shyiramo Imeri (Email) cyangwa Amazina yawe.');
      return;
    }

    const res = loginUser(loginIdentifier);
    if (!res.success) {
      setErrorMsg(res.message);
    } else {
      setSuccessMsg(res.message);
      setTimeout(() => {
        setIsAuthModalOpen(false);
      }, 800);
    }
  };

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const res = adminLogin(adminUser, adminPass);
    if (!res.success) {
      setErrorMsg(res.message);
    } else {
      setSuccessMsg(res.message);
      setTimeout(() => {
        setIsAuthModalOpen(false);
        setCurrentView('admin');
      }, 800);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-8">
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-[#07111F] via-[#123A73] to-[#0A2246] p-6 text-white relative">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
            aria-label="Funga"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              <span>GUTABARWAKWANGE</span>
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black font-serif tracking-tight">
            {authModalMode === 'register' && 'Fungura Konti Nshya'}
            {authModalMode === 'login' && 'Injira muri Konti Yawe'}
            {authModalMode === 'admin' && 'Kwinjira nka Admin'}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            {authModalMode === 'register' && 'Injira mu muryango mugari w\'abizera, abashumba n\'abavugabutumwa.'}
            {authModalMode === 'login' && 'Shyiramo imeri cyangwa amazina yawe winjire ako kanya.'}
            {authModalMode === 'admin' && 'Umwanya w\'ubuyobozi bukuru (Rev. Sara NIYIGENA).'}
          </p>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-2 mt-4 bg-white/10 p-1 rounded-2xl">
            <button
              onClick={() => {
                setAuthModalMode('login');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                authModalMode === 'login'
                  ? 'bg-white text-[#123A73] shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Kwinjira</span>
            </button>
            <button
              onClick={() => {
                setAuthModalMode('register');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                authModalMode === 'register'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Fungura Konti</span>
            </button>
            <button
              onClick={() => {
                setAuthModalMode('admin');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                authModalMode === 'admin'
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Admin</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* ========================================================================= */}
          {/* REGISTER MODE */}
          {/* ========================================================================= */}
          {authModalMode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Role Selection */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Hitamo Icyiciro cya Konti (Account Type) *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    {
                      id: 'USER' as UserRole,
                      label: 'Umuyoboke',
                      sub: 'Umwizera / Umunyamuryango',
                      icon: User,
                      color: 'border-blue-500 bg-blue-50/40 dark:bg-blue-950/30'
                    },
                    {
                      id: 'PASTOR' as UserRole,
                      label: 'Pasiteri',
                      sub: 'Umushumba w\'Itorero',
                      icon: Church,
                      color: 'border-amber-500 bg-amber-50/40 dark:bg-amber-950/30'
                    },
                    {
                      id: 'EVANGELIST' as UserRole,
                      label: 'Umuvugabutumwa',
                      sub: 'Evangelist w\'Ubutumwa',
                      icon: Sparkles,
                      color: 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/30'
                    }
                  ].map((r) => {
                    const isSelected = role === r.id;
                    const Icon = r.icon;
                    return (
                      <button
                        type="button"
                        key={r.id}
                        onClick={() => setRole(r.id)}
                        className={`p-3 rounded-2xl border-2 text-left transition-all relative ${
                          isSelected
                            ? `${r.color} ring-2 ring-amber-400/50`
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <Icon className="h-4 w-4 text-[#123A73] dark:text-amber-400" />
                          {isSelected && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                        </div>
                        <p className="text-xs font-black text-slate-900 dark:text-white leading-tight">
                          {r.label}
                        </p>
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 leading-tight mt-0.5">
                          {r.sub}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Amazina Yose *
                  </label>
                  <div className="relative">
                    <User className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={
                        role === 'PASTOR'
                          ? 'Pastor John Rugamba'
                          : role === 'EVANGELIST'
                          ? 'Evangelist Eric Nshimiyimana'
                          : 'Aline Mugisha'
                      }
                      className="w-full pl-8 pr-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Imeri (Email) *
                  </label>
                  <div className="relative">
                    <Mail className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="urugero@gmail.com"
                      className="w-full pl-8 pr-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* Phone & Church */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Numero ya Terefoni
                  </label>
                  <div className="relative">
                    <Phone className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+250 788 000 000"
                      className="w-full pl-8 pr-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Itorero usengeramo (Church)
                  </label>
                  <div className="relative">
                    <Church className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={church}
                      onChange={(e) => setChurch(e.target.value)}
                      placeholder="ADEPR, Anglican, Catholic, Baptiste..."
                      className="w-full pl-8 pr-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* Bio & Calling */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Umuhamagaro / Ibyerekeye wowe (Bio)
                </label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Andika amagambo magufi akuranga cyangwa umurimo ukora mu bwami bw'Imana..."
                  className="w-full px-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              {/* Direct Photo Upload */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-dashed border-slate-300 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700 border border-amber-500/50 flex items-center justify-center shrink-0">
                    {avatar ? (
                      <img src={avatar} alt="Avatar" className="h-full w-full object-cover" />
                    ) : (
                      <Camera className="h-5 w-5 text-slate-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-0.5">
                      Upload Ifoto ya Profile (Photo)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="block w-full text-[11px] text-slate-500 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-[#123A73] file:text-white dark:file:bg-amber-400 dark:file:text-slate-950 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-[#123A73] dark:bg-amber-400 hover:bg-[#0c2954] dark:hover:bg-amber-500 text-white dark:text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <UserPlus className="h-4 w-4" />
                <span>
                  Fungura Konti ya {role === 'PASTOR' ? 'Pasiteri' : role === 'EVANGELIST' ? 'Umuvugabutumwa' : 'Umuyoboke'}
                </span>
              </button>
            </form>
          )}

          {/* ========================================================================= */}
          {/* LOGIN MODE */}
          {/* ========================================================================= */}
          {authModalMode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Imeri (Email), Amazina cyangwa Terefoni
                </label>
                <div className="relative">
                  <User className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="urugero: sara@gutabarwakwange.rw cyangwa Eric"
                    className="w-full pl-10 pr-3 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#123A73] to-[#1e4d94] hover:from-[#0c2954] hover:to-[#123A73] text-white font-black text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <LogIn className="h-4 w-4" />
                <span>Injira Muri Konti Yawe</span>
              </button>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-center space-y-1">
                <p className="text-xs text-slate-500">Nta konti urafungura?</p>
                <button
                  type="button"
                  onClick={() => setAuthModalMode('register')}
                  className="text-xs font-black text-amber-500 hover:underline"
                >
                  Kanda hano ufungure konti nshya nka Pasiteri, Umuvugabutumwa cyangwa Umuyoboke
                </button>
              </div>
            </form>
          )}

          {/* ========================================================================= */}
          {/* ADMIN PORTAL GATE */}
          {/* ========================================================================= */}
          {authModalMode === 'admin' && (
            <form onSubmit={handleAdminAuth} className="space-y-4">
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 font-semibold">
                🔒 Umwanya w'Ubuyobozi Bukuru (Rev. Sara NIYIGENA).
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Username y'Ubuyobozi
                </label>
                <input
                  type="text"
                  required
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                  placeholder="Injiza Username..."
                  autoComplete="username"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Ijambobanga (Password)
                </label>
                <input
                  type="password"
                  required
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
              >
                <Lock className="h-4 w-4" />
                <span>Injira muri Admin Suite</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
