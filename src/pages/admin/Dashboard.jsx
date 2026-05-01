import React, { useContext } from 'react';
import { Users, AlertCircle, IndianRupee, CheckCircle } from 'lucide-react';
import { GymContext } from '../../context/GymContext';
import { isBefore, parseISO } from 'date-fns';

const AdminDashboard = () => {
  const { members } = useContext(GymContext);

  const totalMembers = members.length;
  
  const today = new Date().toISOString().split('T')[0];
  const overdueMembers = members.filter(m => isBefore(parseISO(m.feesDueDate), parseISO(today)));
  
  const paidMembers = totalMembers - overdueMembers.length;

  const totalRevenue = members.reduce((acc, m) => {
    const memberTotal = m.paymentHistory.reduce((sum, p) => sum + Number(p.amount), 0);
    return acc + memberTotal;
  }, 0);

  return (
    <div>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Overview</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label">Total Members</span>
            <Users size={20} className="text-gold" />
          </div>
          <span className="value">{totalMembers}</span>
        </div>
        
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label">Paid Members</span>
            <CheckCircle size={20} className="text-success" />
          </div>
          <span className="value">{paidMembers}</span>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label">Overdue Fees</span>
            <AlertCircle size={20} className="text-danger" />
          </div>
          <span className="value text-danger">{overdueMembers.length}</span>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label">Total Revenue</span>
            <IndianRupee size={20} className="text-gold" />
          </div>
          <span className="value">₹{totalRevenue.toLocaleString()}</span>
        </div>
      </div>

      <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--danger)' }}>Overdue Alerts</h3>
      {overdueMembers.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>No members have overdue fees.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {overdueMembers.map(m => (
            <div key={m.id} className="alert-banner">
              <div>
                <strong style={{ display: 'block', fontSize: '1.1rem' }}>{m.name}</strong>
                <span style={{ fontSize: '0.875rem' }}>{m.phone} | Due: {m.feesDueDate}</span>
              </div>
              <button 
                className="btn btn-danger" 
                onClick={() => alert(`Sending SMS to ${m.name} at ${m.phone}...`)}
              >
                Send SMS Alert
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
