import Layout from '../components/Layout';

function RequestsEmptyPage() {
  return (
    <Layout title="الطلبات" showBottomNav={true}>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="relative w-16 h-16 mb-6">
          <div className="absolute inset-0 border-4 border-[#1D6B4F] border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-700 text-base leading-relaxed">التطبيق جاهز لإستقبال الطلبات</p>
      </div>
    </Layout>
  );
}

export default RequestsEmptyPage;
