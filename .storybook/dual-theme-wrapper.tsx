import React from 'react';

export const DualThemeWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
        padding: '2rem',
      }}
    >
        <div className="light">
          <div style={{ flex: 1 }}>
            <h3 style={{ marginBottom: '1rem' }}>Light Theme</h3>
            {children}
          </div>
        </div>
        <div className="dark">
          <div style={{ flex: 1 }}>
            <h3 style={{ marginBottom: '1rem' }}>Dark Theme</h3>
            {children}
          </div>
        </div>
    </div>
  );
};
