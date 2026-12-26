import { lazy, Suspense, useLayoutEffect } from 'react';
import { Navigate, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TestPage, { RandomTestRedirect } from './pages/TestPage';
import GamePage from './pages/GamePage';
import HistoryPage from './pages/HistoryPage';

// Açma kapama ayarı: vite.config.js içindeki SURAT_YAP_ACIK
const FacePage = import.meta.env.SURAT_YAP ? lazy(() => import('./pages/FacePage')) : null;
const MeasurePage = import.meta.env.OLCUM ? lazy(() => import('./pages/MeasurePage')) : null;

function App() {
  const { pathname, search } = useLocation();
  const navigationType = useNavigationType();

  // Yeni sayfa en üstten açılsın; geri tuşunda (POP) eski yerini tarayıcı bulur
  useLayoutEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [pathname, search, navigationType]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/test" element={<RandomTestRedirect />} />
      <Route path="/test/:id" element={<TestPage />} />
      <Route path="/oyun" element={<GamePage />} />
      <Route path="/gecmis" element={<HistoryPage />} />
      <Route path="/surat-yap" element={FacePage ? <Suspense><FacePage /></Suspense> : <Navigate to="/" replace />} />
      {MeasurePage && <Route path="/surat-olcum" element={<Suspense><MeasurePage /></Suspense>} />}
    </Routes>
  );
}

export default App;
