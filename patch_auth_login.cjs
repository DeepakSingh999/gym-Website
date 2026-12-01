const fs = require('fs');
let file = fs.readFileSync('backend/controllers/authController.js', 'utf8');

const oldLogin = `// @desc    Auth user & get token
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.password))) {
    res.json({
      _id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      memberId: user.memberId,
      photo: user.photo,
      role: user.role,
      activePlan: user.activePlan,
      planExpiry: user.planExpiry,
      createdAt: user.createdAt,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};`;

const newLogin = `// @desc    Auth user & send OTP
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.password))) {
    // Generate OTP for 2FA
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Clear existing OTPs for this phone
    await Otp.deleteMany({ phone: user.phone });
    
    // Save new OTP
    await Otp.create({ phone: user.phone, otp: otpCode });
    
    // Try sending via Twilio
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const twilioPhone = process.env.TWILIO_PHONE_NUMBER;

    let devNote = '';

    if (accountSid && authToken && twilioPhone) {
      try {
        const client = twilio(accountSid, authToken);
        await client.messages.create({
          body: \`Your Iron Forge Fitness Login OTP is: \${otpCode}. It is valid for 5 minutes.\`,
          from: twilioPhone,
          to: user.phone
        });
      } catch (error) {
        console.error('Twilio Error:', error);
        return res.status(500).json({ message: 'Failed to send OTP via SMS. Please try again later.' });
      }
    } else {
      // Development mode fallback
      console.log(\`\\n\\n========================================\`);
      console.log(\`[LOGIN OTP - DEVELOPMENT MODE]\`);
      console.log(\`OTP for \${user.phone}: \${otpCode}\`);
      console.log(\`========================================\\n\\n\`);
      devNote = 'SMS OTP service is not configured. Check terminal for OTP.';
    }

    const maskedPhone = user.phone.substring(0, 3) + ' ***** ' + user.phone.substring(user.phone.length - 4);

    return res.status(200).json({ 
      requiresOtp: true, 
      phone: maskedPhone,
      message: 'OTP sent successfully to your mobile number.',
      devNote
    });

  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

// @desc    Verify Login OTP
// @route   POST /api/auth/login-verify
const verifyLoginOtp = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ message: 'Email and OTP are required' });

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'User not found' });

  const otpRecord = await Otp.findOne({ phone: user.phone, otp });
  if (!otpRecord) {
    return res.status(400).json({ message: 'Invalid or expired OTP. Please try again.' });
  }

  // Delete used OTP
  await Otp.deleteOne({ _id: otpRecord._id });

  res.json({
    _id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    memberId: user.memberId,
    photo: user.photo,
    role: user.role,
    activePlan: user.activePlan,
    planExpiry: user.planExpiry,
    createdAt: user.createdAt,
    token: generateToken(user._id),
  });
};`;

file = file.replace(oldLogin, newLogin);
file = file.replace('module.exports = { sendOtp, verifyOtp, registerUser, loginUser, getUserProfile };', 'module.exports = { sendOtp, verifyOtp, registerUser, loginUser, verifyLoginOtp, getUserProfile };');

fs.writeFileSync('backend/controllers/authController.js', file);
console.log('Patched authController.js');
