import { useState } from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { resultPicture } from '../services/content';
import { useResultPictures } from '../services/useResultPictures';
import { getTestHistory, deleteTestResult } from '../services/historyService';
import Icon from '../components/common/Icon';
import PixelPicture from '../components/common/PixelPicture';

// Resimler inene kadar yeri boş dursun, önce başka resim görünüp değişmesin
const emptyRows = Array(32).fill('');

export default function HistoryPage() {
  const resultPictures = useResultPictures();
  const [history, setHistory] = useState(getTestHistory);

  return (
    <div className="page">
      <Link to="/" aria-label="Ana sayfaya dön" className="back-link">
        <Icon name="back" color={colors.cream} size={28} />
      </Link>
      <h1 className="screen-title">Geçmiş Testler</h1>

      {history.length === 0 && (
        <p className="screen-lead">Henüz çözülmüş bir test yok. Hadi bir tane çöz!</p>
      )}

      <ul className="history-list">
        {history.map((item) => {
          const picture = resultPicture(item.topic, item.winnerLabel, resultPictures);
          return (
            <li key={item.id} className="pixel-box history-card" style={{ '--color': picture.color }}>
              <PixelPicture rows={resultPictures ? picture.rows : emptyRows} className="history-picture" />
              <div>
                <h2 className="history-test">{item.topic}</h2>
                <p>Sonuç: <strong>{item.winnerLabel}</strong> (%{item.percentage})</p>
              </div>
              <button
                onClick={() => setHistory(deleteTestResult(item.id))}
                aria-label={`${item.topic} sonucunu sil`}
                className="delete-button"
              >
                <Icon name="delete" />
                Sil
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
