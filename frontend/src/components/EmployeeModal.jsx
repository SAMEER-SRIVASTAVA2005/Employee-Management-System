import React, { useState, useEffect } from 'react';
import { X, UserPlus, Save } from 'lucide-react';
import API from '../services/api';

const EmployeeModal = ({ isOpen, onClose, employee, departments, onSaveSuccess }) => {
  const isEdit = Boolean(employee && employee.id);

  const [formData, setFormData] = useState({
    employeeCode: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    designation: '',
    salary: '',
    joiningDate: '',
    departmentId: '',
    username: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (employee && employee.id) {
      setFormData({
        employeeCode: employee.employeeCode || '',
        firstName: employee.firstName || '',
        lastName: employee.lastName || '',
        email: employee.email || '',
        phone: employee.phone || '',
        designation: employee.designation || '',
        salary: employee.salary || '',
        joiningDate: employee.joiningDate || '',
        departmentId: employee.departmentId || (departments[0] ? departments[0].id : ''),
        username: '',
        password: ''
      });
    } else {
      setFormData({
        employeeCode: 'EMP' + Math.floor(100 + Math.random() * 900),
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        designation: '',
        salary: '',
        joiningDate: new Date().toISOString().split('T')[0],
        departmentId: departments[0] ? departments[0].id : '',
        username: '',
        password: ''
      });
    }
    setErrors({});
  }, [employee, departments, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});

    try {
      if (isEdit) {
        await API.put(`/employees/${employee.id}`, {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          designation: formData.designation,
          salary: parseFloat(formData.salary),
          joiningDate: formData.joiningDate,
          departmentId: parseInt(formData.departmentId)
        });
      } else {
        await API.post('/employees', {
          employeeCode: formData.employeeCode,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          designation: formData.designation,
          salary: parseFloat(formData.salary),
          joiningDate: formData.joiningDate,
          departmentId: parseInt(formData.departmentId),
          username: formData.username || null,
          password: formData.password || null
        });
      }
      onSaveSuccess(isEdit ? 'Employee updated successfully' : 'Employee created successfully');
      onClose();
    } catch (err) {
      if (err.response && err.response.data) {
        const errorData = err.response.data;
        if (errorData.validationErrors) {
          setErrors(errorData.validationErrors);
        } else {
          setErrors({ general: errorData.message || 'Operation failed' });
        }
      } else {
        setErrors({ general: 'Server error occurred' });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {isEdit ? <Save size={20} color="#818cf8" /> : <UserPlus size={20} color="#818cf8" />}
            {isEdit ? 'Edit Employee Profile' : 'Add New Employee'}
          </h3>
          <button onClick={onClose} style={{ background: 'none', color: '#94a3b8' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {errors.general && (
              <div style={{ padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', borderRadius: '6px', color: '#fca5a5', marginBottom: '1rem', fontSize: '0.9rem' }}>
                {errors.general}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'block', marginBottom: '0.35rem' }}>Employee Code</label>
                <input
                  type="text"
                  name="employeeCode"
                  className="input-field"
                  value={formData.employeeCode}
                  onChange={handleChange}
                  disabled={isEdit}
                  required
                />
                {errors.employeeCode && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>{errors.employeeCode}</span>}
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'block', marginBottom: '0.35rem' }}>Department</label>
                <select
                  name="departmentId"
                  className="select-field"
                  value={formData.departmentId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
                {errors.departmentId && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>{errors.departmentId}</span>}
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'block', marginBottom: '0.35rem' }}>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  className="input-field"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                {errors.firstName && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>{errors.firstName}</span>}
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'block', marginBottom: '0.35rem' }}>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  className="input-field"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
                {errors.lastName && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>{errors.lastName}</span>}
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'block', marginBottom: '0.35rem' }}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="input-field"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                {errors.email && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>{errors.email}</span>}
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'block', marginBottom: '0.35rem' }}>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  className="input-field"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 555-0199"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'block', marginBottom: '0.35rem' }}>Designation</label>
                <input
                  type="text"
                  name="designation"
                  className="input-field"
                  value={formData.designation}
                  onChange={handleChange}
                  required
                />
                {errors.designation && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>{errors.designation}</span>}
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'block', marginBottom: '0.35rem' }}>Annual Salary ($)</label>
                <input
                  type="number"
                  step="0.01"
                  name="salary"
                  className="input-field"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                />
                {errors.salary && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>{errors.salary}</span>}
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'block', marginBottom: '0.35rem' }}>Joining Date</label>
                <input
                  type="date"
                  name="joiningDate"
                  className="input-field"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  required
                />
                {errors.joiningDate && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>{errors.joiningDate}</span>}
              </div>
            </div>

            {!isEdit && (
              <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--bg-card-border)' }}>
                <h4 style={{ fontSize: '0.9rem', color: '#818cf8', marginBottom: '0.75rem' }}>Optional System User Login Account</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'block' }}>Username</label>
                    <input
                      type="text"
                      name="username"
                      className="input-field"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="e.g. john_doe"
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'block' }}>Initial Password</label>
                    <input
                      type="password"
                      name="password"
                      className="input-field"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Min 6 characters"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn btn-primary">
              {submitting ? 'Saving...' : isEdit ? 'Update Employee' : 'Create Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeModal;
