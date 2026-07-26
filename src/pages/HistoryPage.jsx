import { useState, useEffect } from 'react';
import { colors } from '../data/colors';
import { getTestHistory, deleteTestResult } from '../services/firebaseService';
import Icon from '../components/common/Icon';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    setLoading(true);
    try {
      const data = await getTestHistory();
      setHistory(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    await deleteTestResult(id);
    setHistory(history.filter((item) => item.id !== id));
  }

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ color: colors.cream, marginBottom: '20px' }}>Geçmiş Testler</h1>

      {loading && <p style={{ color: colors.lightBlue }}>Yükleniyor...</p>}

      {!loading && history.length === 0 && (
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
            onClick={() => handleDelete(item.id)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
            }}
          >
            <Icon name="delete" color={colors.red} />
          </button>
        </div>
      ))}
    </div>
  );
}