import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TestPage, { RandomTestRedirect } from './pages/TestPage';
import GamePage from './pages/GamePage';
import HistoryPage from './pages/HistoryPage';
import FacePage from './pages/FacePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/test" element={<RandomTestRedirect />} />
      <Route path="/test/:id" element={<TestPage />} />
      <Route path="/oyun" element={<GamePage />} />
      <Route path="/gecmis" element={<HistoryPage />} />
      <Route path="/surat-yap" element={<FacePage />} />
    </Routes>
  );
}

export default App;
