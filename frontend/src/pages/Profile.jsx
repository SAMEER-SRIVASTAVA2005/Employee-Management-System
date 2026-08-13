import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, ShieldCheck, Mail, Briefcase, Calendar, DollarSign, Building } from 'lucide-react';
import API from '../services/api';

const Profile = () => {
  const { user } = useAuth();
  const [empProfile, setEmpProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/employees/me');
        setEmpProfile(res.data);
      } catch (err) {
        console.log("No linked employee profile for this user account.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>User Profile & Identity</h2>
        <p style={{ color: '#94a3b8', marginTop: '0.25rem' }}>Your active credentials, linked staff record, and permissions</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* Account Details */}
        <div className="content-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--bg-card-border)' }}>
            <div className="avatar-circle" style={{ width: '56px', height: '56px', fontSize: '1.5rem' }}>
              {user?.username ? user.username.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{user?.username}</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>System User Account</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
              <Mail size={18} color="#818cf8" />
              <div>
                <span style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'block' }}>Email Address</span>
                <span>{user?.email}</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
              <ShieldCheck size={18} color="#34d399" />
              <div>
                <span style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'block' }}>Granted Security Role</span>
                <span style={{ fontWeight: 700, color: '#818cf8' }}>{user?.role}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Linked Employee Record */}
        <div className="content-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', color: '#818cf8' }}>
            Linked Employee Record
          </h3>

          {loading ? (
            <div style={{ color: '#94a3b8' }}>Loading record...</div>
          ) : empProfile ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <User size={18} color="#818cf8" />
                <div>
                  <span style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'block' }}>Full Name & Code</span>
                  <span style={{ fontWeight: 600 }}>{empProfile.fullName} ({empProfile.employeeCode})</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <Briefcase size={18} color="#c084fc" />
                <div>
                  <span style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'block' }}>Designation</span>
                  <span>{empProfile.designation}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <Building size={18} color="#fbbf24" />
                <div>
                  <span style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'block' }}>Department</span>
                  <span>{empProfile.departmentName}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <Calendar size={18} color="#34d399" />
                <div>
                  <span style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'block' }}>Joining Date</span>
                  <span>{empProfile.joiningDate}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <DollarSign size={18} color="#10b981" />
                <div>
                  <span style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'block' }}>Salary</span>
                  <span style={{ fontWeight: 700, color: '#34d399' }}>${Number(empProfile.salary).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          ) : (
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
              No employee record is directly associated with this system user account.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
