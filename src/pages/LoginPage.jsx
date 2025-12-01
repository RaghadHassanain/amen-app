import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

// دالة لإعادة تعيين بيانات "طلباتي" إلى الحالات الثلاث الأصلية
const initializeMyRequests = () => {
  const sampleRequests = [
    {
      id: Date.now() - 2,
      name: 'سعود',
      nationalId: '١٢٣٤٥٦٧٨٩٠',
      serviceType: 'تفويض مركبة',
      status: 'قيد المراجعة',
      date: new Date(Date.now() - 86400000 * 2).toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    },
    {
      id: Date.now() - 1,
      name: 'فهد',
      nationalId: '١٠٩٨٧٦٥٤٣٢١',
      serviceType: 'تجديد رخصة قيادة',
      status: 'منتهي',
      date: new Date(Date.now() - 86400000).toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    },
    {
      id: Date.now(),
      name: 'خالد',
      nationalId: '٩٨٧٦٥٤٣٢١٠',
      serviceType: 'إصدار سجل الأسرة',
      status: 'مقبول',
      date: new Date().toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }
  ];
  localStorage.setItem('myRequests', JSON.stringify(sampleRequests));
};

function LoginPage() {
  const navigate = useNavigate();
  const [nationalId, setNationalId] = useState('');
  const [password, setPassword] = useState('');
  const [nationalIdError, setNationalIdError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // التحقق من الهوية الوطنية (10 أرقام)
    if (nationalId.length !== 10 || !/^\d+$/.test(nationalId)) {
      setNationalIdError('أدخل 10 أرقام للهوية الوطنية');
      return;
    }
    
    setNationalIdError('');
    
    // إعادة تعيين بيانات "طلباتي" عند تسجيل الدخول
    initializeMyRequests();
    
    navigate('/requests');
  };

  const handleNationalIdChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    setNationalId(value);
    
    if (nationalIdError) {
      setNationalIdError('');
    }
  };

  const handleNationalIdBlur = () => {
    if (nationalId && (nationalId.length !== 10 || !/^\d+$/.test(nationalId))) {
      setNationalIdError('أدخل 10 أرقام للهوية الوطنية');
    } else {
      setNationalIdError('');
    }
  };

  return (
    <Layout title="تسجيل الدخول" showBottomNav={false}>
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-full max-w-md">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="nationalId" className="block text-sm font-semibold text-gray-700 mb-2.5">
                الهوية الوطنية
              </label>
              <input
                id="nationalId"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={nationalId}
                onChange={handleNationalIdChange}
                onBlur={handleNationalIdBlur}
                className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#1D6B4F] focus:border-[#1D6B4F] outline-none text-base touch-manipulation bg-white transition-all ${
                  nationalIdError ? 'border-red-500 focus:ring-red-200' : 'border-gray-300'
                }`}
                placeholder="أدخل الهوية الوطنية"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
                maxLength="10"
                required
              />
              {nationalIdError && (
                <p className="mt-2 text-sm text-red-600 font-medium">{nationalIdError}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2.5">
                كلمة المرور
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1D6B4F] focus:border-[#1D6B4F] outline-none text-base touch-manipulation bg-white transition-all"
                placeholder="أدخل كلمة المرور"
                autoComplete="current-password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#1D6B4F] to-[#155a41] text-white py-4 rounded-xl font-semibold hover:shadow-lg active:scale-[0.98] transition-all duration-200 mt-8 text-base touch-manipulation"
            >
              تسجيل الدخول
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="#" className="text-sm text-[#1D6B4F] hover:text-[#155a41] font-medium hover:underline active:opacity-70 inline-block py-2 transition-colors">
              نسيت كلمة المرور؟
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default LoginPage;
