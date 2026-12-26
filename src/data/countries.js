// "Suratın seni nereye gönderiyor?" oyununun ülkeleri. "face" hangi suratla çıktığını söyler.
// Ülke yalnızca yapılan surata bağlıdır; yüzden ırk, köken, ülke, yaş ya da cinsiyet tahmini yapılmaz.
// Yazılar ülkenin yeri, doğası, hayvanları ya da yemeği üzerinedir, insanları üzerine değildir.
// "id" değişirse o ülke eski koleksiyonlardan silinir. İlk 12 ülkenin adı bu yüzden suratın adıyla aynıdır.
// Resimler countryPictures.js içinde.
export const countries = [
  { face: 'kikir', id: 'kikir', name: 'Avustralya', kind: 'Kahkaha atar gibi öten kuşların yeri', comment: 'Kookaburra kuşu ormanda kahkaha atar gibi ötüyor. İkiniz yan yana gelirseniz o orman bir daha susmaz.' },
  { face: 'hoot', id: 'hoot', name: 'Venezuela', kind: 'Dünyanın en yüksek şelalesi', comment: 'Melek Şelalesi tam 979 metreden dökülüyor. Bakarken ağzını kapat, içine su kaçar.' },
  { face: 'homur', id: 'homur', name: 'Finlandiya', kind: 'Yüz binden fazla göl', comment: 'Yüz binden fazla göl var. Biri tam sana göre: sessiz, serin ve sabah sabah soru sormuyor.' },
  { face: 'pirpir', id: 'pirpir', name: 'Madagaskar', kind: 'Bukalemunların adası', comment: 'Buradaki bukalemunlar iki gözünü ayrı ayrı oynatıyor. Senin göz kırpman onların yanında acemi işi.' },
  { face: 'horul', id: 'horul', name: 'Kosta Rika', kind: 'Tembel hayvanların ormanı', comment: 'Tembel hayvan burada dala asılıp uyuyor. Yastığını evde bırak, sana da bir dal ayırdık.' },
  { face: 'lupur', id: 'lupur', name: 'Vietnam', kind: 'Dumanı tüten pho çorbası', comment: 'Kocaman bir kâse pho çorbası seni bekliyor. Dudakların hazır, eksik olan tek şey erişte.' },
  { face: 'vak', id: 'vak', name: 'Peru', kind: 'Çöldeki dev Nazca Çizgileri', comment: 'Çöle çizilmiş dev kuşu görmek için yukarıdan bakmak gerekiyor. Kaşların çoktan havalandı, sen de yetiş.' },
  { face: 'tursu', id: 'tursu', name: 'Şili', kind: 'Yağmuru unutan Atacama Çölü', comment: "Atacama Çölü'nün bazı yerlerine yıllarca yağmur düşmüyor. Sen iki damla gözyaşı dök, kaktüsler bayram etsin." },
  { face: 'pispis', id: 'pispis', name: 'Malezya', kind: 'Kokusuyla ünlü durian meyvesi', comment: 'Durian meyvesinin tadı güzel ama kokusu odaya senden önce giriyor. Başını çevirdin, koku da peşinden döndü.' },
  { face: 'yamuk', id: 'yamuk', name: 'İtalya', kind: 'Yana yatık Pisa Kulesi', comment: 'Pisa Kulesi yüzyıllardır yana yatık duruyor. Ağzını yanına koyunca kule dümdüz görünüyor.' },
  { face: 'cakil', id: 'cakil', name: 'Nepal', kind: "Everest'in eteği", comment: "Everest'in tepesine bakmak için çeneni kaldırdın. Biraz daha kaldır, orası daha birinci bulut." },
  { face: 'tas', id: 'tas', name: 'İngiltere', kind: 'Kıpırdamayan Stonehenge taşları', comment: "Stonehenge'in taşları binlerce yıldır kıpırdamadan duruyor. Aralarına geçsen kimse fark etmez." },
];
