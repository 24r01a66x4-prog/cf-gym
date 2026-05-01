import React, { useContext, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageSquare, IndianRupee } from 'lucide-react';
import { GymContext } from '../../context/GymContext';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { isBefore, parseISO } from 'date-fns';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const MemberDetail = () => {
  const { id } = useParams();
  const { members, addPayment } = useContext(GymContext);
  const member = members.find(m => m.id === id);
  
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentData, setPaymentData] = useState({ amount: '', method: 'UPI', newDueDate: '' });

  if (!member) return <div className="p-8 text-danger">Member not found</div>;

  const today = new Date().toISOString().split('T')[0];
  const isOverdue = isBefore(parseISO(member.feesDueDate), parseISO(today));

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    addPayment(member.id, paymentData.amount, paymentData.method, paymentData.newDueDate);
    setIsPaymentModalOpen(false);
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
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: {
        grid: { color: '#333' },
        ticks: { color: '#a0a0a0' }
      },
      x: {
        grid: { color: '#333' },
        ticks: { color: '#a0a0a0' }
      }
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Link to="/admin/members" style={{ padding: '0.5rem', backgroundColor: 'var(--bg-surface)', borderRadius: '4px' }}>
          <ArrowLeft size={20} />
        </Link>
        <h2 style={{ fontSize: '2rem' }}>{member.name}'s Profile</h2>
      </div>

      {isOverdue && (
        <div className="alert-banner mb-4">
          <div>
            <strong style={{ display: 'block', fontSize: '1.1rem' }}>Fees Overdue!</strong>
            <span>Due since: {member.feesDueDate}</span>
          </div>
          <button className="btn btn-danger" onClick={() => alert(`Sending SMS to ${member.phone}...`)}>
            <MessageSquare size={18} /> Send Reminder
          </button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Profile Card */}
        <div className="stat-card" style={{ alignSelf: 'start' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--gold)' }}>Member Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-secondary)' }}>
            <p><strong style={{ color: '#fff' }}>Phone:</strong> {member.phone}</p>
            <p><strong style={{ color: '#fff' }}>Email:</strong> {member.email || 'N/A'}</p>
            <p><strong style={{ color: '#fff' }}>Join Date:</strong> {member.joinDate}</p>
            <p><strong style={{ color: '#fff' }}>Plan:</strong> {member.plan}</p>
            <p><strong style={{ color: '#fff' }}>Due Date:</strong> <span className={isOverdue ? 'text-danger' : 'text-success'}>{member.feesDueDate}</span></p>
          </div>
          <button 
            className="btn btn-primary mt-4" 
            style={{ width: '100%' }}
            onClick={() => setIsPaymentModalOpen(true)}
          >
            <IndianRupee size={18} /> Mark Payment
          </button>
        </div>

        <div>
          {/* Weight History */}
          <div className="stat-card" style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--gold)' }}>Weight History</h3>
            {member.weightHistory.length > 0 ? (
              <div style={{ height: '300px' }}>
                <Line options={chartOptions} data={weightChartData} />
              </div>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>No weight data available.</p>
            )}
          </div>

          {/* Payment History */}
          <div className="stat-card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--gold)' }}>Payment History</h3>
            {member.paymentHistory.length > 0 ? (
              <table style={{ fontSize: '0.875rem' }}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Method</th>
                  </tr>
                </thead>
                <tbody>
                  {member.paymentHistory.map((p, i) => (
                    <tr key={i}>
                      <td>{p.date}</td>
                      <td className="text-success">₹{p.amount}</td>
                      <td>{p.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>No payment history available.</p>
            )}
          </div>
        </div>
      </div>

      {isPaymentModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--gold)' }}>Record Payment</h3>
            <form onSubmit={handlePaymentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Amount Paid</label>
                <input type="number" required value={paymentData.amount} onChange={e => setPaymentData({...paymentData, amount: e.target.value})} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Payment Method</label>
                <select value={paymentData.method} onChange={e => setPaymentData({...paymentData, method: e.target.value})}>
                  <option value="UPI">UPI</option>
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Next Due Date</label>
                <input type="date" required value={paymentData.newDueDate} onChange={e => setPaymentData({...paymentData, newDueDate: e.target.value})} />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setIsPaymentModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Payment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberDetail;
