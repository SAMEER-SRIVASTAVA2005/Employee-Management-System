import React, { useState, useEffect } from 'react';
import { Building2, Plus, Edit2, Trash2, Users } from 'lucide-react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import DepartmentModal from '../components/DepartmentModal';
import Toast from '../components/Toast';

const Departments = () => {
  const { hasRole } = useAuth();

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDept, setSelectedDept] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const canManage = hasRole(['ROLE_ADMIN', 'ROLE_HR']);
  const canDelete = hasRole('ROLE_ADMIN');

  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const res = await API.get('/departments');
      setDepartments(res.data);
    } catch (err) {
      console.error("Error loading departments:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleOpenCreate = () => {
    setSelectedDept(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (dept) => {
    setSelectedDept(dept);
    setIsModalOpen(true);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete department "${name}"?`)) {
      try {
        await API.delete(`/departments/${id}`);
        setToast({ message: `Department "${name}" deleted successfully`, type: 'success' });
        fetchDepartments();
      } catch (err) {
        setToast({
          message: err.response?.data?.message || 'Cannot delete department with active employees',
          type: 'error'
        });
      }
    }
  };

  const handleSaveSuccess = (msg) => {
    setToast({ message: msg, type: 'success' });
    fetchDepartments();
  };

  return (
    <div>
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'success' })} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Departments</h2>
          <p style={{ color: '#94a3b8', marginTop: '0.25rem' }}>Organize team units, structural units, and employee allocation</p>
        </div>

        {canManage && (
          <button onClick={handleOpenCreate} className="btn btn-primary">
            <Plus size={18} />
            <span>Create Department</span>
          </button>
        )}
      </div>

      {loading ? (
        <div style={{ color: '#94a3b8', padding: '2rem' }}>Loading departments...</div>
      ) : (
        <div className="grid-cards">
          {departments.map(dept => (
            <div key={dept.id} className="stat-card" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div className="stat-icon-bg" style={{ backgroundColor: 'rgba(168, 85, 247, 0.15)', color: '#c084fc', width: '42px', height: '42px' }}>
                    <Building2 size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{dept.name}</h3>
                </div>

                {canManage && (
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button onClick={() => handleOpenEdit(dept)} className="btn btn-secondary btn-sm" title="Edit">
                      <Edit2 size={14} />
                    </button>
                    {canDelete && (
                      <button onClick={() => handleDelete(dept.id, dept.name)} className="btn btn-danger btn-sm" title="Delete">
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                )}
              </div>

              <p style={{ color: '#94a3b8', fontSize: '0.85rem', minHeight: '40px', lineHeight: '1.4' }}>
                {dept.description || 'No description available for this department.'}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#34d399', fontWeight: 600, width: '100%', paddingTop: '0.75rem', borderTop: '1px solid var(--bg-card-border)' }}>
                <Users size={16} />
                <span>{dept.employeeCount} Assigned Employees</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <DepartmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        department={selectedDept}
        onSaveSuccess={handleSaveSuccess}
      />
    </div>
  );
};

export default Departments;
