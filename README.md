# Renkli Testler

Eğlenceli kişilik testleri, grupça oynanan bir tahmin oyunu ve suratını okuyup sana karakter bulan Surat Yap.
**Canlı site:** [renkli-testler.vercel.app](https://renkli-testler.vercel.app)

![Ana sayfa](docs/ana-sayfa.png)

| Test sonucu | Surat Yap |
|---|---|
| ![Test sonucu](docs/test-sonucu.png) | ![Surat Yap karakteri](docs/surat-yap.png) |

## Özellikler

**Kişilik testleri**
- 12 test; her birinde 8 soru ve 6 sonuç
- Şıklar her seferinde karışır, "Rastgele Test" sürpriz bir test açar
- Geçmiş sonuçlar yalnızca tarayıcıda saklanır ve silinebilir

**Tahmin oyunu**
- 10 konu, 400 kelime; aynı oyunda kelime tekrar etmez
- Üç anlatım modu: Sessiz, Serbest, Karma
- 60 saniyelik turlar, 24 farklı ceza

**Surat Yap (deneme)**
- Kamerayla ya da fotoğrafla yüz ifadeni okur: gülmek, göz kırpmak, kaş çatmak gibi 12 ifade
- İki oyun: "Karakterimi bul" (100 karakter) ve "Beni bir ülkeye gönder" (100 ülke)
- Bulduklarını koleksiyonda toplar
- Görüntü cihazında işlenir, hiçbir yere gönderilmez ve kaydedilmez. Yalnızca ifadeye bakılır; kimlik ya da köken tahmini yapılmaz

## Teknolojiler

React, Vite, React Router ve yüz ifadesi için MediaPipe Face Landmarker. Sunucu, hesap ya da API anahtarı yok.

## Kurulum

```bash
npm install
npm run dev
```

## İçeriği düzenlemek

Testler `icerik/testler/`, kelimeler `icerik/kelimeler/` klasöründedir; biçimi `icerik/OKU-BENI.md` anlatır. `npm run kontrol` yazım hatalarını, sonucu ele veren şıkları ve dengesiz sonuçları bulur.

## Geliştirici

**Aziz Enes Öztürk** · [GitHub](https://github.com/azizenesozturk)
