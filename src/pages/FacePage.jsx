import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { colors } from '../data/colors';
import { faces } from '../data/faces';
import { pictures } from '../data/pictures';
import { getFound, saveFound } from '../services/collectionService';
import { loadFaceReader, readPhoto } from '../services/faceReader';
import { findCharacterInPhoto } from '../services/faceRules';
import { addFound, characterItems, countryItems, groupOf, pickResult } from '../services/faceGames';
import Icon from '../components/common/Icon';
import PixelPicture from '../components/common/PixelPicture';
import ShareButton from '../components/common/ShareButton';
import CollectionPicture from '../components/Face/CollectionPicture';
import FaceCamera from '../components/Face/FaceCamera';

const problems = {
  none: 'Fotoğrafta yüz bulamadım. Yüzünün yakından ve karşıdan göründüğü bir fotoğraf seç.',
  many: 'Fotoğrafta birden fazla yüz var. Yalnız olduğun bir fotoğraf seç.',
  unreadable: 'Bu dosya açılamadı. Başka bir fotoğraf seç.',
  offline: 'İnternetin yetmedi, tekrar dene.',
  missing: 'Surat okuyucu sitede bulunamadı. Sayfayı yenileyip tekrar dene.',
  reader: 'Bu telefon surat okuyamadı. Sonucunu aşağıdan kendin seç.',
};

// İki oyun da aynı surat okuyucuyu kullanır, yalnızca gösterdikleri değişir.
// Adresteki ?oyun= değeri hangisinin açılacağını söyler.
const games = {
  karakter: {
    items: characterItems,
    color: faces[0].color,
    title: 'Surat Yap',
    lead: 'Suratını yap, karakterin çıksın.',
    shareTitle: 'Surat Yap',
    newText: 'Yeni karakter buldun!',
    pickText: 'Karakterini kendin seç',
    countText: 'karakter buldun',
    allText: 'Bütün karakterleri buldun!',
    next: { to: '/test/hangi-ulkeye-ait-olmalisin', text: 'Peki hangi ülkeye aitsin?' },
  },
  ulke: {
    items: countryItems,
    color: pictures.world.color,
    title: 'Suratın seni nereye gönderiyor?',
    lead: 'Suratını yap, biletin kesilsin. Yalnızca ifadene bakılır, nereli olduğun tahmin edilmez.',
    shareTitle: 'Suratın seni nereye gönderiyor?',
    newText: 'Yeni ülke buldun!',
    pickText: 'Ülkeni kendin seç',
    countText: 'ülke buldun',
    allText: 'Bütün ülkeleri buldun!',
    next: { to: '/surat-yap?oyun=karakter', text: 'Karakterimi bul' },
  },
};

export default function FacePage() {
  const [params] = useSearchParams();
  const gameId = params.get('oyun');
  // key: oyun değişince önceki oyunun sonucu ekranda kalmasın
  return Object.hasOwn(games, gameId ?? '') ? <FaceGame key={gameId} gameId={gameId} /> : <GameChoice />;
}

function GameChoice() {
  return (
    <div className="page is-narrow">
      <Link to="/" aria-label="Ana sayfaya dön" className="back-link">
        <Icon name="back" color={colors.cream} size={28} />
      </Link>
      <h1 className="screen-title">Surat Yap <span className="trial-badge">Deneme</span></h1>
      <p className="screen-lead">Suratını yap, gerisini bize bırak. Hangisini istersin?</p>
      <div className="face-choices">
        <Link to="/surat-yap?oyun=karakter" className="pixel-box feature-card" style={{ '--color': games.karakter.color }}>
          <span>
            <span className="feature-title">Karakterimi bul</span>
            <span className="feature-text">Suratın hangi karakter?</span>
          </span>
          <PixelPicture rows={characterItems[0].rows} className="feature-picture" />
        </Link>
        <Link to="/surat-yap?oyun=ulke" className="pixel-box feature-card" style={{ '--color': games.ulke.color }}>
          <span>
            <span className="feature-title">Beni bir ülkeye gönder</span>
            <span className="feature-text">Suratın seni nereye gönderiyor?</span>
          </span>
          <PixelPicture name="world" className="feature-picture" />
        </Link>
      </div>
      {import.meta.env.OLCUM && <Link to="/surat-olcum" className="pixel-box pixel-button is-quiet is-wide">Surat ölçümü</Link>}
    </div>
  );
}

