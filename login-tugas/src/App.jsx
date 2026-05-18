import React, { useState } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      alert(`Login berhasil!\nEmail: ${email}`);
    }
  };

  return (
    // Background Utama (Warna Biru Gelap)
    <div style={{
      backgroundColor: '#0d1527',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      fontFamily: 'sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* Lampu Glow Ornamen Belakang (Cyan & Pink) */}
      <div style={{ position: 'absolute', top: '10%', left: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

      {/* KOTAK CARD UTAMA (Ukurannya pas di tengah, tidak melebar panjang) */}
      <div style={{
        width: '100%',
        maxWidth: '400px',
        backgroundColor: 'rgba(19, 28, 49, 0.9)',
        border: '1px solid #1e293b',
        padding: '32px',
        borderRadius: '24px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        zIndex: 10
      }}>
        
        {/* Judul */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#ffffff', margin: '0', letterSpacing: '0.5px' }}>
            Welcome Back
          </h2>
          <p style={{ fontSize: '14px', color: '#94a3b8', marginTop: '8px', marginBottom: '0' }}>
            Silakan masuk ke akun Anda
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Kolom Email */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#cbd5e1' }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email anda"
              style={{
                width: '100%',
                padding: '12px 16px',
                backgroundColor: '#1e2942',
                border: '1px solid #334155',
                borderRadius: '12px',
                color: '#ffffff',
                fontSize: '15px',
                boxSizing: 'border-box'
              }}
              required
            />
          </div>

          {/* Kolom Password */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#cbd5e1' }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password anda"
              style={{
                width: '100%',
                padding: '12px 16px',
                backgroundColor: '#1e2942',
                border: '1px solid #334155',
                borderRadius: '12px',
                color: '#ffffff',
                fontSize: '15px',
                boxSizing: 'border-box'
              }}
              required
            />
          </div>

          {/* Opsi Tambahan */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '14px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#cbd5e1', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              <span>Ingat saya</span>
            </label>
            <a href="#" style={{ color: '#22d3ee', textDecoration: 'none' }}>
              Lupa Password?
            </a>
          </div>

          {/* TOMBOL SIGN IN GRADASI (Biru -> Cyan -> Pink persis gambar kamu) */}
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(to right, #3b82f6, #06b6d4, #ec4899)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              marginTop: '10px',
              boxShadow: '0 10px 15px -3px rgba(6, 182, 212, 0.3)',
              boxSizing: 'border-box'
            }}
          >
            Sign In
          </button>
        </form>

        {/* Footer */}
        <div style={{ marginTop: '32px', textAlign: 'center', fontSize: '14px', color: '#94a3b8' }}>
          Belum punya akun?{' '}
          <a href="#" style={{ color: '#22d3ee', textDecoration: 'none', fontWeight: '500' }}>
            Daftar sekarang
          </a>
        </div>

      </div>
    </div>
  );
}

export default App;