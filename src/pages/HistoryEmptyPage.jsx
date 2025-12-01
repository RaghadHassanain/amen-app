import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

function HistoryEmptyPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('others');
  const [ameenRequests, setAmeenRequests] = useState([]);
  const [myRequests, setMyRequests] = useState([]);

  // دالة لتحميل الطلبات
  const loadRequests = useCallback(() => {
    try {
      const ameenReqs = JSON.parse(localStorage.getItem('ameenRequests') || '[]');
      const myReqs = JSON.parse(localStorage.getItem('myRequests') || '[]');
      
      setAmeenRequests(ameenReqs || []);
      setMyRequests(myReqs || []);
      
      // إذا كان هناك طلبات في أمين، اعرضها مباشرة
      if (ameenReqs.length > 0) {
        setActiveTab('others');
      } else if (myReqs.length > 0) {
        setActiveTab('mine');
      }
    } catch (error) {
      console.error('Error loading requests:', error);
      setAmeenRequests([]);
      setMyRequests([]);
    }
  }, []);

  useEffect(() => {
    loadRequests();
    
    // Custom event للاستماع من نفس النافذة
    const handleCustomStorage = () => {
      loadRequests();
    };
    
    window.addEventListener('ameenRequestsUpdated', handleCustomStorage);
    
    return () => {
      window.removeEventListener('ameenRequestsUpdated', handleCustomStorage);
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

  const requestsToShow = activeTab === 'others' ? ameenRequests : myRequests;
  const hasAnyRequests = ameenRequests.length > 0 || myRequests.length > 0;

  return (
    <Layout title="سجل أمين" showBottomNav={true}>
      <div className="mb-5">
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => {
              setActiveTab('others');
              loadRequests();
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
            onClick={() => {
              setActiveTab('mine');
              navigate('/history/mine');
            }}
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
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {activeTab === 'others' ? 'طلبات أمين' : 'طلباتي'}
        </h3>
        
        {!hasAnyRequests || requestsToShow.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
            <p className="text-gray-700 text-base">لا يوجد لديك سجل أمين</p>
          </div>
        ) : (
          requestsToShow.map((request) => (
            <div
              key={request.id}
              className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  {activeTab === 'others' ? (
                    <>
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
                    </>
                  ) : (
                    <>
                      <h4 className="font-semibold text-gray-800 mb-1">{request.serviceType}</h4>
                      <p className="text-sm text-gray-600">الاسم: {request.name}</p>
                      <p className="text-sm text-gray-600">رقم الهوية: {request.nationalId}</p>
                    </>
                  )}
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

export default HistoryEmptyPage;