function FaceGame({ gameId }) {
  const game = games[gameId];
  // Çıkan sonuç: karakter ya da ülke
  const [result, setResult] = useState(null);
  const [found, setFound] = useState(() => getFound(gameId, game.items));
  const [isNew, setIsNew] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isReading, setIsReading] = useState(false);
  // Surat okuyucu inerken yüzde, inmiyorken null
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState('');
  // Sonuçları önceden göstermesin diye elle seçme yalnızca surat okunamayınca çıkar
  const [needsPicker, setNeedsPicker] = useState(import.meta.env.OLCUM);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  // Elle seçilen sonuç koleksiyona girmez
  function handlePick(item) {
    setResult(item);
    setIsNew(false);
    setError('');
    window.scrollTo(0, 0);
  }

  function handleOpenCamera() {
    setError('');
    setResult(null);
    setIsCameraOpen(true);
    window.scrollTo(0, 0);
  }

  // Kamera ve fotoğraf aynı yoldan sonuç verir
  function handleProblem({ problem, message }) {
    setIsCameraOpen(false);
    setError(message ?? problems[problem]);
    setNeedsPicker(true);
    if (problem === 'reader') setIsPickerOpen(true);
  }

  // Okuyucu suratı verir, sonuç o suratın grubundan seçilir
  function handleFound(face) {
    const item = pickResult(game.items, face, found);
    const nextFound = addFound(found, item.id);
    setIsCameraOpen(false);
    setNeedsPicker(import.meta.env.OLCUM);
    setResult(item);
    setIsNew(!found.includes(item.id));
    setFound(nextFound);
    window.scrollTo(0, 0);
    try {
      saveFound(gameId, nextFound);
    } catch (err) {
      console.error(err);
      setError('Sonucun bu cihaza kaydedilemedi, sayfayı kapatınca koleksiyondan silinir.');
    }
  }

  // Surat okuyucu ancak bu düğmeye basınca inmeye başlar; fotoğraf seçilirken zaman kazandırır
  async function handleOpenPicker() {
    try {
      await loadFaceReader('IMAGE', setProgress);
    } catch (err) {
      console.error('Surat okuyucu hazırlanamadı:', err);
      setError(problems[err.problem ?? 'reader']);
    }
  }

  async function handlePhoto(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;

    setIsReading(true);
    setError('');
    setResult(null);
    const { problem, values } = await readPhoto(file, setProgress);
    setIsReading(false);
    if (problem) handleProblem({ problem });
    else handleFound(findCharacterInPhoto(values));
  }

  if (isCameraOpen) {
    return (
      <div className="page is-narrow" style={{ '--color': game.color }}>
        <FaceCamera onFound={handleFound} onProblem={handleProblem} onCancel={() => setIsCameraOpen(false)} />
      </div>
    );
  }

  return (
    <div className="page is-narrow" style={{ '--color': result?.color ?? game.color }}>
      <Link to="/surat-yap" aria-label="Oyun seçimine dön" className="back-link">
        <Icon name="back" color={colors.cream} size={28} />
      </Link>

      {result ? (
        <>
          <section className="pixel-box panel" aria-live="polite">
            <p className="result-test">{isNew ? game.newText : 'Surat Yap'} <span className="trial-badge">Deneme</span></p>
            <div className="result-stage is-large">
              <PixelPicture key={result.id} rows={result.rows} className="result-picture" />
            </div>
            <h1 className="result-name">{result.name}</h1>
            <p className="character-kind">{result.kind}</p>
            <p className="result-comment">{result.comment}</p>
          </section>
          <ShareButton
            key={result.id}
            card={{ title: game.shareTitle, name: result.name, comment: result.comment, rows: result.rows, color: result.color }}
          />
          <Link to={game.next.to} className="pixel-box pixel-button is-quiet is-wide">{game.next.text}</Link>
        </>
      ) : (
        <>
          <h1 className="screen-title">{game.title} <span className="trial-badge">Deneme</span></h1>
          <p className="screen-lead">{game.lead}</p>
        </>
      )}

      <div className="photo-box">
        {error && <p className="error-text" role="alert">{error}</p>}
        <button onClick={handleOpenCamera} disabled={isReading} className={`pixel-box pixel-button is-wide ${result ? 'is-dark' : ''}`}>
          {result ? 'Yeniden dene' : 'Kamerayı aç'}
        </button>
        <label className="pixel-box pixel-button is-wide is-dark">
          {isReading ? (progress === null ? 'Suratına bakıyorum…' : 'Fotoğrafın hazır, bekle…') : result ? 'Başka fotoğraf seç' : 'Fotoğraf seç'}
          <input type="file" accept="image/*" onClick={handleOpenPicker} onChange={handlePhoto} disabled={isReading} />
        </label>
        {progress === null
          ? <p>İlk seferde yaklaşık 7 MB iner.</p>
          : <p className="download-text">Surat okuyucu iniyor, %{progress}</p>}
        <p>Yüzün karşıdan görünsün. Fotoğrafın telefonundan çıkmaz.</p>
      </div>

      <h2 className="home-heading">Koleksiyon</h2>
      <p className="collection-total">
        <strong>{found.length}/{game.items.length}</strong> {found.length === game.items.length ? game.allText : game.countText}
      </p>
      {faces.map((face) => (
        <CollectionGroup key={face.id} face={face} items={groupOf(game.items, face.id)} found={found} />
      ))}

      {needsPicker && (
        <details className="picker" open={isPickerOpen} onToggle={(event) => setIsPickerOpen(event.currentTarget.open)}>
          <summary>{game.pickText}</summary>
          <p>Buradan seçtiklerin koleksiyona girmez.</p>
          <div className="character-buttons">
            {game.items.map((item) => (
              <button
                key={item.id}
                onClick={() => handlePick(item)}
                aria-pressed={item === result}
                className={`pixel-box pixel-button ${item === result ? '' : 'is-dark'}`}
              >
                <PixelPicture rows={item.rows} />
                {item.name}
              </button>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}

function CollectionGroup({ face, items, found }) {
  const count = items.filter((item) => found.includes(item.id)).length;
  return (
    <section className="collection-group" style={{ '--color': face.color }}>
      <h3>{face.hint} <span>{count}/{items.length}</span></h3>
      <ul className="collection">
        {items.map((item) => {
          const isFound = found.includes(item.id);
          return (
            <li key={item.id} className={`pixel-box ${isFound ? '' : 'is-dark'}`}>
              <CollectionPicture rows={item.rows} isShadow={!isFound} />
              <strong>{isFound ? item.name : '???'}</strong>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
