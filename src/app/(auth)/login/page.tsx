'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Mail, Lock, Eye, EyeOff, Check, AlertCircle, ArrowRight,
  Users, Stethoscope, Building, ShieldCheck, Heart, Pill, Video, ScrollText
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { validateLogin, saveSession, DEMO_SUPER_ADMIN } from '@/lib/auth/demo-users';
import { HydrationGate } from '@/components/ui/hydration-gate';


// Static star positions for hydration-safe rendering
const staticStars = [
  { left: '12%', top: '22%', opacity: 0.8 },
  { left: '85%', top: '15%', opacity: 0.4 },
  { left: '45%', top: '53%', opacity: 0.9 },
  { left: '35%', top: '8%', opacity: 0.5 },
  { left: '20%', top: '32%', opacity: 0.7 },
  { left: '78%', top: '42%', opacity: 0.6 },
  { left: '57%', top: '51%', opacity: 0.8 },
  { left: '93%', top: '22%', opacity: 0.3 },
  { left: '84%', top: '48%', opacity: 0.7 },
  { left: '95%', top: '12%', opacity: 0.9 },
  { left: '51%', top: '57%', opacity: 0.6 },
  { left: '96%', top: '57%', opacity: 0.4 },
  { left: '7%', top: '35%', opacity: 0.8 },
  { left: '51%', top: '44%', opacity: 0.7 },
  { left: '85%', top: '21%', opacity: 0.5 },
  { left: '18%', top: '12%', opacity: 0.6 },
  { left: '66%', top: '27%', opacity: 0.8 },
  { left: '3%', top: '44%', opacity: 0.9 },
  { left: '67%', top: '42%', opacity: 0.4 },
  { left: '88%', top: '52%', opacity: 0.7 }
];

