// Oyuna "Devam Et" ile dönüldüğünde Alden'in aklından geçen kısa düşünceler.
// Yalnızlık, savaş, yol, aidiyetsizlik, hatırlamak. Kısa tut: tek satır, tek nefes.
const QUOTES = [
  'Yol kimseye ait değildir. Belki de bu yüzden onu seviyorum.',
  'Bir kılıcı bırakmak, onu kaldırmaktan daha uzun sürüyor.',
  'Her köy bir kapı. Hiçbirinden içeri tam girmiyorum.',
  'Savaşta adımı bağırırlardı. Burada rüzgâr bile sormuyor.',
  'Yalnızlık, insan sesini özlediğin ama yine de yürümeye devam ettiğin yerdir.',
  'Ayak izlerim arkamda kalıyor. Geçmişim de öyle olsun isterdim.',
  'Ateşin başında herkes bir hikâye anlatır. Benimkini kimse sormadı. İyi de oldu.',
  'Haritalar yolları gösterir, ama nereye ait olduğunu göstermez.',
  'Bir zamanlar bir sancağın altında yürürdüm. Şimdi gökyüzünün altında yürüyorum.',
  'Ölüleri saymayı bıraktım. Onlar beni saymayı bırakmadı.',
  'Yolda tanıştığın insanlar, yolun kendisinden daha uzun kalır insanın aklında.',
  'Ev bir yer değilse, belki bir yürüyüştür.',
  'Kaçmak korkaklık sanılır. Bazen kalmak daha büyük bir korkaklıktır.',
  'Sabah sisi, dünyanın henüz karar vermediği saattir.',
  'Bir yabancıya ekmeğini uzatan, bir orduya kılıç uzatandan daha cesurdur.',
  'Zırhım hafifledi. Ya da ben ağır şeyleri bırakmayı öğreniyorum.',
  'Her hikâye birinin yükü. Dinledikçe biraz taşımış oluyorum.',
  'Ufuk hiç yaklaşmaz. Belki de mesele ona varmak değildir.',
  'Ne bir bayrağım var ne de bir efendim. İlk defa bu kadar hafifim.',
  'Uzaktaki bir pencerede yanan ışık, beni bekleyen biri olmadığını hatırlatır. Ve yine de güzeldir.',
  'Savaş insana nasıl öldürüleceğini öğretir. Nasıl yaşanacağını ise yol öğretir.',
  'Bir şarkının sözlerini unuttum ama ezgisi hâlâ adımlarımda.',
  'Gece kamp ateşi sönerken, düşüncelerim de yavaşça kül oluyor.',
  'İnsan bir yere ait olmadan da birilerine ait olabilir mi? Yürüdükçe öğreneceğim.',
  'Yağmur herkese aynı yağar. Asker, kaçak, köylü fark etmez.',
  'Bazı yollar bir yere gitmez. İnsanı bir yerden uzaklaştırır, o kadar.',
  'Kılıcımın ağırlığını biliyorum. Vicdanımınkini hâlâ tartıyorum.',
  'Hatırlamak, unutmaktan daha yorucu. Ama daha dürüst.',
  'Bir yolcunun tek serveti, ardında bıraktığı iyi sözlerdir.',
  'Yürümek düşünmektir. Durduğumda geçmiş yetişiyor.',
  'Dağlar sabırlıdır. Ben de onlardan öğreniyorum.',
  'Yabancı bir köyde gülen bir çocuk, bütün savaşlardan daha gerçektir.',
];
let lastQuote = -1;
function randomQuote() {
  let i;
  do i = (Math.random() * QUOTES.length) | 0; while (i === lastQuote && QUOTES.length > 1);
  lastQuote = i;
  return QUOTES[i];
}
