import React, { useEffect, useState } from 'react';
import { Users, Building2, ShieldCheck, UserCheck, TrendingUp } from 'lucide-react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get('/dashboard/stats');
        setStats(response.data);
      } catch (err) {
        console.error("Error fetching dashboard statistics:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div style={{ color: '#94a3b8', padding: '2rem' }}>Loading dashboard metrics...</div>;
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Welcome back, {user?.username}!</h2>
        <p style={{ color: '#94a3b8', marginTop: '0.25rem' }}>
          System Overview & Real-Time Organizational Metrics
        </p>
      </div>

      <div className="grid-cards">
        <div className="stat-card">
          <div className="stat-icon-bg" style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>
            <Users size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.totalEmployees || 0}</div>
            <div className="stat-label">Total Employees</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-bg" style={{ backgroundColor: 'rgba(168, 85, 247, 0.15)', color: '#c084fc' }}>
            <Building2 size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.totalDepartments || 0}</div>
            <div className="stat-label">Departments</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-bg" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#34d399' }}>
            <UserCheck size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.totalUsers || 0}</div>
            <div className="stat-label">System Accounts</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-bg" style={{ backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
            <TrendingUp size={26} />
          </div>
          <div>
            <div className="stat-value">Active</div>
            <div className="stat-label">System Status</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {/* Department Breakdown */}
        <div className="content-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Building2 size={20} color="#818cf8" />
            Department Headcount Distribution
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats?.departmentEmployeeCounts && Object.entries(stats.departmentEmployeeCounts).map(([deptName, count]) => {
              const percentage = stats.totalEmployees > 0 ? Math.round((count / stats.totalEmployees) * 100) : 0;
              return (
                <div key={deptName}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.9rem' }}>
                    <span style={{ fontWeight: 500 }}>{deptName}</span>
                    <span style={{ color: '#94a3b8' }}>{count} members ({percentage}%)</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: '#0f172a', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${percentage}%`,
                      height: '100%',
                      background: 'var(--accent-gradient)',
                      transition: 'width 0.4s ease'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Role Distribution */}
        <div className="content-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={20} color="#34d399" />
            Security Role Breakdown
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats?.roleDistribution && Object.entries(stats.roleDistribution).map(([roleName, count]) => (
              <div key={roleName} style={{
                display: 'flex',
                justify: 'space-between',
                alignItems: 'center',
                padding: '0.85rem 1rem',
                backgroundColor: '#0f172a',
                borderRadius: '8px',
                border: '1px solid var(--bg-card-border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: roleName === 'ROLE_ADMIN' ? '#ef4444' : roleName === 'ROLE_HR' ? '#3b82f6' : '#10b981' }} />
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{roleName.replace('ROLE_', '')}</span>
                </div>
                <span style={{ fontWeight: 700, fontSize: '1rem', color: '#818cf8' }}>{count} Users</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
