// Surat Yap'ın iki oyununun verisi ve sonuç seçimi.
import { faces } from '../data/faces';
import { characters } from '../data/characters';
import { characterPictures } from '../data/characterPictures';
import { countries } from '../data/countries';
import { countryPictures } from '../data/countryPictures';

const complete = (list, pictures) =>
  list.map((item) => ({ ...item, color: faces.find((face) => face.id === item.face).color, rows: pictures[item.id] }));

export const characterItems = complete(characters, characterPictures);
export const countryItems = complete(countries, countryPictures);

export const groupOf = (items, face) => items.filter((item) => item.face === face);

// Suratın grubundan henüz bulunmamış bir sonuç seçer. Hepsi bulunduysa gruptan herhangi biri çıkar.
// "found" bulunma sırasındadır, sonuncusu en son çıkan sonuçtur ve üst üste gelmez.
export function pickResult(items, face, found) {
  const group = groupOf(items, face);
  const fresh = group.filter((item) => !found.includes(item.id));
  const pool = fresh.length > 0 ? fresh : group.filter((item) => item.id !== found.at(-1));
  return pool[Math.floor(Math.random() * pool.length)];
}

// Yeni sonuç sona eklenir, yeniden çıkan sonuç sona taşınır
export const addFound = (found, id) => [...found.filter((other) => other !== id), id];
