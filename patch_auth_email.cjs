const fs = require('fs');

const code = `const User = require('../models/User');
const Otp = require('../models/Otp');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Helper function to send email OTP
const sendOtpEmail = async (email, otpCode, purpose) => {
  const userEmail = process.env.EMAIL_USER;
  const userPass = process.env.EMAIL_PASS;
  
  if (!userEmail || !userPass) {
    console.log(\`\\n\\n========================================\`);
    console.log(\`[\${purpose} OTP - DEVELOPMENT MODE]\`);
    console.log(\`OTP for \${email}: \${otpCode}\`);
    console.log(\`Missing EMAIL_USER or EMAIL_PASS in .env\`);
    console.log(\`========================================\\n\\n\`);
    return { success: false, devNote: 'Email service is not configured. Check terminal for OTP.' };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: userEmail,
        pass: userPass
      }
    });

    const mailOptions = {
      from: \`Iron Forge Fitness <\${userEmail}>\`,
      to: email,
      subject: \`Your \${purpose} OTP - Iron Forge Fitness\`,
      html: \`
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #ff3b3b; margin: 0; font-size: 28px; text-transform: uppercase; letter-spacing: 2px;">Iron Forge Fitness</h1>
            </div>
            <h2 style="color: #333333; font-size: 20px; margin-bottom: 20px;">Your \${purpose} OTP Code</h2>
            <p style="color: #666666; font-size: 16px; line-height: 1.5; margin-bottom: 30px;">
              Please use the following 6-digit code to complete your \${purpose.toLowerCase()}. This code is valid for 5 minutes.
            </p>
            <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 30px; border: 1px dashed #ff3b3b;">
              <h1 style="color: #111111; font-size: 40px; margin: 0; letter-spacing: 5px;">\${otpCode}</h1>
            </div>
            <p style="color: #999999; font-size: 14px; text-align: center;">
              If you didn't request this OTP, please ignore this email.
            </p>
          </div>
        </div>
      \`
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Nodemailer Error:', error);
    return { success: false, error: error.message };
  }
};


// @desc    Send OTP
// @route   POST /api/auth/send-otp
const sendOtp = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email is required' });

  // Rate limiting check
  const recentOtps = await Otp.find({ email }).sort({ createdAt: -1 });
  if (recentOtps.length >= 3) {
    return res.status(429).json({ message: 'Too many OTP requests. Please try again after 5 minutes.' });
  }

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  await Otp.deleteMany({ email });
  await Otp.create({ email, otp: otpCode });
  
  const emailRes = await sendOtpEmail(email, otpCode, 'Account Verification');

  if (emailRes.success) {
    return res.status(200).json({ message: 'OTP sent successfully to your email.' });
  } else if (emailRes.devNote) {
    return res.status(200).json({ 
      message: 'Email service is not configured.',
      devNote: emailRes.devNote
    });
  } else {
    return res.status(500).json({ message: 'Failed to send OTP via Email. Please try again later.' });
  }
};

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ message: 'Email and OTP are required' });

  const otpRecord = await Otp.findOne({ email, otp });
  if (!otpRecord) {
    return res.status(400).json({ message: 'Invalid OTP. Please try again.' });
  }

  return res.status(200).json({ message: 'Email Verified successfully', success: true });
};

// @desc    Register new user
// @route   POST /api/auth/register
const registerUser = async (req, res) => {
  const { name, email, phone, password, otp, photo } = req.body;

  if (!name || !email || !phone || !password || !otp) {
    return res.status(400).json({ message: 'Please provide all required fields' });
  }

  const otpRecord = await Otp.findOne({ email, otp });
  if (!otpRecord) {
    return res.status(400).json({ message: 'Invalid or expired OTP' });
  }

  const userExists = await User.findOne({ $or: [{ email }, { phone }] });
  if (userExists) {
    return res.status(400).json({ message: 'User with this email or phone already exists' });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const userCount = await User.countDocuments();
  const year = new Date().getFullYear();
  const memberId = \`IFB-\${year}-\${String(userCount + 1).padStart(5, '0')}\`;

  const user = await User.create({
    name,
    email,
    phone,
    password: hashedPassword,
    photo: photo || null,
    memberId
  });

  if (user) {
    await Otp.deleteOne({ _id: otpRecord._id });
    
    res.status(201).json({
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
    res.status(400).json({ message: 'Invalid user data' });
  }
};

// @desc    Auth user & send OTP
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.password))) {
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    await Otp.deleteMany({ email: user.email });
    await Otp.create({ email: user.email, otp: otpCode });
    
    const emailRes = await sendOtpEmail(user.email, otpCode, 'Login');

    const maskedEmail = user.email.substring(0, 3) + '***@' + user.email.split('@')[1];

    if (emailRes.success) {
      return res.status(200).json({ 
        requiresOtp: true, 
        email: maskedEmail,
        message: 'OTP sent successfully to your email.'
      });
    } else if (emailRes.devNote) {
      return res.status(200).json({ 
        requiresOtp: true, 
        email: maskedEmail,
        message: 'Email service is not configured.',
        devNote: emailRes.devNote
      });
    } else {
      return res.status(500).json({ message: 'Failed to send OTP via Email.' });
    }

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

  const otpRecord = await Otp.findOne({ email: user.email, otp });
  if (!otpRecord) {
    return res.status(400).json({ message: 'Invalid or expired OTP. Please try again.' });
  }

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
};

// @desc    Get user profile
// @route   GET /api/auth/profile
const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

module.exports = { sendOtp, verifyOtp, registerUser, loginUser, verifyLoginOtp, getUserProfile };
`;

fs.writeFileSync('backend/controllers/authController.js', code);
console.log('Patched authController.js');
