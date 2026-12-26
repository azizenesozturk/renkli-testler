import { useState } from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { getTestHistory, deleteTestResult } from '../services/historyService';
import Icon from '../components/common/Icon';

export default function HistoryPage() {
  const [history, setHistory] = useState(getTestHistory);

  return (
    <div className="container">
      <Link to="/" aria-label="Ana sayfaya dön" style={{ display: 'inline-flex', marginBottom: '20px' }}>
        <Icon name="back" color={colors.cream} size={28} />
      </Link>
      <h1 style={{ color: colors.cream, marginBottom: '20px' }}>Geçmiş Testler</h1>

      {history.length === 0 && (
        <p style={{ color: colors.lightBlue }}>
          Henüz çözülmüş bir test yok. Hadi bir tane oluştur!
        </p>
      )}

      {history.map((item) => (
        <div
          key={item.id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: colors.lightBlue,
            borderRadius: '10px',
            padding: '16px',
            marginBottom: '12px',
          }}
        >
          <div>
            <p style={{ color: colors.background, fontWeight: 'bold', fontSize: '16px' }}>
              {item.topic}
            </p>
            <p style={{ color: colors.background, fontSize: '14px', marginTop: '4px' }}>
              Sonuç: {item.winnerLabel} (%{item.percentage})
            </p>
          </div>
          <button
            onClick={() => setHistory(deleteTestResult(item.id))}
            aria-label={`${item.topic} sonucunu sil`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: colors.red,
              fontSize: '14px',
              fontWeight: 600,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
            }}
          >
            <Icon name="delete" color={colors.red} />
            Sil
          </button>
        </div>
      ))}
    </div>
  );
}