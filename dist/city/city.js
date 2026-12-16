/* Cylindrical panoramas of a hand-built procedural city model. */
(function () {
  const base = document.currentScript?.src
    ? new URL('.', document.currentScript.src)
    : new URL('city/', document.baseURI);
  window.mountCity = function mountCity(host, en, still) {
    const t = (tr, english) => en ? english : tr;
    const locations = [
      [0, t('Yarımada', 'Peninsula'), t('29 Mayıs 1453’te II. Mehmed Konstantinopolis’i fethetti. Osmanlı başkentinin silüeti sonraki yüzyıllarda saraylar ve külliyelerle değişti.', 'Mehmed II conquered Constantinople on 29 May 1453. Over the centuries, palaces and mosque complexes transformed the skyline of the Ottoman capital.')],
      [-11.2, t('Ayasofya', 'Hagia Sophia'), t('537’de ibadete açılan kilise, 1453’te camiye çevrildi. Bugün kubbeyi çevreleyen dört minare farklı dönemlerde eklendi.', 'Dedicated in 537, the church became a mosque in 1453. The four minarets surrounding the dome were added at different times.')],
      [-36, t('Topkapı Sarayı', 'Topkapı Palace'), t('II. Mehmed, 1460’larda Sarayburnu’nda yeni bir saray inşa ettirmeye başladı. Avlular çevresindeki köşkler ve hizmet yapıları yüzyıllar içinde çoğaldı.', 'Mehmed II began building a new palace on the headland of Sarayburnu in the 1460s. Over centuries, pavilions and service buildings grew around its courtyards.')],
      [37.2, 'Süleymaniye', t('Kanûnî Sultan Süleyman’ın Mimar Sinan’a yaptırdığı cami 1557’de açıldı. Çevresinde medreseler, bir darüşşifa ve bir imaret bulunuyordu.', 'Commissioned by Süleyman I and designed by Sinan, the mosque opened in 1557. Its complex included schools, a hospital and a public kitchen.')],
      [172.7, t('Galata Kulesi', 'Galata Tower'), t('Cenevizliler 1348’de Galata surlarının yüksek bir noktasına bu kuleyi inşa etti. Osmanlı döneminde kule, bir süre yangın gözetlemek için kullanıldı.', 'In 1348 the Genoese built the tower at a high point of the Galata walls. During part of the Ottoman era it served as a fire lookout.')]
    ];
    const eras = ['1452', '1600', t('Günümüz', 'Today')];
    const pairs = [[0, 1], [1, 2]];
    const choices = [
      t('1453 öncesi ve sonrası', 'Before and after 1453'),
      t('Osmanlı ve bugün', 'Ottoman era and today')
    ];
    const root = document.createElement('div');
    root.className = 'dv-city';
    const icon = path => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
    const tool = (id, label, path) => '<button type="button" class="dc-' + id + '" title="' + label + '" aria-label="' + label + '">' + icon(path) + '</button>';
    root.innerHTML = `
      <div class="dc-options">${choices.map((choice, i) => '<button type="button" aria-pressed="' + (!i) + '">' + choice + '</button>').join('')}</div>
      <div class="dc-view" role="group" aria-label="${t('İstanbul panoraması','Istanbul panorama')}">
        <div class="dc-lens" tabindex="0" role="region" aria-label="${t('Yön tuşlarıyla şehri döndürün', 'Rotate the city with the arrow keys')}">
          <div class="dc-back"></div><div class="dc-front"></div>
        </div>
        <div class="dc-years"><button type="button"></button><button type="button"></button></div>
        <div class="dc-cut"><span>${icon('M9 8l-4 4 4 4m6-8 4 4-4 4')}</span></div>
        <input type="range" min="0" max="100" value="50" step="1" class="dc-range" aria-label="${t('İki dönemi karşılaştır', 'Compare the two eras')}">
        <div class="dc-tools">
          ${tool('prev',t('Sola dön','Turn left'),'M14 5l-7 7 7 7')}
          ${tool('next',t('Sağa dön','Turn right'),'M10 5l7 7-7 7')}
          ${tool('minus',t('Uzaklaştır','Zoom out'),'M5 12h14')}
          ${tool('plus',t('Yakınlaştır','Zoom in'),'M5 12h14M12 5v14')}
          ${tool('home',t('Başlangıç görünümü','Reset view'),'M4 10a8 8 0 1 1 1 7M4 4v6h6')}
        </div>
      </div>
      <p class="dc-guide">${t('Manzarayı sürükleyerek 360° dönün. Çizgiyi kaydırarak dönemleri karşılaştırın.', 'Drag the panorama to turn 360°. Move the divider to compare eras.')}</p>
      <div class="dc-places">${locations.map(([,name]) => '<button type="button">' + name + '</button>').join('')}</div>
      <p class="dc-story" aria-live="polite"></p>
      <p class="dc-note">${t('Haliç’ten İstanbul · Üç boyutlu maketten üretilen bu panoramalarda yapıların ölçeği ve konumu temsilîdir.', 'Istanbul from the Golden Horn · These panoramas were rendered from a 3D model. Building sizes and locations are illustrative.')}</p>`;
    host.replaceChildren(root);
    const get = name => root.querySelector('.dc-' + name);
    const list = name => [...get(name).querySelectorAll('button')];
    const lens = get('lens'), view = get('view'), range = get('range');
    let angle = 0, zoom = 1, pair = 0, frame = 0, tilt = 0, width = 0, height = 0, drag;
    const clean = new AbortController();
    const on = (el, type, fn) => el.addEventListener(type, fn, {signal: clean.signal});
    const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
    function focalHeight() { return clamp(.5 - (zoom - 1) * .112, .415, .51); }
    function paint() {
      width = Math.max(lens.clientWidth * 2.8, lens.clientHeight * 5.2) * zoom;
      height = width * 1450 / 6000;
      const x = lens.clientWidth / 2 - width * (.5 + (angle % 360) / 360);
      const y = clamp(lens.clientHeight / 2 - height * (focalHeight() + tilt), lens.clientHeight - height, 0);
      lens.style.setProperty('--pos', x + 'px ' + y + 'px');
      lens.style.setProperty('--scale', width + 'px ' + height + 'px');
      get('plus').disabled = zoom >= 2.5;
      get('minus').disabled = zoom <= .82;
    }
    function split(n) {
      range.value = clamp(Math.round(n), 0, 100);
      view.style.setProperty('--cut', range.value + '%');
      view.dataset.edge = +range.value === 0 ? 'start' : +range.value === 100 ? 'end' : '';
      list('years').forEach((btn, j) => btn.setAttribute('aria-pressed', +range.value === (j ? 0 : 100)));
      const [a,b] = pairs[pair];
      range.setAttribute('aria-valuetext', eras[a] + ' ' + range.value + '%, ' + eras[b] + ' ' + (100 - range.value) + '%');
    }
    function setPair(i) {
      pair = i;
      list('options').forEach((btn, j) => btn.setAttribute('aria-pressed', j === i));
      list('years').forEach((btn, j) => {
        const era = pairs[i][j];
        get(j ? 'back' : 'front').style.backgroundImage = 'url("' + new URL(era + '.webp', base) + '")';
        btn.textContent = eras[era];
        btn.setAttribute('aria-label', t('Yalnızca göster','Show only') + ' ' + eras[era]);
      });
      split(50);
    }
    function select(i) {
      list('places').forEach((btn, j) => btn.setAttribute('aria-pressed', i === j));
      get('story').textContent = i < 0 ? t('Serbest bakış · Bir yapıya odaklanmak için adını seçin.', 'Free view · Select a landmark to focus on it.') : locations[i][2];
    }
    function go(target, mag, i = -1) {
      cancelAnimationFrame(frame);
      select(i);
      const start = performance.now(), old = angle, z = zoom, y = tilt;
      const delta = ((target - old) % 360 + 540) % 360 - 180;
      function tick(time) {
        const p = still ? 1 : 1 - Math.pow(1 - clamp((time - start) / 690, 0, 1), 3);
        angle = old + delta*p;
        zoom = z + (mag-z)*p;
        tilt = y*(1-p);
        paint();
        if (p < 1) frame = requestAnimationFrame(tick);
      }
      tick(start);
    }
    list('places').forEach((button, i) => on(button,'click',() => {
      if (i) split(pair ? 90 : 10);
      else split(50);
      go(locations[i][0], i ? 1.65 : 1, i);
    }));
    list('options').forEach((btn,i) => on(btn,'click',() => setPair(i)));
    list('years').forEach((btn,i) => on(btn,'click',() => split(btn.getAttribute('aria-pressed') === 'true' ? 50 : i ? 0 : 100)));
    on(range, 'input', () => split(+range.value));
    on(get('home'),'click', () => { split(50); go(0, 1, 0); });
    on(get('prev'),'click', () => go(angle - 32, zoom));
    on(get('next'),'click', () => go(angle + 32, zoom));
    function magnify(step) {
      cancelAnimationFrame(frame);
      zoom = clamp(zoom + step, .82, 2.5);
      paint();
    }
    on(get('plus'),'click', () => magnify(.25));
    on(get('minus'),'click', () => magnify(-.25));
    on(lens,'keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') go(angle + (e.key === 'ArrowRight' ? 23 : -23), zoom);
      else if (['+','=','-'].includes(e.key)) magnify(e.key === '-' ? -.25 : .25);
      else return;
      e.preventDefault();
      e.stopPropagation();
    });
    function start(e) {
      if (!e.isPrimary || e.button !== 0) return;
      cancelAnimationFrame(frame);
      e.currentTarget.setPointerCapture(e.pointerId);
      drag = {x:e.clientX, y:e.clientY, a:angle, t:tilt, id:e.pointerId};
    }
    for (const surface of [get('cut'),lens]) {
      on(surface, 'pointerdown', start);
      on(surface, 'pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        const bounds = lens.getBoundingClientRect();
        if (surface !== lens) return split((e.clientX - bounds.left) / bounds.width * 100);
        if (Math.abs(e.clientX - drag.x) > 3 && !drag.moved) {
          select(-1);
          drag.moved = true;
        }
        angle = drag.a - (e.clientX - drag.x) / width * 360;
        tilt = clamp(drag.t - (e.clientY - drag.y) / height, -focalHeight() + lens.clientHeight / (2*height), 1 - focalHeight() - lens.clientHeight / (2*height));
        paint();
      });
      on(surface, 'lostpointercapture', () => drag = null);
    }
    const observer = new ResizeObserver(paint);
    observer.observe(lens);
    setPair(0);
    select(0);
    paint();
    return () => {
      clean.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      root.remove();
    };
  };
})();
