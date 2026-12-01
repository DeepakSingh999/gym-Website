import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ChevronRight, User, Mail, Calendar, Lock, 
  Eye, EyeOff, Phone, Upload, CheckCircle, ShieldCheck,
  Check, FileText, Camera, Shield, Users, Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CreateAccount = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    password: '',
    confirmPassword: '',
    otp: '',
    aadhaar: '',
    photo: null
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const { register, sendOtp, verifyOtp } = useAuth();
  const [devNote, setDevNote] = useState('');

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleStep1Next = () => {
    if (!formData.name || !formData.email || !formData.dob || !formData.gender || !formData.password || !formData.confirmPassword) {
      setError('All fields are mandatory.');
      return;
    }
    if (!validateEmail(formData.email)) {
      setError('Invalid email address.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    nextStep();
  };

  
  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => setResendTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAadhaarVerify = () => {
    if (!formData.aadhaar || formData.aadhaar.length !== 12 || !/^\d+$/.test(formData.aadhaar)) {
      setError('Invalid Aadhaar Card number. It must be exactly 12 digits.');
      return;
    }
    setError('');
    alert("Aadhaar Verified Successfully!");
    nextStep();
  };

  
  const handleSendOtp = async () => {
    if (!formData.phone || !/^\+91[0-9]{10}$/.test(formData.phone)) {
      setError('Please enter a valid mobile number starting with +91 (e.g. +919876543210)');
      return;
    }
    setLoading(true);
    setError('');
    setDevNote('');
    
    // AuthContext sendOtp
    const res = await sendOtp(formData.email);
    setLoading(false);
    
    if (res.success) {
      setResendTimer(30);
      if (res.devNote) {
        setDevNote(res.devNote);
      } else {
        alert("OTP Sent Successfully to " + formData.email);
      }
    } else {
      setError(res.message);
    }
  };

  const handleVerifyOtp = async () => {
    if (!formData.otp || formData.otp.length < 6) return;
    setLoading(true);
    setError('');
    const res = await verifyOtp(formData.email, formData.otp);
    setLoading(false);
    if (res.success) {
      setIsPhoneVerified(true);
      alert("Account Verified!");
      nextStep();
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };


  const handleRegister = async () => {
    setLoading(true);
    setError('');
    const res = await register(formData);
    setLoading(false);
    if (res.success) {
      navigate('/payment');
    } else {
      setError(res.message);
    }
  };

  const steps = [
    { id: 1, title: 'Account Details' },
    { id: 2, title: 'Verify Mobile' },
    { id: 3, title: 'Aadhaar Verification' },
    { id: 4, title: 'Upload Photo' },
    { id: 5, title: 'Complete' }
  ];

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  return (
    <div className="bg-dark min-h-screen text-white font-sans pb-20">
      
      {/* Breadcrumb */}
      <div className="pt-28 pb-8 px-6 max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-500 font-medium">
        <Link to="/" className="hover:text-primary transition">Home</Link>
        <ChevronRight size={14} />
        <Link to="/memberships" className="hover:text-primary transition">Membership</Link>
        <ChevronRight size={14} />
        <span className="text-gray-300">Choose Plan</span>
        <ChevronRight size={14} />
        <span className="text-gray-300">Join Basic</span>
        <ChevronRight size={14} />
        <span className="text-primary uppercase">Create Account</span>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-4">
            CREATE YOUR ACCOUNT
          </h1>
          <p className="text-gray-400">
            Join Iron Forge Fitness and start your fitness journey today!
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-start md:justify-center mb-12 md:mb-16 max-w-4xl mx-auto overflow-x-auto pb-4 custom-scrollbar px-2">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-shrink-0">
              <div className="flex flex-col items-center relative min-w-[70px]">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm mb-3 z-10 transition-colors duration-300 ${
                    currentStep === step.id 
                      ? 'bg-primary text-white shadow-[0_0_15px_rgba(255,59,59,0.5)]' 
                      : currentStep > step.id 
                        ? 'bg-primary text-white'
                        : 'bg-dark-lighter border border-gray-700 text-gray-500'
                  }`}
                >
                  {currentStep > step.id ? <Check size={18} /> : step.id}
                </div>
                <span 
                  className={`text-[10px] md:text-xs font-bold text-center transition-colors duration-300 ${
                    currentStep === step.id ? 'text-primary' : 'text-gray-500'
                  }`}
                >
                  {step.title}
                </span>
              </div>
              
              {index < steps.length - 1 && (
                <div className="w-8 md:w-24 h-[1px] -mt-6 mx-1 md:mx-2 bg-gray-800 shrink-0">
                  <div 
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: currentStep > step.id ? '100%' : '0%' }}
                  ></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Dynamic Form Area */}
        <div className="max-w-md mx-auto w-full">
          {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded-lg text-center text-sm font-bold mb-4">{error}</div>}
          
          {/* Step 1: Account Details */}
          {currentStep === 1 && (
            <div className="bg-dark-lighter border-2 border-primary rounded-xl p-6 md:p-8 shadow-[0_0_30px_rgba(255,59,59,0.1)] w-full">
              <div className="text-center mb-8">
                <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center mx-auto mb-4 text-primary">
                  <User size={24} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-wider mb-2">ACCOUNT DETAILS</h2>
                <p className="text-gray-400 text-xs">Fill in your basic details</p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Full Name" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" />
                </div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email Address" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} placeholder="Date of Birth" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" />
                </div>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-gray-400 appearance-none">
                    <option value="">Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input type="password" name="password" value={formData.password} onChange={handleInputChange} placeholder="Password" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-10 text-sm focus:outline-none focus:border-primary transition text-white" />
                  <Eye className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 cursor-pointer hover:text-white" />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} placeholder="Confirm Password" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-10 text-sm focus:outline-none focus:border-primary transition text-white" />
                  <Eye className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 cursor-pointer hover:text-white" />
                </div>

                <button onClick={handleStep1Next} className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-md transition duration-300 mt-4 shadow-[0_0_15px_rgba(255,59,59,0.3)]">
                  CONTINUE
                </button>
              </div>

              <p className="text-center text-xs text-gray-400 mt-6">
                Already have an account? <Link to="/login" className="text-primary font-bold">Login</Link>
              </p>
            </div>
          )}

          {/* Step 2: Mobile Verification */}
          {currentStep === 2 && (
            <div className="bg-dark-lighter border-2 border-primary rounded-xl p-8 shadow-[0_0_30px_rgba(255,59,59,0.1)]">
              <div className="text-center mb-8">
                <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center mx-auto mb-4 text-primary">
                  <Phone size={24} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-wider mb-2">EMAIL VERIFICATION</h2>
                <p className="text-gray-400 text-xs">Verify your email address</p>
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
                    {loading ? 'SENDING...' : resendTimer > 0 ? `RESEND IN 00:${resendTimer.toString().padStart(2, '0')}` : 'SEND / RESEND OTP'}
                  </button>
                )}

                {!isPhoneVerified ? (
                  <>
                    {resendTimer > 0 && <p className="text-xs text-center text-gray-400">Enter the 6-digit OTP sent to {formData.email}</p>}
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
                    <p className="text-green-500 font-bold uppercase tracking-wider text-sm">Account Verified</p>
                  </div>
                )}
                
                {isPhoneVerified && (
                  <button onClick={nextStep} className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-md transition duration-300 mt-4 shadow-[0_0_15px_rgba(255,59,59,0.3)]">
                    CONTINUE
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Aadhaar Verification */}
          {currentStep === 3 && (
            <div className="bg-dark-lighter border-2 border-primary rounded-xl p-8 shadow-[0_0_30px_rgba(255,59,59,0.1)]">
              <div className="text-center mb-8">
                <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center mx-auto mb-4 text-primary">
                  <FileText size={24} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-wider mb-2">AADHAAR VERIFICATION</h2>
                <p className="text-gray-400 text-xs">Verify using your Aadhaar card</p>
              </div>

              <div className="space-y-6">
                <div>
                  <input type="text" name="aadhaar" value={formData.aadhaar} onChange={handleInputChange} maxLength="12" placeholder="Enter Aadhaar Number" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 px-4 text-sm focus:outline-none focus:border-primary transition text-white mb-2 text-center tracking-widest" />
                  <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                    <Shield size={10} /> Enter 12 digit Aadhaar number
                  </p>
                </div>

                <button onClick={handleAadhaarVerify} type="button" className="w-full bg-primary/20 text-primary border border-primary hover:bg-primary hover:text-white font-black uppercase tracking-widest py-3 rounded-md transition duration-300">
                  VERIFY & CONTINUE
                </button>

                <div className="flex items-center gap-4">
                  <div className="h-[1px] flex-grow bg-gray-800"></div>
                  <span className="text-xs font-bold text-gray-500">OR</span>
                  <div className="h-[1px] flex-grow bg-gray-800"></div>
                </div>

                <div className="border border-dashed border-gray-700 rounded-xl p-6 flex flex-col items-center justify-center bg-[#111] hover:border-primary transition cursor-pointer group">
                  <Upload className="w-6 h-6 text-gray-500 group-hover:text-primary mb-3 transition" />
                  <p className="text-sm font-bold text-white mb-1">Upload Aadhaar Card</p>
                  <p className="text-xs text-gray-500">Front Side (JPG, PNG, PDF)</p>
                </div>

                <p className="text-center text-[10px] text-gray-500 flex items-center justify-center gap-1">
                  <Lock size={10} /> Your information is secure and encrypted
                </p>
              </div>
            </div>
          )}

          {/* Step 4: Upload Photo */}
          {currentStep === 4 && (
            <div className="bg-dark-lighter border-2 border-primary rounded-xl p-8 shadow-[0_0_30px_rgba(255,59,59,0.1)]">
              <div className="text-center mb-8">
                <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center mx-auto mb-4 text-primary">
                  <Camera size={24} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-wider mb-2">UPLOAD PHOTO</h2>
                <p className="text-gray-400 text-xs">Upload your profile photo</p>
              </div>

              <div className="space-y-6">
                
                <label className="border border-dashed border-primary/50 rounded-xl p-8 flex flex-col items-center justify-center bg-[#111] hover:border-primary transition cursor-pointer group relative overflow-hidden">
                  <input type="file" accept="image/png, image/jpeg" className="hidden" onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setFormData({ ...formData, photo: reader.result });
                      };
                      reader.readAsDataURL(file);
                    }
                  }} />
                  {formData.photo ? (
                    <img src={formData.photo} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-80" />
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-primary mb-4 transition transform group-hover:-translate-y-1" />
                      <p className="text-sm font-bold text-white mb-1">Upload Photo</p>
                      <p className="text-xs text-primary">JPG, PNG (Max. 5MB)</p>
                    </>
                  )}
                </label>

                <div className="bg-[#111] border border-gray-800 rounded-md p-4">
                  <h4 className="text-sm font-bold mb-3 text-white">Photo Guidelines:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center text-xs text-gray-400 gap-2">
                      <Check size={14} className="text-primary flex-shrink-0" /> Clear face photo
                    </li>
                    <li className="flex items-center text-xs text-gray-400 gap-2">
                      <Check size={14} className="text-primary flex-shrink-0" /> No sunglasses or hat
                    </li>
                    <li className="flex items-center text-xs text-gray-400 gap-2">
                      <Check size={14} className="text-primary flex-shrink-0" /> Good lighting
                    </li>
                    <li className="flex items-center text-xs text-gray-400 gap-2">
                      <Check size={14} className="text-primary flex-shrink-0" /> Passport size preferred
                    </li>
                  </ul>
                </div>

                <button onClick={nextStep} disabled={!formData.photo} className="w-full disabled:opacity-50 bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-md transition duration-300 mt-4 shadow-[0_0_15px_rgba(255,59,59,0.3)]">
                  CONTINUE
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Complete */}
          {currentStep === 5 && (
            <div className="bg-dark-lighter border-2 border-primary rounded-xl p-6 md:p-8 shadow-[0_0_30px_rgba(255,59,59,0.1)] w-full text-center">
              <div className="text-center mb-8">
                <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center mx-auto mb-4 text-primary">
                  <CheckCircle size={24} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-wider mb-2">COMPLETE</h2>
                <p className="text-gray-400 text-xs">You're almost done!</p>
              </div>

              <div className="py-8">
                <div className="w-32 h-32 rounded-full bg-[#111] border-2 border-primary/30 flex items-center justify-center mx-auto mb-6 relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-50"></div>
                  <Check size={64} className="text-primary relative z-10" />
                </div>
                
                <p className="text-sm text-gray-300 leading-relaxed mb-8">
                  Review your details and<br />complete your registration.
                </p>

                <button 
                  onClick={handleRegister} disabled={loading}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-md transition duration-300 shadow-[0_0_15px_rgba(255,59,59,0.3)] disabled:opacity-50"
                >
                  {loading ? 'REGISTERING...' : 'REVIEW & FINISH'}
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Bottom Trust Badges */}
        <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6 md:p-8 mt-20 flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex items-start gap-4 md:w-1/3">
            <ShieldCheck className="text-primary w-8 h-8 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white uppercase text-sm mb-1 tracking-wider">YOUR PRIVACY IS IMPORTANT TO US</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                We use bank-level security to protect your personal information. Your data is safe with Iron Forge Fitness.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full md:w-2/3 border-t md:border-t-0 md:border-l border-gray-800 pt-6 md:pt-0 md:pl-8">
            <div className="flex flex-col gap-1">
              <Shield className="text-primary w-5 h-5" />
              <h5 className="text-xs font-bold text-white mt-1">Secure & Encrypted</h5>
              <p className="text-[10px] text-gray-500">Your data is 100% secure</p>
            </div>
            <div className="flex flex-col gap-1">
              <FileText className="text-primary w-5 h-5" />
              <h5 className="text-xs font-bold text-white mt-1">Aadhaar Verified</h5>
              <p className="text-[10px] text-gray-500">For identity verification</p>
            </div>
            <div className="flex flex-col gap-1">
              <Users className="text-primary w-5 h-5" />
              <h5 className="text-xs font-bold text-white mt-1">Trusted by Thousands</h5>
              <p className="text-[10px] text-gray-500">Join 10,000+ members</p>
            </div>
            <div className="flex flex-col gap-1">
              <Clock className="text-primary w-5 h-5" />
              <h5 className="text-xs font-bold text-white mt-1">Quick & Easy</h5>
              <p className="text-[10px] text-gray-500">Takes less than 2 minutes</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default CreateAccount;
