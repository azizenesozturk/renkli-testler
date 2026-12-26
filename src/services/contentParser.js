// icerik/ klasöründeki dosyaları okur. Yazım hatasında dosya adını ve satırı söyler.

function fail(file, line, message) {
  throw new Error(`${file}, satır ${line}: ${message}`);
}

function readLines(text) {
  return text
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map((raw, i) => ({ text: raw.trim(), number: i + 1 }))
    .filter((line) => line.text);
}

// "Ad: açıklama" satırını ilk iki noktadan böler
function splitAtColon(text) {
  const at = text.indexOf(':');
  return at < 0 ? null : [text.slice(0, at).trim(), text.slice(at + 1).trim()];
}

export function parseTest(text, file) {
  const test = { title: '', icon: '', results: [], questions: [] };
  let section = '';

  for (const { text: line, number } of readLines(text)) {
    if (line.startsWith('### ')) {
      const heading = line.slice(4).trim();
      if (section === 'Sonuçlar') test.results.push({ name: heading, comment: '' });
      else if (section === 'Sorular') test.questions.push({ question: heading, options: [] });
      else fail(file, number, '"###" satırı "## Sonuçlar" ya da "## Sorular" altında olmalı.');
    } else if (line.startsWith('## ')) {
      section = line.slice(3).trim();
      if (section !== 'Sonuçlar' && section !== 'Sorular') {
        fail(file, number, 'Bölüm adı "Sonuçlar" ya da "Sorular" olmalı.');
      }
    } else if (line.startsWith('# ')) {
      test.title = line.slice(2).trim();
    } else if (!section && line.startsWith('simge:')) {
      test.icon = line.slice('simge:'.length).trim();
    } else if (section === 'Sonuçlar' && test.results.length > 0) {
      const result = test.results.at(-1);
      if (line.startsWith('simge:')) result.icon = line.slice('simge:'.length).trim();
      else result.comment = `${result.comment} ${line}`.trim();
    } else if (section === 'Sorular' && test.questions.length > 0 && line.startsWith('- ')) {
      const parts = splitAtColon(line.slice(2));
      if (!parts || !parts[1]) fail(file, number, 'Şık "- Sonuç adı: şık yazısı" biçiminde olmalı.');
      const [result, optionText] = parts;
      if (!test.results.some((r) => r.name === result)) {
        fail(file, number, `"${result}" adında bir sonuç yok.`);
      }
      test.questions.at(-1).options.push({ text: optionText, result });
    } else {
      fail(file, number, `Bu satır anlaşılamadı: "${line}"`);
    }
  }

  if (!test.title) fail(file, 1, 'İlk satır "# Test adı" olmalı.');
  return test;
}

export function parseWordList(text, file) {
  const list = { topic: '', words: [] };

  for (const { text: line, number } of readLines(text)) {
    if (line.startsWith('# ')) {
      list.topic = line.slice(2).trim();
      continue;
    }
    const parts = splitAtColon(line);
    if (!parts || !parts[0] || !parts[1]) {
      fail(file, number, 'Satır "Kelime: ipucu, ipucu, ipucu" biçiminde olmalı.');
    }
    list.words.push({
      word: parts[0],
      related: parts[1].split(',').map((item) => item.trim()).filter(Boolean),
    });
  }

  if (!list.topic) fail(file, 1, 'İlk satır "# Konu adı" olmalı.');
  return list;
}
