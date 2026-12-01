const fs = require('fs');
let file = fs.readFileSync('src/pages/CreateAccount.jsx', 'utf8');

// Replace handleSendOtp
const oldHandleSendOtp = \`  const handleSendOtp = async () => {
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
  };\`;

const newHandleSendOtp = \`  const handleSendOtp = async () => {
    if (!formData.phone || !/^\\+91[0-9]{10}$/.test(formData.phone)) {
      setError('Please enter a valid mobile number starting with +91 (e.g. +919876543210)');
      return;
    }
    setLoading(true);
    setError('');
    setDevNote('');
    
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
  };\`;

file = file.replace(oldHandleSendOtp, newHandleSendOtp);

// Replace handleVerifyOtp
const oldHandleVerifyOtp = \`  const handleVerifyOtp = async () => {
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
  };\`;

const newHandleVerifyOtp = \`  const handleVerifyOtp = async () => {
    if (!formData.otp || formData.otp.length < 6) return;
    setLoading(true);
    setError('');
    const res = await verifyOtp(formData.email, formData.otp);
    setLoading(false);
    if (res.success) {
      setIsPhoneVerified(true);
      alert("Email Verified Successfully!");
      nextStep();
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };\`;

file = file.replace(oldHandleVerifyOtp, newHandleVerifyOtp);

// Replace Step 2 Title
file = file.replace(/MOBILE VERIFICATION/g, "EMAIL VERIFICATION");
file = file.replace(/Verify your mobile number/, "Verify your email address");
file = file.replace(/Enter the 6-digit OTP sent to \{formData\.phone\}/g, "Enter the 6-digit OTP sent to {formData.email}");
file = file.replace(/Mobile Number Verified/g, "Account Verified");

fs.writeFileSync('src/pages/CreateAccount.jsx', file);
console.log('Patched CreateAccount.jsx');
