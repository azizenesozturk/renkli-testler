// Süre dolunca rastgele çekilecek ceza görevleri
export const penalties = [
  // 🎭 Performans ve Yetenek Cezaları
  'Sonraki tur boyunca konuşman yasak; sadece dramatik bir opera sanatçısı gibi şarkı söyleyerek iletişim kur',
  'Diğer oyuncular pozunu belirlesin, bir sonraki ele kadar o pozda kıpırdamadan dur',
  'Sonraki tur boyunca her şeyi bir e-spor spikeri edasıyla yüksek sesle yorumla',
  'Sıradaki 3 tur boyunca sadece hayali bir yabancı dilde (anlamsız ama akıcı seslerle) konuş',

  // 🧠 Hafıza ve Zihin Zorlayan Cezalar
  'Sağındaki kişiye 1 dakika boyunca durmadan, doğaçlama ve abartılı iltifatlar et',
  'Bir sonraki tur boyunca her şeyi ters tutmaya/ters yapmaya çalış',
  'Son 5 dakikada olanları en fazla 15 saniyede, nefes almadan özetle',

  // 🏃 Fiziksel ve Komik Cezalar
  'Odanın bir ucundan diğerine ayakların birbirine yapışık şekilde penguen yürüyüşüyle git-gel yap',
  'Solundaki kişinin yaptığı her hareketi eşzamanlı taklit et (1 dakika)',

  // Ekstra klasikler
  '10 saniye boyunca durmadan zıpla',
  'Bir hayvan taklidi yap',
  'En komik yüz ifadeni yap ve 20 saniye tut',
  'Kendi hayatını bir film fragmanı gibi dramatik şekilde anlat (15 saniye)',
  'Bir mahkeme sahnesi canlandır, kendini savun (sanki suçlanıyorsun)',
  'Bir haber spikeri gibi "SON DAKİKA" diyerek uydurma bir haber sun',
  '30 saniye boyunca her cümlenin sonuna "efendim" ekle',
  'Bir alışveriş kanalı sunucusu gibi elindeki hayali ürünü coşkuyla sat',
  'Bir dedektif gibi grup üyelerinden birini sorgula',
  'Robot gibi yürüyüp bir tur at',

  // Yeni eklenenler
  'Hayatında yediğin en kötü yemek konusunu, en dramatik tiyatro oyuncusu performansıyla 20 saniye boyunca anlat',
  'Sonraki 2 tur boyunca sadece fısıltıyla ve etrafa şüpheli bakışlar atarak konuş',
  'Grubun ortak kararıyla belirlenen komik bir pozu, kimse "bitti" demeden 30 saniye boyunca sabit kal',
  'Bir sonraki turda kurduğun her cümlenin sonuna "Çok şükür!" veya "İnşallah!" ekle',
  'Sonraki 1 tur boyunca cümlelerindeki evet/hayır, iyi/kötü gibi kelimeleri tam zıt anlamlılarıyla kullan (örn. "Çok açım" yerine "Çok tokum")',
];

export function getRandomPenalty() {
  return penalties[Math.floor(Math.random() * penalties.length)];
}