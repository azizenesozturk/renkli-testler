// Testlerin ve oyunların 16x16 piksel resimleri ve kendi renkleri.
// Test dosyasındaki "simge:" satırı buradaki adı seçer. Her harf bir renk, nokta boşluktur.
export const palette = {
  k: '#17232B', w: '#FFFFFF', x: '#93A4B3', r: '#E5383B', d: '#A81E35', o: '#FF8A1F', y: '#FFD93D',
  g: '#2FA866', l: '#A6EB6C', b: '#2E7FD9', s: '#A5E3FF', v: '#7447C4', n: '#8B5A2B', t: '#DDA765', a: '#C8401E',
  p: '#FF9EB5', z: '#66788A', m: '#FFB23E', q: '#3E5162', u: '#1F8450', e: '#6E4520',
};

export const pictures = {
  heart: { color: '#FF8FB8', rows: [
    '................', '..kkkk....kkkk..', '.krrrrk..krrrrk.', 'krwwrrrkkrrrrrrk',
    'krwrrrrrrrrrrrrk', 'krrrrrrrrrrrrrrk', 'krrrrrrrrrrrrrdk', 'krrrrrrrrrrrrddk',
    '.krrrrrrrrrrddk.', '..krrrrrrrrddk..', '...krrrrrrddk...', '....krrrrddk....',
    '.....krrddk.....', '......kddk......', '.......kk.......', '................'] },
  world: { color: '#5CC8F2', rows: [
    '.....kkkkkk.....', '...kkbbggbbkk...', '..kbbggggbbbbk..', '.kbbgggggbbggbk.',
    '.kbbbggggbbgggk.', 'kbbbbbggbbbggggk', 'kbgbbbbbbbbbgggk', 'kbggbbbbbbbbbgbk',
    'kggggbbbbbbbbbbk', 'kgggggbbbbggbbbk', 'kbggggbbbgggbbbk', '.kbgggbbbgggbbk.',
    '.kbbggbbbbgbbbk.', '..kbbgbbbbbbbk..', '...kkbbbbbbkk...', '.....kkkkkk.....'] },
  pizza: { color: '#FFB23E', rows: [
    '................', '.kkkkkkkkkkkkkk.', 'knnttttttttttnnk', 'knttttttttttttnk',
    '.kkyyyyyyyyyykk.', '..kyrryyyyyyyk..', '..kyrryyyrryyk..', '...kyyyyyrryk...',
    '...kyygyyyyyk...', '....kyyyygyk....', '....kyrryyyk....', '.....kyrryk.....',
    '.....kyyyyk.....', '......kyyk......', '......kyyk......', '.......kk.......'] },
  darkSide: { color: '#BBA0FF', rows: [
    '..k..........k..', '.kvk........kvk.', '.kvvkkkkkkkkvvk.', '..kvvvvvvvvvvk..',
    '.kvvvvvvvvvvvvk.', '.kvvvvvvvvvvvvk.', 'kvvyykvvvvkyyvvk', 'kvvykyvvvvykyvvk',
    'kvvyyyvvvvyyyvvk', 'kvvvvvvvvvvvvvvk', 'kvvkwwkwwkwwkvvk', 'kvvvkwwkkwwkvvvk',
    '.kvvvkkkkkkvvvk.', '..kvvvvvvvvvvk..', '...kkvvvvvvkk...', '.....kkkkkk.....'] },
  film: { color: '#FF8A78', rows: [
    '................', '....kkk..kkk....', '..kkwwwkkwwwkk..', '.kwwywwwwwwywwk.',
    '.kwwwwwywwwwwwk.', '.kwywwwwwwywwwk.', '.kkkkkkkkkkkkkk.', '.krrwwrrrrwwrrk.',
    '.krrwwrrrrwwrrk.', '.krrwwrrrrwwrrk.', '..krwwrrrrwwrk..', '..krwwrrrrwwrk..',
    '..krwwrrrrwwrk..', '..krwwrrrrwwrk..', '..kkkkkkkkkkkk..', '................'] },
  tv: { color: '#4ED6B6', rows: [
    '....k......k....', '.....k....k.....', '......k..k......', '.kkkkkkkkkkkkkk.',
    'knnnnnnnnnnnnnnk', 'knkkkkkkkkkknnnk', 'knksssssssskynnk', 'knkswsssssskynnk',
    'knkwssssssskynnk', 'knkssssssssknnnk', 'knkssssswssknnnk', 'knkkkkkkkkkknnnk',
    'knnnnnnnnnnnnnnk', '.kkkkkkkkkkkkkk.', '..kk........kk..', '................'] },
  tea: { color: '#F0AE74', rows: [
    '.....w...w......', '......w...w.....', '.....w...w......', '...kkkkkkkkkk...',
    '...kswwwwwwsk...', '...kaaaaaaaak...', '....kaaaaaak....', '.....kaaaak.....',
    '.....kaaaak.....', '....kaaaaaak....', '...kaowaaaaak...', '...kaoaaaaaak...',
    '....kaaaaaak....', '.kkkkkkkkkkkkkk.', 'kwwrrwwwwwwrrwwk', '.kkkkkkkkkkkkkk.'] },
  plug: { color: '#FFD84D', rows: [
    '................', '...kkkk..kkkk...', '..kttttkkttttk..', '..kttttkkttttk..',
    '..kttttkkttttk..', '.kkkkkkkkkkkkkk.', 'kxxxxxxxxxxxxxxk', 'kxwwxxxxxxxxxxxk',
    'kxxxxkxxxxkxxxxk', 'kxxxxxxxxxxxxxxk', 'kxxxxkxxxxkxxxxk', 'kxxxxxkkkkxxxxxk',
    'kxxxxxxxxxxxxxxk', '.kkkkkkkkkkkkkk.', '..kk........kk..', '................'] },
  basket: { color: '#93DD62', rows: [
    '................', '.kkkkkkkkkkkkkk.', 'krrwwrrwwrrwwrrk', 'krrwwrrwwrrwwrrk',
    'krrwwrrwwrrwwrrk', '.kkwwkkwwkkwwkk.', '..k..........k..', '..k.oo.rr.ll.k..',
    '..koooorrrlllk..', '.kkkkkkkkkkkkkk.', '.knntnnntnnntnk.', '.knntnnntnnntnk.',
    '.knntnnntnnntnk.', '.kkkkkkkkkkkkkk.', '..kk........kk..', '................'] },
  key: { color: '#8DB1FF', rows: [
    '................', '.....kkkkkkk....', '.....kwwwwwk....', '.....kwwwwwk....',
    '.....krrrrrk....', '.....kwwwwwk....', '.....krrrrrk....', '.....kwwwwwk....',
    '.....krrrrrk....', '....kkwwwwwk....', '..kkrrrrrrrk....', '.kwwwwwwwwwk....',
    'kooowwwwwwwk....', 'kooorrrrrrk.....', '.koowwwwkk......', '..kkkkkk........'] },
  fire: { color: '#FFA061', rows: [
    '.......kk.......', '......krk.......', '.....krrk..k....', '.....krrrkkrk...',
    '....krrorrrrk...', '...krroorrrrrk..', '...krooyooorrk..', '...kroyyyoorrk..',
    '....kryyyyork...', '.kkkkkkkkkkkkkk.', '.kxkxkxkxkxkxkk.', '.kkkkkkkkkkkkkk.',
    '..kddddddddddk..', '...kkkkkkkkkk...', '...kk......kk...', '..kk........kk..'] },
  ufo: { color: '#5FE0A0', rows: [
    '................', '.....kkkkkk.....', '....kssssssk....', '...ksllllllsk...',
    '...kslkllklsk...', '...ksllllllsk...', '.kkkkkkkkkkkkkk.', 'kxxxxxxxxxxxxxxk',
    'kxxyyxxyyxxyyxxk', '.kkxxxxxxxxxxkk.', '...kkkkkkkkkk...', '....yy....yy....',
    '...yyy....yyy...', '...yy......yy...', '..yyy......yyy..', '................'] },
  dice: { color: '#FCEFCD', rows: [
    '................', '.kkkkkkkkkkkkkk.', 'krrrrrrrrrrrrrrk', 'krwwrrrrrrrrwwrk',
    'krwwrrrrrrrrwwrk', 'krrrrrrrrrrrrrrk', 'krrrrrrrrrrrrrrk', 'krrrrrrwwrrrrrrk',
    'krrrrrrwwrrrrrrk', 'krrrrrrrrrrrrrrk', 'krrrrrrrrrrrrrrk', 'krwwrrrrrrrrwwrk',
    'krwwrrrrrrrrwwrk', 'krrrrrrrrrrrrrrk', 'kddddddddddddddk', '.kkkkkkkkkkkkkk.'] },
  game: { color: '#F794E4', rows: [
    '................', '..kkkkkkkkkkkk..', '.kwwwwwwwwwwwwk.', 'kwwwwwvvvvwwwwwk',
    'kwwwwvvwwvvwwwwk', 'kwwwwwwwwvvwwwwk', 'kwwwwwwwvvwwwwwk', 'kwwwwwwvvwwwwwwk',
    'kwwwwwwvvwwwwwwk', 'kwwwwwwwwwwwwwwk', 'kwwwwwwvvwwwwwwk', '.kwwwwwwwwwwwwk.',
    '..kkkkwwwkkkkk..', '.....kwwk.......', '.....kwk........', '.....kk.........'] },
  trophy: { color: '#FFD84D', rows: [
    '................', '...kkkkkkkkkk...', '.kkkyyyyyyyykkk.', '.k.kywyyyyyyk.k.',
    '.k.kywyyyyyyk.k.', '.kkkywyyyyyykkk.', '...kyyyyyyook...', '....kyyyyook....',
    '.....kyyook.....', '......kyok......', '......kyok......', '.....kyyook.....',
    '....kkkkkkkk....', '....knnnnnnk....', '....kkkkkkkk....', '................'] },
};
