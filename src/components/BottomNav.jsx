import { Link, useLocation } from 'react-router-dom';

function BottomNav() {
  const location = useLocation();

  // RTL order: create (rightmost), requests (middle), history (leftmost)
  const navItems = [
    { 
      path: '/create', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      ), 
      label: 'طلب جديد' 
    },
    { 
      path: '/requests', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ), 
      label: 'الطلبات' 
    },
    { 
      path: '/history', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ), 
      label: 'السجل',
      matchPaths: ['/history/mine', '/history/others']
    },
  ];

  return (
    <nav 
      className="border-t border-gray-200 bg-white fixed bottom-0 left-0 right-0 z-50 w-full" 
      style={{
        height: 'calc(70px + max(8px, env(safe-area-inset-bottom, 8px)))',
        paddingBottom: 'max(8px, env(safe-area-inset-bottom, 8px))',
        paddingLeft: 'env(safe-area-inset-left, 0px)',
        paddingRight: 'env(safe-area-inset-right, 0px)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.08)'
      }}
    >
      <div className="flex justify-around items-center h-full">
        {navItems.map((item) => {
          let isActive = location.pathname === item.path;
          if (item.matchPaths) {
            isActive = isActive || item.matchPaths.includes(location.pathname);
          } else {
            isActive = isActive || location.pathname.startsWith(item.path + '/');
          }
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center px-4 py-2 rounded-xl transition-all duration-200 relative touch-manipulation min-w-[70px] ${
                isActive
                  ? 'text-[#1D6B4F] transform scale-105'
                  : 'text-gray-500 active:text-gray-700 active:scale-95'
              }`}
            >
              <div className={`${isActive ? 'bg-green-50 p-2 rounded-xl' : ''} transition-all duration-200`}>
                {item.icon}
              </div>
              <span className={`text-xs font-medium mt-1.5 relative transition-all duration-200 ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#1D6B4F] rounded-full"></span>
                )}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
