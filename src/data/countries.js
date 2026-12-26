// "Suratın seni nereye gönderiyor?" oyununun ülkeleri. "face" hangi suratla çıktığını söyler.
// Ülke yalnızca yapılan surata bağlıdır; yüzden ırk, köken, ülke, yaş ya da cinsiyet tahmini yapılmaz.
// Yazılar ülkenin yeri, doğası, hayvanları ya da yemeği üzerinedir, insanları üzerine değildir.
// "id" değişirse o ülke eski koleksiyonlardan silinir. İlk 12 ülkenin adı bu yüzden suratın adıyla aynıdır.
// Resimler countryPictures.js içinde.
export const countries = [
  { face: 'kikir', id: 'kikir', name: 'Avustralya', kind: 'Kahkaha atar gibi öten kuşların yeri', comment: 'Kookaburra kuşu ormanda kahkaha atar gibi ötüyor. İkiniz yan yana gelirseniz o orman bir daha susmaz.' },
  { face: 'kikir', id: 'meksika', name: 'Meksika', kind: 'Hep gülümseyen aksolotlun gölü', comment: 'Buradaki aksolotl, hayatı boyunca gülümsüyormuş gibi duruyor. Yanına gidince hangisi sensin diye bakacaklar.' },
  { face: 'kikir', id: 'guneyafrika', name: 'Güney Afrika', kind: 'Eşek gibi anıran penguenler', comment: 'Buradaki penguenler eşek gibi anırıyor. Bir kahkaha attın, seni sürüye yazdılar.' },
  { face: 'kikir', id: 'tanzanya', name: 'Tanzanya', kind: 'Kıkırdayan benekli sırtlanların ovası', comment: "Serengeti'de benekli sırtlanlar kahkahaya benzer sesler çıkarıyor. Fıkrayı anlatan yok, gülen çok." },
  { face: 'kikir', id: 'bahamalar', name: 'Bahamalar', kind: 'Yüzen domuzların plajı', comment: 'Exuma adalarında domuzlar denizde yüzüyor. Suyun üstünde gülen bir burun görürsen çığlık atma, selam ver.' },
  { face: 'kikir', id: 'brezilya', name: 'Brezilya', kind: 'Gagası kendinden büyük görünen tukanlar', comment: 'Tukanın gagası kocaman ama tüy gibi hafif. Senin gülüşün de kocaman, yalnız sesi hafif değil.' },
  { face: 'kikir', id: 'hollanda', name: 'Hollanda', kind: 'Milyonlarca lalenin bahçesi', comment: 'Keukenhof bahçesine her yıl milyonlarca çiçek soğanı dikiliyor. Sen gülünce hangisinin önce açtığı anlaşılmıyor.' },
  { face: 'kikir', id: 'belcika', name: 'Belçika', kind: 'Kareleri şerbet tutan waffle', comment: "Waffle'ın her karesi ayrı bir şerbet havuzu. Gülerken yersen pudra şekeri burnuna iniyor." },
  { face: 'kikir', id: 'fildisisahili', name: 'Fildişi Sahili', kind: 'Kakaonun en çok yetiştiği yer', comment: 'Dünyada en çok kakao burada yetişiyor. Dişindeki çikolatayla gülmek burada ağaca teşekkür sayılsın.' },
  { face: 'hoot', id: 'hoot', name: 'Venezuela', kind: 'Dünyanın en yüksek şelalesi', comment: 'Melek Şelalesi tam 979 metreden dökülüyor. Bakarken ağzını kapat, içine su kaçar.' },
  { face: 'hoot', id: 'abd', name: 'Amerika Birleşik Devletleri', kind: "Büyük Kanyon'un dibi", comment: "Büyük Kanyon'un bazı yerleri 1.800 metreden derin. Ağzın açık bakarken \"vay\" dedin, yankısı hâlâ geliyor." },
  { face: 'hoot', id: 'bolivya', name: 'Bolivya', kind: 'Gökyüzünü yansıtan tuz çölü', comment: 'Yağmur yağınca Uyuni tuz çölü dev bir aynaya dönüyor. Ağzın yerde de açık, gökte de.' },
  { face: 'hoot', id: 'turkmenistan', name: 'Türkmenistan', kind: 'Çölde yanan dev çukur', comment: "Karakum Çölü'nün ortasında onlarca yıldır yanan bir gaz çukuru var. Ağzını kapat, bıyıkların tutuşacak." },
  { face: 'hoot', id: 'uganda', name: 'Uganda', kind: 'Ağzını kocaman açan su aygırları', comment: 'Su aygırı ağzını neredeyse dümdüz olana kadar açabiliyor. Bugün yarışmada ikincisin, moralini bozma.' },
  { face: 'hoot', id: 'palau', name: 'Palau', kind: 'Milyonlarca denizanasının gölü', comment: "Denizanası Gölü'nde milyonlarca denizanası güneşi takip ederek yüzüyor. Ağzın açık kaldı, şnorkelin düştü." },
  { face: 'hoot', id: 'endonezya', name: 'Endonezya', kind: 'Dünyanın en büyük kertenkelesi', comment: 'Dünyanın en büyük kertenkelesi burada dolaşıyor. "Alt tarafı kertenkele" demiştin, ağzın açık kaldı.' },
  { face: 'hoot', id: 'urdun', name: 'Ürdün', kind: 'Kayaya oyulmuş Petra', comment: "Petra'nın yapıları gül rengi kayaya oyulmuş. Sen bir rafı duvara düz asamamıştın." },
  { face: 'hoot', id: 'norvec', name: 'Norveç', kind: 'Gökte dans eden kuzey ışıkları', comment: "Tromsø'de kış geceleri gökyüzü yeşil yeşil dalgalanıyor. Ağzın açık bakarken çorban dondu." },
  { face: 'homur', id: 'homur', name: 'Finlandiya', kind: 'Yüz binden fazla göl', comment: 'Yüz binden fazla göl var. Biri tam sana göre: sessiz, serin ve sabah sabah soru sormuyor.' },
  { face: 'homur', id: 'mogolistan', name: 'Moğolistan', kind: 'Kaşları doğuştan çatık manul kedisi', comment: 'Bozkırda yaşayan manul kedisinin suratı hep böyle. Sabah yedide aynaya bakmış gibi olacaksın.' },
  { face: 'homur', id: 'polonya', name: 'Polonya', kind: "Avrupa'nın en ağır kara hayvanı", comment: "Białowieża Ormanı'nda yaşayan bizon Avrupa'nın en ağır kara hayvanı. Kahvesini içmeden yol vermiyor." },
  { face: 'homur', id: 'ekvador', name: 'Ekvador', kind: 'Burnundan tuz püskürten iguanalar', comment: "Galápagos'un deniz iguanası fazla tuzu burnundan püskürtüyor. Selam vermiyor, hapşırıyor." },
  { face: 'homur', id: 'dominika', name: 'Dominika', kind: 'Fokur fokur kaynayan göl', comment: "Dominika'nın Kaynar Göl'ü gerçekten kaynıyor. İçine dönmüşsün, en azından manzaran güzel." },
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
