import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { pictures } from '../data/pictures';
import { faces } from '../data/faces';
import { kikirRows } from '../data/kikirPicture';
import { tests } from '../services/content';
import Icon from '../components/common/Icon';
import PixelPicture from '../components/common/PixelPicture';

const letterColors = Object.values(pictures).map((picture) => picture.color);

const features = [
  { to: '/test', picture: 'dice', title: 'Rastgele Test', text: 'Bas, bakalım şansına ne çıkacak' },
  { to: '/oyun', picture: 'game', title: 'Tahmin Oyunu', text: 'Anlat, buldursun, kaybedersen ceza var' },
];

export default function HomePage() {
  return (
    <div className="page">
      <header className="home-header">
        <a href="https://denden.vercel.app" className="home-brand">
          <img src="/logo-kucuk.png" alt="" width="56" height="56" />
          <span>DenDen</span>
        </a>
        <Link to="/gecmis" className="home-history">
          <Icon name="history" color={colors.cream} />
          Geçmiş Testler
        </Link>
      </header>

      <h1 className="home-title" aria-label="Renkli Testler">
        {['Renkli', 'Testler'].map((word, w) => (
          <span key={word} className="home-title-word" aria-hidden="true">
            {[...word].map((letter, i) => (
              <span key={i} style={{ color: letterColors[(w * 6 + i) % letterColors.length] }}>{letter}</span>
            ))}
          </span>
        ))}
      </h1>
      <p className="home-lead">Eğlenceli kişilik testleri ve tahmin oyunu</p>

      <div className="feature-grid">
        {features.map((item) => (
          <Link key={item.to} to={item.to} className="pixel-box feature-card" style={{ '--color': pictures[item.picture].color }}>
            <span>
              <span className="feature-title">{item.title}</span>
              <span className="feature-text">{item.text}</span>
            </span>
            <PixelPicture name={item.picture} className="feature-picture" />
          </Link>
        ))}
        {/* Açma kapama ayarı: vite.config.js içindeki SURAT_YAP_ACIK */}
        {import.meta.env.SURAT_YAP && (
          <Link to="/surat-yap" className="pixel-box feature-card" style={{ '--color': faces[0].color }}>
            <span>
              <span className="feature-title">Surat Yap <span className="trial-badge">Deneme</span></span>
              <span className="feature-text">Karakterini bul ya da bir ülkeye uç</span>
            </span>
            <PixelPicture rows={kikirRows} className="feature-picture" />
          </Link>
        )}
      </div>

      <h2 className="home-heading">Testler</h2>
      <div className="test-grid">
        {tests.map((test) => (
          <Link key={test.id} to={`/test/${test.id}`} className="pixel-box test-card" style={{ '--color': pictures[test.icon].color }}>
            <PixelPicture name={test.icon} className="test-picture" />
            <span className="test-title">{test.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
