import React, { useContext, useState } from 'react';
import { IndianRupee, Scale } from 'lucide-react';
import { GymContext } from '../../context/GymContext';
import { Line } from 'react-chartjs-2';
import { isBefore, parseISO } from 'date-fns';

const MemberDashboard = () => {
  const { currentUser, members, addWeight, addPayment } = useContext(GymContext);
  const member = members.find(m => m.id === currentUser.id);

  const [isWeightModalOpen, setIsWeightModalOpen] = useState(false);
  const [newWeight, setNewWeight] = useState('');

  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('UPI');

  if (!member) return null;

  const today = new Date().toISOString().split('T')[0];
  const isOverdue = isBefore(parseISO(member.feesDueDate), parseISO(today));

  const handleWeightSubmit = (e) => {
    e.preventDefault();
    addWeight(member.id, newWeight);
    setIsWeightModalOpen(false);
    setNewWeight('');
  };

  const handlePaySubmit = (e) => {
    e.preventDefault();
    // Calculate a rough new due date (e.g., +1 month for demo purposes)
    const currentDue = new Date(member.feesDueDate);
    currentDue.setMonth(currentDue.getMonth() + 1);
    const newDueDate = currentDue.toISOString().split('T')[0];
    
    addPayment(member.id, payAmount, payMethod, newDueDate);
    setIsPayModalOpen(false);
    alert('Payment Successful!');
  };

  const weightChartData = {
    labels: member.weightHistory.map(h => h.date),
    datasets: [
      {
        label: 'Weight (kg)',
        data: member.weightHistory.map(h => h.weight),
        borderColor: '#f5c842',
        backgroundColor: 'rgba(245, 200, 66, 0.5)',
        tension: 0.3
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { color: '#333' }, ticks: { color: '#a0a0a0' } },
      x: { grid: { color: '#333' }, ticks: { color: '#a0a0a0' } }
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Welcome, {member.name}!</h2>

      {isOverdue && (
        <div className="alert-banner mb-4">
          <div>
            <strong style={{ display: 'block', fontSize: '1.1rem' }}>Your fees are overdue!</strong>
            <span>Please pay your dues to continue enjoying our services without interruption.</span>
          </div>
          <button className="btn btn-danger" onClick={() => setIsPayModalOpen(true)}>
            Pay Now
          </button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="stat-card">
          <span className="label">Current Plan</span>
          <span className="value" style={{ fontSize: '1.5rem', color: '#fff', fontFamily: 'var(--font-body)' }}>{member.plan}</span>
        </div>
        <div className="stat-card">
          <span className="label">Next Due Date</span>
          <span className="value" style={{ fontSize: '1.5rem', color: isOverdue ? 'var(--danger)' : 'var(--success)', fontFamily: 'var(--font-body)' }}>{member.feesDueDate}</span>
        </div>
        <div className="stat-card">
          <span className="label">Current Weight</span>
          <span className="value" style={{ fontSize: '1.5rem', color: '#fff', fontFamily: 'var(--font-body)' }}>
            {member.weightHistory.length > 0 ? `${member.weightHistory[member.weightHistory.length - 1].weight} kg` : 'N/A'}
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          <div className="stat-card" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--gold)' }}>Weight Progress</h3>
              <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }} onClick={() => setIsWeightModalOpen(true)}>
                <Scale size={16} /> Add Entry
              </button>
            </div>
            {member.weightHistory.length > 0 ? (
              <div style={{ height: '300px' }}>
                <Line options={chartOptions} data={weightChartData} />
              </div>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>Log your weight to see progress.</p>
            )}
          </div>
        </div>

        <div>
          <div className="stat-card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--gold)' }}>Payment History</h3>
            <button 
              className="btn btn-outline" 
              style={{ width: '100%', marginBottom: '1rem' }}
              onClick={() => setIsPayModalOpen(true)}
            >
              <IndianRupee size={16} /> Pay Online
            </button>
            {member.paymentHistory.length > 0 ? (
              <table style={{ fontSize: '0.875rem' }}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {member.paymentHistory.map((p, i) => (
                    <tr key={i}>
                      <td>{p.date}</td>
                      <td className="text-success">₹{p.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>No payments yet.</p>
            )}
          </div>
        </div>
      </div>

      {isWeightModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--gold)' }}>Log Weight</h3>
            <form onSubmit={handleWeightSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Weight (kg)</label>
                <input type="number" step="0.1" required value={newWeight} onChange={e => setNewWeight(e.target.value)} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setIsWeightModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isPayModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--gold)' }}>Pay Fees Online</h3>
            <form onSubmit={handlePaySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Amount (₹)</label>
                <input type="number" required value={payAmount} onChange={e => setPayAmount(e.target.value)} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Method</label>
                <select value={payMethod} onChange={e => setPayMethod(e.target.value)}>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setIsPayModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Pay Now</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberDashboard;
