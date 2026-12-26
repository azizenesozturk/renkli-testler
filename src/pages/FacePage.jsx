import { useState } from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { characters } from '../data/characters';
import { getFoundCharacters, saveFoundCharacter } from '../services/collectionService';
import { loadFaceReader, readPhoto } from '../services/faceReader';
import { findCharacterInPhoto } from '../services/faceRules';
import { withCountPossessive } from '../services/turkish';
import Icon from '../components/common/Icon';
import PixelPicture from '../components/common/PixelPicture';
import ShareButton from '../components/common/ShareButton';
import FaceCamera from '../components/Face/FaceCamera';

const problems = {
  none: 'Fotoğrafta yüz bulamadım. Yüzünün yakından ve karşıdan göründüğü bir fotoğraf seç.',
  many: 'Fotoğrafta birden fazla yüz var. Yalnız olduğun bir fotoğraf seç.',
  unreadable: 'Bu dosya açılamadı. Başka bir fotoğraf seç.',
  offline: 'İnternetin yetmedi, tekrar dene.',
  missing: 'Surat okuyucu sitede bulunamadı. Sayfayı yenileyip tekrar dene.',
  reader: 'Bu telefon surat okuyamadı. Karakterini aşağıdan kendin seç.',
};

function countText(count) {
  if (count === 0) return '12 karakterden henüz hiçbirini bulmadın';
  if (count === characters.length) return '12 karakterin hepsini buldun!';
  return `12 karakterden ${withCountPossessive(count)} buldun`;
}

export default function FacePage() {
  const [character, setCharacter] = useState(null);
  const [found, setFound] = useState(getFoundCharacters);
  const [isNew, setIsNew] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isReading, setIsReading] = useState(false);
  // Surat okuyucu inerken yüzde, inmiyorken null
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState('');
  // Karakterleri önceden göstermesin diye elle seçme yalnızca surat okunamayınca çıkar
  const [needsPicker, setNeedsPicker] = useState(import.meta.env.OLCUM);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  // Elle seçilen karakter koleksiyona girmez
  function handlePick(item) {
    setCharacter(item);
    setIsNew(false);
    setError('');
    window.scrollTo(0, 0);
  }

  function handleOpenCamera() {
    setError('');
    setCharacter(null);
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

  function handleFound(id) {
    setIsCameraOpen(false);
    setNeedsPicker(import.meta.env.OLCUM);
    setCharacter(characters.find((item) => item.id === id));
    setIsNew(!found.includes(id));
    setFound(characters.map((item) => item.id).filter((other) => other === id || found.includes(other)));
    window.scrollTo(0, 0);
    try {
      saveFoundCharacter(id);
    } catch (err) {
      console.error(err);
      setError('Karakter bu cihaza kaydedilemedi, sayfayı kapatınca koleksiyondan silinir.');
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
    setCharacter(null);
    const { problem, values } = await readPhoto(file, setProgress);
    setIsReading(false);
    if (problem) handleProblem({ problem });
    else handleFound(findCharacterInPhoto(values));
  }

  if (isCameraOpen) {
    return (
      <div className="page is-narrow" style={{ '--color': characters[0].color }}>
        <FaceCamera onFound={handleFound} onProblem={handleProblem} onCancel={() => setIsCameraOpen(false)} />
      </div>
    );
  }

  return (
    <div className="page is-narrow" style={{ '--color': character?.color ?? characters[0].color }}>
      <Link to="/" aria-label="Ana sayfaya dön" className="back-link">
        <Icon name="back" color={colors.cream} size={28} />
      </Link>

      {character ? (
        <>
          <section className="pixel-box panel" aria-live="polite">
            <p className="result-test">{isNew ? 'Yeni karakter buldun!' : 'Surat Yap'} <span className="trial-badge">Deneme</span></p>
            <div className="result-stage is-large">
              <PixelPicture key={character.id} rows={character.rows} className="result-picture" />
            </div>
            <h1 className="result-name">{character.name}</h1>
            <p className="character-kind">{character.kind}</p>
            <p className="result-comment">{character.comment}</p>
          </section>
          <ShareButton
            key={character.id}
            card={{ title: 'Surat Yap', name: character.name, comment: character.comment, rows: character.rows, color: character.color }}
          />
          <Link to="/test/hangi-ulkeye-ait-olmalisin" className="pixel-box pixel-button is-quiet is-wide">
            Peki hangi ülkeye aitsin?
          </Link>
        </>
      ) : (
        <>
          <h1 className="screen-title">Surat Yap <span className="trial-badge">Deneme</span></h1>
          <p className="screen-lead">Suratını yap, karakterin çıksın.</p>
        </>
      )}

      <div className="photo-box">
        {error && <p className="error-text" role="alert">{error}</p>}
        <button onClick={handleOpenCamera} disabled={isReading} className={`pixel-box pixel-button is-wide ${character ? 'is-dark' : ''}`}>
          {character ? 'Yeniden dene' : 'Kamerayı aç'}
        </button>
        <label className="pixel-box pixel-button is-wide is-dark">
          {isReading ? (progress === null ? 'Suratına bakıyorum…' : 'Fotoğrafın hazır, bekle…') : character ? 'Başka fotoğraf seç' : 'Fotoğraf seç'}
          <input type="file" accept="image/*" onClick={handleOpenPicker} onChange={handlePhoto} disabled={isReading} />
        </label>
        {progress === null
          ? <p>İlk seferde yaklaşık 7 MB iner.</p>
          : <p className="download-text">Surat okuyucu iniyor, %{progress}</p>}
        <p>Yüzün karşıdan görünsün. Fotoğrafın telefonundan çıkmaz.</p>
      </div>

      <h2 className="home-heading">Koleksiyon</h2>
      <p className="screen-lead">{countText(found.length)}</p>
      <ul className="collection">
        {characters.map((item) => {
          const isFound = found.includes(item.id);
          return (
            <li key={item.id} className={`pixel-box ${isFound ? '' : 'is-dark'}`} style={isFound ? { '--color': item.color } : undefined}>
              <PixelPicture rows={item.rows} className={isFound ? undefined : 'is-shadow'} />
              <strong>{isFound ? item.name : '???'}</strong>
              {!isFound && <span>{item.hint}</span>}
            </li>
          );
        })}
      </ul>

      {needsPicker && (
        <details className="picker" open={isPickerOpen} onToggle={(event) => setIsPickerOpen(event.currentTarget.open)}>
          <summary>Karakterini kendin seç</summary>
          <p>Buradan seçtiklerin koleksiyona girmez.</p>
          <div className="character-buttons">
            {characters.map((item) => (
              <button
                key={item.id}
                onClick={() => handlePick(item)}
                aria-pressed={item === character}
                className={`pixel-box pixel-button ${item === character ? '' : 'is-dark'}`}
              >
                <PixelPicture rows={item.rows} />
                {item.name}
              </button>
            ))}
          </div>
        </details>
      )}

      {import.meta.env.OLCUM && <Link to="/surat-olcum" className="pixel-box pixel-button is-quiet is-wide">Surat ölçümü</Link>}
    </div>
  );
}
