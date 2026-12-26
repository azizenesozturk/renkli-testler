import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { tests } from '../services/content';
import Icon from '../components/common/Icon';


export default function HomePage() {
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
        <Link to="/test" style={{ display: 'block', borderRadius: '12px', textDecoration: 'none' }}>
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
                Rastgele Test
              </p>
              <p style={{ color: colors.cream, opacity: 0.85, fontSize: '14px', marginTop: '2px' }}>
                Bas, bakalım şansına ne çıkacak
              </p>
            </div>
            <Icon name="dice" color="#FCA019" size={28} />
          </div>
        </Link>

        <Link to="/oyun" style={{ display: 'block', borderRadius: '12px', textDecoration: 'none' }}>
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

      {/* Testler */}
      <h2 style={{ color: colors.cream, fontSize: '18px', fontWeight: 700, marginBottom: '14px' }}>
        Testler
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {tests.map((test) => (
          <Link
            key={test.id}
            to={`/test/${test.id}`}
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '14px 16px',
              textDecoration: 'none',
            }}
          >
            <Icon name={test.icon} color="#FB1378" size={22} />
            <span style={{ color: colors.lightBlue, fontSize: '15px' }}>{test.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}