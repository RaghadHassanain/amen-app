import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Layout from '../components/Layout';

function HistoryOthersPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('others');
  const [ameenRequests, setAmeenRequests] = useState([]);

  // دالة لتحميل الطلبات
  const loadRequests = useCallback(() => {
    try {
      const savedRequests = JSON.parse(localStorage.getItem('ameenRequests') || '[]');
      console.log('Loading ameenRequests:', savedRequests);
      setAmeenRequests(savedRequests || []);
    } catch (error) {
      console.error('Error loading requests:', error);
      setAmeenRequests([]);
    }
  }, []);

  // تحميل الطلبات من localStorage عند تحميل الصفحة أو عند فتحها
  useEffect(() => {
    // تحميل فوري
    loadRequests();
    
    // Custom event للاستماع من نفس النافذة
    const handleCustomStorage = () => {
      loadRequests();
    };
    
    window.addEventListener('ameenRequestsUpdated', handleCustomStorage);
    
    return () => {
      window.removeEventListener('ameenRequestsUpdated', handleCustomStorage);
    };
  }, [loadRequests, location.pathname]);
  
  // تحديث عند فتح الصفحة (عندما تصبح مرئية)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        loadRequests();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [loadRequests]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'مقبول':
        return 'bg-green-100 text-green-800';
      case 'مرفوض':
        return 'bg-red-100 text-red-800';
      case 'قيد المراجعة':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout title="سجل أمين" showBottomNav={true}>
      <div className="mb-5">
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => {
              setActiveTab('others');
              loadRequests(); // تحديث عند النقر على التبويب
            }}
            className={`flex-1 py-3 rounded-md text-sm font-medium transition-colors touch-manipulation ${
              activeTab === 'others'
                ? 'bg-[#1D6B4F] text-white'
                : 'text-gray-600 active:bg-gray-200'
            }`}
          >
            طلبات أمين
          </button>
          <button
            onClick={() => navigate('/history/mine')}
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
        <h3 className="text-lg font-semibold text-gray-800 mb-4">طلبات أمين</h3>
        
        {ameenRequests.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">لا توجد طلبات حتى الآن</p>
          </div>
        ) : (
          ameenRequests.map((request) => (
            <div
              key={request.id}
              className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="mb-2">
                    <span className="text-sm font-medium text-gray-600">المؤمن:</span>
                    <span className="text-sm text-gray-800 mr-2">{request.insured}</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-sm font-medium text-gray-600">رقم الهوية:</span>
                    <span className="text-sm text-gray-800 mr-2">{request.nationalId}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">نوع الخدمة:</span>
                    <ul className="list-disc list-inside mr-4 mt-1">
                      {Array.isArray(request.services) ? (
                        request.services.map((service, index) => (
                          <li key={index} className="text-sm text-gray-800">{service}</li>
                        ))
                      ) : (
                        <li className="text-sm text-gray-800">{request.serviceType || 'غير محدد'}</li>
                      )}
                    </ul>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(
                    request.status
                  )}`}
                >
                  {request.status}
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-2">{request.date}</div>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}

export default HistoryOthersPage;
