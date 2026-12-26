// Surat yaparak bulunan karakterler ve ülkeler yalnızca bu cihazda (tarayıcıda) saklanır.
// Kaydedilen tek şey bulunanların kısa adıdır. İki oyunun koleksiyonu ayrı durur.
import { characters } from '../data/characters';

const STORAGE_KEYS = {
  karakter: 'renkli-testler:koleksiyon',
  ulke: 'renkli-testler:ulke-koleksiyonu',
};

export function getFound(game) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS[game]));
    return characters.map((item) => item.id).filter((id) => Array.isArray(saved) && saved.includes(id));
  } catch (err) {
    console.error('Koleksiyon okunamadı:', err);
    return [];
  }
}

// Kaydedemezse (gizli sekme, dolu depo) hata fırlatır
export function saveFound(game, id) {
  const found = [...new Set([...getFound(game), id])];
  localStorage.setItem(STORAGE_KEYS[game], JSON.stringify(found));
}
