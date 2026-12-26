import { pictures } from '../data/pictures';
import { parseTest, parseWordList } from './contentParser';

const testFiles = import.meta.glob('/icerik/testler/*.md', { query: '?raw', import: 'default', eager: true });
const wordFiles = import.meta.glob('/icerik/kelimeler/*.txt', { query: '?raw', import: 'default', eager: true });

function readAll(files, parse) {
  return Object.keys(files)
    .sort()
    .map((path) => {
      const file = path.split('/').at(-1);
      // "01-ruh-esin.md" -> "ruh-esin" (baştaki sayı yalnızca sırayı belirler)
      const id = file.replace(/^\d+-/, '').replace(/\.\w+$/, '');
      return { id, ...parse(files[path], file) };
    });
}

export const tests = readAll(testFiles, parseTest);
export const wordLists = readAll(wordFiles, parseWordList);

// Sonucun kendi resmi varsa onu, yoksa testin resmini verir. Adı değişmiş ya da kaldırılmış testler zar resmiyle görünür.
// "pictures32" useResultPictures'tan gelir, henüz inmediyse testin resmi çıkar.
export function resultPicture(title, resultName, pictures32) {
  const test = tests.find((item) => item.title === title);
  const picture = pictures[test?.icon ?? 'dice'];
  const icon = test?.results.find((item) => item.name === resultName)?.icon;
  return { color: picture.color, rows: pictures32?.[icon] ?? picture.rows };
}

// "Rastgele Test" için; az önce çözülen test yeniden gelmesin diye dışarıda bırakılır
export function pickRandomTest(exceptId) {
  const candidates = tests.filter((test) => test.id !== exceptId);
  return candidates[Math.floor(Math.random() * candidates.length)];
}
