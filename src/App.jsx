import { Routes, Route, Navigate } from 'react-router-dom';
import SplashPage from './pages/SplashPage';
import LoginPage from './pages/LoginPage';
import CreateRequestPage from './pages/CreateRequestPage';
import RequestsListPage from './pages/RequestsListPage';
import RequestsEmptyPage from './pages/RequestsEmptyPage';
import HistoryEmptyPage from './pages/HistoryEmptyPage';
import HistoryMinePage from './pages/HistoryMinePage';
import HistoryOthersPage from './pages/HistoryOthersPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/create" element={<CreateRequestPage />} />
      <Route path="/requests" element={<RequestsListPage />} />
      <Route path="/requests/empty" element={<RequestsEmptyPage />} />
      <Route path="/history" element={<HistoryEmptyPage />} />
      <Route path="/history/mine" element={<HistoryMinePage />} />
      <Route path="/history/others" element={<HistoryOthersPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
