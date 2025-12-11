import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // إزالة أي خلفية من body
    document.body.style.backgroundColor = '#1D6B4F';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.overflow = 'hidden';
    
    const timer = setTimeout(() => {
      // إعادة تعيين body عند الانتقال
      document.body.style.backgroundColor = '';
      document.body.style.overflow = '';
      navigate('/login');
    }, 3000);

    return () => {
      clearTimeout(timer);
      document.body.style.backgroundColor = '';
      document.body.style.overflow = '';
    };
  }, [navigate]);

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#1D6B4F',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        paddingTop: 'env(safe-area-inset-top, 0px)',
        paddingBottom: 'calc(35vh + env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'env(safe-area-inset-left, 0px)',
        paddingRight: 'env(safe-area-inset-right, 0px)',
        zIndex: 99999,
        overflow: 'hidden',
        margin: 0
      }}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: '0 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '20px'
        }}
      >
        <img 
          src="/PHOTO-2025-12-11-18-38-46.jpg" 
          alt="Ameen Logo" 
          style={{
            maxWidth: '100%',
            width: '100%',
            height: 'auto',
            display: 'block'
          }}
          onError={(e) => {
            console.error('Error loading logo:', e);
          }}
        />
        <h1 
          style={{
            color: '#ffffff',
            fontSize: '24px',
            fontWeight: '600',
            textAlign: 'center',
            margin: 0,
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif'
          }}
        >
          أمينك الرقمي
        </h1>
      </div>
    </div>
  );
}

export default SplashPage;
