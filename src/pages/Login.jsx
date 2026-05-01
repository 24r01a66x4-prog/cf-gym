import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';
import { GymContext } from '../context/GymContext';

const Login = () => {
  const [role, setRole] = useState('admin'); // 'admin' or 'member'
  const [phone, setPhone] = useState('chandu');
  const [password, setPassword] = useState('12345678');
  const [error, setError] = useState('');
  
  const { members, login } = useContext(GymContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (role === 'admin') {
      // Hardcoded admin logic
      if (phone === 'chandu' && password === '12345678') {
        login('admin', { name: 'Rathod Chandu Naik' });
        navigate('/admin');
      } else {
        setError('Invalid admin credentials');
      }
    } else {
      const member = members.find(m => m.phone === phone && m.password === password);
      if (member) {
        login('member', member);
        navigate('/member');
      } else {
        setError('Invalid phone number or password');
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-dark)' }}>
      <div style={{ backgroundColor: 'var(--bg-surface)', padding: '3rem', borderRadius: '8px', width: '100%', maxWidth: '400px', border: '1px solid #333' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 className="text-gold" style={{ fontSize: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Dumbbell size={40} /> CF GYM
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back to the gym</p>
        </div>

        <div style={{ display: 'flex', marginBottom: '2rem', backgroundColor: 'var(--bg-surface-light)', borderRadius: '4px', padding: '0.25rem' }}>
          <button 
            type="button"
            onClick={() => { setRole('member'); setError(''); }}
            style={{ flex: 1, padding: '0.5rem', borderRadius: '4px', backgroundColor: role === 'member' ? 'var(--gold)' : 'transparent', color: role === 'member' ? 'var(--bg-dark)' : 'var(--text-secondary)', fontWeight: '600' }}
          >
            MEMBER
          </button>
          <button 
            type="button"
            onClick={() => { setRole('admin'); setError(''); }}
            style={{ flex: 1, padding: '0.5rem', borderRadius: '4px', backgroundColor: role === 'admin' ? 'var(--gold)' : 'transparent', color: role === 'admin' ? 'var(--bg-dark)' : 'var(--text-secondary)', fontWeight: '600' }}
          >
            OWNER
          </button>
        </div>

        {error && <div className="alert-banner mb-4">{error}</div>}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              {role === 'admin' ? 'Username' : 'Phone Number'}
            </label>
            <input 
              type="text" 
              value={phone} 
              onChange={(e) => setPhone(e.target.value)} 
              placeholder={role === 'admin' ? "Enter username" : "Enter registered phone"} 
              required 
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder={role === 'admin' ? "Enter password" : "Enter password"} 
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary mt-4" style={{ width: '100%' }}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
