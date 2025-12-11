import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const saveRequestToHistory = (requestData) => {
  const existingRequests = JSON.parse(localStorage.getItem('myRequests') || '[]');
  const newRequest = {
    id: Date.now(),
    ...requestData,
    date: new Date().toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
    status: 'قيد المراجعة'
  };
  existingRequests.unshift(newRequest);
  localStorage.setItem('myRequests', JSON.stringify(existingRequests));
};

function CreateRequestPage() {
  const navigate = useNavigate();
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [formData, setFormData] = useState({
    name: 'سعود',
    nationalId: '١٢٣٤٥٦٧٨٩٠',
    serviceType: 'تفويض مركبة',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    saveRequestToHistory({
      name: formData.name,
      nationalId: formData.nationalId,
      serviceType: formData.serviceType,
    });
    
    setShowSuccessPopup(true);
    
    setTimeout(() => {
      setShowSuccessPopup(false);
      navigate('/history/mine');
    }, 3000);
  };

  const handleChange = (e) => {
    let value = e.target.value;
    
    // للهوية الوطنية: السماح فقط بالأرقام والحد الأقصى 10 أرقام
    if (e.target.name === 'nationalId') {
      value = value.replace(/\D/g, ''); // إزالة أي شيء غير أرقام
      if (value.length > 10) {
        value = value.slice(0, 10); // الحد الأقصى 10 أرقام
      }
    }
    
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleClosePopup = () => {
    setShowSuccessPopup(false);
    navigate('/history/mine');
  };

  const serviceTypes = [
    'تفويض مركبة',
    'تجديد رخصة قيادة',
    'إصدار سجل الأسرة',
    'خدمة أخرى',
  ];

  return (
    <Layout title="طلب أمين" showBottomNav={true}>
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2.5">
              الاسم
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1D6B4F] focus:border-[#1D6B4F] outline-none text-base bg-white transition-all"
              required
            />
          </div>

          <div>
            <label htmlFor="nationalId" className="block text-sm font-semibold text-gray-700 mb-2.5">
              رقم الهوية الوطنية
            </label>
            <input
              id="nationalId"
              name="nationalId"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={formData.nationalId}
              onChange={handleChange}
              className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1D6B4F] focus:border-[#1D6B4F] outline-none text-base bg-white transition-all"
              maxLength="10"
              required
            />
          </div>

          <div className="relative">
            <label htmlFor="serviceType" className="block text-sm font-semibold text-gray-700 mb-2.5">
              نوع الخدمة
            </label>
            <select
              id="serviceType"
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              className="w-full px-4 py-4 pr-12 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1D6B4F] focus:border-[#1D6B4F] outline-none bg-white appearance-none text-base transition-all"
              required
            >
              {serviceTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <div className="absolute left-4 top-[42px] pointer-events-none z-10">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#1D6B4F] to-[#155a41] text-white py-4 rounded-xl font-semibold hover:shadow-lg active:scale-[0.98] transition-all duration-200 text-base touch-manipulation"
            >
              إرسال الطلب
            </button>
          </div>
        </form>
      </div>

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
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                تم إرسال الطلب بنجاح
              </h3>
              <p className="text-gray-600 text-sm mb-8">
                سيتم مراجعة طلبك قريباً
              </p>
              <button
                onClick={handleClosePopup}
                className="w-full bg-gradient-to-r from-[#1D6B4F] to-[#155a41] text-white py-4 rounded-xl font-semibold hover:shadow-lg active:scale-[0.98] transition-all duration-200"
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

export default CreateRequestPage;
