import { useState } from 'react';
import Layout from '../components/Layout';

// دالة لحفظ الطلب في طلبات أمين
const saveRequestToAmeenHistory = (requestData, status) => {
  const existingRequests = JSON.parse(localStorage.getItem('ameenRequests') || '[]');
  const newRequest = {
    id: Date.now(),
    ...requestData,
    status: status,
    date: new Date().toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
  };
  existingRequests.unshift(newRequest);
  localStorage.setItem('ameenRequests', JSON.stringify(existingRequests));
  
  window.dispatchEvent(new Event('ameenRequestsUpdated'));
  
  console.log('Request saved to ameenRequests:', newRequest);
  console.log('All ameenRequests:', JSON.parse(localStorage.getItem('ameenRequests') || '[]'));
};

function RequestsListPage() {
  const [showRequests, setShowRequests] = useState(true);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const request = {
    insured: 'نوره الخالد',
    nationalId: '١٢٣٤٥٦٧٨٩٠',
    services: [
      'تفويض مركبة',
      'تجديد رخصة قيادة',
      'إصدار سجل الأسرة',
    ],
  };

  const handleAccept = () => {
    saveRequestToAmeenHistory({
      insured: request.insured,
      nationalId: request.nationalId,
      services: request.services,
    }, 'مقبول');
    
    setPopupMessage('تم قبول الطلب بنجاح');
    setShowSuccessPopup(true);
    setShowRequests(false);
    
    setTimeout(() => {
      setShowSuccessPopup(false);
    }, 3000);
  };

  const handleReject = () => {
    saveRequestToAmeenHistory({
      insured: request.insured,
      nationalId: request.nationalId,
      services: request.services,
    }, 'مرفوض');
    
    setPopupMessage('تم رفض الطلب');
    setShowSuccessPopup(true);
    setShowRequests(false);
    
    setTimeout(() => {
      setShowSuccessPopup(false);
    }, 3000);
  };

  const handleClosePopup = () => {
    setShowSuccessPopup(false);
  };

  return (
    <Layout title="الطلبات" showBottomNav={true}>
      {!showRequests ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="relative w-20 h-20 mb-6">
            <div className="absolute inset-0 border-4 border-[#1D6B4F] border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-700 text-lg font-medium">التطبيق جاهز لإستقبال الطلبات</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-gray-800">لديك طلب أمين جديد</h2>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                جديد
              </span>
            </div>
            
            <div className="space-y-4 mb-6 border-t border-gray-100 pt-5">
              <div className="flex items-start">
                <span className="text-sm font-semibold text-gray-600 min-w-[100px]">المؤمن:</span>
                <span className="text-sm text-gray-800 font-medium">{request.insured}</span>
              </div>
              
              <div className="flex items-start">
                <span className="text-sm font-semibold text-gray-600 min-w-[100px]">رقم الهوية:</span>
                <span className="text-sm text-gray-800 font-medium">{request.nationalId}</span>
              </div>
              
              <div className="flex items-start">
                <span className="text-sm font-semibold text-gray-600 min-w-[100px]">نوع الخدمة:</span>
                <ul className="list-disc list-inside space-y-1.5 flex-1">
                  {request.services.map((service, index) => (
                    <li key={index} className="text-sm text-gray-800">{service}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <button
                onClick={handleReject}
                className="flex-1 bg-white border-2 border-red-500 text-red-500 py-4 rounded-xl font-semibold hover:bg-red-500 hover:text-white active:scale-[0.98] transition-all duration-200 text-base touch-manipulation min-h-[48px]"
              >
                رفض
              </button>
              <button
                onClick={handleAccept}
                className="flex-1 bg-gradient-to-r from-[#1D6B4F] to-[#155a41] text-white py-4 rounded-xl font-semibold hover:shadow-lg active:scale-[0.98] transition-all duration-200 text-base touch-manipulation min-h-[48px]"
              >
                قبول
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Pop-up */}
      {showSuccessPopup && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm"
          style={{
            paddingLeft: 'env(safe-area-inset-left, 0px)',
            paddingRight: 'env(safe-area-inset-right, 0px)',
          }}
          onClick={handleClosePopup}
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
                {popupMessage.includes('قبول') ? (
                  <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                    <svg 
                      className="w-12 h-12 text-green-500" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={3} 
                        d="M5 13l4 4L19 7" 
                      />
                    </svg>
                  </div>
                ) : (
                  <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                    <svg 
                      className="w-12 h-12 text-red-500" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={3} 
                        d="M6 18L18 6M6 6l12 12" 
                      />
                    </svg>
                  </div>
                )}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {popupMessage}
              </h3>
              <p className="text-gray-600 text-sm mb-8">
                تم حفظ الطلب في السجل
              </p>
              <button
                onClick={handleClosePopup}
                className={`w-full text-white py-4 rounded-xl font-semibold transition-all duration-200 active:scale-[0.98] ${
                  popupMessage.includes('قبول') 
                    ? 'bg-gradient-to-r from-[#1D6B4F] to-[#155a41] hover:shadow-lg' 
                    : 'bg-red-500 hover:bg-red-600'
                }`}
              >
                موافق
              </button>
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

export default RequestsListPage;
