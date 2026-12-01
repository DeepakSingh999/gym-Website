const fs = require('fs');

let file = fs.readFileSync('src/pages/CreateAccount.jsx', 'utf8');

// Replace imports to ensure useEffect is there
if (!file.includes('useEffect')) {
  file = file.replace(/import { useState } from 'react';/, "import { useState, useEffect } from 'react';");
}

// Add state for timer and verification
file = file.replace(/const \[loading, setLoading\] = useState\(false\);/, 
`const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const { register, sendOtp, verifyOtp } = useAuth();
  const [devNote, setDevNote] = useState('');`
);

file = file.replace(/const { register, sendOtp } = useAuth\(\);/, ""); // remove old if exists

// Timer effect
const timerEffect = `
  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => setResendTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);
`;
file = file.replace(/const handleInputChange/, timerEffect + '\n  const handleInputChange');

// Replace handleSendOtp
const newHandleSendOtp = `
  const handleSendOtp = async () => {
    if (!formData.phone || !/^\\+91[0-9]{10}$/.test(formData.phone)) {
      setError('Please enter a valid mobile number starting with +91 (e.g. +919876543210)');
      return;
    }
    setLoading(true);
    setError('');
    setDevNote('');
    
    // AuthContext sendOtp
    const res = await sendOtp(formData.phone);
    setLoading(false);
    
    if (res.success) {
      setResendTimer(30);
      if (res.devNote) {
        setDevNote(res.devNote);
      } else {
        alert("OTP Sent Successfully to " + formData.phone);
      }
    } else {
      setError(res.message);
    }
  };

  const handleVerifyOtp = async () => {
    if (!formData.otp || formData.otp.length < 6) return;
    setLoading(true);
    setError('');
    const res = await verifyOtp(formData.phone, formData.otp);
    setLoading(false);
    if (res.success) {
      setIsPhoneVerified(true);
      alert("Mobile Number Verified!");
      nextStep();
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };
`;

file = file.replace(/const handleSendOtp = async \(\) => \{[\s\S]*?else \{\n      setError\(res.message\);\n    \}\n  \};/, newHandleSendOtp);

// Wait, I need to update Step 2 JSX
const oldStep2 = `          {/* Step 2: Mobile Verification */}
          {currentStep === 2 && (
            <div className="bg-dark-lighter border-2 border-primary rounded-xl p-8 shadow-[0_0_30px_rgba(255,59,59,0.1)]">
              <div className="text-center mb-8">
                <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center mx-auto mb-4 text-primary">
                  <Phone size={24} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-wider mb-2">MOBILE VERIFICATION</h2>
                <p className="text-gray-400 text-xs">Verify your mobile number</p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone Number" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-gray-400" />
                </div>

                <button 
                  onClick={handleSendOtp} 
                  disabled={loading}
                  className="w-full bg-primary/20 text-primary border border-primary hover:bg-primary hover:text-white font-black uppercase tracking-widest py-3 rounded-md transition duration-300 disabled:opacity-50">
                  {loading ? 'SENDING...' : 'SEND OTP'}
                </button>

                <div className="relative pt-4">
                  <Lock className="absolute left-4 top-[70%] -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input type="text" name="otp" value={formData.otp} onChange={handleInputChange} placeholder="Enter 6-digit OTP" maxLength={6} className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm text-center tracking-[1em] focus:outline-none focus:border-primary transition text-white font-bold" />
                </div>

                <div className="text-center">
                  <p className="text-xs text-gray-500">Resend OTP in <span className="text-primary font-bold">00:45</span></p>
                </div>

                <button onClick={nextStep} disabled={!formData.otp || formData.otp.length < 6} className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-md transition duration-300 mt-4 shadow-[0_0_15px_rgba(255,59,59,0.3)] disabled:opacity-50">
                  VERIFY & CONTINUE
                </button>
              </div>
            </div>
          )}`;

const newStep2 = `          {/* Step 2: Mobile Verification */}
          {currentStep === 2 && (
            <div className="bg-dark-lighter border-2 border-primary rounded-xl p-8 shadow-[0_0_30px_rgba(255,59,59,0.1)]">
              <div className="text-center mb-8">
                <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center mx-auto mb-4 text-primary">
                  <Phone size={24} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-wider mb-2">MOBILE VERIFICATION</h2>
                <p className="text-gray-400 text-xs">Verify your mobile number</p>
              </div>

              {devNote && (
                <div className="bg-yellow-500/10 border border-yellow-500 text-yellow-500 p-3 rounded mb-4 text-xs text-center leading-relaxed">
                  <strong>DEVELOPMENT MODE:</strong><br/>{devNote}
                </div>
              )}

              <div className="space-y-4">
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+91 XXXXX XXXXX" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" disabled={isPhoneVerified} />
                </div>

                {!isPhoneVerified && (
                  <button 
                    onClick={handleSendOtp} 
                    disabled={loading || resendTimer > 0}
                    className="w-full bg-primary/20 text-primary border border-primary hover:bg-primary hover:text-white font-black uppercase tracking-widest py-3 rounded-md transition duration-300 disabled:opacity-50">
                    {loading ? 'SENDING...' : resendTimer > 0 ? \`RESEND IN 00:\${resendTimer.toString().padStart(2, '0')}\` : 'SEND / RESEND OTP'}
                  </button>
                )}

                {!isPhoneVerified ? (
                  <>
                    {resendTimer > 0 && <p className="text-xs text-center text-gray-400">Enter the 6-digit OTP sent to {formData.phone}</p>}
                    <div className="relative pt-2">
                      <Lock className="absolute left-4 top-[70%] -translate-y-1/2 text-gray-500 w-4 h-4" />
                      <input type="text" name="otp" autoFocus value={formData.otp} onChange={handleInputChange} placeholder="Enter 6-digit OTP" maxLength={6} className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm text-center tracking-[1em] focus:outline-none focus:border-primary transition text-white font-bold" />
                    </div>

                    <button onClick={handleVerifyOtp} disabled={loading || !formData.otp || formData.otp.length !== 6} className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-md transition duration-300 mt-4 shadow-[0_0_15px_rgba(255,59,59,0.3)] disabled:opacity-50">
                      {loading ? 'VERIFYING...' : 'VERIFY OTP'}
                    </button>
                  </>
                ) : (
                  <div className="text-center py-4 bg-green-500/10 border border-green-500 rounded-md">
                    <CheckCircle className="text-green-500 w-8 h-8 mx-auto mb-2" />
                    <p className="text-green-500 font-bold uppercase tracking-wider text-sm">Mobile Number Verified</p>
                  </div>
                )}
                
                {isPhoneVerified && (
                  <button onClick={nextStep} className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-md transition duration-300 mt-4 shadow-[0_0_15px_rgba(255,59,59,0.3)]">
                    CONTINUE
                  </button>
                )}
              </div>
            </div>
          )}`;

file = file.replace(oldStep2, newStep2);

fs.writeFileSync('src/pages/CreateAccount.jsx', file);
console.log('Patched');
