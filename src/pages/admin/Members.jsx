import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { GymContext } from '../../context/GymContext';
import { isBefore, parseISO } from 'date-fns';

const AdminMembers = () => {
  const { members, addMember, updateMember, deleteMember } = useContext(GymContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', plan: 'Monthly', feesDueDate: '', password: ''
  });

  const openModal = (member = null) => {
    if (member) {
      setFormData(member);
      setEditingId(member.id);
    } else {
      setFormData({ name: '', phone: '', email: '', plan: 'Monthly', feesDueDate: '', password: '' });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateMember(editingId, formData);
    } else {
      addMember(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      deleteMember(id);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem' }}>Members List</h2>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={20} /> Add Member
        </button>
      </div>

      <div style={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', overflow: 'hidden', border: '1px solid #333' }}>
        <table>
          <thead style={{ backgroundColor: '#1a1a1a' }}>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Plan</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map(m => {
              const isOverdue = isBefore(parseISO(m.feesDueDate), parseISO(today));
              return (
                <tr key={m.id}>
                  <td style={{ fontWeight: '500' }}>{m.name}</td>
                  <td>{m.phone}</td>
                  <td>{m.plan}</td>
                  <td>{m.feesDueDate}</td>
                  <td>
                    {isOverdue ? (
                      <span style={{ color: 'var(--danger)', fontWeight: '600', backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.875rem' }}>Overdue</span>
                    ) : (
                      <span style={{ color: 'var(--success)', fontWeight: '600', backgroundColor: 'rgba(34, 197, 94, 0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.875rem' }}>Paid</span>
                    )}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link to={`/admin/members/${m.id}`} style={{ padding: '0.5rem', backgroundColor: 'var(--bg-surface-light)', borderRadius: '4px', color: 'var(--gold)' }} title="View Details">
                        <Eye size={18} />
                      </Link>
                      <button onClick={() => openModal(m)} style={{ padding: '0.5rem', backgroundColor: 'var(--bg-surface-light)', borderRadius: '4px', color: '#fff' }} title="Edit">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => handleDelete(m.id)} style={{ padding: '0.5rem', backgroundColor: 'var(--bg-surface-light)', borderRadius: '4px', color: 'var(--danger)' }} title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {members.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>No members found. Add one to get started.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--gold)' }}>
              {editingId ? 'Edit Member' : 'Add New Member'}
            </h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Full Name</label>
                <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Phone Number</label>
                <input type="text" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Email</label>
                <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Plan</label>
                <select value={formData.plan} onChange={e => setFormData({...formData, plan: e.target.value})}>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Half-Yearly">Half-Yearly</option>
                  <option value="Yearly">Yearly</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Fees Due Date</label>
                <input type="date" required value={formData.feesDueDate} onChange={e => setFormData({...formData, feesDueDate: e.target.value})} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Login Password</label>
                <input type="text" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Add'} Member</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMembers;
