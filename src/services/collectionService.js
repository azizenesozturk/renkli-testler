// Surat yaparak bulunan karakterlerin adları yalnızca bu cihazda (tarayıcıda) saklanır
import { characters } from '../data/characters';

const STORAGE_KEY = 'renkli-testler:koleksiyon';

export function getFoundCharacters() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return characters.map((item) => item.id).filter((id) => Array.isArray(saved) && saved.includes(id));
  } catch (err) {
    console.error('Koleksiyon okunamadı:', err);
    return [];
  }
}

// Kaydedemezse (gizli sekme, dolu depo) hata fırlatır
export function saveFoundCharacter(id) {
  const found = [...new Set([...getFoundCharacters(), id])];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(found));
}
