import { Link, useNavigate } from 'react-router-dom';
import { colors } from '../data/colors';
import Icon from '../components/common/Icon';

const popularTests = [
  { icon: 'heart', title: 'Ruh Eşin Hangi Dönemden?' },
  { icon: 'world', title: 'Hangi Ülkeye Ait Olmalısın?' },
  { icon: 'pizza', title: 'Yiyecek Tercihine Göre IQ Seviyen' },
  { icon: 'darkSide', title: 'İçindeki Karanlık Yön Hangisi?' },
  { icon: 'tv', title: 'İzlediğin Filmlere Göre Ruhsal Yaşın' },
  { icon: 'tv', title: 'Hangi Dizi Karakterisin?' },
];

export default function HomePage() {
  const navigate = useNavigate();

  function handleTestClick(title) {
    navigate('/test', { state: { topic: title } });
  }

  return (
    <div className="container">
      {/* Üst bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src="/logo.png" alt="Renkli Testler Logo" style={{ height: '68px', width: '68px', objectFit: 'contain' }} />
          <span style={{ color: '#7BA7AF', fontWeight: 800, fontSize: '32px', letterSpacing: '-0.5px' }}>
            DenDen
          </span>
        </div>
        <Link to="/gecmis" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <Icon name="history" color={colors.cream} />
          <span style={{ color: colors.cream, fontSize: '14px' }}>Geçmiş Testler</span>
        </Link>
      </div>

      {/* Başlık */}
      <h1 className="title" style={{ marginBottom: '6px' }}>
        Renkli Testler
      </h1>
      <p className="subtitle" style={{ marginBottom: '28px' }}>
        Eğlenceli kişilik testleri ve tahmin oyunu
      </p>

      {/* Ana aksiyon kartları */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
        <Link to="/test" style={{ textDecoration: 'none' }}>
          <div
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderLeftColor: '#B70095',
            }}
          >
            <div>
              <p style={{ color: colors.cream, fontWeight: 700, fontSize: '18px' }}>
                Test Oluştur
              </p>
              <p style={{ color: colors.cream, opacity: 0.85, fontSize: '14px', marginTop: '2px' }}>
                Konunu yaz, kişilik testin hazır olsun
              </p>
            </div>
            <Icon name="testIcon" color="#FCA019" size={28} />
          </div>
        </Link>

        <Link to="/oyun" style={{ textDecoration: 'none' }}>
          <div
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderLeftColor: '#B70095',
            }}
          >
            <div>
              <p style={{ color: colors.cream, fontWeight: 700, fontSize: '18px' }}>
                Tahmin Oyunu
              </p>
              <p style={{ color: colors.cream, opacity: 0.85, fontSize: '14px', marginTop: '2px' }}>
                Anlat, buldursun, kaybedersen ceza var
              </p>
            </div>
            <Icon name="gameIcon" color="#FCA019" size={28} />
          </div>
        </Link>
      </div>

      {/* Popüler testler */}
      <h2 style={{ color: colors.cream, fontSize: '18px', fontWeight: 700, marginBottom: '14px' }}>
        Popüler Testler
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {popularTests.map((test, i) => (
          <div
            key={i}
            className="card"
            onClick={() => handleTestClick(test.title)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '14px 16px',
              cursor: 'pointer',
            }}
          >
            <Icon name={test.icon} color="#FB1378" size={22} />
            <span style={{ color: colors.lightBlue, fontSize: '15px' }}>{test.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}