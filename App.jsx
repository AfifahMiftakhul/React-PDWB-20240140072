import React, { useState } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      alert(`Login berhasil!\nEmail: ${email}\n(Simulasi frontend tanpa database)`);
    } else {
      alert('Harap isi semua field!');
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1527] flex items-center justify-center p-4 antialiased">
      {/* Efek Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-gradient-to-tr from-pink-500 to-purple-600 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

      {/* Card Utama */}
      <div className="w-full max-w-md bg-[#131c31]/80 backdrop-blur-md border border-slate-800 p-8 rounded-3xl shadow-2xl z-10">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white tracking-wide">Welcome Back</h2>
          <p className="text-sm text-slate-400 mt-2">Silakan masukkan akun Anda untuk masuk ke sistem.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 block">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="syafiraarif@gmail.com"
              className="w-full px-4 py-3 bg-[#1e2942] border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition duration-200"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 block">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-[#1e2942] border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition duration-200"
              required
            />
          </div>

          <div className="flex items-center justify-between text-sm pt-1">
            <label className="flex items-center space-x-2 text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded bg-[#1e2942] border-slate-700 text-cyan-500 focus:ring-cyan-500"
              />
              <span>Ingat saya</span>
            </label>
            <a href="#" className="text-cyan-400 hover:text-cyan-300 transition duration-150">Lupa Password?</a>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3 px-4 bg-gradient-to-r from-[#3b82f6] via-[#10b981] to-[#ec4899] text-white font-semibold rounded-xl shadow-lg hover:opacity-90 active:scale-[0.98] transition-all duration-150"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-400">
          Belum punya akun?{' '}
          <a href="#" className="text-cyan-400 hover:text-cyan-300 font-medium transition duration-150">Daftar sekarang</a>
        </div>
      </div>
    </div>
  );
}

export default App;