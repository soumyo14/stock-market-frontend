import { useState } from 'react';
import { useAppStore } from '../lib/store';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { setUser } = useAppStore();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      setUser({ name, email });
    } else {
      alert("Please enter both your name and email.");
    }
  };

  return (
    <div style={{ 
      padding: '60px 24px', 
      backgroundColor: '#000', 
      minHeight: '100vh', 
      width: '100vw',
      color: 'white', 
      fontFamily: 'sans-serif', 
      boxSizing: 'border-box', 
      overflow: 'hidden' 
    }}>
      <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>Get Started</h1>
      <p style={{ color: '#666', fontSize: '14px', marginBottom: '40px' }}>
        Create your account to start tracking AI market signals.
      </p>

      <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '12px', color: '#3b82f6', fontWeight: 'bold' }}>NAME</label>
          <input 
            placeholder="Enter your name" 
            value={name} 
            onChange={e => setName(e.target.value)}
            style={{ 
              padding: '18px', 
              borderRadius: '12px', 
              border: '1px solid #1a1a1a', 
              backgroundColor: '#0a0a0a', 
              color: 'white',
              outline: 'none'
            }} 
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '12px', color: '#3b82f6', fontWeight: 'bold' }}>EMAIL</label>
          <input 
            type="email"
            placeholder="Enter your email" 
            value={email} 
            onChange={e => setEmail(e.target.value)}
            style={{ 
              padding: '18px', 
              borderRadius: '12px', 
              border: '1px solid #1a1a1a', 
              backgroundColor: '#0a0a0a', 
              color: 'white',
              outline: 'none'
            }} 
          />
        </div>

        <button 
          type="submit" 
          style={{ 
            marginTop: '20px',
            padding: '20px', 
            borderRadius: '12px', 
            backgroundColor: '#3b82f6', 
            color: 'white', 
            fontWeight: 'bold', 
            border: 'none',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          CONTINUE
        </button>
      </form>
    </div>
  );
}