import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { GymContext } from './context/GymContext';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminMembers from './pages/admin/Members';
import MemberDetail from './pages/admin/MemberDetail';
import MemberDashboard from './pages/member/Dashboard';
import Sidebar from './components/Sidebar';

const ProtectedRoute = ({ children, role }) => {
  const { currentUser } = useContext(GymContext);
  if (!currentUser) return <Navigate to="/login" />;
  if (role && currentUser.role !== role) return <Navigate to="/login" />;
  return (
    <div className="app-layout">
      <Sidebar role={currentUser.role} />
      <div className="main-content">
        {children}
      </div>
    </div>
  );
};

function App() {
  const { currentUser } = useContext(GymContext);

  return (
    <Routes>
      <Route path="/" element={
        currentUser ? (
          <Navigate to={currentUser.role === 'admin' ? '/admin' : '/member'} />
        ) : (
          <Navigate to="/login" />
        )
      } />
      <Route path="/login" element={<Login />} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
      } />
      <Route path="/admin/members" element={
        <ProtectedRoute role="admin"><AdminMembers /></ProtectedRoute>
      } />
      <Route path="/admin/members/:id" element={
        <ProtectedRoute role="admin"><MemberDetail /></ProtectedRoute>
      } />

      {/* Member Routes */}
      <Route path="/member" element={
        <ProtectedRoute role="member"><MemberDashboard /></ProtectedRoute>
      } />
    </Routes>
  );
}

export default App;
