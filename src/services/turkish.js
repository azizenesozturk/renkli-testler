const DIGIT_SUFFIX = { 0: 'a', 1: 'e', 2: 'ye', 3: 'e', 4: 'e', 5: 'e', 6: 'ya', 7: 'ye', 8: 'e', 9: 'a' };

const COUNT_POSSESSIVE = ['', 'ini', 'sini', 'ünü', 'ünü', 'ini', 'sını', 'sini', 'ini', 'unu', 'unu', 'ini', 'sini'];

// 1-12 arası sayıya ek getirir: 4'ünü, 6'sını
export function withCountPossessive(count) {
  return `${count}'${COUNT_POSSESSIVE[count]}`;
}

// İsme yönelme eki ekler: Ayşe'ye, Aziz'e, Deneme1'e
export function withDative(name) {
  const lower = name.toLocaleLowerCase('tr');
  const last = lower.at(-1);
  if (DIGIT_SUFFIX[last]) return `${name}'${DIGIT_SUFFIX[last]}`;

  const lastVowel = lower.match(/[aeıioöuü]/g)?.at(-1);
  const vowel = 'aıou'.includes(lastVowel ?? 'e') ? 'a' : 'e';
  return `${name}'${last === lastVowel ? 'y' : ''}${vowel}`;
}
