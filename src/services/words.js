const MODES = ['sessiz', 'serbest', 'karma'];

export function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export function unusedWords(wordList, usedWords) {
  return wordList.words.filter((item) => !usedWords.includes(item.word));
}

// Bu oyunda çıkmamış bir kelime ve anlatma biçimi seçer. Kelime kalmadıysa null döner.
export function drawWord(wordList, usedWords) {
  const available = unusedWords(wordList, usedWords);
  if (available.length === 0) return null;

  const { word, related } = pick(available);
  const mode = pick(MODES);
  return {
    word,
    mode,
    // Serbest: bu kelimeleri söylemek yasak
    forbiddenWords: mode === 'serbest' ? related : [],
    // Karma: bu kelimelerle anlatılır, sırayla biri sessiz biri sesli
    hintWords: mode === 'karma'
      ? related.map((text, i) => ({ text, mode: i % 2 === 0 ? 'sessiz' : 'serbest' }))
      : [],
  };
}
