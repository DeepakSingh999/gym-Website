const fs = require('fs');
let file = fs.readFileSync('backend/routes/authRoutes.js', 'utf8');

file = file.replace('const { sendOtp, verifyOtp, registerUser, loginUser, getUserProfile }', 'const { sendOtp, verifyOtp, registerUser, loginUser, verifyLoginOtp, getUserProfile }');
file = file.replace("router.post('/login', loginUser);", "router.post('/login', loginUser);\nrouter.post('/login-verify', verifyLoginOtp);");

fs.writeFileSync('backend/routes/authRoutes.js', file);
console.log('Patched authRoutes.js');
