const fs = require('fs');
let file = fs.readFileSync('src/context/AuthContext.jsx', 'utf8');

file = file.replace(/const sendOtp = async \(phone\) => \{[\s\S]*?body: JSON\.stringify\(\{ phone \}\)/, 
\`const sendOtp = async (email) => {
    try {
      const res = await fetch(\\\`\${API_URL}/auth/send-otp\\\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })\`);

file = file.replace(/const verifyOtp = async \(phone, otp\) => \{[\s\S]*?body: JSON\.stringify\(\{ phone, otp \}\)/,
\`const verifyOtp = async (email, otp) => {
    try {
      const res = await fetch(\\\`\${API_URL}/auth/verify-otp\\\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })\`);

fs.writeFileSync('src/context/AuthContext.jsx', file);
console.log('Patched AuthContext.jsx');
