const fs = require('fs');
let file = fs.readFileSync('src/context/AuthContext.jsx', 'utf8');

const oldLogin = `  const login = async (email, password) => {
    try {
      const res = await fetch(\`\${API_URL}/auth/login\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('ironForgeToken', data.token);
        setUser(data);
        return { success: true };
      }
      return { success: false, message: data.message };
    } catch (error) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  };`;

const newLogin = `  const login = async (email, password) => {
    try {
      const res = await fetch(\`\${API_URL}/auth/login\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        if (data.requiresOtp) {
          return { success: true, requiresOtp: true, phone: data.phone, devNote: data.devNote };
        } else {
          localStorage.setItem('ironForgeToken', data.token);
          setUser(data);
          return { success: true, requiresOtp: false };
        }
      }
      return { success: false, message: data.message };
    } catch (error) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const verifyLoginOtp = async (email, otp) => {
    try {
      const res = await fetch(\`\${API_URL}/auth/login-verify\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('ironForgeToken', data.token);
        setUser(data);
        return { success: true };
      }
      return { success: false, message: data.message };
    } catch (error) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  };`;

file = file.replace(oldLogin, newLogin);
file = file.replace(/login, register, logout, sendOtp, verifyOtp, loading, fetchProfile/, "login, verifyLoginOtp, register, logout, sendOtp, verifyOtp, loading, fetchProfile");

fs.writeFileSync('src/context/AuthContext.jsx', file);
console.log('Patched AuthContext.jsx');
