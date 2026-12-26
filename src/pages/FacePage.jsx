import { useState } from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { characters } from '../data/characters';
import Icon from '../components/common/Icon';
import PixelPicture from '../components/common/PixelPicture';

// Surat Yap'ın sonuç ekranı. Kamera henüz yok: karakter alttaki düğmelerle seçilir.
export default function FacePage() {
  const [character, setCharacter] = useState(characters[0]);

  function handleSelect(item) {
    setCharacter(item);
    window.scrollTo(0, 0);
  }

  return (
    <div className="page is-narrow" style={{ '--color': character.color }}>
      <Link to="/" aria-label="Ana sayfaya dön" className="back-link">
        <Icon name="back" color={colors.cream} size={28} />
      </Link>

      <section className="pixel-box panel" aria-live="polite">
        <p className="result-test">Surat Yap</p>
        <div className="result-stage is-large">
          <PixelPicture key={character.id} rows={character.rows} className="result-picture" />
        </div>
        <h1 className="result-name">{character.name}</h1>
        <p className="character-kind">{character.kind}</p>
        <p className="result-comment">{character.comment}</p>
      </section>

      {import.meta.env.OLCUM && <Link to="/surat-olcum" className="pixel-box pixel-button is-quiet is-wide">Surat ölçümü</Link>}

      <div className="character-buttons">
        {characters.map((item) => (
          <button
            key={item.id}
            onClick={() => handleSelect(item)}
            aria-pressed={item === character}
            className={`pixel-box pixel-button ${item === character ? '' : 'is-dark'}`}
          >
            <PixelPicture rows={item.rows} />
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
