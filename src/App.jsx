import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TestPage from './pages/TestPage';
import GamePage from './pages/GamePage';
import HistoryPage from './pages/HistoryPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/test" element={<TestPage />} />
      <Route path="/oyun" element={<GamePage />} />
      <Route path="/gecmis" element={<HistoryPage />} />
    </Routes>
  );
}

export default App;