function LoginSkeleton() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#0B1224]">
      <div className="hidden lg:block lg:col-span-7 bg-[#0A0F1D]" />
      <div className="lg:col-span-5 flex items-center justify-center p-8 bg-[#F8FAFC]">
        <div className="w-full max-w-sm space-y-4">
          <div className="h-8 w-40 rounded-lg bg-ivory-200 animate-pulse mx-auto" />
          <div className="h-11 rounded-xl bg-ivory-200 animate-pulse" />
          <div className="h-11 rounded-xl bg-ivory-200 animate-pulse" />
          <div className="h-12 rounded-xl bg-ivory-300 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleDemoLogin = () => {
    setEmail(DEMO_SUPER_ADMIN.email);
    setPassword(DEMO_SUPER_ADMIN.password);
    setError('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }

    const result = validateLogin(email, password);
    if (!result.ok) {
      setError('Invalid email or password. Use credentials created in Administration → Users, or the demo Super Admin account.');
      return;
    }

    setIsLoading(true);
    setError('');
    saveSession(result.user);

    setTimeout(() => {
      router.push('/dashboard');
    }, 800);
  };

  return (
    <HydrationGate fallback={<LoginSkeleton />}>
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#0B1224] text-white font-body relative overflow-hidden">
      
      {/* LEFT PANEL (60% width) - Interactive Cinema Visuals */}
      <div className="hidden lg:flex lg:col-span-7 relative flex-col justify-between p-12 overflow-hidden bg-[#0A0F1D]">
        
        {/* Rendered modern medical tower background */}
        <div className="absolute right-0 bottom-0 top-0 w-[85%] pointer-events-none select-none z-0">
          <img
            src="/images/building.png"
            alt="MEDIXA Enterprise Center"
            className="h-full w-full object-cover object-left-bottom"
          />
          {/* Subtle atmospheric mask matching the screenshot */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1D] via-[#0A0F1D]/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0A0F1D] to-transparent" />
        </div>

        {/* Ambient glow effects & stars */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* Stars */}
          {staticStars.map((star, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-0.5 rounded-full bg-white/40"
              style={{
                left: star.left,
                top: star.top,
                opacity: star.opacity
              }}
            />
          ))}
        </div>

        {/* Top Logo & Title */}
        <div className="flex items-center relative z-10">
          <div>
            <h1 className="text-lg font-display font-bold text-white tracking-wide leading-none">MEDIXA</h1>
            <p className="text-[9px] font-heading text-gold tracking-[0.2em] uppercase mt-1">HEALTHCARE SUITE</p>
          </div>
        </div>

        {/* Headline & Features */}
        <div className="my-auto space-y-8 relative z-10 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h2 className="text-4xl xl:text-5xl font-display font-bold leading-tight text-white tracking-tight">
              Intelligent Healthcare<br />
              Better Outcomes
            </h2>
            <p className="text-xs text-ivory-400 font-heading leading-relaxed max-w-sm">
              One unified platform for hospitals, clinics, pharmacies and telemedicine.
            </p>
            <div className="w-12 h-[3px] bg-gold rounded-full mt-4" />
          </motion.div>

          {/* Feature List */}
          <div className="space-y-4">
            {[
              { label: 'Hospital Management', desc: 'Streamline hospital operations', icon: <Building size={16} /> },
              { label: 'Clinic Management', desc: 'Manage clinics with ease', icon: <Stethoscope size={16} /> },
              { label: 'Pharmacy Management', desc: 'Smart inventory & sales', icon: <Pill size={16} /> },
              { label: 'Telemedicine', desc: 'Connect. Consult. Care.', icon: <Video size={16} /> },
              { label: 'EMR / EHR', desc: 'Digital. Secure. Complete.', icon: <ScrollText size={16} /> }
            ].map((feat, idx) => (
              <motion.div
                key={feat.label}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + idx * 0.05 }}
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl border border-gold/30 bg-gold/5 flex items-center justify-center text-gold shrink-0 transition-colors group-hover:bg-gold/15">
                  {feat.icon}
                </div>
                <div>
                  <p className="text-xs font-heading font-bold text-white tracking-wide">{feat.label}</p>
                  <p className="text-[10px] text-ivory-400 mt-0.5">{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Statistics Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#0B1224]/70 border border-white/10 backdrop-blur-md p-5 rounded-2xl w-full max-w-lg relative z-10 flex items-center justify-between shadow-2xl"
        >
          {[
            { value: '15,000+', label: 'Patients', icon: <Users size={18} className="text-gold mx-auto" /> },
            { value: '500+', label: 'Doctors', icon: <Stethoscope size={18} className="text-gold mx-auto" /> },
            { value: '50+', label: 'Clinics', icon: <Building size={18} className="text-gold mx-auto" /> },
            { value: '99.9%', label: 'Uptime', icon: <ShieldCheck size={18} className="text-gold mx-auto" /> }
          ].map((stat, i) => (
            <div key={i} className={cn("text-center flex-1", i < 3 && "border-r border-white/5")}>
              {stat.icon}
              <p className="text-base font-display font-bold text-white mt-1.5">{stat.value}</p>
              <p className="text-[10px] text-gold font-heading tracking-wide mt-0.5">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* RIGHT PANEL (40% width) - Centered White Card */}
      <div className="lg:col-span-5 flex flex-col justify-between items-center p-6 bg-[#F8FAFC] min-h-screen text-slate-800 relative z-10">
        
        {/* Helper spacing spacer */}
        <div className="hidden lg:block h-6" />

        {/* White login card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md bg-white border border-slate-100 rounded-[24px] p-6 sm:p-8 shadow-glass-lg my-auto"
        >
          {/* Card branding header */}
          <div className="flex flex-col items-center text-center mb-6">
            <div>
              <h1 className="text-xl font-display font-bold text-slate-900 tracking-wide leading-none">MEDIXA</h1>
              <p className="text-[8px] font-heading text-gold tracking-[0.25em] uppercase mt-1">HEALTHCARE SUITE</p>
            </div>
          </div>

          <div className="text-center space-y-1 mb-6">
            <h3 className="text-2xl font-display font-bold text-slate-900">Welcome Back</h3>
            <p className="text-xs text-slate-500 font-heading">Sign in to access your account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4" suppressHydrationWarning>
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-2 text-rose-600 text-xs font-heading">
                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Email field */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-900 font-heading font-bold uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <Mail size={14} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  suppressHydrationWarning
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all font-heading"
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-900 font-heading font-bold uppercase tracking-wider block">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <Lock size={14} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  suppressHydrationWarning
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-10 py-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all font-heading"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  suppressHydrationWarning
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Remember & forgot password */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-500 select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  suppressHydrationWarning
                  className="rounded border-slate-200 text-gold focus:ring-gold focus:ring-offset-0 w-3.5 h-3.5"
                />
                <span className="font-heading">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setError('Password resets are managed by your System Administrator.')}
                suppressHydrationWarning
                className="text-gold hover:text-gold-600 font-heading font-bold transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={isLoading}
              suppressHydrationWarning
              className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-3.5 px-6 rounded-xl font-heading font-bold text-xs tracking-wider uppercase flex items-center justify-between transition-all duration-300 shadow-md hover:shadow-lg mt-4 disabled:opacity-50"
            >
              {isLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={14} className="text-gold" />
                </>
              )}
            </button>
          </form>

          {/* Secure lock notice */}
          <div className="flex items-center gap-3 my-6">
            <div className="h-[1px] bg-slate-100 flex-1" />
            <span className="text-[10px] text-slate-400 font-heading flex items-center gap-1.5 shrink-0 select-none">
              <span>🔒 Secure & Encrypted Connection</span>
            </span>
            <div className="h-[1px] bg-slate-100 flex-1" />
          </div>

          {/* Demo Super Admin button */}
          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={isLoading}
            suppressHydrationWarning
            className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl border border-gold/30 bg-[#FDFBF2] hover:bg-[#FAF6E5] active:scale-[0.98] transition-all duration-200 shadow-sm group disabled:opacity-60"
          >
            <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
              <Users size={12} className="text-gold" />
            </div>
            <span className="text-xs font-heading font-bold text-[#7C641B] group-hover:text-[#5A4810] tracking-wide">
              Demo Super Admin
            </span>
          </button>
        </motion.div>

        {/* Footer */}
        <p className="text-[10px] text-slate-400 font-heading text-center py-4">
          © 2024 Medixa Healthcare Suite. All rights reserved.
        </p>
      </div>
    </div>
    </HydrationGate>
  );
}
