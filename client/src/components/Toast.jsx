import { Toaster } from 'react-hot-toast';

export default function Toast() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: 'rgba(15, 15, 26, 0.95)',
          color: '#e2e8f0',
          border: '1px solid rgba(0, 212, 255, 0.2)',
          borderRadius: '12px',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 0 30px rgba(0, 212, 255, 0.1)',
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.875rem',
        },
        success: {
          iconTheme: {
            primary: '#06ffd0',
            secondary: '#0a0a0f',
          },
        },
        error: {
          iconTheme: {
            primary: '#f87171',
            secondary: '#0a0a0f',
          },
        },
      }}
    />
  );
}
