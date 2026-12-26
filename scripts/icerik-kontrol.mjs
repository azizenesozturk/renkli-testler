// icerik/ klasörünü denetler: npm run kontrol
// Yazım hatası, eksik soru, sonucu ele veren şık ve dengesiz sonuç dağılımı arar.
import { readdirSync, readFileSync } from 'node:fs';
import { parseTest, parseWordList } from '../src/services/contentParser.js';
import { pictures } from '../src/data/pictures.js';
import { resultPictures } from '../src/data/resultPictures.js';
import { calculateResult, shuffleOptions } from '../src/services/scoring.js';

const ROUNDS = 20000;
const MIN_SHARE = 8; // Her sonuç denemelerin en az yüzde 8'inde çıkmalı
const MAX_SHARE = 28;

const root = new URL('../icerik/', import.meta.url);
const problems = [];
const warnings = [];

function readFolder(folder, extension, parse) {
  return readdirSync(new URL(folder, root))
    .filter((file) => file.endsWith(extension))
    .sort()
    .flatMap((file) => {
      try {
        return [{ file, ...parse(readFileSync(new URL(folder + file, root), 'utf8'), file) }];
      } catch (err) {
        problems.push(err.message);
        return [];
      }
    });
}

const normalize = (text) => ` ${text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;

function checkTest(test) {
  const add = (message) => problems.push(`${test.file}: ${message}`);
  const names = test.results.map((r) => r.name);

  if (test.questions.length !== 8) add(`8 soru olmalı, ${test.questions.length} tane var.`);
  if (names.length < 6) add(`En az 6 sonuç olmalı, ${names.length} tane var.`);
  if (new Set(names).size !== names.length) add('Aynı adda iki sonuç var.');
  if (!pictures[test.icon]) add(`"${test.icon}" adında bir simge yok.`);
  for (const r of test.results) if (r.icon && !resultPictures[r.icon]) add(`"${r.name}" sonucundaki "${r.icon}" adında bir simge yok.`);
  for (const r of test.results) if (!r.comment) add(`"${r.name}" sonucunun yorumu yok.`);

  for (const q of test.questions) {
    if (q.options.length !== 4) add(`"${q.question}" sorusunda 4 şık olmalı.`);
    if (new Set(q.options.map((o) => o.result)).size !== q.options.length) {
      add(`"${q.question}" sorusunda iki şık aynı sonuca gidiyor.`);
    }
    for (const option of q.options) {
      const text = normalize(option.text);
      for (const name of names) {
        if (text.includes(normalize(name).trimEnd())) add(`Şıkta sonuç adı geçiyor: "${option.text}"`);
        for (const word of normalize(name).trim().split(' ')) {
          if (word.length >= 4 && text.includes(` ${word.slice(0, 5)}`)) {
            warnings.push(`${test.file}: "${option.text}" şıkkı "${name}" adını çağrıştırıyor olabilir.`);
          }
        }
      }
    }
  }
}

// Rastgele cevaplarla dener. fixedIndex verilirse hep aynı sıradaki şıkka basar.
function simulate(test, fixedIndex) {
  const counts = Object.fromEntries(test.results.map((r) => [r.name, 0]));
  for (let i = 0; i < ROUNDS; i++) {
    const questions = shuffleOptions(test.questions);
    const answers = questions.map((q) => fixedIndex ?? Math.floor(Math.random() * q.options.length));
    counts[calculateResult(test.results, questions, answers).winner.name] += 1;
  }
  return Object.entries(counts).map(([name, count]) => ({ name, share: (count / ROUNDS) * 100 }));
}

const tests = readFolder('testler/', '.md', parseTest);
const lists = readFolder('kelimeler/', '.txt', parseWordList);

tests.forEach(checkTest);

if (problems.length === 0) {
  console.log(`Her test ${ROUNDS} kez rastgele, ${ROUNDS} kez hep C şıkkıyla çözüldü:`);
  for (const test of tests) {
    const random = simulate(test);
    const always = simulate(test, 2);
    const range = (list) => {
      const shares = list.map((r) => r.share);
      return `%${Math.min(...shares).toFixed(1)} - %${Math.max(...shares).toFixed(1)}`;
    };
    console.log(`  ${test.title}  rastgele ${range(random)}, hep C ${range(always)}`);
    for (const { name, share } of [...random, ...always]) {
      if (share < MIN_SHARE || share > MAX_SHARE) {
        problems.push(`${test.file}: "${name}" sonucu dengesiz, denemelerin %${share.toFixed(1)} kadarında çıkıyor.`);
      }
    }
  }
}

const seen = new Map();
for (const list of lists) {
  if (list.words.length < 40) problems.push(`${list.file}: en az 40 kelime olmalı, ${list.words.length} tane var.`);
  for (const { word, related } of list.words) {
    const key = normalize(word);
    if (seen.has(key)) problems.push(`${list.file}: "${word}" kelimesi ${seen.get(key)} dosyasında da var.`);
    seen.set(key, list.file);
    if (related.length < 3) problems.push(`${list.file}: "${word}" için en az 3 yardımcı kelime gerekli.`);
    for (const item of related) {
      if (normalize(item).includes(key.trimEnd())) problems.push(`${list.file}: "${word}" kelimesi kendi ipucunda geçiyor.`);
    }
  }
}

for (const warning of warnings) console.log('Uyarı:', warning);
for (const problem of problems) console.error('HATA:', problem);
console.log(`${tests.length} test, ${lists.length} konu, ${seen.size} kelime. ${problems.length} hata, ${warnings.length} uyarı.`);
if (problems.length > 0) process.exitCode = 1;
