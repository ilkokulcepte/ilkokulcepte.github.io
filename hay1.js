// 1. sınıf hayat bilgisi. Oyunların kendisi hayat1.html dosyasındadır, burada listesi durur.
const Hay1 = (function(){
  const $ = id => document.getElementById(id);
  // [ünite, kimlik, simge, ad, açıklama, soru sayısı]
  const LISTE = [
    [1, "hb-1", "👋", "Merhaba!", "Tanışmayı öğren, arkadaş edin", 25],
    [1, "hb-2", "🏫", "Okulu gezelim", "Okulun bölümlerini bul", 25],
    [1, "hb-3", "🧑‍🏫", "Kim ne yapar?", "Okul çalışanlarını tanı", 25],
    [1, "hb-4", "🖼️", "Şeref köşesi", "Çerçeveleri yerine as", 25],
    [1, "hb-5", "🎒", "Çantamı hazırlıyorum", "Ders araç gereçlerini seç", 25],
    [1, "hb-6", "✋", "Sınıf kuralları", "İzle, doğru davranışı bul", 25],
    [1, "hb-7", "🚸", "Okul kuralları", "Koridorda, kantinde, bahçede", 25],
    [1, "hb-8", "🔎", "Beni bul", "Saçı, gözü, boyu nasıl?", 25],
    [1, "hb-9", "😊", "Duygu dünyası", "Yüzüne bak, duygusunu bul", 25],
    [1, "hb-10", "🧭", "Yönergeyi izle", "Karelere bas, kimi buldun?", 25],
    [1, "hb-yaris-1", "🏆", "1. ünite yarışı", "Ünitenin karışık soruları", 25],
    [2, "hb2-1", "🥗", "Sağlıklı sofra", "Yararlı besinleri sofraya koy", 25],
    [2, "hb2-2", "🪥", "Temizlik zamanı", "Bakım eşyalarını tanı", 25],
    [2, "hb2-3", "💪", "Sağlıklı büyüyorum", "Kahvaltı, spor, uyku", 25],
    [2, "hb2-4", "🛡️", "Kişisel alanım", "İzin iste, hayır de", 25],
    [2, "hb2-5", "🚗", "Güvenli yolculuk", "Kemer, koltuk, servis", 25],
    [2, "hb2-6", "🚦", "Karşıya geçiyorum", "Işığa bak, güvenle geç", 25],
    [2, "hb2-7", "🚑", "Acil durum: 112", "Ne yapmalı, kimi aramalı?", 25],
    [2, "hb-yaris-2", "🏆", "2. ünite yarışı", "Ünitenin karışık soruları", 25],
    [3, "hb3-1", "🌳", "Aile ağacı", "Anneanne, dede, kardeş…", 25],
    [3, "hb3-2", "💬", "Nezaket sözleri", "Ne zaman ne deriz?", 25],
    [3, "hb3-3", "🍽️", "Sofrada ve evde", "İzle, görgü kuralını bul", 25],
    [3, "hb3-4", "🧹", "Görev paylaşımı", "Kim ne yapar, nasıl yapar?", 25],
    [3, "hb-yaris-3", "🏆", "3. ünite yarışı", "Ünitenin karışık soruları", 25],
    [4, "hb4-1", "🧳", "Güzel ülkemi geziyorum", "Kuleler, kayalar, lezzetler", 25],
    [4, "hb4-2", "🇹🇷", "Ülkemi tanıyorum", "Başkent, denizler, paramız", 25],
    [4, "hb4-3", "🚩", "Bayrağım ve marşım", "Törene katıl, saygı göster", 25],
    [4, "hb4-4", "⭐", "Atatürk’ün hayatı", "Selanik’ten Anıtkabir’e", 25],
    [4, "hb4-5", "🎉", "Millî bayramlar", "Hangi gün, neyi kutlarız?", 25],
    [4, "hb4-6", "🍬", "Bayram sabahı", "Dinî bayramlarımız", 25],
    [4, "hb-yaris-4", "🏆", "4. ünite yarışı", "Ünitenin karışık soruları", 25],
    [5, "hb5-1", "🌿", "Doğadaki varlıklar", "Bitki, hayvan, taş, su", 25],
    [5, "hb5-2", "🌱", "Doğayı koru", "Fidan dik, hayvanları sev", 25],
    [5, "hb5-3", "🌍", "Güneş, Dünya ve Ay", "Gökyüzünde neler var?", 25],
    [5, "hb5-4", "⛰️", "Afetler", "Tanı, hazırlıklı ol", 25],
    [5, "hb5-5", "♻️", "Geri dönüşüm", "Atığı doğru kutuya at", 25],
    [5, "hb-yaris-5", "🏆", "5. ünite yarışı", "Ünitenin karışık soruları", 25],
    [6, "hb6-1", "🔬", "Merak ediyorum", "Sor, gözle, araştır", 25],
    [6, "hb6-2", "🧲", "Mıknatıs deneyi", "Çeker mi, çekmez mi?", 25],
    [6, "hb6-3", "🤖", "Teknoloji dünyası", "Uçak, robot, güvenli internet", 25],
    [6, "hb6-4", "🎨", "Sanat atölyesi", "Resim, müzik, tiyatro, ebru", 25],
    [6, "hb-yaris-6", "🏆", "6. ünite yarışı", "Ünitenin karışık soruları", 25]
  ];
  // Oyun ekranını sayfaya ekler.
  document.currentScript.insertAdjacentHTML('beforebegin', `<style>
  #hayOyun{height:100%;max-width:1100px;gap:6px;padding:10px 10px 0}
  #hayOyun .bar h2{font-size:clamp(1.25rem,4.4vw,2rem);line-height:1.05}
  #hayCerceve{flex:1;min-height:0;display:flex}
  #hayCerceve iframe{flex:1;width:100%;border:0;background:transparent;color-scheme:light}
</style>
<section id="hayOyun" class="screen">
  <header class="bar">
    <button type="button" id="hayGeri">‹ Geri</button>
    <h2 id="hayBaslik">Hayat Bilgisi</h2>
    <span class="tools"><span class="slot"></span><button type="button" class="fs" aria-label="Tam ekran" hidden>Tam ekran</button></span>
  </header>
  <div id="hayCerceve"></div>
</section>
`);
  let unite = 0, cerceve = null;
  const yildiz = id => { try{ return (JSON.parse(localStorage.getItem('sinifOyunlari.hay1.yildiz')) || {})[id] || 0; }catch(e){ return 0; } };
  // Oyun sayfası bir kez yüklenir, açık kalır: klasör görünürken arkada hazırlanır, oyun değişince yeniden yüklenmez.
  let hazir = false, istek = null, sayac = 0;
  const soyle = o => cerceve && cerceve.contentWindow && cerceve.contentWindow.postMessage(o, '*');
  function kur(id){
    if(cerceve) cerceve.remove();
    hazir = false;
    cerceve = document.createElement('iframe');
    cerceve.title = 'Hayat Bilgisi oyunu'; cerceve.allow = 'autoplay'; cerceve.src = 'hayat1.html#' + (id || 'bekle');
    $('hayCerceve').append(cerceve);
  }
  const isin = () => { if(!cerceve && !sayac) sayac = setTimeout(() => { sayac = 0; if(!cerceve) kur(); }, 350); };
  function kapat(){ istek = null; if(!cerceve) return; if(hazir) soyle({ hay:'dur' }); else if(!cerceve.src.endsWith('#bekle')){ cerceve.remove(); cerceve = null; } }
  function ac(g){
    unite = g[0] - 1; istek = g[1];
    $('hayBaslik').textContent = g[2] + ' ' + g[3];
    $('hayGeri').textContent = '‹ ' + g[0] + '. Ünite';
    if(!cerceve) kur();
    window.goster('hayOyun');
    if(hazir) return soyle({ hay:'ac', id:istek });
    const c = cerceve, id = istek;
    setTimeout(() => { if(cerceve === c && !hazir && istek === id) kur(id); }, 5000);
  }
  $('hayGeri').onclick = () => { kapat(); Sinif.openDers('hayat', unite); };
  addEventListener('message', e => {
    if(!cerceve || e.source !== cerceve.contentWindow || !e.data) return;
    const h = e.data.hay;
    if(h === 'ad') $('hayBaslik').textContent = String(e.data.ad);
    else if(h === 'hazir'){ hazir = true; if(istek) soyle({ hay:'ac', id:istek }); }
    else if(h === 'dolu' && !istek) kur();
  });
  LISTE.forEach(g => {
    const k = '1/hayat/' + (g[0] - 1);
    (Sinif.OYUNLAR[k] = Sinif.OYUNLAR[k] || []).push({
      simge:g[2], ad:g[3], kim:g[1], alt:g[4],
      get aciklama(){ isin(); const y = yildiz(g[1]); return g[4] + ' · ' + g[5] + ' soru ' + '★'.repeat(y) + '☆'.repeat(3 - y); },
      ac:() => ac(g)
    });
  });
  return { ac, kapat };
})();
