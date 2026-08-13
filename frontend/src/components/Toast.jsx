import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      backgroundColor: isSuccess ? 'rgba(16, 185, 129, 0.95)' : 'rgba(239, 68, 68, 0.95)',
      color: 'white',
      padding: '1rem 1.25rem',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      zIndex: 2000,
      fontWeight: 500,
      animation: 'fadeIn 0.3s ease-out'
    }}>
      {isSuccess ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
      <span>{message}</span>
      <button onClick={onClose} style={{ background: 'none', color: 'white', display: 'flex', marginLeft: '0.5rem' }}>
        <X size={16} />
      </button>
    </div>
  );
};

export default Toast;
