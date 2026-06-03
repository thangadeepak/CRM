import React from 'react';

const Loader = ({ fullScreen = false }) => {
  const containerStyle = fullScreen
    ? {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'var(--bg-primary)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
      }
    : {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '3rem',
        width: '100%',
      };

  return (
    <div style={containerStyle}>
      <div className="loader-spinner"></div>
      <style>{`
        .loader-spinner {
          width: 50px;
          height: 50px;
          border: 3px solid rgba(99, 102, 241, 0.1);
          border-radius: 50%;
          border-top-color: var(--accent-primary);
          border-right-color: var(--accent-secondary);
          animation: spin 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Loader;
