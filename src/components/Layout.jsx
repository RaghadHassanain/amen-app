import BottomNav from './BottomNav';

function Layout({ title, children, showBottomNav = true }) {
  return (
    <div 
      className="min-h-screen bg-gray-50 flex flex-col w-full"
      style={{
        minHeight: '100vh',
        minHeight: '-webkit-fill-available',
        width: '100vw',
        maxWidth: '100vw',
        overflowX: 'hidden'
      }}
    >
      <header 
        className="bg-[#1D6B4F] text-white sticky top-0 z-40 w-full shadow-lg" 
        style={{
          paddingTop: 'max(16px, calc(12px + env(safe-area-inset-top, 0px)))',
          paddingBottom: '16px',
          paddingLeft: 'max(16px, calc(16px + env(safe-area-inset-left, 0px)))',
          paddingRight: 'max(16px, calc(16px + env(safe-area-inset-right, 0px)))',
          background: 'linear-gradient(135deg, #1D6B4F 0%, #155a41 100%)',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
        }}
      >
        <h1 className="text-lg font-semibold leading-tight">{title}</h1>
      </header>
      <main 
        className="flex-1 overflow-y-auto w-full bg-gray-50"
        style={{ 
          paddingTop: '24px',
          paddingBottom: showBottomNav ? 'calc(85px + env(safe-area-inset-bottom, 0px))' : 'max(24px, env(safe-area-inset-bottom, 24px))',
          paddingLeft: 'max(16px, calc(16px + env(safe-area-inset-left, 0px)))',
          paddingRight: 'max(16px, calc(16px + env(safe-area-inset-right, 0px)))',
          WebkitOverflowScrolling: 'touch',
          overscrollBehavior: 'contain',
          minHeight: 0
        }}
      >
        {children}
      </main>
      {showBottomNav && <BottomNav />}
    </div>
  );
}

export default Layout;
