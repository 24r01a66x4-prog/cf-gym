import React, { createContext, useState, useEffect } from 'react';

export const GymContext = createContext();

const initialMembers = [
  {
    id: '1',
    name: 'John Doe',
    phone: '1234567890',
    email: 'john@example.com',
    plan: 'Monthly',
    feesDueDate: '2026-04-15',
    password: 'password123',
    joinDate: '2026-01-01',
    weightHistory: [{ date: '2026-01-01', weight: 80 }, { date: '2026-02-01', weight: 78 }],
    paymentHistory: [{ date: '2026-03-15', amount: 1000, method: 'UPI' }]
  },
  {
    id: '2',
    name: 'Jane Smith',
    phone: '0987654321',
    email: 'jane@example.com',
    plan: 'Quarterly',
    feesDueDate: '2026-05-20',
    password: 'password123',
    joinDate: '2026-02-01',
    weightHistory: [{ date: '2026-02-01', weight: 65 }],
    paymentHistory: [{ date: '2026-02-01', amount: 2500, method: 'Card' }]
  }
];

export const GymProvider = ({ children }) => {
  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem('gymMembers');
    return saved ? JSON.parse(saved) : initialMembers;
  });
  
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('gymMembers', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  const login = (role, data) => {
    setCurrentUser({ role, ...data });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addMember = (member) => {
    setMembers([...members, { ...member, id: Date.now().toString(), weightHistory: [], paymentHistory: [], joinDate: new Date().toISOString().split('T')[0] }]);
  };

  const updateMember = (id, updatedData) => {
    setMembers(members.map(m => m.id === id ? { ...m, ...updatedData } : m));
  };

  const deleteMember = (id) => {
    setMembers(members.filter(m => m.id !== id));
  };

  const addPayment = (memberId, amount, method, newDueDate) => {
    setMembers(members.map(m => {
      if (m.id === memberId) {
        return {
          ...m,
          feesDueDate: newDueDate,
          paymentHistory: [...m.paymentHistory, { date: new Date().toISOString().split('T')[0], amount, method }]
        };
      }
      return m;
    }));
  };

  const addWeight = (memberId, weight) => {
    setMembers(members.map(m => {
      if (m.id === memberId) {
        return {
          ...m,
          weightHistory: [...m.weightHistory, { date: new Date().toISOString().split('T')[0], weight }]
        };
      }
      return m;
    }));
  };

  return (
    <GymContext.Provider value={{
      members, currentUser, login, logout, addMember, updateMember, deleteMember, addPayment, addWeight
    }}>
      {children}
    </GymContext.Provider>
  );
};
