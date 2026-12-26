import { useState } from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { pictures } from '../data/pictures';
import { tests } from '../services/content';
import { getTestHistory, deleteTestResult } from '../services/historyService';
import Icon from '../components/common/Icon';
import PixelPicture from '../components/common/PixelPicture';

// Adı değişmiş ya da kaldırılmış testler zar resmiyle görünür
function pictureOf(title) {
  return tests.find((test) => test.title === title)?.icon ?? 'dice';
}

export default function HistoryPage() {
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
          const picture = pictureOf(item.topic);
          return (
            <li key={item.id} className="pixel-box history-card" style={{ '--color': pictures[picture].color }}>
              <PixelPicture name={picture} className="history-picture" />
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
