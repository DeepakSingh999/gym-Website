const fs = require('fs');
let file = fs.readFileSync('src/pages/Login.jsx', 'utf8');

const newImports = `import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Dumbbell, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';`;

file = file.replace(/import { useState } from 'react';[\s\S]*?import { useAuth } from '\.\.\/context\/AuthContext';/, newImports);

const oldState = `const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();`;

const newState = `const Login = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [maskedPhone, setMaskedPhone] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [devNote, setDevNote] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, verifyLoginOtp } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => setResendTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);`;

file = file.replace(oldState, newState);

const oldHandleLogin = `  const handleLogin = async (e) => {
    e.preventDefault();
    if (email && password) {
      setLoading(true);
      setError('');
      const res = await login(email, password);
      setLoading(false);
      
      if (res.success) {
        alert('Login Successful!');
        navigate('/');
      } else {
        setError(res.message || 'Login failed');
      }
    }
  };`;

const newHandleLogin = `  const handleLogin = async (e) => {
    e.preventDefault();
    if (email && password) {
      setLoading(true);
      setError('');
      setDevNote('');
      const res = await login(email, password);
      setLoading(false);
      
      if (res.success) {
        if (res.requiresOtp) {
          setMaskedPhone(res.phone);
          setResendTimer(30);
          if (res.devNote) setDevNote(res.devNote);
          setStep(2);
        } else {
          alert('Login Successful!');
          navigate('/');
        }
      } else {
        setError(res.message || 'Login failed');
      }
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.length === 6) {
      setLoading(true);
      setError('');
      const res = await verifyLoginOtp(email, otp);
      setLoading(false);
      
      if (res.success) {
        alert('Login Successful!');
        navigate('/');
      } else {
        setError(res.message || 'Login failed');
      }
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setLoading(true);
    setError('');
    const res = await login(email, password);
    setLoading(false);
    if (res.success && res.requiresOtp) {
      setResendTimer(30);
      if (res.devNote) setDevNote(res.devNote);
    } else {
      setError(res.message || 'Failed to resend OTP');
    }
  };`;

file = file.replace(oldHandleLogin, newHandleLogin);

const oldForm = `<form onSubmit={handleLogin} className="space-y-5">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input 
              type="email" 
              placeholder="Email Address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-[#111] border border-gray-800 rounded-lg py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white placeholder-gray-500" 
            />
          </div>
          
          <div className="space-y-2">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#111] border border-gray-800 rounded-lg py-4 pl-12 pr-12 text-sm focus:outline-none focus:border-primary transition text-white placeholder-gray-500" 
              />
              {showPassword ? (
                <EyeOff onClick={() => setShowPassword(false)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 cursor-pointer hover:text-white transition" />
              ) : (
                <Eye onClick={() => setShowPassword(true)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 cursor-pointer hover:text-white transition" />
              )}
            </div>
            <div className="flex justify-end">
              <a href="#" className="text-xs text-primary font-bold hover:text-white transition">Forgot Password?</a>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-lg transition duration-300 shadow-[0_0_20px_rgba(255,59,59,0.2)] hover:shadow-[0_0_30px_rgba(255,59,59,0.4)] flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
          >
            {loading ? 'LOGGING IN...' : 'LOGIN'} <ArrowRight size={18} />
          </button>
        </form>`;

const newForm = `{step === 1 ? (
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#111] border border-gray-800 rounded-lg py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white placeholder-gray-500" 
              />
            </div>
            
            <div className="space-y-2">
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-[#111] border border-gray-800 rounded-lg py-4 pl-12 pr-12 text-sm focus:outline-none focus:border-primary transition text-white placeholder-gray-500" 
                />
                {showPassword ? (
                  <EyeOff onClick={() => setShowPassword(false)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 cursor-pointer hover:text-white transition" />
                ) : (
                  <Eye onClick={() => setShowPassword(true)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 cursor-pointer hover:text-white transition" />
                )}
              </div>
              <div className="flex justify-end">
                <a href="#" className="text-xs text-primary font-bold hover:text-white transition">Forgot Password?</a>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-lg transition duration-300 shadow-[0_0_20px_rgba(255,59,59,0.2)] hover:shadow-[0_0_30px_rgba(255,59,59,0.4)] flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
            >
              {loading ? 'VERIFYING...' : 'LOGIN'} <ArrowRight size={18} />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-5">
            <div className="text-center mb-6">
              <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-sm text-gray-300">Enter the 6-digit OTP sent to</p>
              <p className="text-lg font-bold text-white mt-1">{maskedPhone}</p>
            </div>
            
            {devNote && (
              <div className="bg-yellow-500/10 border border-yellow-500 text-yellow-500 p-3 rounded mb-4 text-xs text-center leading-relaxed">
                <strong>DEVELOPMENT MODE:</strong><br/>{devNote}
              </div>
            )}

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type="text" 
                autoFocus
                placeholder="Enter 6-digit OTP" 
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                className="w-full bg-[#111] border border-gray-800 rounded-lg py-4 pl-12 pr-4 text-center tracking-[1em] font-bold focus:outline-none focus:border-primary transition text-white placeholder-gray-500" 
              />
            </div>
            
            <button 
              type="submit" 
              disabled={loading || otp.length !== 6}
              className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-lg transition duration-300 shadow-[0_0_20px_rgba(255,59,59,0.2)] hover:shadow-[0_0_30px_rgba(255,59,59,0.4)] flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
            >
              {loading ? 'VERIFYING...' : 'VERIFY & LOGIN'} <ArrowRight size={18} />
            </button>

            <div className="text-center mt-4">
              <button 
                type="button" 
                onClick={handleResendOtp}
                disabled={loading || resendTimer > 0}
                className="text-xs font-bold text-gray-400 hover:text-white transition disabled:opacity-50"
              >
                {resendTimer > 0 ? \`Resend OTP in 00:\${resendTimer.toString().padStart(2, '0')}\` : 'Didn\\'t receive OTP? Resend'}
              </button>
            </div>
            <div className="text-center mt-2">
              <button 
                type="button" 
                onClick={() => { setStep(1); setOtp(''); setError(''); setDevNote(''); }}
                className="text-xs font-bold text-primary hover:text-white transition"
              >
                Go Back
              </button>
            </div>
          </form>
        )}`;

file = file.replace(oldForm, newForm);

fs.writeFileSync('src/pages/Login.jsx', file);
console.log('Patched Login.jsx');
