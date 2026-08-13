import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck } from 'lucide-react';

const Navbar = () => {
  const { user } = useAuth();

  const getRoleBadgeClass = (role) => {
    switch (role) {
      case 'ROLE_ADMIN': return 'badge-admin';
      case 'ROLE_HR': return 'badge-hr';
      case 'ROLE_EMPLOYEE': return 'badge-employee';
      default: return '';
    }
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'ROLE_ADMIN': return 'ADMIN';
      case 'ROLE_HR': return 'HR MANAGER';
      case 'ROLE_EMPLOYEE': return 'EMPLOYEE';
      default: return role;
    }
  };

  return (
    <header className="top-navbar">
      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Employee Management Workspace</h3>
      </div>

      {user && (
        <div className="user-profile-widget">
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{user.username}</div>
            <span className={`badge ${getRoleBadgeClass(user.role)}`}>
              <ShieldCheck size={12} />
              {getRoleLabel(user.role)}
            </span>
          </div>

          <div className="avatar-circle">
            {user.username ? user.username.charAt(0).toUpperCase() : 'U'}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
