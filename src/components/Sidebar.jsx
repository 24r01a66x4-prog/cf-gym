import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, Dumbbell } from 'lucide-react';
import { GymContext } from '../context/GymContext';

const Sidebar = ({ role }) => {
  const { logout } = useContext(GymContext);

  const navStyles = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '1rem',
    borderRadius: '4px',
    margin: '0.5rem 1rem',
    backgroundColor: isActive ? 'var(--gold)' : 'transparent',
    color: isActive ? 'var(--bg-dark)' : 'var(--text-secondary)',
    fontWeight: isActive ? '600' : '500',
    transition: 'all 0.2s ease',
  });

  return (
    <div className="sidebar" style={{ display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0 }}>
      <div className="p-6" style={{ borderBottom: '1px solid #222' }}>
        <h1 className="text-gold" style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Dumbbell size={32} /> CF GYM
        </h1>
        {role === 'admin' && (
          <div className="mt-4" style={{ fontSize: '0.875rem' }}>
            <p style={{ color: 'var(--text-secondary)' }}>Owner</p>
            <p style={{ fontWeight: '600', color: '#fff' }}>Rathod Chandu Naik</p>
            <p style={{ color: 'var(--text-secondary)' }}>+91 98765 43210</p>
          </div>
        )}
      </div>

      <nav style={{ flex: 1, marginTop: '1rem' }}>
        {role === 'admin' ? (
          <>
            <NavLink to="/admin" end style={navStyles}>
              <LayoutDashboard size={20} /> Dashboard
            </NavLink>
            <NavLink to="/admin/members" style={navStyles}>
              <Users size={20} /> Members
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/member" end style={navStyles}>
              <LayoutDashboard size={20} /> My Profile
            </NavLink>
          </>
        )}
      </nav>

      <div style={{ padding: '1rem', borderTop: '1px solid #222' }}>
        <button 
          onClick={logout} 
          style={{ 
            display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', 
            padding: '1rem', color: 'var(--danger)', fontWeight: '500' 
          }}
        >
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
