import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Layout from '../components/Layout';

function HistoryMinePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('mine');
  const [myRequests, setMyRequests] = useState([]);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState(null);

  // دالة لتحميل الطلبات
  const loadRequests = () => {
    const savedRequests = JSON.parse(localStorage.getItem('myRequests') || '[]');
    setMyRequests(savedRequests);
  };

  // تحميل الطلبات من localStorage عند تحميل الصفحة أو عند فتحها
  useEffect(() => {
    loadRequests();
    
    // الاستماع لتحديثات localStorage من نوافذ أخرى
    const handleStorageChange = (e) => {
      if (e.key === 'myRequests') {
        loadRequests();
      }
    };
    
    // الاستماع لتحديثات من نفس النافذة
    const handleCustomUpdate = () => {
      loadRequests();
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('myRequestsUpdated', handleCustomUpdate);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('myRequestsUpdated', handleCustomUpdate);
    };
  }, [location.pathname]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'قيد المراجعة':
        return 'bg-yellow-100 text-yellow-800';
      case 'قيد التنفيذ':
        return 'bg-blue-100 text-blue-800';
      case 'مكتمل':
        return 'bg-green-100 text-green-800';
      case 'منتهي':
        return 'bg-gray-100 text-gray-800';
      case 'مقبول':
        return 'bg-green-100 text-green-800';
      case 'متوقف':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStopAmeen = (requestId) => {
    setSelectedRequestId(requestId);
    setShowConfirmPopup(true);
  };

  const handleConfirmStop = () => {
    if (selectedRequestId) {
      // تحديث حالة الطلب إلى "متوقف"
      const updatedRequests = myRequests.map(request => 
        request.id === selectedRequestId 
          ? { ...request, status: 'متوقف' }
          : request
      );
      
      // حفظ في localStorage
      localStorage.setItem('myRequests', JSON.stringify(updatedRequests));
      
      // تحديث الحالة مباشرة
      setMyRequests(updatedRequests);
      
      // إرسال event لتحديث الصفحات الأخرى
      window.dispatchEvent(new Event('myRequestsUpdated'));
    }
    
    setShowConfirmPopup(false);
    setSelectedRequestId(null);
  };

  const handleCancelStop = () => {
    setShowConfirmPopup(false);
    setSelectedRequestId(null);
  };

  return (
    <Layout title="سجل أمين" showBottomNav={true}>
      <div className="mb-5">
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => navigate('/history/others')}
            className={`flex-1 py-3 rounded-md text-sm font-medium transition-colors touch-manipulation ${
              activeTab === 'others'
                ? 'bg-[#1D6B4F] text-white'
                : 'text-gray-600 active:bg-gray-200'
            }`}
          >
            طلبات أمين
          </button>
          <button
            onClick={() => setActiveTab('mine')}
            className={`flex-1 py-3 rounded-md text-sm font-medium transition-colors touch-manipulation ${
              activeTab === 'mine'
                ? 'bg-[#1D6B4F] text-white'
                : 'text-gray-600 active:bg-gray-200'
            }`}
          >
            طلباتي
          </button>
        </div>
      </div>

      <div className="space-y-4 pb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">طلباتي</h3>
        
        {myRequests.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">لا توجد طلبات حتى الآن</p>
          </div>
        ) : (
          myRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white border border-gray-200 rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h4 className="font-bold text-lg text-gray-800 mb-2">{request.serviceType}</h4>
                  <div className="space-y-1.5">
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold text-gray-700">الاسم:</span> {request.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold text-gray-700">رقم الهوية:</span> {request.nationalId}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(
                    request.status
                  )}`}
                >
                  {request.status}
                </span>
              </div>
              <div className="text-xs text-gray-500 mb-4 font-medium">{request.date}</div>
              
              {/* زر إيقاف الأمين - يظهر فقط إذا كانت الحالة "مقبول" */}
              {request.status === 'مقبول' && (
                <button
                  onClick={() => handleStopAmeen(request.id)}
                  className="w-full bg-red-500 text-white py-3.5 rounded-xl font-semibold hover:bg-red-600 active:scale-[0.98] transition-all duration-200 text-sm touch-manipulation shadow-md hover:shadow-lg"
                >
                  إيقاف الأمين
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* Pop-up التأكيد */}
      {showConfirmPopup && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm"
          style={{
            paddingLeft: 'env(safe-area-inset-left, 0px)',
            paddingRight: 'env(safe-area-inset-right, 0px)',
          }}
          onClick={handleCancelStop}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl p-8 mx-4 max-w-sm w-full animate-scale-in"
            onClick={(e) => e.stopPropagation()}
            style={{
              animation: 'scaleIn 0.3s ease-out'
            }}
          >
            <div className="text-center">
              <div className="mb-5">
                <div className="w-20 h-20 mx-auto bg-orange-100 rounded-full flex items-center justify-center">
                  <svg 
                    className="w-12 h-12 text-orange-500" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                هل أنت متأكد من إيقاف الصلاحيات؟
              </h3>
              <p className="text-gray-600 text-sm mb-8">
                سيتم إيقاف صلاحيات الأمين لهذا الطلب
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleCancelStop}
                  className="flex-1 bg-gray-200 text-gray-800 py-4 rounded-xl font-semibold hover:bg-gray-300 active:scale-[0.98] transition-all duration-200"
                >
                  لا
                </button>
                <button
                  onClick={handleConfirmStop}
                  className="flex-1 bg-red-500 text-white py-4 rounded-xl font-semibold hover:bg-red-600 hover:shadow-lg active:scale-[0.98] transition-all duration-200"
                >
                  نعم
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </Layout>
  );
}

export default HistoryMinePage;
