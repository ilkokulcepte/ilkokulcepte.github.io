// 1. sınıf matematik: 6 ünite. Oyunların kendisi matematik1.html dosyasındadır, burada listesi durur.
const Mat1 = (function(){
  const $ = id => document.getElementById(id);
  // [ünite, kimlik, simge, ad, açıklama, soru sayısı]
  const LISTE = [
    [1, "oyun-1", "🏡", "Yön bahçesi", "Üstte, altta, sağda, solda", 25],
    [1, "oyun-2", "🧭", "Ok yolu", "Okları izle, varacağın yeri bul", 25],
    [1, "oyun-3", "🧦", "Eş avı", "Aynı olan kartları bul", 25],
    [1, "oyun-4", "✏️", "Nokta çizimi", "Şeklin aynısını çiz", 25],
    [1, "oyun-5", "⚖️", "Tahterevalli", "Ağır mı, hafif mi?", 25],
    [1, "oyun-42", "🌗", "Gölgesi kimin?", "Gölgeyi sahibiyle buluştur", 25],
    [1, "oyun-43", "🧍", "Arada kim var?", "Sağında, solunda, arasında", 25],
    [1, "yaris-1", "🏆", "1. ünite yarışı", "Ünitenin karışık soruları", 25],
    [2, "oyun-6", "🔍", "Rakam avı", "Aynı rakamları yakala", 25],
    [2, "oyun-7", "🍓", "Say bakalım", "Kaç tane olduğunu bul", 25],
    [2, "oyun-8", "🐢", "Kaplumbağa yolu", "Birer, beşer, onar yürü", 25],
    [2, "oyun-9", "🚂", "Sayı treni", "İkişer ve geriye say", 25],
    [2, "oyun-10", "🧀", "Kim daha çok?", "Karşılaştır, 10 ile ölç", 25],
    [2, "oyun-11", "🧱", "Onluk fabrikası", "Onluk ve birliklerle sayı yap", 25],
    [2, "oyun-12", "🏁", "Yarış sırası", "Birinci, ikinci, üçüncü…", 25],
    [2, "oyun-44", "🏘️", "Sayı komşuları", "Önce, sonra ve arada", 25],
    [2, "oyun-45", "🔲", "Yüzlük tablo", "Gizlenen sayıyı bul", 25],
    [2, "yaris-2", "🏆", "2. ünite yarışı", "Ünitenin karışık soruları", 25],
    [3, "oyun-13", "🫙", "Bir araya getir", "Resimlerle topla", 25],
    [3, "oyun-14", "🔗", "İşlem eşleştir", "İşlemi sonucuyla buluştur", 25],
    [3, "oyun-15", "🔐", "Toplama şifresi", "Topla, harfleri aç", 25],
    [3, "oyun-16", "🐰", "Tavşan ve sepet", "Topla, sepetini bul", 25],
    [3, "oyun-17", "🎈", "Balon patlat", "Toplamı 10 ve 20 yapan ikililer", 25],
    [3, "oyun-18", "🔄", "En büyük, en küçük", "Bul, yer değiştir, topla", 25],
    [3, "oyun-19", "🐦", "Uçup gidenler", "Eksilt, kalanı bul", 25],
    [3, "oyun-20", "🐸", "Geri zıpla", "Kurbağayla geriye say", 25],
    [3, "oyun-21", "🗝️", "Çıkarma şifresi", "Çıkar, sözcüğü bul", 25],
    [3, "oyun-22", "⛏️", "Sıfıra in", "Zincirleme çıkar", 25],
    [3, "oyun-46", "🏷️", "Adı ne?", "Toplanan, eksilen, çıkan, fark", 25],
    [3, "yaris-3", "🏆", "3. ünite yarışı", "Ünitenin karışık soruları", 25],
    [4, "oyun-23", "🛍️", "Küçük kırtasiye", "Doğru parayı ver", 25],
    [4, "oyun-24", "❓", "Kayıp sayı", "Verilmeyen toplananı bul", 25],
    [4, "oyun-25", "🧠", "Zihin avı", "Zihninden topla, hepsini bul", 25],
    [4, "oyun-26", "🕵️", "Toplama dedektifi", "Problemi oku, topla", 25],
    [4, "oyun-27", "⚡", "Hızlı eşleştir", "Zihninden çıkar", 25],
    [4, "oyun-28", "🔎", "Çıkarma dedektifi", "Problemi oku, çıkar", 25],
    [4, "oyun-47", "🪙", "Kumbara", "Paraları say", 25],
    [4, "yaris-4", "🏆", "4. ünite yarışı", "Ünitenin karışık soruları", 25],
    [5, "oyun-29", "🍊", "Yarım mı, bütün mü?", "Eş parçaları bul", 25],
    [5, "oyun-30", "🍕", "Yarım problemleri", "Böl, birleştir, çöz", 25],
    [5, "oyun-31", "⏰", "Saat ustası", "Akrebi ve yelkovanı kur", 25],
    [5, "oyun-32", "📅", "Takvim", "Günleri ve ayları sırala", 25],
    [5, "oyun-33", "⏳", "Zaman yolcusu", "Saat ve gün problemleri", 25],
    [5, "oyun-34", "🔺", "Şekil avı", "Kare, üçgen, çember bul", 25],
    [5, "oyun-35", "🧊", "Cisim dükkânı", "Eşyayı cismine götür", 25],
    [5, "oyun-36", "🐝", "Örüntü yolu", "Kuralı bul, devam et", 25],
    [5, "oyun-48", "📐", "Kenar ve köşe", "Şekillerin köşelerini say", 25],
    [5, "yaris-5", "🏆", "5. ünite yarışı", "Ünitenin karışık soruları", 25],
    [6, "oyun-37", "🐄", "Çiftlik tablosu", "Say, tabloyu doldur", 25],
    [6, "oyun-38", "📏", "Boy sırası", "Kısadan uzuna diz", 25],
    [6, "oyun-39", "🤔", "Tahmin et", "Göz kararı ölç", 25],
    [6, "oyun-40", "👣", "Uzunluk problemleri", "Karış, adım, kulaç", 25],
    [6, "oyun-41", "🫗", "Su kavanozları", "Dolu, yarım, boş", 25],
    [6, "oyun-49", "🗳️", "Sınıf oylaması", "Tabloyu oku, karşılaştır", 25],
    [6, "oyun-50", "🖐️", "Neyle ölçelim?", "Parmak, karış, adım, kulaç", 25],
    [6, "yaris-6", "🏆", "6. ünite yarışı", "Ünitenin karışık soruları", 25]
  ];
  // Ekranı sayfaya ekler, üniteleri 1. sınıf matematik klasörüne bağlar.
  document.currentScript.insertAdjacentHTML('beforebegin', `<style>
  #matOyun{height:100%;max-width:1100px;gap:6px;padding:10px 10px 0}
  #matOyun .bar h2{font-size:clamp(1.25rem,4.4vw,2rem);line-height:1.05}
  #matCerceve{flex:1;min-height:0;display:flex}
  #matCerceve iframe{flex:1;width:100%;border:0;background:transparent;color-scheme:light}
</style>
<section id="matOyun" class="screen">
  <header class="bar">
    <button type="button" id="matGeri">‹ Geri</button>
    <h2 id="matBaslik">Matematik</h2>
    <span class="tools"><span class="slot"></span><button type="button" class="fs" aria-label="Tam ekran" hidden>Tam ekran</button></span>
  </header>
  <div id="matCerceve"></div>
</section>
`);
  Sinif.UNITELER['1/mat'] = [
      { ad:'Yönler, Eşlik ve Tartma', simge:'🧭' },
      { ad:'Doğal Sayılar', simge:'🔢' },
      { ad:'Toplama ve Çıkarma', simge:'🧮' },
      { ad:'Paralar ve Problemler', simge:'💰' },
      { ad:'Yarım, Zaman ve Şekiller', simge:'🕒' },
      { ad:'Tablo ve Ölçme', simge:'📏' }
    ].map((x, i) => ({ ...x, ad:(i + 1) + '. Ünite: ' + x.ad }));
  let unite = 0, cerceve = null;
  const yildiz = id => { try{ return (JSON.parse(localStorage.getItem('sinifOyunlari.mat1.yildiz')) || {})[id] || 0; }catch(e){ return 0; } };
  // Oyun sayfası bir kez yüklenir, açık kalır: klasör görünürken arkada hazırlanır, oyun değişince yeniden yüklenmez.
  let hazir = false, istek = null, sayac = 0;
  const soyle = o => cerceve && cerceve.contentWindow && cerceve.contentWindow.postMessage(o, '*');
  function kur(id){
    if(cerceve) cerceve.remove();
    hazir = false;
    cerceve = document.createElement('iframe');
    cerceve.title = 'Matematik oyunu'; cerceve.allow = 'autoplay'; cerceve.src = 'matematik1.html#' + (id || 'bekle');
    $('matCerceve').append(cerceve);
  }
  const isin = () => { if(!cerceve && !sayac) sayac = setTimeout(() => { sayac = 0; if(!cerceve) kur(); }, 350); };
  function kapat(){ istek = null; if(!cerceve) return; if(hazir) soyle({ mat:'dur' }); else if(!cerceve.src.endsWith('#bekle')){ cerceve.remove(); cerceve = null; } }
  function ac(g){
    unite = g[0] - 1; istek = g[1];
    $('matBaslik').textContent = g[2] + ' ' + g[3];
    $('matGeri').textContent = '‹ ' + g[0] + '. Ünite';
    if(!cerceve) kur();
    window.goster('matOyun');
    if(hazir) return soyle({ mat:'ac', id:istek });
    const c = cerceve, id = istek;
    setTimeout(() => { if(cerceve === c && !hazir && istek === id) kur(id); }, 5000);
  }
  $('matGeri').onclick = () => { kapat(); Sinif.openDers('mat', unite); };
  addEventListener('message', e => {
    if(!cerceve || e.source !== cerceve.contentWindow || !e.data) return;
    const h = e.data.mat;
    if(h === 'ad') $('matBaslik').textContent = String(e.data.ad);
    else if(h === 'hazir'){ hazir = true; if(istek) soyle({ mat:'ac', id:istek }); }
    else if(h === 'dolu' && !istek) kur();
  });
  LISTE.forEach(g => {
    const k = '1/mat/' + (g[0] - 1);
    (Sinif.OYUNLAR[k] = Sinif.OYUNLAR[k] || []).push({
      simge:g[2], ad:g[3], kim:g[1], alt:g[4],
      get aciklama(){ isin(); const y = yildiz(g[1]); return g[4] + ' · ' + g[5] + ' soru ' + '★'.repeat(y) + '☆'.repeat(3 - y); },
      ac:() => ac(g)
    });
  });
  return { ac, kapat };
})();
