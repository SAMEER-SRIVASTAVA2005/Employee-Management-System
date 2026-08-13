import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import EmployeeModal from '../components/EmployeeModal';
import Toast from '../components/Toast';

const Employees = () => {
  const { hasRole } = useAuth();

  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination & Filtering state
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [keyword, setKeyword] = useState('');
  const [selectedDept, setSelectedDept] = useState('');

  // Modal & Toast state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const canManage = hasRole(['ROLE_ADMIN', 'ROLE_HR']);
  const canDelete = hasRole('ROLE_ADMIN');

  const fetchDepartments = async () => {
    try {
      const res = await API.get('/departments');
      setDepartments(res.data);
    } catch (err) {
      console.error("Error loading departments:", err);
    }
  };

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const params = {
        page,
        size: pageSize,
        sortBy,
        sortDir,
        ...(keyword && { keyword }),
        ...(selectedDept && { departmentId: selectedDept })
      };

      const res = await API.get('/employees', { params });
      setEmployees(res.data.content);
      setTotalPages(res.data.totalPages);
      setTotalElements(res.data.totalElements);
    } catch (err) {
      console.error("Error loading employees:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [page, pageSize, sortBy, sortDir, selectedDept]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(0);
    fetchEmployees();
  };

  const handleOpenCreateModal = () => {
    setSelectedEmployee(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (emp) => {
    setSelectedEmployee(emp);
    setIsModalOpen(true);
  };

  const handleDeleteEmployee = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete employee "${name}"?`)) {
      try {
        await API.delete(`/employees/${id}`);
        setToast({ message: `Employee "${name}" deleted successfully`, type: 'success' });
        fetchEmployees();
      } catch (err) {
        setToast({
          message: err.response?.data?.message || 'Failed to delete employee',
          type: 'error'
        });
      }
    }
  };

  const handleSaveSuccess = (message) => {
    setToast({ message, type: 'success' });
    fetchEmployees();
  };

  return (
    <div>
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'success' })} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Employee Management</h2>
          <p style={{ color: '#94a3b8', marginTop: '0.25rem' }}>View, search, filter, and manage staff profiles</p>
        </div>

        {canManage && (
          <button onClick={handleOpenCreateModal} className="btn btn-primary">
            <Plus size={18} />
            <span>Add New Employee</span>
          </button>
        )}
      </div>

      <div className="content-card">
        {/* Search and Filters bar */}
        <div className="card-header-actions">
          <form onSubmit={handleSearchSubmit} className="search-filter-group">
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                type="text"
                className="input-field"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Search by code, name, designation..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-secondary">
              Search
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Filter size={18} color="#94a3b8" />
            <select
              className="select-field"
              style={{ width: '200px' }}
              value={selectedDept}
              onChange={(e) => { setSelectedDept(e.target.value); setPage(0); }}
            >
              <option value="">All Departments</option>
              {departments.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Employee Data Table */}
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Employee Name</th>
                <th>Designation</th>
                <th>Department</th>
                <th>Email / Contact</th>
                <th>Joining Date</th>
                <th>Salary ($)</th>
                {canManage && <th style={{ textAlign: 'center' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
                    Loading employee records...
                  </td>
                </tr>
              ) : employees.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
                    No employee records found matching your filter criteria.
                  </td>
                </tr>
              ) : (
                employees.map(emp => (
                  <tr key={emp.id}>
                    <td style={{ fontWeight: 700, color: '#818cf8' }}>{emp.employeeCode}</td>
                    <td style={{ fontWeight: 600 }}>{emp.fullName}</td>
                    <td>{emp.designation}</td>
                    <td>
                      <span className="badge badge-dept">{emp.departmentName}</span>
                    </td>
                    <td>
                      <div>{emp.email}</div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{emp.phone || 'N/A'}</div>
                    </td>
                    <td>{emp.joiningDate}</td>
                    <td style={{ fontWeight: 600, color: '#34d399' }}>
                      ${Number(emp.salary).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    {canManage && (
                      <td style={{ textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                          <button
                            onClick={() => handleOpenEditModal(emp)}
                            className="btn btn-secondary btn-sm"
                            title="Edit Employee"
                          >
                            <Edit2 size={15} />
                          </button>
                          {canDelete && (
                            <button
                              onClick={() => handleDeleteEmployee(emp.id, emp.fullName)}
                              className="btn btn-danger btn-sm"
                              title="Delete Employee"
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="pagination-container">
          <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Showing {employees.length} of {totalElements} total entries
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              disabled={page === 0}
              onClick={() => setPage(prev => prev - 1)}
              className="btn btn-secondary btn-sm"
            >
              <ChevronLeft size={16} /> Prev
            </button>
            <span style={{ fontSize: '0.85rem', padding: '0 0.5rem' }}>
              Page {page + 1} of {totalPages || 1}
            </span>
            <button
              disabled={page >= totalPages - 1}
              onClick={() => setPage(prev => prev + 1)}
              className="btn btn-secondary btn-sm"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <EmployeeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        employee={selectedEmployee}
        departments={departments}
        onSaveSuccess={handleSaveSuccess}
      />
    </div>
  );
};

export default Employees;
