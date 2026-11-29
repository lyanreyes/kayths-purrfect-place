// ============================================================
//  Kayth's Purrfect Place — game logic
// ============================================================
(() => {
  const app = document.getElementById('app');
  document.getElementById('defs').innerHTML = window.SVG_DEFS + EXTRA_DEFS;
  const $ = (s, r = document) => r.querySelector(s);
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fx = Sound.fx;

  // ---------- constants ----------
  const SPEEDS = { slow: .5, normal: 1, fast: 2 };
  const MEALS = [{ h: 7, k: 'breakfast', food: 'longganisa' }, { h: 12, k: 'lunch', food: 'jolly-chicken' }, { h: 15, k: 'merienda', food: 'koko-milktea' }, { h: 19, k: 'dinner', food: 'trafo-pasta' }];
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const PET_IDS = ['nyla', 'tomy', 'bowy', 'chiki', 'yumi', 'robble', 'snow', 'scyla', 'ruka'];
  const PETS = {
    nyla: { name: 'Nyla', role: 'Fashion critic', who: "Kayth's cat", vb: '0 0 210 200', snd: 'mrrow', dream: '🎀', dreamT: 'Catch the dream ribbons with Nyla',
      lines: ['hmph. cute outfit.', 'pet me. now.', 'MRAOOOW 🎶', 'the pink one. trust me.', 'you look pretty, Kayth', "don't stop petting 😾", 'slay 💅'] },
    tomy: { name: 'Tomy', role: 'Love-note messenger', who: "Lyan's cat", vb: '0 0 210 200', snd: 'meow', dream: '🐟', dreamT: 'Feed Tomy the dream fishies',
      lines: ['food?? 🍽️', 'belly rub pls 🥺', 'Lyan says hi!', 'mew mew (hungry)', 'is that fries??', '*rolls over for belly rubs*'] },
    bowy: { name: 'Bowy', role: 'Delivery rider', who: 'charming boy', vb: '0 0 210 200', snd: 'meow', dream: '💖', dreamT: 'Collect hearts with Bowy',
      lines: ['hey cutie ♡', "your parcel's on the way! 🛵", "don't leave 🥺", '*follows you around*', 'you smell nice'] },
    chiki: { name: 'Chiki', role: 'Shy gardener', who: 'timid sweetie', vb: '0 0 210 200', snd: 'squeak', dream: '🌼', dreamT: 'Pick dream flowers with Chiki',
      lines: ['...h-hi', '*peeks*', '...thank you 🌼', 'i found a seed!', '*hides behind you*'] },
    yumi: { name: 'Yumi', role: 'Comfort buddy', who: 'old sleepy girl', vb: '0 0 210 200', snd: 'sigh', dream: '🐑', dreamT: 'Count sheep with Yumi',
      lines: ['stay with me?', 'sleep together? 🥺', 'MEAT?!', '*sleepy sigh*', 'i love you, Kayth', "you're doing great"] },
    robble: { name: 'Robble', role: 'Hype buddy', who: 'very big boy', vb: '0 0 240 220', snd: 'boof', dream: '🦴', dreamT: 'Catch floating bones with Robble',
      lines: ['hug? HUG. 🥺', '*leans on you*', 'BOOF! 🐾', "i'll carry your bags!", "you're the best!!"] },
    scyla: { name: 'Scyla', role: 'Mama cat', who: 'mom of the crew (except Nyla)', vb: '0 0 210 200', snd: 'mrrow', dream: '🐟', dreamT: 'Catch dream fishies with Mama Scyla',
      lines: ['kids, behave. 😾', 'my babies 🥺', 'did you eat yet, anak?', '*grooms the kittens*', 'mama knows best', '*protective stare*'] },
    ruka: { name: 'Ruka', role: 'Cuddle buddy', who: 'the cuddliest boy', vb: '0 0 210 200', snd: 'meow', dream: '☁️', dreamT: 'Cuddle in the clouds with Ruka',
      lines: ['cuddle? 🥺', '*sleeps on you*', 'warm... 💤', 'hold me pls', '*melts into your lap*', 'one more hug'] },
    snow: { name: 'Snow', role: 'Chaos agent', who: 'white menace', vb: '0 0 210 200', snd: 'meow', dream: '🧶', dreamT: "Catch Snow's yarn balls",
      lines: ["wasn't me 😇", '!!!', '*knocks something over*', 'zoom zoom ❄️', 'play with me!!'] },
  };
  const PET_FOOD = { scyla: 'a mama-sized tuna bowl', ruka: 'warm milk-free kitty treats', nyla: 'salmon pâté', tomy: 'a big bowl of kibble', bowy: 'tuna treats', chiki: 'a tiny treat', yumi: 'MEAT 🍖', robble: 'a giant bone', snow: 'crunchy treats' };

  // ---------- pet art ----------
  function petSVG(id, mood = 'n', cls = '') {
    const P = PETS[id];
    let s = '';
    const happy = mood === 'h';
    switch (id) {
      case 'nyla': s = `<use href="#nyla"/>` + (happy ? `<use href="#cat-eyes-happy"/>` : `<g style="--eyeg:var(--nylaeye)"><use href="#eyes-big"/></g>`); break;
      case 'tomy': s = `<use href="#tomy"/>` + (happy ? `<use href="#cat-eyes-happy"/>` : `<use href="#eyes-big"/>`); break;
      case 'bowy': s = `<use href="#bowy"/>` + (happy ? `<use href="#cat-eyes-happy"/>` : `<use href="#eyes-green"/>`); break;
      case 'chiki': s = `<use href="#chiki"/>` + (happy ? `<use href="#cat-eyes-happy"/>` : `<use href="#eyes-shy"/>`); break;
      case 'scyla': s = `<use href="#scyla"/>` + (happy ? `<use href="#cat-eyes-happy"/>` : `<use href="#eyes-green"/>`); break;
      case 'ruka': s = `<use href="#ruka"/>` + (happy ? `<use href="#cat-eyes-happy"/>` : `<use href="#eyes-big"/>`); break;
      case 'snow': s = `<use href="#snow"/>` + (happy ? `<use href="#cat-eyes-happy"/>` : `<g style="--eyeg:var(--snoweye)"><use href="#eyes-big"/></g>`); break;
      case 'yumi': s = `<use href="#yumi"/>` + (happy ? `<use href="#yumi-eyes-sleep"/>` : `<use href="#yumi-eyes"/>`); break;
      case 'robble': s = `<use href="#robble"/>` + (happy ? `<g fill="var(--robble)"><circle cx="98" cy="88" r="10"/><circle cx="142" cy="88" r="10"/></g><path class="thin" stroke-width="3" d="M90,90 Q98,82 106,90 M134,90 Q142,82 150,90"/>` : ''); break;
    }
    return `<svg viewBox="${P.vb}" class="${cls}">${s}</svg>`;
  }
  const LYAN = `<svg viewBox="-14 -20 228 320"><use href="#lyan"/><g transform="translate(146,166)"><use href="#bag-jolly"/></g><g transform="translate(14,150)"><use href="#milktea"/></g></svg>`;
  const FOOD_ALL = Object.assign({ 'meow-fries': { name: 'Large Fries', shop: "Meowdonald's", emoji: '🍟' } }, typeof FOOD !== 'undefined' ? FOOD : {});

  // ---------- state ----------
  let lastCoins = 0;
  let S = null, slot = 0, saveT = null, tickT = null, panel = null, panelArg = {}, modalOpen = false, quiet = false;
  let uidN = 1;
  const uid = () => 'i' + Date.now().toString(36) + (uidN++);
  const own = (catId) => { const c = CATALOG.find(x => x.id === catId) || CATALOG[0]; return { u: uid(), b: c.b, c1: c.c1, c2: c.c2, p: c.p }; };
  const ownBase = (b, c1, c2, p = '') => ({ u: uid(), b, c1, c2, p });

  function newState(mode) {
    const starter = [
      ownBase('t-offshoulder', '#FBE59A', '#FFFFFF'), ownBase('b-pleated', '#A9C5A0', '#FFFFFF'), ownBase('s-sneakers', '#FFFFFF', '#F7A8C0'),
      ownBase('n-pendant', '#E3C46E', '#FFFFFF'), ownBase('t-babytee', '#F7A8C0', '#FFFFFF'), ownBase('b-jeans', '#7FA3D6', '#E3C46E'),
      ownBase('s-maryjane', '#2B2328', '#E3C46E'), ownBase('g-mini', '#F7A8C0', '#FFFFFF'), ownBase('h-bow', '#F7A8C0', '#FFFFFF'),
      ownBase('d-pj', '#F7A8C0', '#FFFFFF', 'hearts'), ownBase('d-babydoll', '#A8D4EE', '#FFFFFF'),
    ];
    starter.push(ownBase('p-imeow17', '#BCCDB0', '#E3EEDD'));
    const eq = { top: starter[0].u, bottom: starter[1].u, shoes: starter[2].u, neck: starter[3].u, phone: starter[starter.length - 1].u };
    return {
      v: 1, name: 'Kayth', mode, coins: 1500, t: 6 * 60 + 57, lastReal: Date.now(), speed: 'normal', keep: true,
      set: { music: .5, sfx: .7, track: 'auto' },
      owned: starter, eq,
      look: { skin: '#F1C6A6', hair: 'sleek', hairColor: '#8E4226', lip: '#E7798F', blush: '#F9A3B8', blushAmt: .7, shadow: '', liner: false },
      wet: false, fits: [], week: {}, orders: [], parcels: [], garden: [null, null, null],
      pets: Object.fromEntries(PET_IDS.map(p => [p, { bond: 0, cd: -999 }])),
      letters: [], seen: [], visitsDone: [], pending: null, lastGift: '', streak: 0, freshDay: -1, mess: null, created: Date.now(),
    };
  }
  const keyOf = n => 'kpp-slot-' + n;
  function loadSlot(n) { try { return JSON.parse(localStorage.getItem(keyOf(n))); } catch (e) { return null; } }
  function save() { if (!S) return; S.lastReal = Date.now(); try { localStorage.setItem(keyOf(slot), JSON.stringify(S)); } catch (e) { } }
  function mark() { clearTimeout(saveT); saveT = setTimeout(save, 1200); }
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); else if (S) catchUp(); });

  const day = t => Math.floor(t / 1440), hourOf = t => Math.floor((t % 1440) / 60);
  const rich = () => S.mode === 'rich';
  const findOwned = u => S.owned.find(o => o.u === u);
  const eqItems = (eq = S.eq) => Object.fromEntries(Object.entries(eq).filter(([, u]) => u).map(([k, u]) => [k, findOwned(u)]).filter(([, v]) => v));
  function clockStr(t) {
    const h = hourOf(t), m = Math.floor(t % 60), h12 = (h % 12) || 12;
    const ic = h >= 21 || h < 5 ? '🌙' : h < 7 ? '🌅' : h < 17 ? '☀️' : h < 19 ? '🌇' : '🌆';
    return `${ic} Day ${day(t) + 1} · ${DAYS[day(t) % 7]} ${h12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
  }
  const coinStr = () => rich() ? '∞' : S.coins.toLocaleString();
  function addCoins(n, why) { if (rich()) return; S.coins += n; updHUD(); if (why) toast(`🪙 +${n} ${why}`); mark(); }
  const durStr = m => { m = Math.max(0, Math.round(m)); const h = Math.floor(m / 60); return h ? `${h}h ${m % 60}m` : `${m}m`; };

  // ---------- time ----------
  function startClock() {
    clearInterval(tickT);
    lastCoins = S.coins;
    tickT = setInterval(() => {
      if (!S || document.hidden) return; const a = S.t; S.t += SPEEDS[S.speed]; S.lastReal = Date.now(); advance(a, S.t); updHUD();
      S.stats.play = (S.stats.play || 0) + 1; const dc = S.coins - lastCoins; if (dc > 0) S.stats.earned = (S.stats.earned || 0) + dc; else if (dc < 0) S.stats.spent = (S.stats.spent || 0) - dc; lastCoins = S.coins;
      postureTick();
    }, 1000);
  }
  function catchUp() {
    if (!S || !S.keep) { if (S) S.lastReal = Date.now(); return; }
    const sec = (Date.now() - (S.lastReal || Date.now())) / 1000;
    if (sec > 3) { const a = S.t; S.t += Math.min(sec * SPEEDS[S.speed], 10080); quiet = true; advance(a, S.t); quiet = false; S.lastReal = Date.now(); afterQuiet(); }
  }
  function advance(a, b) {
    let arrived = 0;
    S.orders = S.orders.filter(o => { if (o.at <= b) { S.parcels.push(o.item); arrived++; return false; } return true; });
    if (arrived && !quiet) { toast(`📦 ${arrived > 1 ? arrived + ' parcels' : 'A parcel'} arrived! Bowy delivered it 🛵`); fx.ding(); renderParcel(); }
    const ha = Math.floor(a / 60), hb = Math.floor(b / 60);
    for (let h = ha + 1; h <= hb; h++) onHour(h);
    if (panel === 'shop' && Math.floor(a / 5) !== Math.floor(b / 5)) updOrders();
    if (panel === 'garden' && Math.floor(a / 10) !== Math.floor(b / 10)) rerender();
  }
  function onHour(abs) {
    const hr = abs % 24, d = Math.floor(abs / 24);
    const meal = MEALS.find(m => m.h === hr);
    if (meal) { const key = d + '-' + meal.k; if (!S.visitsDone.includes(key)) S.pending = { meal: meal.k, key, food: meal.food }; }
    if (hr === 6) { const wd = d % 7, fit = S.week[wd] && S.fits.find(f => f.id === S.week[wd]); if (fit) { wearFit(fit, true); if (!quiet) toast(`👗 Wearing today's planned fit: ${fit.name}`); } }
    if (hr === 10 && S.sunDay !== d && !quiet) { toast('☀️ No sunscreen yet! UV is strong today. Do your 🧴 skincare'); setTimeout(() => say('nyla', 'Nyla: sunscreen. NOW. ☀️😾'), 400); }
    if (hr === 18) {
      if (S.sunDay === d) S.tan = Math.max(0, +(S.tan - .03).toFixed(3));
      else { S.tan = Math.min(.35, +(S.tan + .05).toFixed(3)); if (!quiet) toast('🥺 No sunscreen today… your skin got a little sun-darkened. Wear SPF tomorrow!'); }
      if (!quiet) renderAvatar();
    }
    if (!S.mess && Math.random() < .1 && hr > 7 && hr < 22) { S.mess = { n: 0 }; if (!quiet) { renderMess(); fx.crash(); say('snow', "wasn't me 😇"); } }
    if (!quiet) {
      if (hr % 3 === 0) renderPets();
      updTint(); mark();
      if (S.pending) announceVisit();
    }
  }
  function afterQuiet() {
    if (!S.orders && !S.parcels) return;
    renderParcel(); renderPets(); renderMess(); updTint(); updHUD();
    if (S.parcels.length) toast(`📦 ${S.parcels.length} parcel${S.parcels.length > 1 ? 's' : ''} waiting at the door!`);
    if (S.pending) setTimeout(announceVisit, 600);
  }

  // ---------- UI helpers ----------
  let toastT;
  function toast(msg) {
    const old = $('.toast'); if (old) old.remove();
    const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; app.appendChild(d);
    clearTimeout(toastT); toastT = setTimeout(() => d.remove(), 2600);
  }
  function modal(html, cls = '') {
    closeModal(true);
    const bg = document.createElement('div'); bg.className = 'modal-bg'; bg.id = 'mbg';
    bg.innerHTML = `<div class="modal ${cls}">${html}</div>`;
    app.appendChild(bg); modalOpen = true;
    return bg.firstChild;
  }
  function closeModal(silent) {
    const m = $('#mbg'); if (m) m.remove(); modalOpen = false;
    if (!silent && S && S.pending && !panel) setTimeout(announceVisit, 500);
  }
  function hearts(x, y, ch = '💕') {
    const h = document.createElement('div'); h.className = 'hearts'; h.textContent = ch;
    h.style.left = x + 'px'; h.style.top = y + 'px'; app.appendChild(h); setTimeout(() => h.remove(), 1000);
  }
  function confetti(el) {
    const c = document.createElement('div'); c.className = 'confetti';
    const cols = ['#F7A8C0', '#A9C5A0', '#A8D4EE', '#FBE59A', '#CDB8F0'];
    c.innerHTML = Array.from({ length: 28 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % 5]};animation-delay:${Math.random() * .5}s"></i>`).join('');
    el.appendChild(c); setTimeout(() => c.remove(), 2200);
  }

  // ============================================================
  //  TITLE + SAVES
  // ============================================================
  function titleScreen() {
    S = null; panel = null; clearInterval(tickT);
    app.innerHTML = `<div class="screen title-screen" data-act="start">
      <svg class="bg" viewBox="0 0 360 720" preserveAspectRatio="xMidYMid slice"><use href="#start-bg"/></svg>
      <div class="title-wrap">
        <div class="t-small">Kayth's</div>
        <div class="t-big">Purrfect</div><div class="t-big g">Place</div>
        <div class="t-sub">with Nyla, Tomy &amp; friends 🐾</div>
      </div>
      <div class="tap">✨ tap to start ✨</div>
      <div class="title-pets">${petSVG('nyla', 'h')}${petSVG('tomy')}</div>
      <button class="install-btn" data-act="install">📲 Add to Home Screen</button><div class="credit">made with love by Lyan 💕</div>
    </div>`;
  }
  function savesScreen() {
    const slots = [1, 2, 3].map(n => {
      const d = loadSlot(n);
      if (!d) return `<button class="slot empty" data-act="newgame" data-n="${n}">＋ New game</button>`;
      const eq = Object.fromEntries(Object.entries(d.eq || {}).map(([k, u]) => [k, (d.owned || []).find(o => o.u === u)]).filter(([, v]) => v));
      return `<div class="slot"><button class="mini" data-act="load" data-n="${n}">${avatarSVG(eq, d.look, { wet: d.wet })}</button>
        <button class="info" data-act="load" data-n="${n}"><b>${esc(d.name)}</b>☀️ Day ${day(d.t) + 1} · 🪙 ${d.mode === 'rich' ? '∞' : d.coins.toLocaleString()}<br>👗 ${d.owned.length} items · 💌 ${d.letters.length} letters<br>
        <span class="tag ${d.mode === 'rich' ? 'rich' : ''}">${d.mode === 'rich' ? '💸 Rich Girl' : '🌸 Normal'}</span></button>
        <button class="del" data-act="delslot" data-n="${n}" title="Delete">🗑️</button></div>`;
    }).join('');
    app.innerHTML = `<div class="screen"><div class="blurbg"><svg viewBox="0 0 360 720" preserveAspectRatio="xMidYMid slice"><use href="#start-bg"/></svg></div>
      <div class="saves"><h2>Choose your save 💾</h2>${slots}
      <p class="muted" style="text-align:center">🐱 Nyla: "took you long enough."</p></div></div>`;
  }
  function pickMode(n) {
    modal(`<h3>New game 🌸</h3><p class="muted">Pick a money mode. You can change it anytime in Settings.</p>
      <div class="row" style="justify-content:center;gap:12px;margin:14px 0">
        <button class="btn p" style="padding:16px" data-act="create" data-n="${n}" data-mode="normal">🌸<br>Normal<br><small>earn Purrcoins</small></button>
        <button class="btn y" style="padding:16px" data-act="create" data-n="${n}" data-mode="rich">💸<br>Rich Girl<br><small>unlimited money</small></button>
      </div><button class="btn" data-act="close">Cancel</button>`);
  }
  function enterGame() {
    Sound.setVol('music', S.set.music); Sound.setVol('sfx', S.set.sfx);
    updTrack();
    catchUp();
    gameScreen();
    startClock();
    setTimeout(dailyGift, 500);
  }

  // ============================================================
  //  HOME ROOM
  // ============================================================
  function gameScreen() {
    panel = null;
    app.innerHTML = `<div class="screen">
      <div class="room" id="room" style="background:${S.room.wall}">${roomSVG(false)}<div class="tint" id="tint"></div></div>
      <div class="topbar">
        <div class="pill" id="coins">🪙 ${coinStr()}</div>
        <div class="pill clock" id="clock">${clockStr(S.t)}</div>
        <button class="icon-btn" id="sleepbtn" data-act="sleep" title="Sleep">🌙</button>
        <button class="icon-btn" data-act="panel" data-p="settings" title="Settings">⚙️</button>
      </div>
      <nav class="nav">
        <button data-act="panel" data-p="closet"><span class="e">${ic('closet')}</span>Closet</button>
        <button data-act="panel" data-p="glam"><span class="e">${ic('glam')}</span>Glam</button>
        <button class="shop" data-act="panel" data-p="shop"><span class="e">${ic('shop')}</span>Shop</button>
        <button data-act="panel" data-p="pets"><span class="e">${ic('pets')}</span>Pets</button>
        <button data-act="panel" data-p="more"><span class="e">${ic('more')}</span>More</button>
      </nav></div>`;
    renderAvatar(); renderPets(); renderParcel(); renderMess(); updTint(); updHUD();
  }
  function renderAvatar() {
    const g = $('#rm-avatar'); if (!g) return;
    g.innerHTML = `<g style="--skin:${LK().skin}">${avatarInner(eqItems(), LK(), { wet: S.wet, glow: glowing() })}</g>`;
  }
  function homePets() { const i = Math.floor(S.t / 180); return PET_IDS.map((_, k) => PET_IDS[(i * 2 + k) % PET_IDS.length]); }
  function visibleX() {
    const sv = $('#room svg'); if (!sv) return [0, 360];
    const r = sv.getBoundingClientRect(); if (!r.width) return [0, 360];
    const sc = Math.min(r.width / 360, r.height / 678), vw = r.width / sc;
    return [(360 - vw) / 2, 360 + (vw - 360) / 2];
  }
  function petSlots() {
    const [lo, hi] = visibleX(), N = PET_IDS.length;
    if (hi - lo < 420) return [{ x: 4, y: 424, s: .5 }, { x: 250, y: 430, s: .5 }];
    const out = [{ x: 8, y: 414, s: .44 }, { x: 252, y: 414, s: .44 }];
    for (let x = 8 - 96; x >= lo + 2; x -= 96) out.push({ x, y: 414, s: .44 });
    for (let x = 252 + 96; x + 88 <= hi - 2; x += 96) out.push({ x, y: 414, s: .44 });
    // front row, staggered between the back-row pets
    const need = N - out.length;
    if (need > 0) {
      const span = hi - lo - 16, step = Math.max(80, Math.min(110, span / need));
      const n = Math.min(need, Math.floor((span - 76) / step) + 1), start = lo + 8 + (span - 76 - (n - 1) * step) / 2;
      for (let i = 0; i < n; i++) out.push({ x: start + i * step, y: 482, s: .38 });
    }
    return out.slice(0, N);
  }
  function renderPets() {
    const g = $('#rm-pets'); if (!g) return;
    const ids = homePets(), slots = petSlots();
    g.innerHTML = slots.map((sl, i) => {
      const id = ids[i], P = PETS[id], pos = (S.petPos || {})[id]; if (pos) sl = Object.assign({}, sl, pos); const sc = (id === 'robble' ? .92 : 1) * sl.s, vb = P.vb.split(' ').map(Number);
      return `<g class="hot" data-act="petHome" data-id="${id}" transform="translate(${sl.x},${sl.y}) scale(${sc})"><g class="pet-idle" style="animation-delay:-${i * 1.3}s"><g class="wigw"><svg width="${vb[2]}" height="${vb[3]}" viewBox="${P.vb}" overflow="visible">${petSVG(id).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g></g></g>`;
    }).join('');
  }
  let rsT; window.addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => { if (S && $('#rm-pets')) { renderPets(); placeMessBubble(); } }, 200); });
  function renderParcel() {
    const g = $('#rm-parcel'); if (!g) return;
    const n = S.parcels.length;
    g.innerHTML = n ? `<g class="hot" data-act="unbox" transform="translate(138,474) scale(.56)"><g class="pet-idle"><use href="#box-body"/><path class="box line" d="M30,72 L48,56 L148,56 L130,72Z"/><path class="primary" d="M74,72 L92,56 L104,56 L86,72Z"/></g>
      <circle fill="var(--lip)" class="ol" cx="150" cy="44" r="16"/><text x="150" y="51" font-size="18" text-anchor="middle" font-weight="700" fill="#fff">${n}</text></g>` : '';
  }
  function placeMessBubble() {
    let mb = document.getElementById('messBubble');
    const room = $('#room'), hot = $('#rm-mess .hot');
    if (!S || !S.mess || !room || !hot) { if (mb) mb.remove(); return; }
    if (!mb) { mb = document.createElement('div'); mb.id = 'messBubble'; mb.className = 'soft-bubble'; mb.dataset.act = 'clean'; room.appendChild(mb); }
    mb.textContent = '❄️ Snow made a mess! Tap to clean 🧹';
    const g = hot.getBoundingClientRect(), rr = room.getBoundingClientRect();
    mb.style.left = Math.max(8, Math.min(rr.width - mb.offsetWidth - 8, g.left - rr.left + g.width / 2 - mb.offsetWidth / 2)) + 'px';
    mb.style.top = Math.max(60, g.top - rr.top - mb.offsetHeight - 12) + 'px';
  }
  function renderMess() {
    setTimeout(placeMessBubble, 0);
    const g = $('#rm-mess'); if (!g) return;
    g.innerHTML = S.mess ? `<g class="hot" data-act="clean" transform="translate(236,512) rotate(70)">
      <path class="primary ol" d="M-14,0 L14,0 L10,26 L-10,26Z"/><path fill="var(--secondary)" class="ol" d="M0,0 Q-10,-16 -4,-22 Q4,-12 0,0Z"/></g>
      <g fill="#6B4A33"><circle cx="262" cy="540" r="4"/><circle cx="276" cy="534" r="3"/><circle cx="286" cy="544" r="3.5"/><circle cx="250" cy="546" r="2.5"/></g>
` : '';
  }
  function updHUD() {
    const c = $('#coins'); if (c) c.textContent = '🪙 ' + coinStr();
    const k = $('#clock'); if (k) k.textContent = clockStr(S.t);
    const ch = document.getElementById('clk-h'), cm = document.getElementById('clk-m'); if (ch) { ch.setAttribute('transform', `rotate(${(S.t % 720) / 2})`); cm.setAttribute('transform', `rotate(${(S.t % 60) * 6})`); }
    const pc = $('.ph .coins'); if (pc) pc.textContent = '🪙 ' + coinStr();
  }
  function updTint() {
    const h = hourOf(S.t), t = $('#tint'); if (!t) return;
    let bg = 'transparent', sky = '#BFE3F5', sun = '#FFE38A';
    if (h >= 21 || h < 5) { bg = 'rgba(110,90,190,.16)'; sky = '#2B2F5A'; sun = '#F4F1C9'; }
    else if (h < 7) { bg = 'rgba(255,190,150,.14)'; sky = '#FFD6C2'; }
    else if (h >= 17 && h < 19) { bg = 'rgba(255,170,120,.16)'; sky = '#FFC3A0'; }
    else if (h >= 19) { bg = 'rgba(150,110,190,.12)'; sky = '#9A86C9'; }
    t.style.background = bg;
    const s = $('#rm-sky'); if (s) s.setAttribute('fill', sky);
    const su = $('#rm-sun'); if (su) su.setAttribute('fill', sun);
    updTrack();
  }
  function updTrack() {
    if (!S) return;
    let t = S.set.track;
    if (t === 'auto') { const h = hourOf(S.t); t = (h >= 21 || h < 5) ? 'moon' : h < 11 ? 'garden' : h < 17 ? 'petal' : 'cafe'; }
    Sound.setTrack(t);
  }
  function say(id, text, targetSel) {
    const old = $('.bubble'); if (old) old.remove();
    const room = $('.room'); if (!room) return;
    const el = targetSel ? $(targetSel) : $(`[data-act="petHome"][data-id="${id}"]`);
    const b = document.createElement('div'); b.className = 'bubble';
    b.textContent = (id ? (PETS[id] ? '' : '') : '') + text;
    room.appendChild(b);
    const rr = room.getBoundingClientRect();
    if (el) { const r = el.getBoundingClientRect(); b.style.left = Math.max(6, Math.min(rr.width - b.offsetWidth - 6, r.left - rr.left)) + 'px'; b.style.top = Math.max(60, r.top - rr.top - b.offsetHeight - 10) + 'px'; }
    else { b.style.left = '20px'; b.style.top = '30%'; }
    setTimeout(() => b.remove(), 2600);
  }

  // ============================================================
  //  PANELS
  // ============================================================
  function openPanel(p, arg = {}) { panel = p; panelArg = Object.assign({}, arg); renderPanel(); if (innerWidth >= 1100) renderPets(); }
  function closePanel() { const el = $('.panel'); if (el) el.remove(); panel = null; renderAvatar(); renderParcel(); renderPets(); if (S.pending) setTimeout(announceVisit, 400); }
  const TITLES = { closet: '👗 Purrfect Closet', shop: '🛍️ Nyla & Tomy Mart', glam: '💄 Glam Station', pets: '🐾 The Pet Crew', more: '✨ More', garden: "🌱 Chiki's Garden", letters: '💌 Letter Box', settings: '⚙️ Settings', decorate: '🏠 Decorate', photos: '🖼️ Gallery', date: '💕 Date with Lyan', games: '🎮 Mini Games', pantry: '🍬 Pantry', stats: '📊 Statistics' };
  function renderPanel() {
    if (!panel) return;
    let el = $('.panel');
    const scroll = el ? $('.pb', el).scrollTop : 0;
    if (!el) { el = document.createElement('div'); el.className = 'panel'; app.querySelector('.screen').appendChild(el); }
    const body = ({ closet: closetHTML, shop: shopHTML, glam: glamHTML, pets: petsHTML, more: moreHTML, garden: gardenHTML, letters: lettersHTML, settings: settingsHTML, decorate: decorateHTML, photos: photosHTML, date: dateHTML, games: gamesHTML, pantry: pantryHTML, stats: statsHTML })[panel]();
    el.innerHTML = `<div class="ph"><h3>${TITLES[panel]}</h3><span class="coins">🪙 ${coinStr()}</span><button class="x" data-act="closePanel">✕</button></div><div class="pb">${body}</div>`;
    if (panelArg.keepScroll) $('.pb', el).scrollTop = scroll;
    panelArg.keepScroll = false;
  }
  const rerender = () => { panelArg.keepScroll = true; renderPanel(); };

  // ---------- CLOSET ----------
  function closetHTML() {
    const tab = panelArg.tab || 'wardrobe', cat = panelArg.cat || 'top';
    let h = `<div class="closet-top"><div class="preview">${avatarSVG(eqItems(), LK(), { wet: S.wet })}</div>
      <div class="side-btns"><button class="btn g" data-act="saveFit">💾 Save fit</button><button class="btn" data-act="surprise">🎲 Surprise me</button>
      <button class="btn" data-act="mirror">📸 Mirror pic</button><button class="btn" data-act="undress" data-cat="${cat}">↩️ Take off</button></div></div>
      <div class="chips">${[['wardrobe', '👗 Wardrobe'], ['lookbook', '💖 Lookbook'], ['week', '📅 Week']].map(([k, n]) => `<button class="chip g ${tab === k ? 'on' : ''}" data-act="ctab" data-tab="${k}">${n}</button>`).join('')}</div>`;
    if (tab === 'wardrobe') {
      h += `<div class="cat-grid">${CATS.map(([k, n, e]) => `<button class="chip ${cat === k ? 'on' : ''}" data-act="ccat" data-cat="${k}"><span class="ce">${e}</span>${n}</button>`).join('')}</div>`;
      if (cat === 'phone') h += `<button class="btn p w" style="margin-bottom:10px" data-act="studio">✨ Open Case Studio</button>`;
      const items = S.owned.filter(o => BASE[o.b] && BASE[o.b].cat === cat);
      if (!items.length) h += `<p class="muted" style="text-align:center;margin:30px">Nothing here yet! Visit the 🛍️ Shop 💕</p>`;
      h += `<div class="grid">${items.map(o => { const on = Object.values(S.eq).includes(o.u); return `<div class="card ${on ? 'on' : ''}" data-act="equip" data-u="${o.u}">
        ${on ? '<span class="chk">✓</span>' : ''}<button class="dye" data-act="dye" data-u="${o.u}" title="Recolor">🎨</button>
        <div class="th">${thumbSVG(o, S.look.skin)}</div><div class="nm">${esc((o.p ? PATTERN_NAMES[o.p] + ' ' : '') + BASE[o.b].name)}</div></div>`; }).join('')}</div>`;
    } else if (tab === 'lookbook') {
      h += S.fits.length ? S.fits.map(f => `<div class="fit"><div class="mini">${avatarSVG(fitItems(f), LK())}</div><div class="info"><b>${esc(f.name)}</b><div class="muted">${(f.tags || []).map(t => '#' + esc(t)).join(' ')}</div></div>
        <button class="btn g" data-act="wearFit" data-id="${f.id}">Wear</button><button class="del" data-act="delFit" data-id="${f.id}">🗑️</button></div>`).join('')
        : `<p class="muted" style="text-align:center;margin:30px">No saved fits yet. Style yourself and tap 💾 Save fit!</p>`;
    } else {
      const today = day(S.t) % 7;
      h += `<p class="muted">Plan a fit for each day. On that morning you'll wear it automatically ✨</p>` + DAYS.map((d, i) => `<div class="week-row ${i === today ? 'today' : ''}"><b>${d}${i === today ? ' ⭐' : ''}</b>
        <select data-act="planDay" data-d="${i}"><option value="">— no plan —</option>${S.fits.map(f => `<option value="${f.id}" ${S.week[i] === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}</select>
        ${S.week[i] ? `<button class="btn" data-act="wearFit" data-id="${S.week[i]}">Wear</button>` : ''}</div>`).join('');
    }
    return h;
  }
  const fitItems = f => Object.fromEntries(Object.entries(f.eq).map(([k, u]) => [k, findOwned(u)]).filter(([, v]) => v));
  function equip(u) {
    const o = findOwned(u); if (!o) return;
    const cat = BASE[o.b].cat;
    if (S.eq[cat] === u) { delete S.eq[cat]; fx.bloop(); }
    else {
      S.eq[cat] = u; fx.swish();
      if (cat === 'dress') { delete S.eq.top; delete S.eq.bottom; }
      if (cat === 'top' || cat === 'bottom') delete S.eq.dress;
    }
    mark(); rerender();
    if (Math.random() < .25) toast(`🐱 Nyla: "${pick(['slay 💅', 'hmm. cute.', 'the pink one. trust me.', 'acceptable.', 'ok wow 😳'])}"`);
  }
  function surprise() {
    const by = c => S.owned.filter(o => BASE[o.b] && BASE[o.b].cat === c);
    const one = c => { const a = by(c); return a.length ? pick(a).u : undefined; };
    const eq = {};
    if (by('dress').length && Math.random() < .3) eq.dress = one('dress'); else { eq.top = one('top'); eq.bottom = one('bottom'); }
    eq.shoes = one('shoes');
    if (Math.random() < .6) eq.bag = one('bag');
    if (Math.random() < .5) eq.head = one('head');
    if (Math.random() < .6) eq.neck = one('neck');
    if (Math.random() < .2) eq.face = one('face');
    Object.keys(eq).forEach(k => eq[k] === undefined && delete eq[k]);
    S.eq = eq; fx.sparkle(); mark(); rerender();
  }
  function saveFitModal() {
    const m = modal(`<h3>💾 Save this fit</h3><div class="row" style="align-items:flex-start;gap:12px">
      <div style="width:110px;background:var(--wall);border-radius:14px;flex:none">${avatarSVG(eqItems(), LK())}</div>
      <div style="flex:1;text-align:left"><div class="label">Name</div><input class="inp" id="fitName" maxlength="28" value="Fit #${S.fits.length + 1}">
      <div class="label">Wear it on</div><div class="row wrap" id="fitDays">${DAYS.map((d, i) => `<button class="chip" data-act="togDay" data-d="${i}">${d}</button>`).join('')}</div>
      <div class="label">Tags</div><input class="inp" id="fitTags" placeholder="school, date, cute"></div></div>
      <div class="row" style="margin-top:14px"><button class="btn" data-act="close">Cancel</button><button class="btn g w" data-act="doSaveFit">Save to Lookbook 💖</button></div>`);
    setTimeout(() => $('#fitName', m).select(), 50);
  }
  function wearFit(f, silent) {
    const eq = {}; Object.entries(f.eq).forEach(([k, u]) => { if (findOwned(u)) eq[k] = u; });
    S.eq = eq; if (!silent) fx.sparkle(); mark(); renderAvatar();
  }

  // ---------- RECOLOR ----------
  let dye = null;
  function dyeModal(u) {
    const o = findOwned(u); if (!o) return;
    dye = { u, c1: o.c1, c2: o.c2, p: o.p };
    drawDye();
  }
  function drawDye() {
    const o = findOwned(dye.u), b = BASE[o.b];
    const sw = (z) => `<div class="swatches">${COLORS.map(([n, c]) => `<button class="sw ${dye[z].toLowerCase() === c.toLowerCase() ? 'on' : ''}" style="background:${c}" title="${n}" data-act="dyeSet" data-z="${z}" data-c="${c}"></button>`).join('')}
      <label class="sw custom" title="Any color"><input type="color" value="${dye[z]}" data-act="dyeCustom" data-z="${z}"></label></div>`;
    const prev = { u: 'x', b: o.b, c1: dye.c1, c2: dye.c2, p: dye.p };
    modal(`<h3>🎨 Customize</h3><div class="big" style="background:var(--wall);border-radius:16px;padding:6px" id="dyePrev">${thumbSVG(prev, S.look.skin)}</div>
      <div class="label">Main color</div>${sw('c1')}<div class="label">Detail color</div>${sw('c2')}
      ${b.patOK ? `<div class="label">Print</div><div class="chips" style="flex-wrap:wrap">${['', ...PATTERNS].map(p => `<button class="chip ${dye.p === p ? 'on' : ''}" data-act="dyePat" data-p="${p}">${p ? PATTERN_NAMES[p] : 'Solid'}</button>`).join('')}</div>` : ''}
      <div class="row" style="margin-top:12px"><button class="btn" data-act="close">Cancel</button><button class="btn" data-act="dyeCopy">Save as copy</button><button class="btn p w" data-act="dyeSave">Save 💕</button></div>`);
  }

  // ---------- SHOP ----------
  function dealsFor(d) { let s = (d + 11) * 9301; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; const out = []; while (out.length < 8) { const i = Math.floor(r() * CATALOG.length); if (!out.includes(i) && !BASE[CATALOG[i].b].luxe) out.push(i); } return out.map(i => [CATALOG[i], 40 + Math.floor(r() * 3) * 10]); }
  function priceOf(c) { const d = dealsFor(day(S.t)).find(([x]) => x.id === c.id); return d ? [Math.round(c.price * (100 - d[1]) / 100), c.price, d[1]] : [c.price, 0, 0]; }
  function shopHTML() {
    const cat = panelArg.cat || 'deals', page = panelArg.page || 1;
    let list;
    if (cat === 'deals') list = dealsFor(day(S.t)).map(([c]) => c);
    else if (cat === 'luxe') list = CATALOG.filter(c => BASE[c.b].luxe);
    else if (cat === 'snack') list = SNACKS;
    else list = CATALOG.filter(c => BASE[c.b].cat === cat && !BASE[c.b].luxe);
    const shown = list.slice(0, page * 24);
    const cartTot = S.cart.reduce((t, id) => { const c_ = CATALOG.find(x => x.id === id); return t + (c_ ? priceOf(c_)[0] : 0); }, 0);
    let h = `${S.cart.length ? `<button class="btn p w" style="margin-bottom:10px" data-act="cartOpen">🛒 Cart (${S.cart.length}) · 🪙${rich() ? '0 💸' : cartTot.toLocaleString()} → Checkout</button>` : ''}<div id="orders">${ordersHTML()}</div>
      <div class="cat-grid">${[['deals', 'Deals', '⚡'], ['luxe', 'Luxe', '✨'], ...SHOP_CATS].map(([k, n, e]) => `<button class="chip ${cat === k ? 'on' : ''}" data-act="scat" data-cat="${k}"><span class="ce">${e}</span>${n}</button>`).join('')}</div>
      ${cat === 'deals' ? `<p class="muted">⚡ Today's flash sale (new deals every in-game day)</p>` : cat === 'luxe' ? `<p class="muted">✨ Luxe Boutique: dream bags with a fancy unboxing</p>` : `<p class="muted">${list.length} items · every one can be recolored 🎨</p>`}
      ${cat === 'deals' ? `<p class="muted" style="text-align:right;margin-top:-6px">💕 ${ITEM_TOTAL} items in the whole store</p>` : ''}
      <div class="grid">${shown.map(c => { if (cat === 'snack') return `<div class="card" data-act="snack" data-id="${c.id}">${S.pantry[c.id] ? `<span class="own">×${S.pantry[c.id]}</span>` : ''}<div class="th" style="font-size:48px">${c.e}</div><div class="nm">${esc(c.name)}</div><div class="pr">🪙${c.price}</div></div>`;
        const [pr, was, off] = priceOf(c); const n = S.owned.filter(o => o.b === c.b).length; const b = BASE[c.b];
        return `<div class="card" data-act="product" data-id="${c.id}">${off ? `<span class="sale">-${off}%</span>` : ''}${n ? `<span class="own">✓${n}</span>` : ''}
        <div class="th">${thumbSVG({ b: c.b, c1: c.c1, c2: c.c2, p: c.p }, S.look.skin)}</div>${b.brand ? `<div class="brand">${b.brand.toUpperCase()}</div>` : ''}<div class="nm">${esc(c.color === 'Signature' ? c.name : c.color + ' ' + c.name)}</div>
        <div class="pr">🪙${pr.toLocaleString()} ${was ? `<s>${was}</s>` : ''}</div></div>`; }).join('')}</div>
      ${shown.length < list.length ? `<button class="btn load" data-act="more">Load more (${list.length - shown.length})</button>` : ''}`;
    return h;
  }
  function ordersHTML() {
    if (!S.orders.length && !S.parcels.length) return '';
    const next = S.orders.length ? Math.min(...S.orders.map(o => o.at)) - S.t : 0;
    return `<div class="orders">🛵 ${S.orders.length ? `Bowy is delivering <b>${S.orders.length}</b> order${S.orders.length > 1 ? 's' : ''} · next in <b>${durStr(next)}</b>` : ''}
      ${S.parcels.length ? `<div>📦 <b>${S.parcels.length}</b> parcel${S.parcels.length > 1 ? 's' : ''} waiting at home! <button class="btn p" style="padding:3px 10px;font-size:12px" data-act="unbox">Open</button>${S.parcels.length > 1 ? ` <button class="btn y" style="padding:3px 10px;font-size:12px" data-act="openAll">Open all ✨</button>` : ''}</div>` : ''}</div>`;
  }
  function updOrders() { const o = $('#orders'); if (o) o.innerHTML = ordersHTML(); }
  function productModal(id) {
    const c = CATALOG.find(x => x.id === id); if (!c) return;
    const b = BASE[c.b], [pr, was] = priceOf(c);
    const tmp = { u: 'try', b: c.b, c1: c.c1, c2: c.c2, p: c.p };
    if (b.cat === 'decor' || b.cat === 'beauty') {
      const info = b.cat === 'decor' ? `Goes on your ${({ desk: 'vanity top', sill: 'window sill', wall: 'wall', floor: 'floor', rug: 'floor (rug)' })[b.spot]} · place it in 🏠 Decorate` : (b.kind in SKIN_KINDS ? `Skincare · ${SKIN_KINDS[b.kind]} step` : `Makeup · adds this shade to your Glam Station`);
      modal(`<div style="background:var(--wall);border-radius:16px;padding:10px;max-width:240px;margin:auto">${thumbSVG(tmp, LK().skin)}</div>${b.brand ? `<div style="margin-top:10px;font-weight:700;letter-spacing:1px;color:#8E6A2E">${b.brand.toUpperCase()}</div>` : ''}<h3>${esc(c.color === 'Signature' ? c.name : c.color + ' ' + c.name)}</h3><div class="muted">${info}</div>
        <div style="font-size:24px;font-weight:700;color:#D9455F;margin:8px 0">🪙${rich() ? '0 💸' : pr.toLocaleString()} ${was && !rich() ? `<s style="font-size:14px;color:#8a7b86">${was}</s>` : ''}</div>
        <div class="row"><button class="btn" data-act="close">Back</button><button class="btn y w" data-act="addCart" data-id="${c.id}">＋ Cart</button><button class="btn p w" data-act="buy" data-id="${c.id}">Buy now</button></div>`);
      return;
    }
    const tryEq = eqItems();
    tryEq[b.cat] = tmp; if (b.cat === 'dress') { delete tryEq.top; delete tryEq.bottom; } if (b.cat === 'top' || b.cat === 'bottom') delete tryEq.dress;
    const h = hashStr(c.id);
    modal(`<div class="row" style="gap:10px;align-items:stretch"><div style="flex:1;background:var(--wall);border-radius:16px">${avatarSVG(tryEq, LK())}</div>
      <div style="flex:1;display:grid;place-items:center;background:var(--cream);border-radius:16px">${thumbSVG(tmp, S.look.skin)}</div></div>
      ${b.brand ? `<div class="brand" style="margin-top:10px;font-weight:700;letter-spacing:1px;color:#8E6A2E">${b.brand.toUpperCase()}</div>` : ''}
      <h3>${esc(c.color === 'Signature' ? c.name : c.color + ' ' + c.name)}</h3>
      <div class="muted">⭐ ${(4.5 + (h % 5) / 10).toFixed(1)} · ${((h % 90) / 10 + .3).toFixed(1)}k sold · Free shipping 🛵</div>
      <div style="font-size:24px;font-weight:700;color:#D9455F;margin:8px 0">🪙${rich() ? '0 <s style="font-size:14px;color:#8a7b86">' + pr.toLocaleString() + '</s> 💸' : pr.toLocaleString()} ${was && !rich() ? `<s style="font-size:14px;color:#8a7b86">${was}</s>` : ''}</div>
      <p class="muted">You can recolor it in your closet after it arrives 🎨</p>
      <div class="row"><button class="btn" data-act="close">Back</button><button class="btn y w" data-act="addCart" data-id="${c.id}">＋ Cart</button><button class="btn p w" data-act="buy" data-id="${c.id}">Buy now</button></div>`);
  }
  function buy(id) {
    const c = CATALOG.find(x => x.id === id), [pr] = priceOf(c);
    if (!rich() && S.coins < pr) { fx.error(); toast('Not enough Purrcoins 🥺 Pet the cats or tend the garden to earn more!'); return; }
    if (!rich()) S.coins -= pr;
    const luxe = BASE[c.b].luxe;
    S.orders.push({ at: S.t + (luxe ? rand(120, 240) : rand(60, 180)), item: { u: uid(), b: c.b, c1: c.c1, c2: c.c2, p: c.p } });
    S.stats.bought = (S.stats.bought || 0) + 1; fx.kaching(); closeModal(true); updHUD(); rerender(); mark();
    toast(`Order placed! Bowy is on the way 🛵 (${durStr(S.orders[S.orders.length - 1].at - S.t)})`);
  }

  // ---------- UNBOXING: shake → ✂️ cut tape → pop bubble wrap → reveal ----------
  let ub = null;
  function unbox() {
    if (!S.parcels.length) return;
    const item = S.parcels[0], luxe = !!BASE[item.b].luxe;
    ub = { stage: 'box', item, luxe, cut: new Set(), popped: 0, bubbles: 24, down: false };
    modal(`<h3>${luxe ? '✨ A luxe delivery!' : '📦 Your parcel is here!'}</h3><p class="muted" id="ubTxt">Tap the box to shake it!</p>
      <div class="scene ubscene" id="ubScene">${ubSVG()}<div class="scissor" id="ubSc">✂️</div></div>
      <div class="progress" id="ubProg" style="visibility:hidden"><i style="width:0%"></i></div>
      <div id="ubOut"></div><button class="btn" style="margin-top:6px;font-size:12px;padding:5px 12px" data-act="ubSkip">Skip ⏩</button>`);
    const sc = $('#ubScene');
    sc.addEventListener('pointerdown', e => { ub && (ub.down = true); ubPointer(e, true); });
    sc.addEventListener('pointermove', e => ubPointer(e, false));
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => sc.addEventListener(ev, () => { if (ub) ub.down = false; const s_ = $('#ubSc'); if (s_) s_.style.opacity = 0; }));
  }
  const kraft = l => l ? '#2B2328' : 'var(--box)';
  function ubSVG() {
    const L = ub.luxe, tape = L ? '#F7A8C0' : '#E9C98E';
    if (ub.stage === 'box' || ub.stage === 'cut') {
      const cutPath = [...ub.cut].sort((a, b) => a - b).map(i => `<path d="M${40 + i * 20},130 h20" stroke="${INK}" stroke-width="2.5" stroke-dasharray="4 3"/>`).join('');
      return `<svg viewBox="0 0 300 260" class="${ub.stage === 'box' ? 'ubshake' : ''}">
        <rect x="40" y="30" width="220" height="200" rx="10" fill="${kraft(L)}" class="ol"/>
        <path d="M150,30 V230" stroke="${INK}" stroke-width="2" opacity=".25"/>
        <rect x="28" y="116" width="244" height="28" rx="4" fill="${tape}" opacity=".92" class="ol" stroke-width="2"/>
        ${L ? `<path d="M150,130 q-28,-34 -36,-8 q6,18 36,8Z M150,130 q28,-34 36,-8 q-6,18 -36,8Z" fill="#F7A8C0" class="ol" stroke-width="2"/><circle cx="150" cy="130" r="7" fill="#E98CA8" class="ol" stroke-width="2"/>` : `<rect x="64" y="48" width="74" height="46" rx="4" fill="#fff" class="ol" stroke-width="2"/><path d="M72,62 H128 M72,72 H116 M72,82 H100" stroke="${INK}" stroke-width="2" opacity=".4"/><text x="222" y="80" font-size="22">🐾</text>`}
        ${L ? '<text x="150" y="200" font-size="16" text-anchor="middle" fill="#E3C46E" font-weight="700">✦ LUXE ✦</text>' : '<text x="200" y="206" font-size="13" font-weight="700" opacity=".5">FRAGILE ♡</text>'}
        ${cutPath}</svg>`;
    }
    // open box with bubble wrap / tissue
    const cols = 6, rows = 4, bw = 30;
    let bub = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c, x = 66 + c * bw + (r % 2) * 8, y = 74 + r * 34;
      bub += `<circle class="bub${ub.pop && ub.pop[i] ? ' popped' : ''}" data-i="${i}" cx="${x}" cy="${y}" r="13"/>`;
    }
    return `<svg viewBox="0 0 300 260">
      <path d="M40,50 L8,20 L40,20Z" fill="${kraft(L)}" class="ol"/><path d="M260,50 L292,20 L260,20Z" fill="${kraft(L)}" class="ol"/>
      <rect x="40" y="40" width="220" height="190" rx="10" fill="${kraft(L)}" class="ol"/>
      <rect x="52" y="52" width="196" height="166" rx="6" fill="${L ? '#1E181C' : '#B98E5C'}"/>
      ${L ? '<path d="M52,60 Q100,40 150,62 Q200,40 248,60 V120 H52Z" fill="#F7C6D9" opacity=".9"/>' : ''}
      <rect x="54" y="56" width="192" height="140" rx="8" fill="#E8F4FF" opacity=".55"/>
      <g class="bubs">${bub}</g></svg>`;
  }
  function ubPointer(e, isDown) {
    if (!ub) return;
    const sc = $('#ubScene'), r = sc.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 300, y = (e.clientY - r.top) / r.height * 260;
    if (ub.stage === 'box' && isDown) {
      fx.bloop(); ub.shakes = (ub.shakes || 0) + 1;
      sc.querySelector('svg').classList.remove('shake'); void sc.offsetWidth; sc.querySelector('svg').classList.add('shake');
      if (ub.shakes >= 2) { ub.stage = 'cut'; sc.querySelector('svg').outerHTML = ubSVG(); $('#ubTxt').textContent = ub.luxe ? '✂️ Swipe across the ribbon to cut it!' : '✂️ Swipe along the tape to cut it open!'; $('#ubProg').style.visibility = 'visible'; }
      return;
    }
    if (ub.stage === 'cut') {
      const s_ = $('#ubSc'); s_.style.opacity = 1; s_.style.left = (e.clientX - r.left) + 'px'; s_.style.top = (e.clientY - r.top) + 'px';
      if (!(ub.down || isDown) || y < 96 || y > 164) return;
      const seg = Math.floor((x - 40) / 20);
      if (seg >= 0 && seg < 11 && !ub.cut.has(seg)) {
        ub.cut.add(seg); fx.whoosh();
        sc.querySelector('svg').outerHTML = ubSVG();
        $('#ubProg i').style.width = (ub.cut.size / 11 * 100) + '%';
        if (ub.cut.size >= 10) {
          fx.rip(); ub.stage = 'wrap'; ub.pop = {};
          setTimeout(() => { if (!ub) return; sc.querySelector('svg').outerHTML = ubSVG(); $('#ubTxt').textContent = ub.luxe ? '🫧 Pop the bubble wrap under the tissue!' : '🫧 Pop the bubble wrap! (drag your finger too)'; $('#ubProg i').style.width = '0%'; }, 250);
        }
      }
      return;
    }
    if (ub.stage === 'wrap' && (ub.down || isDown)) {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (el && el.classList && el.classList.contains('bub') && !el.classList.contains('popped')) {
        el.classList.add('popped'); ub.pop[el.dataset.i] = 1; ub.popped++;
        Sound.fx.pop(); if (Math.random() < .3) setTimeout(() => fx.tab(), 40);
        $('#ubProg i').style.width = (ub.popped / ub.bubbles * 100) + '%';
        if (ub.popped >= 18) ubReveal();
      }
    }
  }
  function ubReveal() {
    if (!ub || ub.stage === 'done') return;
    ub.stage = 'done';
    const it = S.parcels.shift(); S.owned.push(it); S.stats.opened = (S.stats.opened || 0) + 1; mark(); renderParcel();
    fx.fanfare(); setTimeout(() => fx.sparkle(), 300);
    const b = BASE[it.b], luxe = ub.luxe;
    $('#ubTxt').textContent = luxe ? 'Dust bag ✓ Tissue paper ✓ Authenticity card ✓' : 'Ta-da! 🎉';
    $('#ubProg').style.visibility = 'hidden';
    const sc = $('#ubScene'); sc.querySelector('svg').style.opacity = .35;
    sc.insertAdjacentHTML('beforeend', `<div class="ubitem">${thumbSVG(it, LK().skin)}</div>`);
    $('#ubOut').innerHTML = `<h3>${b.brand ? b.brand + ' · ' : ''}${esc(b.name)}</h3>${luxe ? `<div class="letter" style="font-size:20px;line-height:26px;min-height:0">Certificate of Authenticity ✦<br>This piece belongs to <b>${esc(S.name)}</b> 💕</div>` : ''}
      <p class="muted">🐱 ${pick(['Nyla', 'Snow', 'Tomy', 'Bowy'])} immediately sits in the empty box. "mine."</p>
      <div class="row"><button class="btn" data-act="close">Yay! 💕</button><button class="btn p w" data-act="wearNew" data-u="${it.u}">${b.cat === 'decor' ? 'Place it 🏠' : b.cat === 'beauty' ? 'Use it 🧴' : b.cat === 'snack' ? 'Yum' : 'Wear it now ✨'}</button></div>
      ${S.parcels.length ? `<div class="row" style="margin-top:8px"><button class="btn w" data-act="unbox">📦 Next (${S.parcels.length} left)</button>${S.parcels.length > 1 ? `<button class="btn y w" data-act="openAll">Open all ✨</button>` : ''}</div>` : ''}`;
    const skip = $('[data-act=ubSkip]'); if (skip) skip.remove();
    confetti($('.modal'));
    ub = null;
  }
  function ubSkip() { if (!ub) return; if (ub.stage !== 'done') ubReveal(); }

  // ---------- GLAM ----------
  function glamHTML() {
    const tab = panelArg.tab || 'hair', L = S.look;
    const sw = (list, key, extra = '') => `<div class="swatches">${list.map(c => `<button class="sw ${c ? '' : 'none'} ${(L[key] || '') === c ? 'on' : ''}" style="${c ? 'background:' + c : ''}" data-act="look" data-k="${key}" data-v="${c}"></button>`).join('')}${extra}</div>`;
    const custom = key => `<label class="sw custom" title="Any color"><input type="color" value="${L[key] || '#ffffff'}" data-act="lookCustom" data-k="${key}"></label>`;
    let h = `<div class="closet-top"><div class="preview">${avatarSVG(eqItems(), L, { wet: S.wet, vb: '30 0 140 150' })}</div></div>`;
    if (S.sunDay !== day(S.t) && hourOf(S.t) >= 7 && hourOf(S.t) < 18) h += `<div class="wet-banner" style="background:#FFF4CF">☀️ No sunscreen yet today! <button class="btn y" style="padding:4px 10px" data-act="skincare">🧴 Apply</button></div>`;
    if (S.wet) h += `<div class="wet-banner">💦 Your hair is wet!<br><button class="btn p" style="margin-top:8px" data-act="dry">💨 Use the Airwhirl Styler</button></div>`;
    h += `<div class="chips">${[['hair', '💇‍♀️ Hair'], ['makeup', '💄 Makeup'], ['skin', '🌸 Skin']].map(([k, n]) => `<button class="chip ${tab === k ? 'on' : ''}" data-act="gtab" data-tab="${k}">${n}</button>`).join('')}</div>`;
    if (tab === 'hair') {
      h += `<div class="sec">Style</div><div class="grid">${HAIR_IDS.map(id => `<div class="card hair-th ${L.hair === id ? 'on' : ''}" data-act="look" data-k="hair" data-v="${id}">
        <div class="th">${avatarSVG({}, Object.assign({}, L, { hair: id }), { vb: '34 0 132 120' })}</div><div class="nm">${HAIR[id].name}</div></div>`).join('')}</div>
        <div class="sec">Color</div>${sw(HAIR_COLORS, 'hairColor', custom('hairColor'))}`;
    } else if (tab === 'makeup') {
      const mine = k => S.owned.filter(o => BASE[o.b].beauty && BASE[o.b].kind === k).map(o => o.c1);
      const uniq = a => [...new Set(a.map(x => x.toUpperCase()))];
      h += `<p class="muted">💄 Shades from makeup you buy in the shop show up here too!</p><div class="sec">Lips</div>${sw(uniq(LIP_COLORS.concat(mine('lip'))), 'lip', custom('lip'))}
        <div class="sec">Blush</div>${sw(uniq(BLUSH_COLORS.concat(mine('blush'))), 'blush', custom('blush'))}<input type="range" min="0" max="1" step=".05" value="${L.blushAmt}" data-act="blushAmt">
        <div class="sec">Eyeshadow</div>${sw([''].concat(uniq(SHADOW_COLORS.slice(1).concat(mine('shadow')))), 'shadow', custom('shadow'))}
        <div class="sec">Eyeliner</div><div class="seg"><button class="${!L.liner ? 'on' : ''}" data-act="look" data-k="liner" data-v="">None</button><button class="${L.liner ? 'on' : ''}" data-act="look" data-k="liner" data-v="1">Winged</button></div>`;
    } else {
      h += `<div class="sec">Skin tone</div>${sw(SKIN_TONES, 'skin', custom('skin'))}
        <div class="sec">☀️ Sun protection</div><div class="box">${S.tan > .01 ? `<b>Sun damage: ${Math.round(S.tan / .35 * 100)}%</b><div class="progress"><i style="width:${S.tan / .35 * 100}%;background:#E9A35E"></i></div><p class="muted">Skipping sunscreen darkens your skin a little each day. Wear SPF every morning and it slowly heals 💕</p>` : `<b>Protected & glowing ✨</b><p class="muted">Keep doing your morning 🧴 routine with sunscreen!</p>`}<button class="btn p w" data-act="skincare">🧴 Skincare routine</button></div>`;
    }
    return h;
  }
  // dry mini-game
  let dryP = 0, lastW = 0;
  function dryGame() {
    dryP = 0;
    modal(`<h3>💨 Airwhirl Styler</h3><p class="muted">Rub your finger over the hair to dry it!</p>
      <div class="scene bath" id="dryScene" style="height:300px;cursor:grab">${avatarSVG(eqItems(), LK(), { wet: true, wetAmt: 1, vb: '30 0 140 160' })}</div>
      <div class="progress"><i id="dryBar" style="width:0%"></i></div><div id="dryDone"></div>`);
    const sc = $('#dryScene'); const svg = sc.querySelector('svg'); svg.style.width = '100%'; svg.style.height = '100%';
    let lx = null, ly = null, lastR = 0;
    const move = e => {
      if (dryP >= 100) return;
      const p = e.touches ? e.touches[0] : e;
      if (lx !== null) { dryP = Math.min(100, dryP + Math.hypot(p.clientX - lx, p.clientY - ly) / 22); }
      lx = p.clientX; ly = p.clientY;
      $('#dryBar').style.width = dryP + '%';
      const now = performance.now();
      if (now - lastW > 140) { fx.whoosh(); lastW = now; }
      if (now - lastR > 220 || dryP >= 100) { lastR = now; sc.innerHTML = avatarSVG(eqItems(), LK(), { wet: true, wetAmt: 1 - dryP / 100, vb: '30 0 140 160' }); const s2 = sc.querySelector('svg'); s2.style.width = '100%'; s2.style.height = '100%'; }
      if (dryP >= 100) finishDry();
      e.preventDefault();
    };
    sc.addEventListener('pointermove', move); sc.addEventListener('touchmove', move, { passive: false });
    sc.addEventListener('pointerleave', () => { lx = null; });
  }
  function finishDry() {
    S.wet = false; mark(); fx.sparkle(); renderAvatar();
    $('#dryDone').innerHTML = `<p><b>Salon-tier! ✨</b> Pick an attachment:</p><div class="row wrap" style="justify-content:center">
      ${[['sleek', '🪮 Sleek'], ['waves', '🌀 Curls'], ['middle', '💨 Blowout'], ['', '✔ Keep']].map(([k, n]) => `<button class="btn" data-act="dryStyle" data-v="${k}">${n}</button>`).join('')}</div>`;
    if (panel === 'glam') rerender();
  }

  // ---------- PETS ----------
  function petsHTML() {
    return `<p class="muted">Tap a pet to pet, feed or play. Slide your finger over them for scratchies. <b>Press &amp; hold</b> a pet in the room to move them 🐾</p>${S.petPos && Object.keys(S.petPos).length ? '<button class="btn" style="margin-bottom:10px" data-act="petReset">↺ Reset pet spots</button>' : ''}<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">${PET_IDS.map(id => {
      const P = PETS[id], b = S.pets[id].bond;
      return `<div class="card pet-card" data-act="petOpen" data-id="${id}"><div class="th" style="aspect-ratio:auto">${petSVG(id)}</div><div class="nm" style="font-size:15px">${P.name}</div><div class="muted" style="font-size:11px">${P.role}</div><div class="hearts-row">${'♥'.repeat(Math.min(5, Math.floor(b / 10)))}${'♡'.repeat(5 - Math.min(5, Math.floor(b / 10)))}</div></div>`;
    }).join('')}</div>`;
  }
  function petModal(id, mood = 'n', line) {
    const P = PETS[id], b = S.pets[id].bond;
    modal(`<button class="x" style="position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:50%;border:2.5px solid var(--ink);background:#fff" data-act="close">✕</button>
      <h3>${P.name}</h3><div class="muted">${P.role} · ${P.who}</div>
      <div class="big" id="petBig" data-id="${id}" style="background:var(--wall);border-radius:20px;margin:10px 0 2px;padding:6px;touch-action:none;cursor:grab">${petSVG(id, mood)}</div><p class="muted" style="margin:0 0 6px">👆 Slide your finger over ${P.name} for scratchies!</p>
      <div class="box" style="min-height:44px;font-weight:600" id="petLine">${esc(line || pick(P.lines))}</div>
      <div class="hearts-row" style="font-size:16px;margin:8px">${'♥'.repeat(Math.min(5, Math.floor(b / 10)))}${'♡'.repeat(5 - Math.min(5, Math.floor(b / 10)))} <span class="muted">bond ${b}</span></div>
      <div class="row" style="justify-content:center"><button class="btn p" data-act="petDo" data-id="${id}" data-a="pet">🤚 Pet</button><button class="btn y" data-act="petDo" data-id="${id}" data-a="feed">🍖 Feed</button><button class="btn g" data-act="petDo" data-id="${id}" data-a="play">🧶 Play</button></div>`);
  }
  function petDo(id, a) {
    const P = PETS[id], st = S.pets[id];
    st.bond += a === 'pet' ? 1 : 2; S.stats.petted = (S.stats.petted || 0) + 1;
    fx[P.snd](); if (a === 'pet' && id !== 'robble' && id !== 'yumi') setTimeout(() => fx.purr(), 250);
    const lines = { pet: { tomy: 'more... MORE belly rubs 🥺', chiki: '...that was nice 🌸', nyla: 'acceptable. continue.', robble: 'BEST. DAY. EVER.', yumi: '*happy old lady noises*', snow: '*bites gently* hehe', bowy: 'purrrr ♡' }, feed: `${P.name} happily eats ${PET_FOOD[id]}!`, play: { snow: 'ZOOMIES!!! ❄️💨', robble: '*fetches it 10 times*', chiki: '*bats it once, shyly*' } };
    let line = a === 'feed' ? lines.feed : (lines[a][id] || pick(P.lines));
    if (S.t - st.cd >= 60) { st.cd = S.t; if (!rich()) { S.coins += 15; line += '  🪙+15'; } }
    mark(); updHUD();
    const big = $('#petBig'); if (big) { big.innerHTML = petSVG(id, 'h'); big.classList.remove('wiggle'); void big.offsetWidth; big.classList.add('wiggle'); }
    const pl = $('#petLine'); if (pl) pl.textContent = line;
    const r = big ? big.getBoundingClientRect() : { left: 100, top: 200, width: 100 }, ar = app.getBoundingClientRect();
    hearts(r.left - ar.left + r.width / 2 - 10, r.top - ar.top + 30, a === 'feed' ? '😋' : a === 'play' ? '✨' : '💕');
    setTimeout(() => { const bb = $('#petBig'); if (bb) bb.innerHTML = petSVG(id, 'n'); }, 1300);
  }

  // ---------- GARDEN ----------
  const SEEDS = { tulip: '🌷 Tulip', sunflower: '🌻 Sunflower', rose: '🌹 Rose', daisy: '🌼 Daisy' };
  const BOUQ = { tulip: 'x-tulips', sunflower: 'x-sunflowers', rose: 'x-roses', daisy: 'x-daisies' };
  function potSVG(st, k = 'tulip') {
    const pot = `<path class="primary ol" d="M36,100 L84,100 L79,130 L41,130Z"/><rect class="primary ol" x="30" y="92" width="60" height="12" rx="4"/><ellipse fill="#6B4A33" cx="60" cy="94" rx="26" ry="3" opacity=".6"/>`;
    const parts = [
      '',
      `<ellipse fill="#6B4A33" class="ol" cx="60" cy="90" rx="5" ry="3.5"/>`,
      `<path class="thin" d="M60,94 V70" stroke-width="3"/><path fill="var(--secondary)" class="ol" d="M60,76 Q44,64 46,56 Q58,60 60,76Z M60,72 Q74,58 80,62 Q74,74 60,72Z"/>`,
      `<path class="thin" d="M60,94 V44" stroke-width="3"/><path fill="var(--secondary)" class="ol" d="M60,80 Q42,70 42,60 Q56,64 60,80Z M60,68 Q78,58 80,50 Q66,52 60,68Z"/><ellipse class="primary ol" cx="60" cy="38" rx="8" ry="11"/>`,
      `<path class="thin" d="M60,94 V48" stroke-width="3"/><path fill="var(--secondary)" class="ol" d="M60,80 Q42,70 42,60 Q56,64 60,80Z M60,70 Q78,60 80,52 Q66,54 60,70Z"/><g transform="translate(60,40) scale(2)">${k === 'sunflower' ? sunfl(0, 0) : k === 'rose' ? rose(0, 0, '#D9455F') : k === 'daisy' ? daisy(0, 0) : tulip(0, 6, '#F7A8C0')}</g><text x="88" y="22" font-size="14">✨</text>`,
    ];
    return `<svg viewBox="0 0 120 140">${pot}${parts[st]}</svg>`;
  }
  const stageOf = p => { if (p == null) return 0; const e = S.t - p.t; return e < 120 ? 1 : e < 360 ? 2 : e < 720 ? 3 : 4; };
  function gardenHTML() {
    return `<div class="row" style="gap:10px;align-items:center;margin-bottom:10px"><div style="width:90px;flex:none">${petSVG('chiki', 'n')}</div><div class="box" style="flex:1;font-weight:600">${pick(['...welcome to the garden 🌼', '...the flowers grow while you play', '...i watered them for you', '...thank you for visiting'])}</div></div>
      <div class="pots">${S.garden.map((p, i) => { const st = stageOf(p);
        return `<div class="box">${potSVG(st, p && p.k)}${st === 0 ? `<button class="btn g w" data-act="plant" data-i="${i}">🌱 Plant</button>` : st < 4 ? `<div class="muted">${SEEDS[p.k].split(' ')[0]} ${['', 'Seed', 'Sprout', 'Bud'][st]} · ${durStr([0, 120, 360, 720][st] - (S.t - p.t))}</div>` : `<button class="btn p w" data-act="harvest" data-i="${i}">🌸 Harvest</button>`}</div>`; }).join('')}</div>
      <p class="muted" style="margin-top:12px">Flowers bloom in about 12 minutes. Plants never wilt; they wait for you 💕<br>Harvests sometimes become 💐 bouquets for your room!</p>`;
  }

  // ---------- LETTERS ----------
  function lettersHTML() {
    if (!S.letters.length) return `<p class="muted" style="text-align:center;margin:40px">No letters yet. Lyan visits at mealtimes 💌</p>`;
    return S.letters.slice().reverse().map((l, i) => `<div class="fit" data-act="reread" data-i="${S.letters.length - 1 - i}" style="cursor:pointer"><div style="font-size:34px">💌</div><div class="info"><b style="font-family:'Patrick Hand';font-size:19px">${esc(l.text)}</b><div class="muted">Day ${l.day + 1}${l.gift ? ' · ' + (FOOD_ALL[l.gift] || {}).emoji : ''}</div></div></div>`).join('');
  }
  function letterModal(l, fresh) {
    const food = l.gift && FOOD_ALL[l.gift];
    modal(`<div class="letter">${esc(l.text)}<span class="sig">— Lyan 💕</span></div>
      ${food ? `<div class="gift">${food.emoji} ${esc(food.name)} <small>from ${esc(food.shop)}</small></div>` : ''}${l.coins && fresh ? `<div class="gift">🪙 +${l.coins} allowance</div>` : ''}${l.bouquet ? `<div class="gift">💐 ${esc(l.bouquet)}</div>` : ''}
      ${fresh && food && food.favorite ? `<p><b>✨ Her favorite!! ✨</b></p>` : ''}
      <div style="margin-top:12px"><button class="btn p w" data-act="close">${fresh ? 'Thank you, Lyan 🫶' : 'Close'}</button></div>`);
    fx.paper();
  }

  // ---------- VISIT ----------
  function announceVisit() {
    if (!S || !S.pending || modalOpen || panel) return;
    fx.ding();
    const m = S.pending;
    modal(`<h3>🔔 Ding-dong!</h3><p class="muted">Lyan is at the door for ${m.meal}!</p><div style="max-width:140px;margin:auto">${LYAN}</div>
      <div class="box" style="font-weight:600;margin:8px 0">"Hi pretty girl! I have something for you 💕"</div>
      <p class="muted">He hands you a letter…</p><div class="envelope" data-act="openLetter">💌</div><p class="muted">tap the envelope</p>`);
  }
  function pickNote() {
    const notes = (typeof LOVE_NOTES !== 'undefined' ? LOVE_NOTES : []).map((n, i) => ({ ...n, i }));
    const rare = notes.filter(n => n.rare), normal = notes.filter(n => !n.rare);
    if (rare.length && Math.random() < .05) return pick(rare);
    let pool = normal.filter(n => !S.seen.includes(n.i));
    if (!pool.length) { S.seen = []; pool = normal; }
    const n = pick(pool); S.seen.push(n.i); return n;
  }
  function openLetter() {
    const m = S.pending; if (!m) return;
    S.visitsDone.push(m.key); if (S.visitsDone.length > 40) S.visitsDone = S.visitsDone.slice(-40);
    S.pending = null;
    const n = pickNote();
    const gift = n.gift || m.food || (m.meal === 'dinner' ? pick(['trafo-pasta', 'meow-fries']) : null);
    const coins = rand(3, 8) * 100;
    const l = { text: n.text, gift, day: day(S.t), coins };
    if (Math.random() < .3) { const bq = pick(['x-tulips', 'x-sunflowers', 'x-roses', 'x-daisies', 'x-mixed']); const B_ = BASE[bq]; S.owned.push({ u: uid(), b: bq, c1: B_.c1, c2: B_.c2, p: '' }); l.bouquet = B_.name; }
    S.letters.push(l);
    if (!rich()) S.coins += coins;
    S.pets.tomy.bond += 1;
    updHUD(); mark(); fx.chime();
    letterModal(l, true);
    setTimeout(() => { if (!modalOpen) return; toast(`😋 Kayth ate ${(FOOD_ALL[gift] || { name: 'yummy food' }).name}! Tomy is begging…`); }, 2500);
  }

  // ---------- BATH ----------
  let bathStep = 0;
  function bath() {
    bathStep = 0;
    modal(`<h3>🛁 Bath time</h3><div class="scene bath" id="bathScene"><div class="tub"></div><div class="water" id="water"></div><div class="bubbles" id="bubbles"></div>
      <div style="position:absolute;left:50%;top:6%;transform:translateX(-50%);width:44%">${avatarSVG({ neck: undefined }, LK(), { vb: '30 0 140 130' })}</div></div>
      <p class="muted" id="bathTxt">Let's get cozy 🫧</p><button class="btn p w" id="bathBtn" data-act="bathStep">💧 Fill the tub</button>`);
  }
  function bathNext() {
    bathStep++;
    const w = $('#water'), btn = $('#bathBtn'), txt = $('#bathTxt'), bb = $('#bubbles');
    if (bathStep === 1) { fx.splash(); w.style.height = '30%'; btn.textContent = '🫧 Add bubbles'; txt.textContent = 'Warm water ✨'; }
    else if (bathStep === 2) { fx.pop(); bb.innerHTML = Array.from({ length: 16 }, (_, i) => `<span style="left:${8 + Math.random() * 80}%;bottom:${36 + Math.random() * 14}%;width:${14 + Math.random() * 22}px;height:${14 + Math.random() * 22}px;animation-delay:-${Math.random() * 2}s"></span>`).join(''); btn.textContent = '🌈 Drop a bath bomb'; txt.textContent = 'So many bubbles!'; }
    else if (bathStep === 3) { fx.sparkle(); w.style.background = 'linear-gradient(#F7A8C0,#CDB8F0)'; btn.textContent = '🧖‍♀️ Sheet mask'; txt.textContent = Math.random() < .5 ? '❄️ Snow jumped in and splashed everywhere!!' : 'Fizzy pastel water 💕'; if (txt.textContent.startsWith('❄️')) fx.splash(); }
    else if (bathStep === 4) { fx.bloop(); btn.textContent = '✨ All done!'; txt.textContent = 'Glowing skin unlocked 🐼'; }
    else {
      S.wet = true; S.stats.baths = (S.stats.baths || 0) + 1;
      if (S.freshDay !== day(S.t)) { S.freshDay = day(S.t); addCoins(20, 'fresh & clean!'); }
      mark(); closeModal(true); renderAvatar();
      toast('💦 Hair is wet! Dry it at the 💄 vanity with the Airwhirl Styler');
    }
  }

  // ---------- SLEEP + DREAMS ----------
  function sleep() {
    fx.sigh();
    const buddy = pick(['nyla', 'robble', 'tomy', 'snow', 'bowy', 'chiki']);
    modal(`<div class="scene night" style="height:280px;display:grid;place-items:center"><div style="text-align:center;color:#fff">
      <div style="font-size:26px;font-weight:700">Good night, ${esc(S.name)} 🌙</div><div class="row" style="justify-content:center;margin-top:10px"><div style="width:110px">${petSVG('yumi', 'h')}</div><div style="width:110px">${petSVG(buddy, 'h')}</div></div>
      <div style="opacity:.8">Yumi and ${PETS[buddy].name} snuggle up… zzz</div></div></div>`);
    setTimeout(() => dream(Math.random() < .3 ? 'yumi' : pick(PET_IDS)), 2400);
  }
  let dreamN = 0;
  function dream(id) {
    if (!modalOpen) return;
    dreamN = 0;
    const P = PETS[id];
    const targets = Array.from({ length: 8 }, (_, i) => `<span class="target" data-act="dreamTap" style="left:${6 + (i % 4) * 23 + Math.random() * 6}%;top:${i < 4 ? 8 + Math.random() * 16 : 66 + Math.random() * 14}%;animation-delay:-${Math.random() * 4}s">${P.dream}</span>`).join('');
    modal(`<h3>💭 Dreamland</h3><p class="muted">${P.dreamT}! (tap them)</p>
      <div class="scene dream" id="dreamScene"><div class="cloud" style="left:6%;top:42%;width:90px;height:34px"></div><div class="cloud" style="right:8%;top:30%;width:110px;height:40px"></div>
      <div class="pet" id="dreamPet">${petSVG(id, 'n')}</div>${targets}</div><p id="dreamTxt" class="muted">0 / 8</p>`);
    $('#dreamScene').dataset.pet = id;
  }
  function dreamTap(el) {
    el.remove(); dreamN++;
    const id = $('#dreamScene').dataset.pet, P = PETS[id];
    fx.pop(); if (dreamN % 3 === 0) fx[P.snd]();
    $('#dreamPet').innerHTML = petSVG(id, 'h');
    setTimeout(() => { const d = $('#dreamPet'); if (d && dreamN < 8) d.innerHTML = petSVG(id, 'n'); }, 500);
    $('#dreamTxt').textContent = `${dreamN} / 8`;
    if (dreamN >= 8) {
      fx.chime(); S.pets[id].bond += 3;
      $('#dreamTxt').innerHTML = `<b>A sweet dream with ${P.name} 💕</b><br><button class="btn p" style="margin-top:8px" data-act="wake">☀️ Wake up</button>`;
    }
  }
  function wake() {
    const d = day(S.t), h = hourOf(S.t);
    const target = h < 7 ? d * 1440 + 420 - 1 : (d + 1) * 1440 + 420 - 1;
    const a = S.t; S.t = target; quiet = true; advance(a, S.t); quiet = false;
    // breakfast visit should still happen right after waking
    closeModal(true); renderPets(); renderParcel(); renderMess(); updTint(); updHUD();
    S.stats.dreams = (S.stats.dreams || 0) + 1; addCoins(100, 'morning gift from the pets ☀️');
    fx.fanfare(); save();
    setTimeout(() => { if (S.parcels.length) toast(`📦 ${S.parcels.length} parcel(s) arrived overnight!`); }, 2800);
  }

  // ---------- DAILY GIFT ----------
  function dailyGift() {
    const today = new Date().toDateString();
    if (S.lastGift === today || modalOpen) return;
    S.lastGift = today; S.streak = (S.streak % 7) + 1;
    const amt = S.streak * 100 + (S.streak === 7 ? 500 : 0);
    let extra = '';
    if (S.streak === 7) { const c = pick(CATALOG.filter(x => !BASE[x.b].luxe)); const it = { u: uid(), b: c.b, c1: c.c1, c2: c.c2, p: c.p }; S.owned.push(it); extra = `<div class="gift">🎁 ${esc(c.name)}</div>`; }
    if (!rich()) S.coins += amt;
    mark(); updHUD(); fx.chime();
    modal(`<h3>🎁 Daily gift from the pets!</h3><div class="row" style="justify-content:center"><div style="width:120px">${petSVG('nyla', 'h')}</div><div style="width:120px">${petSVG('tomy', 'h')}</div></div>
      <p>Day ${S.streak} of 7 ${'💗'.repeat(S.streak)}${'🤍'.repeat(7 - S.streak)}</p><div class="gift">🪙 +${amt}</div>${extra}
      <p class="muted">Welcome back, ${esc(S.name)}! We missed you 🫶</p><button class="btn p w" data-act="close">Thank you! 💕</button>`);
  }

  // ---------- MORE / SETTINGS ----------
  function moreHTML() {
    return `<div class="more">
      <button data-act="panel" data-p="date"><span class="e">${ic('date')}</span>Date</button>
      <button data-act="pbOpen"><span class="e">${ic('photobooth')}</span>Photobooth</button>
      <button data-act="skincare"><span class="e">${ic('skincare')}</span>Skincare</button>
      <button data-act="panel" data-p="decorate"><span class="e">${ic('decorate')}</span>Decorate</button>
      <button data-act="studio"><span class="e">${ic('studio')}</span>Case Studio</button>
      <button data-act="panel" data-p="games"><span class="e">${ic('games')}</span>Games</button>
      <button data-act="panel" data-p="pantry"><span class="e">${ic('pantry')}</span>Pantry</button>
      <button data-act="panel" data-p="garden"><span class="e">${ic('garden')}</span>Garden</button>
      <button data-act="bath"><span class="e">${ic('bath')}</span>Bath</button>
      <button data-act="panel" data-p="photos"><span class="e">${ic('gallery')}</span>Gallery</button>
      <button data-act="sleep"><span class="e">${ic('sleep')}</span>Sleep</button>
      <button data-act="panel" data-p="letters"><span class="e">${ic('letters')}</span>Letters</button>
      <button data-act="panel" data-p="pets"><span class="e">${ic('pets')}</span>Pets</button>
      <button data-act="panel" data-p="closet" data-tab="week"><span class="e">${ic('planner')}</span>Fit planner</button>
      <button data-act="panel" data-p="shop" data-cat="luxe"><span class="e">${ic('luxe')}</span>Luxe</button>
      <button data-act="panel" data-p="stats"><span class="e">${ic('stats')}</span>Stats</button>
      <button data-act="panel" data-p="settings"><span class="e">${ic('settings')}</span>Settings</button>
      <button data-act="quit"><span class="e">${ic('save')}</span>Save &amp; quit</button></div>
      <p class="muted" style="text-align:center;margin-top:16px">${clockStr(S.t)}<br>🛵 ${S.orders.length} on the way · 📦 ${S.parcels.length} waiting · 💌 ${S.letters.length} letters</p>`;
  }
  function settingsHTML() {
    const T = Sound.TRACKS;
    return `<div class="box">
      <div class="set-row"><div class="t">🎵 Music</div><input type="range" min="0" max="1" step=".05" value="${S.set.music}" data-act="vol" data-k="music" style="width:50%"></div>
      <div class="set-row"><div class="t">🎼 Track</div><select class="inp" style="width:55%;padding:6px" data-act="track"><option value="auto" ${S.set.track === 'auto' ? 'selected' : ''}>✨ Auto (time of day)</option>${Object.entries(T).map(([k, v]) => `<option value="${k}" ${S.set.track === k ? 'selected' : ''}>${v.name}</option>`).join('')}</select></div>
      <div class="set-row"><div class="t">🔔 Sound effects</div><input type="range" min="0" max="1" step=".05" value="${S.set.sfx}" data-act="vol" data-k="sfx" style="width:50%"></div>
      <div class="set-row" style="flex-wrap:wrap"><div class="t">⏰ Time speed<small>${S.speed === 'slow' ? '1 in-game day ≈ 48 min' : S.speed === 'fast' ? '1 in-game day ≈ 12 min' : '1 sec = 1 in-game min (1 day ≈ 24 min)'}</small></div>
        <div class="seg" style="width:100%">${[['slow', '🐢 Slow'], ['normal', 'Normal'], ['fast', '🐇 Fast']].map(([k, n]) => `<button class="${S.speed === k ? 'on' : ''}" data-act="speed" data-v="${k}">${n}</button>`).join('')}</div></div>
      <div class="set-row"><div class="t">💸 Rich Girl Mode<small>Unlimited money to shop everything</small></div><button class="toggle ${rich() ? 'on' : ''}" data-act="richTog"></button></div>
      <div class="set-row"><div class="t">🌙 Keep time going when closed<small>Parcels &amp; flowers finish while you're away</small></div><button class="toggle ${S.keep ? 'on' : ''}" data-act="keepTog"></button></div>
      <div class="set-row" style="flex-wrap:wrap"><div class="t">🧘‍♀️ Posture reminders<small>A pet gently reminds you to sit up, stretch & drink water</small></div>
        <div class="seg" style="width:100%">${[[0, 'Off'], [15, '15 min'], [30, '30 min'], [60, '1 hour']].map(([k, n]) => `<button class="${S.set.posture === k ? 'on' : ''}" data-act="posture" data-v="${k}">${n}</button>`).join('')}</div></div>
      <div class="set-row"><div class="t">📲 Home screen shortcut<small>Open the game like an app with Nyla's icon</small></div><button class="btn p" data-act="install">Add</button></div>
      <div class="set-row" style="border:none"><div class="t">✏️ Name</div><input class="inp" style="width:50%" maxlength="16" value="${esc(S.name)}" data-act="rename"></div>
      </div><button class="btn p w" style="margin-top:14px" data-act="quit">💾 Save &amp; back to title</button>
      <p class="muted" style="text-align:center;margin-top:14px">Kayth's Purrfect Place · made with love by Lyan 💕</p>`;
  }

  // ============================================================
  //  v2 FEATURES: decor, skincare + sunscreen, photobooth, dates,
  //  mini games, pantry, posture reminders, statistics
  // ============================================================
  const LK = () => S.tan ? Object.assign({}, S.look, { skin: shade(S.look.skin, -S.tan) }) : S.look;
  const glowing = () => S.glowDay === day(S.t);
  const ST_ = (k, n = 1) => { S.stats[k] = (S.stats[k] || 0) + n; };
  function migrate(s) {
    PET_IDS.forEach(id => { if (!s.pets[id]) s.pets[id] = { bond: 0, cd: -999 }; });
    if (!s.owned.some(o => o.b === 'p-imeow17' && (o.c1.toLowerCase() === '#a9c5a0' || o.c1.toLowerCase() === '#bccdb0'))) { const ph = { u: uid(), b: 'p-imeow17', c1: '#A9C5A0', c2: '#E3EEDD', p: '' }; s.owned.push(ph); s.eq.phone = ph.u; }
    if (!s.owned.some(o => o.b === 'p-case-photo')) s.owned.push({ u: uid(), b: 'p-case-photo', c1: '#E8F4FF', c2: '#FFFFFF', p: '' });
    s.stats = s.stats || {}; s.room = s.room || { wall: '#FDE7EE', pat: '', floor: '#E9DCC9', view: 'sky' };
    s.decor = s.decor || {}; s.pantry = s.pantry || {}; s.photos = s.photos || []; s.cart = s.cart || [];
    if (s.tan == null) s.tan = 0; if (s.sunDay == null) s.sunDay = -1; if (s.glowDay == null) s.glowDay = -1;
    if (s.set.posture == null) s.set.posture = 30;
    s.garden = (s.garden || [null, null, null]).map(g => g == null ? null : (typeof g === 'number' ? { t: g, k: 'tulip' } : g));
    if (!s.owned.some(o => BASE[o.b] && BASE[o.b].beauty)) STARTER_BEAUTY.forEach(([b, c1, c2]) => s.owned.push({ u: uid(), b, c1, c2, p: '' }));
    s.owned = s.owned.filter(o => BASE[o.b]);
    return s;
  }
  const STARTER_BEAUTY = [['k-cleanser', '#F7A8C0', '#FFFFFF'], ['k-toner', '#FDE0EA', '#F7A8C0'], ['k-moist', '#FFFFFF', '#F7A8C0'], ['k-spf', '#FFF4CF', '#F2A65A'], ['k-lipbalm', '#F7A8C0', '#FFFFFF'], ['m-tint', '#E7798F', '#FFFFFF']];

  // ---------- ROOM THEMES ----------
  const WALLS = [['Blush', '#FDE7EE'], ['Sage', '#E3EEDD'], ['Butter', '#FFF4CF'], ['Sky', '#E3F1FB'], ['Lavender', '#EEE6FB'], ['Peach', '#FFE6D8'], ['Cream', '#FFF9F2'], ['Mint', '#DDF3EA'], ['Night', '#4A4270']];
  const FLOORS = [['Wood', '#E9DCC9'], ['Oak', '#D9B98F'], ['Mint', '#D9EDE2'], ['Pink', '#F6D3DE'], ['White', '#F4F1EC'], ['Walnut', '#A8805E'], ['Lilac', '#E4DAF2']];
  const VIEWS = { sky: '☁️ Sky', city: '🌆 City', beach: '🏖️ Beach', sakura: '🌸 Sakura', mountains: '⛰️ Mountains', stars: '✨ Starry night' };
  function viewSVG(v, pv) {
    const sid = pv ? '' : 'id="rm-sky"', uid_ = pv ? '' : 'id="rm-sun"';
    let s = `<rect ${sid} x="138" y="68" width="94" height="82" fill="${v === 'stars' ? '#2B2F5A' : 'var(--sky)'}"/>`;
    if (v === 'stars') return s + `<g fill="#fff"><circle cx="150" cy="80" r="1.4"/><circle cx="170" cy="96" r="1"/><circle cx="205" cy="78" r="1.6"/><circle cx="222" cy="104" r="1.1"/><circle cx="160" cy="126" r="1.2"/><circle cx="196" cy="118" r="1"/></g><circle cx="212" cy="90" r="9" fill="#F4F1C9"/><circle cx="216" cy="87" r="8" fill="#2B2F5A"/>`;
    s += `<circle ${uid_} cx="210" cy="88" r="11" fill="#FFE38A"/>`;
    if (v === 'sky') s += `<g fill="#fff" opacity=".9"><ellipse cx="160" cy="98" rx="14" ry="6"/><ellipse cx="170" cy="94" rx="10" ry="7"/><ellipse cx="196" cy="126" rx="13" ry="5"/></g>`;
    if (v === 'city') s += `<g fill="#B7A7C9">${[[138, 112, 16, 38], [156, 98, 14, 52], [172, 118, 18, 32], [192, 104, 14, 46], [208, 120, 24, 30]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g><g fill="#FBE59A">${[[142, 118], [160, 106], [160, 120], [176, 124], [196, 110], [196, 124], [214, 126]].map(([x, y]) => `<rect x="${x}" y="${y}" width="4" height="4"/>`).join('')}</g>`;
    if (v === 'beach') s += `<rect x="138" y="118" width="94" height="20" fill="#7FC0E6"/><path d="M138,122 Q150,119 162,122 Q174,125 186,122 Q198,119 210,122 Q222,125 232,122" fill="none" stroke="#fff" stroke-width="1.5"/><rect x="138" y="136" width="94" height="14" fill="#F3DDB0"/>`;
    if (v === 'sakura') s += `<g fill="#F7A8C0"><circle cx="222" cy="86" r="16"/><circle cx="206" cy="78" r="12"/><circle cx="214" cy="104" r="12"/></g><path d="M222,150 L220,100" stroke="#7A4E2E" stroke-width="4"/><g fill="#F7A8C0"><circle cx="160" cy="110" r="2"/><circle cx="176" cy="132" r="2"/><circle cx="150" cy="138" r="1.6"/></g>`;
    if (v === 'mountains') s += `<path d="M138,150 L164,108 Q168,102 172,108 L192,136 L204,118 Q208,112 212,118 L232,150Z" fill="#A9C5A0"/><path d="M160,114 L168,104 L174,112Z" fill="#fff"/>`;
    return s;
  }
  function decorAt(spot, x, y, pv) {
    const u = S.decor[spot], o = u && findOwned(u);
    if (!o) return '';
    return `<g class="hot" data-act="panel" data-p="decorate" transform="translate(${x},${y})">${itemSVG(o)}</g>`;
  }
  // full room (pv = static preview without ids)
  function roomSVG(pv) {
    const R_ = S.room;
    return `<svg viewBox="0 -118 360 678" preserveAspectRatio="xMidYMax meet">
      <defs><clipPath id="${pv ? 'wcp' : 'wc'}"><rect x="138" y="68" width="94" height="82" rx="6"/></clipPath></defs>
      <rect fill="${R_.wall}" x="-700" y="-700" width="1760" height="1040"/>${R_.pat ? `<rect fill="url(#pt-${R_.pat})" opacity=".55" x="-700" y="-700" width="1760" height="1040"/>` : ''}
      <path d="M-700,92 H1060" stroke="var(--primary)" stroke-width="3" opacity=".35" stroke-dasharray="2 10"/>
      <path d="M-380,-92 Q-290,-56 -200,-84 Q-110,-56 -20,-92 Q90,-56 180,-84 Q270,-56 380,-92 Q470,-56 560,-84 Q650,-56 740,-92" fill="none" stroke="var(--ink)" stroke-width="1.6" opacity=".5"/>
      ${[[-344, -86, '#F7A8C0'], [-292, -72, '#FBE59A'], [-236, -70, '#A8D4EE'], [-180, -76, '#A9C5A0'], [-112, -70, '#F7A8C0'], [-56, -78, '#FBE59A'], [416, -78, '#F7A8C0'], [472, -70, '#A9C5A0'], [540, -76, '#FBE59A'], [596, -70, '#A8D4EE'], [652, -72, '#F7A8C0'], [704, -86, '#A9C5A0']].map(([x, y, c]) => `<path transform="translate(${x},${y})" d="M0,12 L-8,4 A4.5,4.5 0 0 1 0,-2 A4.5,4.5 0 0 1 8,4Z" fill="${c}" class="ol" stroke-width="1.8"/>`).join('')}
      ${[[20, -86, '#F7A8C0'], [56, -72, '#A9C5A0'], [92, -66, '#FBE59A'], [128, -72, '#A8D4EE'], [232, -72, '#A8D4EE'], [268, -66, '#FBE59A'], [304, -72, '#A9C5A0'], [340, -86, '#F7A8C0']].map(([x, y, c]) => `<path transform="translate(${x},${y})" d="M0,12 L-8,4 A4.5,4.5 0 0 1 0,-2 A4.5,4.5 0 0 1 8,4Z" fill="${c}" class="ol" stroke-width="1.8"/>`).join('')}
      <g transform="translate(180,-48)"><path d="M-62,-26 H62 V10 Q62,16 56,16 H-56 Q-62,16 -62,10Z" fill="#fff" class="ol"/><text x="0" y="0" font-size="19" font-weight="700" text-anchor="middle" fill="var(--lip)">${esc(S.name)}'s Room</text><path d="M-16,-26 L0,-36 L16,-26" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="0" cy="-36" r="3" class="ink"/></g>
      <g transform="translate(14,40)"><rect x="0" y="0" width="96" height="8" rx="3" fill="#D9B98F" class="ol"/><rect x="8" y="-22" width="9" height="22" rx="2" fill="#F7A8C0" class="ol" stroke-width="2"/><rect x="18" y="-18" width="8" height="18" rx="2" fill="#A8D4EE" class="ol" stroke-width="2"/><rect x="27" y="-24" width="8" height="24" rx="2" fill="#FBE59A" class="ol" stroke-width="2"/><g transform="translate(62,-1) scale(.55)"><circle cx="-14" cy="-44" r="8" fill="#E2C79A" class="ol"/><circle cx="14" cy="-44" r="8" fill="#E2C79A" class="ol"/><circle cx="0" cy="-30" r="20" fill="#E2C79A" class="ol"/><circle cx="-6" cy="-32" r="2" class="ink"/><circle cx="6" cy="-32" r="2" class="ink"/><ellipse cx="0" cy="-25" rx="5" ry="3.5" fill="#fff" opacity=".7"/></g><text x="80" y="-4" font-size="16">🪴</text></g>
      <g transform="translate(304,52)"><circle r="24" fill="#fff" class="ol"/><circle r="19" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="1 9.95"/><line ${pv ? '' : 'id="clk-h"'} x1="0" y1="0" x2="0" y2="-11" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round" transform="rotate(${(S.t % 720) / 2})"/><line ${pv ? '' : 'id="clk-m"'} x1="0" y1="0" x2="0" y2="-16" stroke="var(--lip)" stroke-width="2.5" stroke-linecap="round" transform="rotate(${(S.t % 60) * 6})"/><circle r="2.5" class="ink"/></g>
      <rect fill="${R_.floor}" x="-700" y="340" width="1760" height="900"/><path class="shade" d="M-700,340 H1060 V348 H-700Z"/>
      ${S.decor.rug && findOwned(S.decor.rug) ? `<g transform="translate(180,470)">${itemSVG(findOwned(S.decor.rug))}</g>` : `<ellipse cx="180" cy="470" rx="150" ry="34" fill="var(--primary)" opacity=".25"/>`}
      <g class="hot" data-act="panel" data-p="garden">
        <rect class="cream ol" x="130" y="60" width="110" height="98" rx="12"/>
        <g clip-path="url(#${pv ? 'wcp' : 'wc'})">${viewSVG(R_.view, pv)}</g>
        <path class="thin" d="M185,68 V150 M138,109 H232"/>
        <rect class="cream ol" x="122" y="158" width="126" height="10" rx="4"/>
        <path d="M200,140 Q190,122 202,118 Q208,132 200,140Z M206,142 Q214,120 226,124 Q220,140 206,142Z" fill="var(--secondary)" class="ol"/>
        <rect class="primary ol" x="196" y="140" width="24" height="20" rx="4"/>
      </g>

      <!-- wide-screen extras: bed (sleep), plant + lamp, bathroom door (bath), pet corner -->
      <g class="hot" data-act="sleep">
        <rect x="-336" y="222" width="214" height="104" rx="26" fill="var(--primary)" class="ol"/>
        <rect x="-336" y="222" width="214" height="104" rx="26" fill="url(#pt-hearts)"/>
        <rect x="-348" y="300" width="238" height="40" rx="10" fill="#fff" class="ol"/>
        <ellipse cx="-280" cy="300" rx="34" ry="15" fill="#fff" class="ol"/><ellipse cx="-180" cy="300" rx="34" ry="15" fill="var(--sun)" class="ol"/>
        <path d="M-348,318 H-110 V356 Q-110,368 -122,368 H-336 Q-348,368 -348,356Z" fill="var(--secondary)" class="ol"/>
        <path d="M-348,318 H-110 V356 Q-110,368 -122,368 H-336 Q-348,368 -348,356Z" fill="url(#pt-gingham)"/>
        <rect x="-268" y="193" width="76" height="26" rx="13" fill="#fff" class="lbl"/><text x="-230" y="210" font-size="12.5" text-anchor="middle" font-weight="500" fill="#6B5A66">🛏️ Sleep</text>
      </g>
      <g><rect x="-62" y="292" width="28" height="52" rx="6" fill="var(--primary)" class="ol"/><path d="M-48,292 Q-76,252 -58,236 Q-50,262 -48,292Z M-48,292 Q-24,248 -6,258 Q-26,276 -48,292Z M-48,292 Q-50,240 -40,222 Q-34,262 -48,292Z" fill="var(--secondary)" class="ol"/></g>
      <g class="hot" data-act="bath">
        <rect x="372" y="150" width="70" height="194" rx="10" fill="#FFF9F2" class="ol"/>
        <circle cx="407" cy="196" r="17" fill="var(--accent)" class="ol"/><path d="M398,190 Q404,184 410,190" fill="none" stroke="#fff" stroke-width="3"/>
        <circle cx="430" cy="258" r="5" class="ink"/>
        <rect x="374" y="117" width="66" height="26" rx="13" fill="#fff" class="lbl"/><text x="407" y="134" font-size="12.5" text-anchor="middle" font-weight="500" fill="#6B5A66">🛁 Bath</text>
      </g>
      <g class="hot" data-act="panel" data-p="pets">
        <rect x="560" y="150" width="12" height="194" rx="4" fill="#D9B98F" class="ol"/>
        <rect x="520" y="166" width="92" height="14" rx="7" fill="var(--primary)" class="ol"/><rect x="540" y="236" width="80" height="14" rx="7" fill="var(--secondary)" class="ol"/>
        <ellipse cx="566" cy="338" rx="56" ry="10" fill="var(--sun)" class="ol"/>
        <rect x="532" y="117" width="70" height="26" rx="13" fill="#fff" class="lbl"/><text x="567" y="134" font-size="12.5" text-anchor="middle" font-weight="500" fill="#6B5A66">🐾 Pets</text>
      </g>
      <g transform="translate(470,60)"><rect width="56" height="44" rx="4" fill="#fff" class="ol"/><rect x="6" y="6" width="44" height="32" fill="#FDE7EE"/><text x="28" y="28" font-size="16" text-anchor="middle">💕</text></g>
      <g transform="translate(-200,90)"><rect width="64" height="48" rx="4" fill="var(--sun)" class="ol"/><text x="32" y="32" font-size="18" text-anchor="middle">🌷</text></g>
      ${decorAt('sill', 152, 160, pv)}
      <g class="hot" data-act="panel" data-p="closet">
        <rect fill="var(--secondary)" class="ol" x="12" y="120" width="98" height="224" rx="12"/>
        <path class="thin" d="M61,130 V336"/><circle class="ink" cx="54" cy="236" r="4"/><circle class="ink" cx="68" cy="236" r="4"/>
        <rect fill="#fff" class="lbl" x="22" y="101" width="78" height="26" rx="13"/><text x="61" y="118" font-size="12.5" text-anchor="middle" font-weight="500" fill="#6B5A66">👗 Closet</text>
      </g>
      ${decorAt('wall', 305, 128, pv)}
      <g class="hot" data-act="panel" data-p="glam">
        <ellipse fill="var(--accent)" class="ol" cx="304" cy="226" rx="34" ry="40"/><ellipse fill="#fff" cx="294" cy="212" rx="8" ry="14" opacity=".6"/>
        <rect class="cream ol" x="258" y="266" width="94" height="78" rx="10"/><path class="thin" d="M258,294 H352 M305,294 V344"/>
        <rect class="primary ol" x="266" y="252" width="8" height="16" rx="2"/><rect fill="var(--lip)" class="ol" x="278" y="256" width="7" height="12" rx="2"/>
        <rect fill="#fff" class="lbl" x="268" y="163" width="72" height="26" rx="13"/><text x="304" y="180" font-size="12.5" text-anchor="middle" font-weight="500" fill="#6B5A66">💄 Glam</text>
      </g>
      ${decorAt('desk', 322, 268, pv)}
      ${decorAt('floor', 246, 352, pv)}
      ${pv ? `<g transform="translate(100,226) scale(.8)" style="--skin:${LK().skin}">${avatarInner(eqItems(), LK(), { wet: S.wet, glow: glowing() })}</g>`
        : `<g id="rm-avatar" class="hot" data-act="kayth" transform="translate(100,226) scale(.8)"></g><g id="rm-pets"></g><g id="rm-parcel"></g><g id="rm-mess"></g>`}
    </svg>`;
  }
  function renderRoom() {
    const room = $('#room'); if (!room) return;
    const old = room.querySelector('svg'); if (old) old.outerHTML = roomSVG(false);
    renderAvatar(); renderPets(); renderParcel(); renderMess(); updTint();
  }
  function decorateHTML() {
    const tab = panelArg.tab || 'decor';
    let h = `<div class="preview room-prev">${roomSVG(true)}</div>
      <div class="chips">${[['decor', '🪴 Decor'], ['walls', '🎨 Walls'], ['floor', '🪵 Floor'], ['view', '🪟 Window view']].map(([k, n]) => `<button class="chip ${tab === k ? 'on' : ''}" data-act="dtab" data-tab="${k}">${n}</button>`).join('')}</div>`;
    if (tab === 'decor') {
      const spots = [['desk', '🖥️ Vanity top (tech, mugs, bowls)'], ['sill', '💐 Window sill (bouquets)'], ['wall', '🖼️ Wall'], ['floor', '🧸 Floor'], ['rug', '🟣 Rug']];
      spots.forEach(([sp, n]) => {
        const items = S.owned.filter(o => BASE[o.b].cat === 'decor' && BASE[o.b].spot === sp);
        h += `<div class="sec">${n}</div>` + (items.length ? `<div class="grid">${items.map(o => `<div class="card ${S.decor[sp] === o.u ? 'on' : ''}" data-act="place" data-u="${o.u}">${S.decor[sp] === o.u ? '<span class="chk">✓</span>' : ''}<button class="dye" data-act="dye" data-u="${o.u}">🎨</button><div class="th">${thumbSVG(o)}</div><div class="nm">${esc(BASE[o.b].name)}</div></div>`).join('')}</div>` : `<p class="muted">Nothing yet. Find some in 🛍️ Shop → 🏠 Home${sp === 'sill' ? ' or grow bouquets in the garden 🌷' : ''}</p>`);
      });
    } else if (tab === 'walls') {
      h += `<div class="sec">Wall color</div><div class="swatches">${WALLS.map(([n, c]) => `<button class="sw ${S.room.wall === c ? 'on' : ''}" style="background:${c}" title="${n}" data-act="roomSet" data-k="wall" data-v="${c}"></button>`).join('')}<label class="sw custom"><input type="color" value="${S.room.wall}" data-act="roomCustom" data-k="wall"></label></div>
        <div class="sec">Wallpaper</div><div class="chips" style="flex-wrap:wrap">${['', ...PATTERNS].map(p => `<button class="chip ${S.room.pat === p ? 'on' : ''}" data-act="roomSet" data-k="pat" data-v="${p}">${p ? PATTERN_NAMES[p] : 'Plain'}</button>`).join('')}</div>`;
    } else if (tab === 'floor') {
      h += `<div class="sec">Floor</div><div class="swatches">${FLOORS.map(([n, c]) => `<button class="sw ${S.room.floor === c ? 'on' : ''}" style="background:${c}" title="${n}" data-act="roomSet" data-k="floor" data-v="${c}"></button>`).join('')}<label class="sw custom"><input type="color" value="${S.room.floor}" data-act="roomCustom" data-k="floor"></label></div>`;
    } else {
      h += `<div class="sec">What's outside your window?</div><div class="chips" style="flex-wrap:wrap">${Object.entries(VIEWS).map(([k, n]) => `<button class="chip ${S.room.view === k ? 'on' : ''}" data-act="roomSet" data-k="view" data-v="${k}">${n}</button>`).join('')}</div>`;
    }
    return h;
  }

  // ---------- SKINCARE + SUNSCREEN ----------
  const SK_ICON = { cleanser: '🫧', toner: '💧', serum: '✨', eye: '👁️', moist: '☁️', spf: '☀️', night: '🌙', lipbalm: '💋', mask: '🐼', patch: '⭐', hairoil: '💇‍♀️', body: '🧴' };
  let sk = null;
  const ownedKind = k => S.owned.find(o => BASE[o.b] && BASE[o.b].beauty && BASE[o.b].kind === k);
  function skincare() {
    const night = hourOf(S.t) >= 18 || hourOf(S.t) < 5;
    sk = { night, req: ['cleanser', 'toner', 'serum', 'eye', 'moist', night ? 'night' : 'spf', 'lipbalm'], opt: ['mask', 'patch', 'hairoil', 'body'], done: {} };
    drawSkin();
  }
  function drawSkin() {
    const reqDone = sk.req.filter(k => sk.done[k] || !ownedKind(k)).length;
    const btn = k => { const o = ownedKind(k); return `<button class="sk ${sk.done[k] ? 'done' : ''} ${o ? '' : 'lock'} ${sk.active === k ? 'active' : ''}" data-act="skStep" data-k="${k}"><span class="e">${SK_ICON[k]}</span><b>${SKIN_KINDS[k]}</b><small>${o ? esc(BASE[o.b].name) : '🔒 get one in the shop'}</small>${sk.done[k] ? '<i>✓</i>' : ''}</button>`; };
    modal(`<h3>🧴 ${sk.night ? 'Night' : 'Morning'} skincare</h3>
      <div class="scene skin-scene ${sk.active ? 'applying' : ''}" id="skScene">${avatarSVG(eqItems(), LK(), { wet: S.wet, glow: glowing() || Object.keys(sk.done).length >= 5, vb: '40 12 120 104', expr: 'happy' })}<div id="skGlow" class="sk-glow" style="opacity:${Math.min(.5, Object.keys(sk.done).length * .07)}"></div>${sk.active ? `<div class="sk-cursor" id="skCursor">${SK_ICON[sk.active]}</div>` : ''}</div>
      ${sk.active ? `<div class="sk-hint">👆 ${SK_VERB[sk.active]}: swipe on the face!</div><div class="progress"><i id="skBar" style="width:0%"></i></div>` : `<div class="muted" style="margin:6px 0">Tap a product, then swipe it on 💕</div>`}
      <div class="muted" style="margin:6px 0">${S.tan > .01 ? `☀️ Sun damage: <b>${Math.round(S.tan / .35 * 100)}%</b> · wear sunscreen every day to heal it` : '☀️ Skin is protected & healthy 💕'}</div>
      <div class="sec" style="text-align:left">Routine (${reqDone}/${sk.req.length})</div><div class="sk-list">${sk.req.map(btn).join('')}</div>
      <div class="sec" style="text-align:left">Extras</div><div class="sk-list">${sk.opt.map(btn).join('')}</div>
      <div class="row" style="margin-top:10px"><button class="btn" data-act="close">Later</button><button class="btn p w" data-act="skDone" ${reqDone < sk.req.length ? 'disabled' : ''}>✨ Finish routine</button></div>`);
    skBind();
  }
  const SK_TRAIL = { cleanser: ['🫧', '🫧', '🤍'], toner: ['💧', '💦'], serum: ['✨', '💫'], eye: ['❄️', '✨'], moist: ['☁️', '🤍'], spf: ['☀️', '✨'], night: ['🌙', '⭐'], lipbalm: ['💋', '🍓'], mask: ['🐼', '🤍'], patch: ['⭐', '🌟'], hairoil: ['💧', '✨'], body: ['🧴', '🤍'] };
  const SK_VERB = { cleanser: 'Massage the foam onto your face', toner: 'Pat the toner in', serum: 'Smooth the serum over your skin', eye: 'Dab gently under your eyes', moist: 'Spread the moisturizer', spf: 'Rub sunscreen all over', night: 'Smooth on the sleeping mask', lipbalm: 'Swipe across your lips', mask: 'Smooth the sheet mask down', patch: 'Press the patches on', hairoil: 'Run it through your hair', body: 'Rub it in' };
  function skStep(k) {
    const o = ownedKind(k);
    if (!o) { fx.error(); toast(`🔒 You need a ${SKIN_KINDS[k]}. Find one in Shop → 🧴 Beauty`); return; }
    if (sk.done[k]) return;
    sk.active = k; sk.prog = 0; fx.pop();
    const scroll = $('.modal').scrollTop; drawSkin(); $('.modal').scrollTop = scroll;
  }
  function skBind() {
    const sc = $('#skScene'); if (!sc || !sk.active) return;
    const k = sk.active, cur = $('#skCursor'), bar = $('#skBar'), glow = $('#skGlow');
    let down = false, lx = 0, ly = 0, lastE = 0, lastS = 0;
    const at = e => { const r = sc.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    sc.addEventListener('pointerdown', e => { down = true; [lx, ly] = at(e); try { sc.setPointerCapture(e.pointerId); } catch (_) { } e.preventDefault(); });
    sc.addEventListener('pointermove', e => {
      const [x, y] = at(e); cur.style.opacity = 1; cur.style.left = x + 'px'; cur.style.top = y + 'px';
      if (!down || !sk.active) return;
      const d = Math.hypot(x - lx, y - ly); lx = x; ly = y; if (d < 1.5) return;
      sk.prog = Math.min(100, sk.prog + d / 7);
      bar.style.width = sk.prog + '%'; glow.style.opacity = sk.prog / 100 * .55;
      const now = performance.now();
      if (now - lastE > 45) { lastE = now; const sp = document.createElement('span'); sp.className = 'sk-tr'; sp.textContent = pick(SK_TRAIL[k]); sp.style.left = x + 'px'; sp.style.top = y + 'px'; sp.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px'); sc.appendChild(sp); setTimeout(() => sp.remove(), 800); }
      if (now - lastS > 160) { lastS = now; k === 'cleanser' || k === 'toner' ? fx.splash() : fx.whoosh(); }
      if (sk.prog >= 100) {
        sk.done[k] = true; sk.active = null; down = false;
        fx[{ cleanser: 'chime', serum: 'sparkle', spf: 'chime', lipbalm: 'pop' }[k] || 'sparkle']();
        setTimeout(() => { const scroll = $('.modal') ? $('.modal').scrollTop : 0; drawSkin(); if ($('.modal')) $('.modal').scrollTop = scroll; }, 350);
      }
      e.preventDefault();
    });
    const up = () => { down = false; }; sc.addEventListener('pointerup', up); sc.addEventListener('pointercancel', up);
    sc.addEventListener('pointerleave', () => { cur.style.opacity = 0; });
  }
  function skDone() {
    const d = day(S.t);
    if (!sk.night) S.sunDay = d;
    const first = S.glowDay !== d;
    S.glowDay = d; ST_('skincare');
    if (sk.done.spf && S.tan > 0) S.tan = Math.max(0, +(S.tan - .02).toFixed(3));
    if (first) addCoins(20, 'glass skin unlocked ✨'); else toast('✨ Glowing!');
    fx.fanfare(); closeModal(); renderAvatar(); mark();
  }

  // ---------- SCENES: photobooth + dates ----------
  const BACKDROPS = {
    hearts: { n: '💗 Hearts', svg: () => `<rect width="300" height="360" fill="#FDE0EA"/>${[[30, 40], [250, 60], [70, 300], [240, 280], [150, 30], [20, 170], [280, 180]].map(([x, y], i) => `<text x="${x}" y="${y}" font-size="${18 + i % 3 * 8}" fill="${i % 2 ? '#fff' : '#F7A8C0'}" text-anchor="middle">♥</text>`).join('')}` },
    flowers: { n: '🌸 Flowers', svg: () => `<rect width="300" height="360" fill="#E3EEDD"/>${[[30, 40, 1], [262, 50, 1.2], [40, 300, 1.1], [250, 310, 1], [150, 24, .8], [20, 170, .9], [282, 190, .9]].map(([x, y, s], i) => `<g transform="translate(${x},${y}) scale(${s})"><use href="#${i % 2 ? 'flower-s' : 'flower'}"/></g>`).join('')}` },
    stars: { n: '✨ Starry', svg: () => `<defs><linearGradient id="bgst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3170"/><stop offset="1" stop-color="#C79BD8"/></linearGradient></defs><rect width="300" height="360" fill="url(#bgst)"/>${Array.from({ length: 14 }, (_, i) => `<text x="${(i * 53) % 290 + 6}" y="${(i * 37) % 200 + 20}" font-size="${8 + i % 3 * 5}" fill="#fff" opacity=".85">✦</text>`).join('')}` },
    gingham: { n: '🌿 Gingham', svg: () => `<rect width="300" height="360" fill="#A9C5A0"/><rect width="300" height="360" fill="url(#pt-gingham)"/>` },
    park: { n: '🌳 Park', svg: () => `<rect width="300" height="360" fill="#CFEAF7"/><circle cx="250" cy="50" r="22" fill="#FFE38A"/><path d="M0,230 Q80,190 160,220 Q230,240 300,210 V360 H0Z" fill="#A9C5A0"/><path d="M0,270 Q100,250 200,270 Q260,282 300,266 V360 H0Z" fill="#8FB886"/>${[[40, 200], [262, 190]].map(([x, y]) => `<rect x="${x - 5}" y="${y}" width="10" height="44" fill="#8a6a4a"/><circle cx="${x}" cy="${y - 10}" r="26" fill="#7FAF76" class="ol"/><circle cx="${x - 14}" cy="${y + 4}" r="16" fill="#7FAF76" class="ol"/>`).join('')}<g transform="translate(70,312)"><use href="#flower-s"/></g><g transform="translate(240,322)"><use href="#flower"/></g>` },
    ferris: { n: '🎡 Ferris wheel', svg: (anim) => `<defs><linearGradient id="bgfw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC3A0"/><stop offset=".7" stop-color="#F7A8C0"/></linearGradient></defs><rect width="300" height="360" fill="url(#bgfw)"/>
      <path d="M190,150 L150,300 M190,150 L230,300" stroke="#fff" stroke-width="5"/>
      <g ${anim ? 'class="spin"' : ''} style="transform-origin:190px 150px"><circle cx="190" cy="150" r="96" fill="none" stroke="#fff" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, x = 190 + Math.cos(a) * 96, y = 150 + Math.sin(a) * 96; return `<line x1="190" y1="150" x2="${x}" y2="${y}" stroke="#fff" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="11" fill="${['#F7A8C0', '#A9C5A0', '#A8D4EE', '#FBE59A'][i % 4]}" class="ol" stroke-width="2"/>`; }).join('')}<circle cx="190" cy="150" r="9" fill="#fff"/></g>
      <rect x="0" y="300" width="300" height="60" fill="#8FB886"/>` },
    cafe: { n: '☕ Café', svg: () => `<rect width="300" height="360" fill="#F3E3D3"/><rect x="0" y="0" width="300" height="360" fill="url(#pt-stripes)" opacity=".4"/><rect x="170" y="40" width="100" height="90" rx="10" fill="#CFEAF7" class="ol"/><path d="M220,40 V130 M170,85 H270" class="thin"/>${[60, 130].map(x => `<path d="M${x},0 V30" stroke="${INK}" stroke-width="2"/><path d="M${x - 16},46 Q${x},20 ${x + 16},46Z" fill="#FBE59A" class="ol"/>`).join('')}<rect x="0" y="282" width="300" height="78" fill="#A57B5B"/><rect x="0" y="276" width="300" height="10" fill="#C9A07A"/><text x="40" y="276" font-size="22">☕</text><text x="244" y="276" font-size="22">🍰</text>` },
    beach: { n: '🏖️ Beach', svg: () => `<defs><linearGradient id="bgbe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD6C2"/><stop offset="1" stop-color="#F7A8C0"/></linearGradient></defs><rect width="300" height="360" fill="url(#bgbe)"/><circle cx="150" cy="170" r="30" fill="#FFE38A" opacity=".9"/><rect y="180" width="300" height="80" fill="#7FC0E6"/><path d="M0,190 Q40,184 80,190 Q120,196 160,190 Q200,184 240,190 Q270,195 300,190" fill="none" stroke="#fff" stroke-width="2"/><path d="M0,250 Q150,236 300,252 V360 H0Z" fill="#F3DDB0"/><path d="M262,250 V190" stroke="#8a6a4a" stroke-width="4"/><path d="M232,196 Q262,160 292,196Z" fill="#F2629A" class="ol"/>` },
    market: { n: '🏮 Night market', svg: () => `<rect width="300" height="360" fill="#2E2A55"/><path d="M0,40 Q75,70 150,40 Q225,70 300,40" fill="none" stroke="#fff" stroke-width="1.2"/>${Array.from({ length: 11 }, (_, i) => `<circle cx="${i * 28 + 6}" cy="${48 + Math.sin(i / 10 * Math.PI) * 14}" r="4" fill="${['#FBE59A', '#F7A8C0', '#A9C5A0'][i % 3]}"/>`).join('')}${[[10, 'F7A8C0'], [160, 'A9C5A0']].map(([x, c]) => `<rect x="${x}" y="190" width="130" height="90" fill="#5A3E2B"/><path d="M${x - 8},190 L${x + 138},190 L${x + 130},164 L${x},164Z" fill="#${c}" class="ol"/><rect x="${x}" y="190" width="130" height="10" fill="url(#pt-stripes)"/>`).join('')}<text x="52" y="248" font-size="24">🍢</text><text x="208" y="248" font-size="24">🧋</text><rect y="300" width="300" height="60" fill="#3B3557"/>` },
    cinema: { n: '🍿 Movie night', svg: () => `<rect width="300" height="360" fill="#2B2350"/><rect x="30" y="30" width="240" height="120" rx="6" fill="#DDEBFF" opacity=".9"/><text x="150" y="98" font-size="20" text-anchor="middle" fill="#2B2350">🎬 ♥ ♥ ♥</text>${[0, 1].map(r => Array.from({ length: 6 }, (_, i) => `<rect x="${i * 50 + 4}" y="${290 + r * 30}" width="42" height="26" rx="8" fill="#D9455F" class="ol" stroke-width="2"/>`).join('')).join('')}` },
  };
  const POSES = { smile: ['😊 Smile', 'smile'], happy: ['😆 Happy', 'happy'], wink: ['😉 Wink', 'wink'], blep: ['😛 Blep', 'blep'], kiss: ['😘 Kiss', 'kiss'], peace: ['✌️ Peace', 'grin', 'peace'], heart: ['🫶 Heart', 'happy', 'heart'], wave: ['👋 Hi!', 'grin', 'wave'], flower: ['💐 Flowers', 'smile', 'flower'] };
  function sceneInner(c, anim) {
    const [, expr, prop] = POSES[c.pose] || POSES.smile, L = LK();
    const K = (x, y, s, r = 0) => `<ellipse cx="${x + 100 * s}" cy="${y + 282 * s}" rx="${56 * s}" ry="${8 * s}" class="shade"/><g transform="translate(${x},${y}) scale(${s}) rotate(${r} 100 280)" style="--skin:${L.skin}">${avatarInner(eqItems(), L, { expr, prop, glow: glowing() })}</g>`;
    let people;
    if (c.who === 'lyan') people = K(6, 64, .8, 3) + `<ellipse cx="226" cy="290" rx="44" ry="7" class="shade"/><g transform="translate(146,66) scale(.8) rotate(-3 100 280)"><use href="#lyan"/></g>` + (c.pose === 'kiss' ? `<text x="252" y="118" font-size="16">😳</text>` : '') + (c.pose === 'heart' ? `<text x="132" y="236" font-size="28">💕</text>` : '');
    else if (PETS[c.who]) { const P = PETS[c.who], vb = P.vb.split(' ').map(Number); people = K(8, 52, .84) + `<ellipse cx="232" cy="342" rx="52" ry="7" class="shade"/><svg x="162" y="214" width="${vb[2] * .66}" height="${vb[3] * .66}" viewBox="${P.vb}" overflow="visible">${petSVG(c.who, 'h').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`; }
    else people = K(60, 50, .9);
    return `<defs><clipPath id="pbc"><rect x="12" y="12" width="276" height="300" rx="6"/></clipPath></defs><rect width="300" height="360" rx="10" fill="#fff"/>
      <g clip-path="url(#pbc)"><g transform="translate(12,12) scale(.92 .8333)">${(BACKDROPS[c.bg] || BACKDROPS.hearts).svg(anim)}</g><g transform="translate(0,-2)">${people}</g></g>
      <rect x="12" y="12" width="276" height="300" rx="6" fill="none" stroke="${INK}" stroke-width="2"/>
      <text x="150" y="342" font-size="22" text-anchor="middle" font-family="Patrick Hand, cursive" fill="${INK}">${esc(c.cap || `${S.name} · Day ${(c.day ?? day(S.t)) + 1} 💕`)}</text>`;
  }
  const sceneSVG = (c, anim) => `<svg viewBox="0 0 300 360">${sceneInner(c, anim)}</svg>`;
  function exportCSS() {
    let out = '';
    for (const sh of document.styleSheets) { let rules; try { rules = sh.cssRules; } catch (e) { continue; } for (const r of rules) { if (!r.selectorText) continue; if (r.selectorText === ':root') out += r.cssText.replace(':root', 'svg'); else if (/^\.(ol|skin|hair|ink|blush|lip|primary|secondary|accent|cream|wall|floor|denim|box|white|catc|line|thin|shade|ghost)\b/.test(r.selectorText)) out += r.cssText; } }
    return out;
  }
  const standalone = (inner, vb, w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}"><style><![CDATA[${exportCSS()}text{font-family:Fredoka,Arial,sans-serif}]]></style><defs>${window.SVG_DEFS.replace(/<!--[\s\S]*?-->/g, '')}${EXTRA_DEFS}</defs>${inner}</svg>`;
  async function savePNG(inner, name) {
    try {
      const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(standalone(inner, '0 0 300 360', 900, 1080));
      const img = new Image(); await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
      const cv = document.createElement('canvas'); cv.width = 900; cv.height = 1080; cv.getContext('2d').drawImage(img, 0, 0, 900, 1080);
      const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
      const file = new File([blob], name, { type: 'image/png' });
      if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: "Kayth's Purrfect Place" }); return; } catch (e) { } }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
      toast('📸 Saved to your device!');
    } catch (e) { console.warn('savePNG failed', e); toast('Could not save 🥺 Take a screenshot instead!'); }
  }
  let pb = { who: 'solo', pose: 'smile', bg: 'hearts', cap: '' };
  function photobooth() {
    const chip = (g, k, n) => `<button class="chip ${pb[g] === k ? 'on' : ''}" data-act="pbSet" data-g="${g}" data-v="${k}">${n}</button>`;
    modal(`<h3>📸 Photobooth</h3><div class="pbox" id="pbScene">${sceneSVG(pb)}</div>
      <div class="label">With</div><div class="chips" data-grp="who">${chip('who', 'solo', '🙋‍♀️ Solo')}${chip('who', 'lyan', '💑 Lyan')}${PET_IDS.map(id => chip('who', id, PETS[id].name)).join('')}</div>
      <div class="label">Pose</div><div class="chips" data-grp="pose">${Object.entries(POSES).map(([k, v]) => chip('pose', k, v[0])).join('')}</div>
      <div class="label">Backdrop</div><div class="chips" data-grp="bg">${Object.entries(BACKDROPS).map(([k, v]) => chip('bg', k, v.n)).join('')}</div>
      <div class="label">Caption</div><input class="inp" id="pbCap" maxlength="30" placeholder="${esc(S.name)} · Day ${day(S.t) + 1} 💕" value="${esc(pb.cap)}">
      <div class="row" style="margin-top:10px"><button class="btn" data-act="close">Close</button><button class="btn" data-act="panel" data-p="photos">🖼️ Gallery</button><button class="btn p w" data-act="snap">📸 Snap!</button></div>`);
  }
  function snap(cfg, after) {
    const box = $('#pbScene') || $('#dtScene'); if (!box) return;
    let n = 3; const cd = document.createElement('div'); cd.className = 'countdown'; box.appendChild(cd);
    const go = () => {
      if (n > 0) { cd.textContent = n; fx.tab(); n--; setTimeout(go, 520); return; }
      cd.remove(); const fl = document.createElement('div'); fl.className = 'flash'; box.appendChild(fl); setTimeout(() => fl.remove(), 450);
      fx.whoosh(); fx.sparkle();
      const ph = Object.assign({}, cfg, { id: 'ph' + Date.now().toString(36), day: day(S.t), eq: { ...S.eq } });
      S.photos.push(ph); if (S.photos.length > 60) S.photos.shift(); ST_('photos'); mark();
      setTimeout(() => after ? after(ph) : photoView(S.photos.length - 1, true), 500);
    };
    go();
  }
  function photoView(i, fresh) {
    const ph = S.photos[i]; if (!ph) return;
    modal(`<h3>${fresh ? '📸 Cute!!' : '🖼️ Photo'}</h3><div class="pbox">${sceneSVG(ph)}</div>
      <div class="row wrap" style="margin-top:10px;justify-content:center"><button class="btn" data-act="close">Close</button>${fresh ? `<button class="btn" data-act="pbOpen">📸 Another</button>` : `<button class="btn" data-act="photoDel" data-i="${i}">🗑️</button>`}<button class="btn p" data-act="photoSave" data-i="${i}">💾 Save to phone</button></div>`);
  }
  function photosHTML() {
    if (!S.photos.length) return `<p class="muted" style="text-align:center;margin:40px">No photos yet! Open the 📸 Photobooth or take one on a date 💕</p><button class="btn p" style="display:block;margin:auto" data-act="pbOpen">📸 Photobooth</button>`;
    return `<button class="btn p w" data-act="pbOpen" style="margin-bottom:10px">📸 Open Photobooth</button><div class="grid">${S.photos.map((ph, i) => `<div class="card" data-act="photoView" data-i="${i}"><div class="th" style="aspect-ratio:300/360">${sceneSVG(ph)}</div></div>`).reverse().join('')}</div>`;
  }
  // dates
  const DATES = {
    park: { n: 'Park picnic', e: '🌳', snack: '🧺 picnic sandwiches', lines: ['Picnic with my favorite person 🧺', 'The weather is perfect, just like you', 'Wanna feed the ducks later?'] },
    ferris: { n: 'Ferris wheel', e: '🎡', snack: '🍭 cotton candy', lines: ["Don't be scared, I'm here 🥺", 'The view is nice but you are nicer', "Let's ride it again!!"] },
    cafe: { n: 'Café date', e: '☕', snack: '🍰 strawberry cake', lines: ['I ordered your fave 🍰', 'Your drink is extra pearls, of course', 'This café is cute like you'] },
    beach: { n: 'Beach sunset', e: '🏖️', snack: '🥥 buko juice', lines: ['Look at the sunset 🌅', 'I could stay here forever with you', "Race you to the water! (no I won't 😂)"] },
    market: { n: 'Night market', e: '🏮', snack: '🍢 fishballs & kwek-kwek', lines: ['Fishball or kwek-kwek? Why not both 🍢', 'Stay close, it is crowded 🤝', 'I will win you a prize!'] },
    cinema: { n: 'Movie night', e: '🍿', snack: '🍿 caramel popcorn', lines: ['I got the big popcorn 🍿', 'If it gets scary, hold my hand', 'Best movie partner ever'] },
  };
  const LYAN_LINES = ['You look so pretty today 🥺', "I'm the luckiest guy ever", 'Hold my hand? 🤝', 'I love you, Kayth!', "You're my favorite person", 'Are you having fun? 😊', 'calm down, woman 😂', 'am I handsome, as always?', 'be my girlfriend forever please??', 'virtual hugs pretty girl'];
  let dt = null;
  function dateHTML() {
    return `<p class="muted">Pick a place to go with Lyan 💕 (dates give 🪙 once per in-game day)</p><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">${Object.entries(DATES).map(([k, d]) => `<div class="card" data-act="dateGo" data-loc="${k}"><div class="th" style="aspect-ratio:300/200;overflow:hidden"><svg viewBox="0 40 300 200">${BACKDROPS[k].svg()}</svg></div><div class="nm" style="font-size:14px">${d.e} ${d.n}</div></div>`).join('')}</div>`;
  }
  function openDate(loc) {
    dt = { loc, who: 'lyan', pose: 'smile', bg: loc };
    const D = DATES[loc];
    modal(`<h3>${D.e} ${D.n}</h3><div class="pbox" id="dtScene">${sceneSVG(dt, true)}</div>
      <div class="box" id="dtLine" style="font-weight:600;margin:8px 0">Lyan: "${esc(pick(D.lines))}"</div>
      <div class="row wrap" style="justify-content:center"><button class="btn p" data-act="dateDo" data-a="hold">🤝 Hold hands</button><button class="btn" data-act="dateDo" data-a="talk">💬 Talk</button><button class="btn y" data-act="dateDo" data-a="eat">😋 Eat</button>
      ${loc === 'ferris' ? `<button class="btn g" data-act="dateDo" data-a="ride">🎡 Ride</button>` : ''}<button class="btn" data-act="dateDo" data-a="photo">📸 Photo</button><button class="btn" data-act="close">🏠 Home</button></div>`);
    const d = day(S.t);
    if (S.dateDay !== d) { S.dateDay = d; ST_('dates'); addCoins(150, 'date with Lyan 💕'); }
    fx.chime();
  }
  function dateDo(a) {
    const D = DATES[dt.loc], line = $('#dtLine'), sc = $('#dtScene');
    const set = (pose, txt) => { dt.pose = pose; sc.innerHTML = sceneSVG(dt, true); if (txt) line.textContent = txt; };
    if (a === 'hold') { set('heart', 'Lyan: "' + pick(['*holds your hand tight* 🤝', 'never letting go 💕', 'your hands are so soft']) + '"'); fx.chime(); const r = sc.getBoundingClientRect(), ar = app.getBoundingClientRect(); hearts(r.left - ar.left + r.width / 2, r.top - ar.top + r.height / 2, '💕'); }
    if (a === 'talk') { set(pick(['smile', 'happy', 'wink']), 'Lyan: "' + pick(LYAN_LINES.concat(D.lines)) + '"'); fx.pop(); }
    if (a === 'eat') { set('blep', `You share ${D.snack} 😋`); fx.bloop(); }
    if (a === 'ride') { set('happy', 'Going up… 🎡'); fx.whoosh(); setTimeout(() => { if ($('#dtScene')) set('kiss', "We're at the top!! 🌇 Lyan: \"best view = you\""); fx.sparkle(); }, 3200); }
    if (a === 'photo') snap({ ...dt }, ph => { toast('📸 Saved to your Gallery 🖼️'); });
  }

  // ---------- MINI GAMES ----------
  function gamesHTML() {
    return `<div class="more">
      <button data-act="flappy"><span class="e">${ic('flappy')}</span>Flappy Tomy<small class="muted">best ${S.stats.flappy || 0}</small></button>
      <button data-act="memory"><span class="e">${ic('memory')}</span>Pet Memory<small class="muted">wins ${S.stats.memory || 0}</small></button>
      <button data-act="panel" data-p="garden"><span class="e">${ic('garden')}</span>Garden<small class="muted">${S.stats.flowers || 0} flowers</small></button></div>
      <p class="muted" style="text-align:center;margin-top:14px">Mini games pay Purrcoins 🪙 for your shopping</p>`;
  }
  function flappy() {
    modal(`<h3>🐱 Flappy Tomy</h3><p class="muted">Tap to flap! Dodge the cat trees 🌳</p><canvas id="fl" width="300" height="400"></canvas><p id="flS" class="muted">Best: ${S.stats.flappy || 0}</p><button class="btn" data-act="close">Done</button>`);
    const cv = $('#fl'), g = cv.getContext('2d'), W = 300, H = 400, GAP = 128;
    const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(standalone(petSVG('tomy', 'n').replace(/^<svg[^>]*>|<\/svg>$/g, ''), '0 0 210 200', 105, 100));
    let y = 180, v = 0, pipes = [], score = 0, state = 'ready', last = 0, timer = 0, deadAt = 0;
    const reset = () => { y = 180; v = 0; pipes = []; score = 0; state = 'ready'; timer = 0; };
    const die = () => {
      state = 'dead'; deadAt = performance.now(); fx.error();
      const coins = Math.min(score * 5, 250);
      if (score > (S.stats.flappy || 0)) S.stats.flappy = score;
      ST_('flappyRuns'); if (coins) addCoins(coins, `Flappy Tomy (${score})`); mark();
      const s = $('#flS'); if (s) s.textContent = `Score ${score} · Best ${S.stats.flappy || 0} · tap to retry`;
    };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); if (state === 'dead') { if (performance.now() - deadAt > 600) reset(); return; } if (state === 'ready') state = 'play'; v = -5.4; fx.bloop(); });
    const rr = (x, y_, w, h, r) => { g.beginPath(); g.moveTo(x + r, y_); g.arcTo(x + w, y_, x + w, y_ + h, r); g.arcTo(x + w, y_ + h, x, y_ + h, r); g.arcTo(x, y_ + h, x, y_, r); g.arcTo(x, y_, x + w, y_, r); g.closePath(); };
    const step = t => {
      if (!document.body.contains(cv)) return;
      const k = Math.min(2, (t - (last || t)) / 16.67); last = t;
      if (state === 'play') {
        v += .3 * k; y += v * k; timer += k;
        if (timer > 88) { timer = 0; pipes.push({ x: W, gy: 60 + Math.random() * (H - GAP - 140), p: false }); }
        pipes.forEach(p => p.x -= 2.3 * k); pipes = pipes.filter(p => p.x > -60);
        for (const p of pipes) { if (!p.p && p.x + 50 < 70) { p.p = true; score++; fx.tab(); } if (70 + 15 > p.x && 70 - 15 < p.x + 50 && (y - 13 < p.gy || y + 13 > p.gy + GAP)) die(); }
        if (y > H - 34 || y < 0) die();
      } else if (state === 'ready') y = 180 + Math.sin(t / 300) * 8;
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#FDE0EA'); gr.addColorStop(1, '#E3F1FB'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = '#fff'; [[50, 60], [200, 110], [120, 200]].forEach(([cx, cy]) => { g.beginPath(); g.ellipse((cx - t / 40) % (W + 80) + (cx - t / 40 < -40 ? W + 80 : 0), cy, 30, 12, 0, 0, 7); g.fill(); });
      pipes.forEach((p, i) => { g.fillStyle = i % 2 ? '#A9C5A0' : '#F7A8C0'; g.strokeStyle = INK; g.lineWidth = 3; rr(p.x, -10, 50, p.gy + 10, 10); g.fill(); g.stroke(); rr(p.x, p.gy + GAP, 50, H, 10); g.fill(); g.stroke(); g.fillStyle = '#fff'; rr(p.x - 4, p.gy - 12, 58, 12, 6); g.fill(); g.stroke(); rr(p.x - 4, p.gy + GAP, 58, 12, 6); g.fill(); g.stroke(); });
      g.fillStyle = '#A9C5A0'; g.fillRect(0, H - 30, W, 30); g.strokeStyle = INK; g.beginPath(); g.moveTo(0, H - 30); g.lineTo(W, H - 30); g.stroke();
      g.save(); g.translate(70, y); g.rotate(Math.max(-.5, Math.min(.8, v / 10))); if (img.complete && img.naturalWidth) g.drawImage(img, -26, -25, 52, 50); else { g.fillStyle = '#2F2B31'; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill(); } g.restore();
      g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 5; g.font = 'bold 38px Fredoka, sans-serif'; g.textAlign = 'center'; g.strokeText(score, W / 2, 56); g.fillText(score, W / 2, 56);
      if (state !== 'play') { g.font = 'bold 18px Fredoka, sans-serif'; g.lineWidth = 4; const msg = state === 'ready' ? 'Tap to start!' : 'Oops! Tap to retry'; g.strokeText(msg, W / 2, 250); g.fillText(msg, W / 2, 250); }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  let mm = null;
  function memory() {
    const ids = PET_IDS.slice(0, 6).concat(PET_IDS.slice(0, 6)).sort(() => Math.random() - .5);
    mm = { ids, open: [], lock: false, found: 0, moves: 0 };
    modal(`<h3>🧠 Pet Memory</h3><div class="mm">${ids.map((id, i) => `<button class="mmc" data-act="mmFlip" data-i="${i}"><span class="back">🐾</span><span class="front">${petSVG(id, 'n')}</span></button>`).join('')}</div><p id="mmS" class="muted">Find all 6 pairs!</p><button class="btn" data-act="close">Done</button>`);
  }
  function mmFlip(el) {
    const i = +el.dataset.i;
    if (mm.lock || el.classList.contains('open')) return;
    el.classList.add('open'); fx.tab(); mm.open.push(el);
    if (mm.open.length < 2) return;
    mm.moves++; const [a, b] = mm.open;
    if (mm.ids[+a.dataset.i] === mm.ids[+b.dataset.i]) {
      a.classList.add('got'); b.classList.add('got'); mm.open = []; mm.found++; fx[PETS[mm.ids[i]].snd]();
      if (mm.found === 6) { ST_('memory'); fx.fanfare(); addCoins(60, `Memory cleared in ${mm.moves} moves!`); $('#mmS').textContent = `🎉 You did it in ${mm.moves} moves!`; mark(); }
    } else { mm.lock = true; setTimeout(() => { a.classList.remove('open'); b.classList.remove('open'); mm.open = []; mm.lock = false; }, 750); }
  }

  // ---------- PANTRY ----------
  function pantryHTML() {
    const have = SNACKS.filter(s => S.pantry[s.id] > 0);
    if (!have.length) return `<p class="muted" style="text-align:center;margin:40px">Pantry is empty! Buy snacks in 🛍️ Shop → 🍬 Snacks</p><button class="btn p" style="display:block;margin:auto" data-act="panel" data-p="shop" data-cat="snack">🍬 Go shopping</button>`;
    return `<div class="grid">${have.map(s => `<div class="card"><div class="th" style="font-size:46px">${s.e}</div><div class="nm">${esc(s.name)}</div><div class="muted">×${S.pantry[s.id]}</div><button class="btn y" style="padding:5px 12px;margin-top:4px" data-act="eat" data-id="${s.id}">Eat 😋</button></div>`).join('')}</div>`;
  }
  function eat(id) {
    const s = SNACKS.find(x => x.id === id); if (!s || !S.pantry[id]) return;
    S.pantry[id]--; ST_('snacks'); mark(); fx.bloop(); setTimeout(() => fx.pop(), 200);
    const beg = /chicken|longganisa|trafo/.test(id) ? ['yumi', 'MEAT?! share pls 🥺'] : /fries|spag|chocopie/.test(id) ? ['tomy', 'is that for me?? 🍽️'] : /gum/.test(id) ? ['nyla', 'fresh. acceptable.'] : ['robble', 'BOOF! (can i have some)'];
    modal(`<div class="eat-e">${s.e}</div><h3>${esc(s.name)}</h3><p><b>${esc(s.line)}</b></p><div class="row" style="justify-content:center;gap:8px"><div style="width:90px">${petSVG(beg[0], 'h')}</div><div class="box" style="font-weight:600">${PETS[beg[0]].name}: "${beg[1]}"</div></div>
      <button class="btn p w" style="margin-top:10px" data-act="close">Yum! 💕</button>`);
    if (panel === 'pantry') rerender();
  }
  function snackModal(id) {
    const s = SNACKS.find(x => x.id === id);
    modal(`<div class="eat-e">${s.e}</div><h3>${esc(s.name)}</h3><div class="muted">"${esc(s.line)}" · you have ${S.pantry[id] || 0}</div>
      <div style="font-size:22px;font-weight:700;color:#D9455F;margin:8px 0">🪙${rich() ? '0 💸' : s.price}</div>
      <div class="row"><button class="btn" data-act="close">Back</button><button class="btn y w" data-act="buySnack" data-id="${id}" data-n="1">Buy 1</button><button class="btn p w" data-act="buySnack" data-id="${id}" data-n="5">Buy 5</button></div>`);
  }

  // ---------- POSTURE REMINDERS ----------
  let postureSec = 0;
  const POSTURE_TIPS = ['Posture check! 🧘‍♀️ Sit up straight & relax your shoulders', 'Roll your shoulders back 3 times 💆‍♀️', 'Unclench your jaw, pretty girl 😌', 'Sip some water 💧 stay hydrated!', 'Look far away for 20 seconds to rest your eyes 👀', 'Stretch your neck gently side to side 🌸', 'Phone at eye level, not down at your lap 📱'];
  function postureTick() {
    if (!S || !S.set.posture) return;
    postureSec++;
    if (postureSec < S.set.posture * 60 || $('.remind')) return;
    postureSec = 0;
    const who = pick(['yumi', 'nyla', 'robble', 'chiki']);
    const d = document.createElement('div'); d.className = 'remind';
    d.innerHTML = `<div style="width:64px;flex:none">${petSVG(who, 'h')}</div><div style="flex:1"><b>${PETS[who].name}:</b> ${pick(POSTURE_TIPS)}</div><button class="btn g" data-act="postureDone">Done ✓</button>`;
    app.appendChild(d); fx.chime();
    setTimeout(() => d.remove(), 90000);
  }

  // ---------- STATISTICS ----------
  function statsHTML() {
    const s = S.stats, h = Math.floor((s.play || 0) / 3600), m = Math.floor((s.play || 0) % 3600 / 60);
    const top = PET_IDS.slice().sort((a, b) => S.pets[b].bond - S.pets[a].bond)[0];
    const main = [['⏱️', 'Time played', `${h}h ${m}m`], ['🪙', 'Coins earned', (s.earned || 0).toLocaleString()], ['👗', 'Items owned', S.owned.length], ['💌', 'Letters', S.letters.length]];
    const groups = [
      ['🛍️ Shopping', [['🛍️', 'Coins spent', (s.spent || 0).toLocaleString()], ['📦', 'Items bought', s.bought || 0], ['🎁', 'Parcels opened', s.opened || 0], ['💖', 'Fits saved', S.fits.length], ['🏪', 'Store collection', `${S.owned.length} / ${ITEM_TOTAL}`]]],
      ['💕 Love & pets', [['💕', 'Dates', s.dates || 0], ['📸', 'Photos', s.photos || 0], ['🐾', 'Pets petted', s.petted || 0], ...PET_IDS.map(id => ['💗', PETS[id].name + ' bond', S.pets[id].bond])]],
      ['🌸 Self-care', [['🧴', 'Skincare routines', s.skincare || 0], ['☀️', 'Sun damage', S.tan > .01 ? Math.round(S.tan / .35 * 100) + '%' : 'none 💕'], ['🛁', 'Baths', s.baths || 0], ['💭', 'Dreams', s.dreams || 0], ['🧘‍♀️', 'Posture checks', s.posture || 0], ['🍬', 'Snacks eaten', s.snacks || 0]]],
      ['🎮 Games & garden', [['🐱', 'Flappy Tomy best', s.flappy || 0], ['🧠', 'Memory wins', s.memory || 0], ['🌸', 'Flowers harvested', s.flowers || 0], ['📅', 'In-game days', day(S.t) + 1]]],
    ];
    const tile = ([e, n, v]) => `<div class="stat"><span>${e}</span><div><small>${n}</small><b>${v}</b></div></div>`;
    return `<div class="box" style="display:flex;gap:10px;align-items:center;margin-bottom:10px"><div style="width:76px">${petSVG(top, 'h')}</div><div><b>Best buddy: ${PETS[top].name}</b><div class="muted">bond ${S.pets[top].bond} 💕</div></div></div>
      <div class="stats main">${main.map(tile).join('')}</div>
      ${groups.map(([t, rows]) => `<details class="sgrp"><summary>${t}<span class="arr">▾</span></summary><div class="stats">${rows.map(tile).join('')}</div></details>`).join('')}`;
  }


  // ---------- CART + BIG HAULS ----------
  function cartModal() {
    if (!S.cart.length) { closeModal(true); return; }
    let tot = 0;
    const rows = S.cart.map((id, i) => { const c = CATALOG.find(x => x.id === id); if (!c) return ''; const [pr] = priceOf(c); tot += pr;
      return `<div class="fit" style="margin-bottom:6px"><div class="mini" style="width:52px;height:52px;display:grid;place-items:center">${thumbSVG({ b: c.b, c1: c.c1, c2: c.c2, p: c.p }, LK().skin)}</div><div class="info"><b style="font-size:13px">${esc(c.color === 'Signature' ? c.name : c.color + ' ' + c.name)}</b><div class="muted">🪙${pr.toLocaleString()}</div></div><button class="del" data-act="cartRm" data-i="${i}">✕</button></div>`; }).join('');
    modal(`<h3>🛒 Your cart (${S.cart.length})</h3><div style="text-align:left;max-height:340px;overflow:auto">${rows}</div>
      <div style="font-size:20px;font-weight:700;margin:10px 0">Total: 🪙${rich() ? '0 💸' : tot.toLocaleString()}</div>${!rich() && tot > S.coins ? `<p class="muted">You have 🪙${S.coins.toLocaleString()} (need ${(tot - S.coins).toLocaleString()} more)</p>` : ''}
      <div class="row"><button class="btn" data-act="close">Keep shopping</button><button class="btn p w" data-act="cartPay">Checkout 💳</button></div>`);
  }
  function cartPay() {
    const items = S.cart.map(id => CATALOG.find(x => x.id === id)).filter(Boolean);
    const tot = items.reduce((t, c) => t + priceOf(c)[0], 0);
    if (!rich() && tot > S.coins) { fx.error(); toast('Not enough Purrcoins 🥺 Remove a few items or earn more!'); return; }
    if (!rich()) S.coins -= tot;
    const at = S.t + (items.some(c => BASE[c.b].luxe) ? rand(120, 240) : rand(60, 180));
    items.forEach(c => S.orders.push({ at, item: { u: uid(), b: c.b, c1: c.c1, c2: c.c2, p: c.p } }));
    S.stats.bought = (S.stats.bought || 0) + items.length; S.cart = [];
    fx.kaching(); setTimeout(() => fx.fanfare(), 300); closeModal(true); updHUD(); mark(); rerender();
    toast(`📦 ${items.length} item${items.length > 1 ? 's' : ''} ordered! Bowy & Robble are bringing it all 🛵 (${durStr(at - S.t)})`);
  }
  function openAll() {
    const got = S.parcels.splice(0); if (!got.length) return;
    got.forEach(it => S.owned.push(it)); S.stats.opened = (S.stats.opened || 0) + got.length; mark(); renderParcel();
    fx.rip(); setTimeout(() => fx.fanfare(), 250); setTimeout(() => fx.sparkle(), 600);
    const m = modal(`<h3>🎉 Shopping haul! (${got.length})</h3><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(80px,1fr))">${got.map(it => `<div class="card"><div class="th">${thumbSVG(it, LK().skin)}</div><div class="nm" style="font-size:10.5px">${esc(BASE[it.b].name)}</div></div>`).join('')}</div>
      <p class="muted">🐱 Every pet claimed a box. Snow is in three of them.</p><button class="btn p w" data-act="close">Yay!! 💕</button>`);
    confetti(m);
  }

  // ---------- ADD TO HOME SCREEN ----------
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { });
  const standaloneMode = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  async function installApp() {
    if (standaloneMode()) { toast('✅ Already on your home screen!'); return; }
    if (installEvt) { installEvt.prompt(); const r = await installEvt.userChoice; installEvt = null; if (r.outcome === 'accepted') toast('💕 Added! Look for Nyla on your home screen'); return; }
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    modal(`<div style="width:110px;margin:auto"><img src="icons/icon-180.png" alt="" style="width:100%;border-radius:24px;border:3px solid var(--ink)"></div>
      <h3>📲 Add to Home Screen</h3>${ios ? `<div class="box" style="text-align:left;line-height:1.7">1. Open this page in <b>Safari</b><br>2. Tap the <b>Share</b> button <span style="font-size:20px">⬆️</span> (bottom bar on iPhone, top on iPad)<br>3. Scroll and tap <b>Add to Home Screen ➕</b><br>4. Tap <b>Add</b>. Nyla's icon appears on your home screen 💕</div>`
        : `<div class="box" style="text-align:left;line-height:1.7">Open your browser menu <b>⋮</b> and choose <b>Install app</b> or <b>Add to Home screen</b>. Nyla's icon will appear on your home screen 💕</div>`}
      <p class="muted">It opens full screen like a real app, and your progress stays saved.</p><button class="btn p w" data-act="close">Got it!</button>`);
  }

  // ---------- SCRATCHING PETS (slide a finger over them) ----------
  const SCRATCH_E = {
    scyla: ['💕', '🍼', '✨', '😽'], ruka: ['🥰', '💕', '☁️', '💤', '🫶'],
    nyla: ['💕', '✨', '😻', '💅', '🎀'], tomy: ['💕', '😽', '✨', '🍗', '💤'], bowy: ['💖', '✨', '😺', '💕'], chiki: ['🌸', '💗', '✨', '🥺'],
    yumi: ['💕', '🐾', '😴', '💗'], robble: ['💕', '🐾', '🦴', '✨', '😍'], snow: ['❄️', '💕', '✨', '😼'],
  };
  let scr = null, suppressClick = 0;
  function petArt(id, m) { const el = document.querySelector(`#rm-pets [data-act="petHome"][data-id="${id}"] svg`); if (el) el.innerHTML = petSVG(id, m).replace(/^<svg[^>]*>|<\/svg>$/g, ''); const big = $('#petBig'); if (big && big.dataset.id === id) big.innerHTML = petSVG(id, m); }
  function emojiPop(x, y, ch) {
    const h = document.createElement('div'); h.className = 'scr-e'; h.textContent = ch;
    h.style.left = x + 'px'; h.style.top = y + 'px'; h.style.setProperty('--dx', (Math.random() * 70 - 35) + 'px'); h.style.fontSize = (18 + Math.random() * 14) + 'px';
    app.appendChild(h); setTimeout(() => h.remove(), 950);
  }
  app.addEventListener('pointerdown', e => {
    if (!S) return;
    const el = e.target.closest('#rm-pets [data-act="petHome"]') || e.target.closest('#petBig');
    if (!el || !el.dataset.id) return;
    try { el.setPointerCapture(e.pointerId); } catch (_) { }
    scr = { pid: e.pointerId, id: el.dataset.id, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, dist: 0, total: 0, last: 0, purr: 0, happy: false };
    if (el.closest('#rm-pets')) {
      clearTimeout(holdT);
      holdT = setTimeout(() => { if (scr && Math.hypot(scr.x - scr.sx, scr.y - scr.sy) < 10) startCarry(el, scr.id); }, 420);
    }
  });
  let holdT = null, carry = null;
  function svgPoint(e) { const sv = $('#room svg'), pt = sv.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(sv.getScreenCTM().inverse()); }
  function startCarry(el, id) {
    const m = (el.getAttribute('transform') || '').match(/scale\(([\d.]+)\)/), sc = m ? +m[1] : .5;
    const base = (S.petPos && S.petPos[id] && S.petPos[id].s) || (sc / (id === 'robble' ? .92 : 1));
    carry = { pid: scr ? scr.pid : null, el, id, s: base, sc }; scr = null; el.classList.add('carried'); fx.bloop(); if (navigator.vibrate) navigator.vibrate(15);
    say(id, `${PETS[id].name}: ${pick(['wheee! 🐾', 'where are we going?', '*dangles happily*', 'put me somewhere cozy 🥺'])}`);
  }
  app.addEventListener('pointermove', e => {
    if (carry) {
      if (carry.pid != null && e.pointerId !== carry.pid) return;
      e.preventDefault();
      const p = svgPoint(e), vb = PETS[carry.id].vb.split(' ').map(Number), w = vb[2] * carry.sc, h = vb[3] * carry.sc;
      carry.x = p.x - w / 2; carry.y = Math.max(330 - h * .2, Math.min(560 - h, p.y - h * .6));
      carry.el.setAttribute('transform', `translate(${carry.x},${carry.y}) scale(${carry.sc})`);
      return;
    }
    if (!scr || e.pointerId !== scr.pid) return;
    const d = Math.hypot(e.clientX - scr.x, e.clientY - scr.y); scr.x = e.clientX; scr.y = e.clientY;
    if (d < 2) return;
    e.preventDefault();
    scr.dist += d; scr.total += d;
    const now = performance.now();
    if (scr.total > 25 && !scr.happy) { scr.happy = true; petArt(scr.id, 'h'); }
    if (now - scr.last > 50) { scr.last = now; const ar = app.getBoundingClientRect(); emojiPop(e.clientX - ar.left, e.clientY - ar.top, pick(SCRATCH_E[scr.id] || ['💕'])); }
    if (now - scr.purr > 650) { scr.purr = now; if (scr.id === 'robble' || scr.id === 'yumi') (Math.random() < .5 ? fx.sigh() : fx[PETS[scr.id].snd]()); else fx.purr(); }
    if (scr.dist > 300) {
      scr.dist = 0; const st = S.pets[scr.id]; st.bond++; ST_('petted');
      if (S.t - st.cd >= 60) { st.cd = S.t; addCoins(10, `scratchies for ${PETS[scr.id].name} 🐾`); }
      const pl = $('#petLine'); if (pl && $('#petBig') && $('#petBig').dataset.id === scr.id) pl.textContent = pick(['*purrrrr* 😻', 'right there!! 🥺', 'more scratchies pls', '*melts*', '*happy wiggle*']);
      mark();
    }
  }, { passive: false });
  const scrEnd = e => {
    const cur = carry || scr; if (cur && cur.pid != null && e && e.pointerId !== cur.pid) return;
    clearTimeout(holdT);
    if (carry) {
      const c = carry; carry = null; c.el.classList.remove('carried');
      if (c.x != null) { S.petPos = S.petPos || {}; S.petPos[c.id] = { x: Math.round(c.x), y: Math.round(c.y), s: c.s }; mark(); fx.pop(); }
      suppressClick = performance.now(); return;
    }
    if (!scr) return; if (scr.total > 25) suppressClick = performance.now(); const id = scr.id, was = scr.happy; scr = null; if (was) setTimeout(() => { if (!scr || scr.id !== id) petArt(id, 'n'); }, 800); };
  ['pointerup', 'pointercancel'].forEach(ev => app.addEventListener(ev, scrEnd));

  // ---------- 📱 CASE STUDIO (zoomed-in phone, swap cases, photo inserts) ----------
  let photoRendering = false;
  window.photoInner = id => {
    if (photoRendering || !S) return '';
    const ph = S.photos.find(p => p.id === id); if (!ph) return '';
    photoRendering = true; try { return sceneInner(ph); } finally { photoRendering = false; }
  };
  function phoneBack(it) {
    const b = BASE[it.b], c = it.c1, c2 = it.c2, p = it.p, bare = b.id === 'p-imeow17';
    const rx = b.id === 'p-case-puffy' ? 46 : 34;
    let s = `<svg viewBox="0 0 220 400"><ellipse cx="110" cy="392" rx="86" ry="6" fill="#000" opacity=".12"/>`;
    if (b.photoCase) {
      s += `<rect x="20" y="14" width="180" height="372" rx="34" fill="#BCCDB0" class="ol"/>`;
      const inner = it.photo ? window.photoInner(it.photo) : '';
      s += inner ? `<svg x="32" y="100" width="156" height="187" viewBox="0 0 300 360">${inner}</svg>` : `<text x="110" y="196" font-size="13" text-anchor="middle" fill="#fff" font-weight="600">add a photo 📸</text>`;
      s += `<rect x="16" y="10" width="188" height="380" rx="38" fill="${c}" fill-opacity=".22" stroke="#4A3B45" stroke-width="3"/><path d="M44,30 L76,30 L38,120 L22,120Z" fill="#fff" opacity=".35"/><path d="M164,300 L184,300 L176,360 L156,360Z" fill="#fff" opacity=".25"/>`;
    } else {
      s += `<rect x="${bare ? 20 : 14}" y="${bare ? 14 : 8}" width="${bare ? 180 : 192}" height="${bare ? 372 : 384}" rx="${rx}" fill="${c}" class="ol"/>`;
      if (p) s += `<rect x="14" y="8" width="192" height="384" rx="${rx}" fill="url(#pt-${p})"/>`;
      if (b.id === 'p-case-puffy') s += `<path d="M14,100 H206 M14,200 H206 M14,300 H206 M110,8 V392" stroke="${INK}" stroke-width="2" opacity=".18"/>`;
      if (b.id === 'p-case-glitter') s += `<g fill="${c2}">${Array.from({ length: 26 }, (_, i) => `<circle cx="${26 + (i * 47) % 168}" cy="${110 + (i * 83) % 270}" r="${1.5 + i % 3}"/>`).join('')}</g>`;
      s += `<g transform="translate(110,206)" fill="${shade(c, -.14)}" opacity=".7"><ellipse cx="0" cy="8" rx="11" ry="9"/><circle cx="-12" cy="-6" r="4.5"/><circle cx="-4" cy="-12" r="4.5"/><circle cx="4" cy="-12" r="4.5"/><circle cx="12" cy="-6" r="4.5"/></g>`;
    }
    const bump = bare || b.photoCase ? shade(bare ? c : '#A9C5A0', .35) : shade(c, .25);
    s += `<rect x="28" y="22" width="48" height="90" rx="24" fill="${bump}" class="ol"/>
      ${[45, 84].map(y => `<circle cx="52" cy="${y}" r="16" fill="#F8F9F6" stroke="#4A3B45" stroke-width="2.5"/><circle cx="52" cy="${y}" r="10.5" fill="#1E1B22"/><circle cx="55" cy="${y - 3}" r="3" fill="#fff" opacity=".55"/>`).join('')}
      <circle cx="90" cy="40" r="5.5" fill="#FFF6D8" stroke="#4A3B45" stroke-width="1.5"/>`;
    if (b.id === 'p-case-bow') s += `<g transform="translate(110,340)">${P('M0,0 Q-30,-26 -34,-4 Q-30,18 0,6Z', c2)}${P('M0,0 Q30,-26 34,-4 Q30,18 0,6Z', c2)}${C(0, 2, 9, shade(c2, -.12))}</g>`;
    if (b.id === 'p-case-strap') s += `<path d="M170,370 Q214,420 160,450" fill="none" stroke="${c2}" stroke-width="7" stroke-dasharray="1 10" stroke-linecap="round"/>`;
    if (b.id === 'p-case-cherry') s += `<path d="M136,320 Q150,300 162,318" fill="none" stroke="#6E9A62" stroke-width="3"/>${C(134, 334, 12, c2)}${C(162, 332, 12, c2)}`;
    if (b.id === 'p-case-paw') s += `${C(110, 270, 28, c2)}<text x="110" y="281" font-size="28" text-anchor="middle">🐾</text>`;
    return s + `</svg>`;
  }
  let studioTab = 'cases';
  const myPhones = () => S.owned.filter(o => BASE[o.b] && BASE[o.b].cat === 'phone');
  function caseStudio(tab) {
    if (tab) studioTab = tab;
    const cur = findOwned(S.eq.phone) || myPhones()[0]; if (!cur) { toast('No phone yet! Get one in the shop 📱'); return; }
    if (S.eq.phone !== cur.u) S.eq.phone = cur.u;
    const b = BASE[cur.b];
    let body = '';
    if (studioTab === 'cases') {
      body = `<div class="case-row">${myPhones().map(o => `<button class="case-th ${o.u === cur.u ? 'on' : ''}" data-act="caseUse" data-u="${o.u}">${phoneBack(o)}<small>${esc(BASE[o.b].name)}</small></button>`).join('')}</div>
        <button class="btn" style="margin-top:8px" data-act="caseShop">🛍️ Shop more cases</button>`;
    } else if (studioTab === 'color') {
      body = `<div class="swatches">${COLORS.map(([n, c]) => `<button class="sw ${cur.c1.toLowerCase() === c.toLowerCase() ? 'on' : ''}" style="background:${c}" title="${n}" data-act="caseColor" data-z="c1" data-c="${c}"></button>`).join('')}<label class="sw custom"><input type="color" value="${cur.c1}" data-act="caseCustom" data-z="c1"></label></div>
        ${b.patOK && !b.photoCase ? `<div class="chips" style="flex-wrap:wrap;justify-content:center">${['', ...PATTERNS].map(p => `<button class="chip ${cur.p === p ? 'on' : ''}" data-act="casePat" data-p="${p}">${p ? PATTERN_NAMES[p] : 'Solid'}</button>`).join('')}</div>` : ''}
        ${['p-case-bow', 'p-case-strap', 'p-case-cherry', 'p-case-paw', 'p-case-glitter'].includes(b.id) ? `<div class="label" style="text-align:center">Charm color</div><div class="swatches">${COLORS.slice(0, 12).map(([n, c]) => `<button class="sw ${cur.c2.toLowerCase() === c.toLowerCase() ? 'on' : ''}" style="background:${c}" data-act="caseColor" data-z="c2" data-c="${c}"></button>`).join('')}</div>` : ''}`;
    } else {
      body = b.photoCase
        ? (S.photos.length ? `<div class="case-row">${[`<button class="case-ph ${!cur.photo ? 'on' : ''}" data-act="casePhoto" data-id=""><span style="font-size:28px">🚫</span><small>No photo</small></button>`].concat(S.photos.slice().reverse().map(ph => `<button class="case-ph ${cur.photo === ph.id ? 'on' : ''}" data-act="casePhoto" data-id="${ph.id}">${sceneSVG(ph)}</button>`)).join('')}</div>`
          : `<p>No photos yet! 📸</p><button class="btn p" data-act="pbOpen">Open Photobooth</button>`)
        : `<p>Photos go inside the <b>Clear Photo Case</b> 💕</p><button class="btn p" data-act="caseUseKind" data-b="p-case-photo">Switch to Clear Photo Case</button>`;
    }
    const m = modal(`<button class="studio-x" data-act="close">✕</button>
      <div class="studio-phone" id="stPhone">${phoneBack(cur)}</div>
      <div class="studio-name">${esc(b.name)}${cur.photo && b.photoCase ? ' · 📸' : ''}</div>
      <div class="chips" style="justify-content:center">${[['cases', '📱 Cases'], ['color', '🎨 Color'], ['photo', '📸 Photo insert']].map(([k, n]) => `<button class="chip ${studioTab === k ? 'on' : ''}" data-act="studioTab" data-tab="${k}">${n}</button>`).join('')}</div>
      <div class="studio-body">${body}</div>`, 'studio');
    m.parentNode.classList.add('studio-bg');
  }
  function studioRefresh() { const keep = $('.studio-body') ? $('.studio-body').scrollLeft : 0; caseStudio(); renderAvatar(); mark(); const sb = $('.studio-body .case-row'); if (sb) sb.scrollLeft = keep; const sp = $('#stPhone'); if (sp) sp.style.animation = 'none'; }

  // ============================================================
  //  EVENTS (one delegated listener)
  // ============================================================
  const A = {
    start() { Sound.init(); Sound.startMusic(); fx.chime(); savesScreen(); },
    newgame(d) { fx.pop(); pickMode(+d.n); },
    create(d) { slot = +d.n; S = migrate(newState(d.mode)); save(); closeModal(true); fx.fanfare(); enterGame(); },
    load(d) { const s = loadSlot(+d.n); if (!s) return; slot = +d.n; S = migrate(s); fx.pop(); enterGame(); },
    delslot(d) { if (confirm('Delete this save forever? This cannot be undone.')) { localStorage.removeItem(keyOf(+d.n)); fx.bloop(); savesScreen(); } },
    close() { fx.bloop(); closeModal(); },
    panel(d) { fx.tab(); closeModal(true); const el = $('.panel'); if (el) el.remove(); openPanel(d.p, { tab: d.tab, cat: d.cat }); },
    closePanel() { fx.bloop(); closePanel(); },
    kayth() { fx.sparkle(); const r = $('#rm-avatar').getBoundingClientRect(), ar = app.getBoundingClientRect(); hearts(r.left - ar.left + r.width / 2 - 10, r.top - ar.top + 20, '✨'); say(null, `🐱 Nyla: "${pick(['slay 💅', 'cute fit today', 'you look pretty, always', 'hmph. acceptable.'])}"`, '#rm-avatar'); },
    petHome(d, el) {
      if (performance.now() - suppressClick < 400) return;
      const id = d.id, P = PETS[id]; fx[P.snd]();
      const st = S.pets[id]; st.bond += 1; S.stats.petted = (S.stats.petted || 0) + 1;
      let line = pick(P.lines);
      if (S.t - st.cd >= 60) { st.cd = S.t; if (!rich()) { S.coins += 10; line += ' 🪙+10'; } updHUD(); }
      say(id, `${P.name}: ${line}`); mark();
      const r = el.getBoundingClientRect(), ar = app.getBoundingClientRect(); hearts(r.left - ar.left + r.width / 2 - 10, r.top - ar.top, '💕');
      const wg = el.querySelector('.wigw'); if (wg) { wg.classList.remove('wiggle'); void wg.getBBox(); wg.classList.add('wiggle'); }
    },
    clean() {
      if (!S.mess) return; S.mess.n++; fx.swish();
      if (S.mess.n >= 3) { S.mess = null; renderMess(); fx.sparkle(); addCoins(25, 'for cleaning up after Snow ❄️'); }
    },
    unbox() { closeModal(true); unbox(); }, ubSkip() { ubSkip(); },
    wearNew(d) { const o = findOwned(d.u); if (o && BASE[o.b].cat === 'decor') { S.decor[BASE[o.b].spot] = o.u; closeModal(); renderRoom(); fx.sparkle(); mark(); return; } if (o && BASE[o.b].cat === 'beauty') { closeModal(true); if (BASE[o.b].kind in SKIN_KINDS) skincare(); else { openPanel('glam', { tab: 'makeup' }); } return; } closeModal(); if (o) { const c = BASE[o.b].cat; S.eq[c] = o.u; if (c === 'dress') { delete S.eq.top; delete S.eq.bottom; } if (c === 'top' || c === 'bottom') delete S.eq.dress; renderAvatar(); fx.sparkle(); mark(); if (panel) rerender(); } },
    // closet
    ctab(d) { fx.tab(); panelArg.tab = d.tab; renderPanel(); },
    ccat(d) { fx.tab(); panelArg.cat = d.cat; renderPanel(); },
    equip(d) { equip(d.u); },
    dye(d, el, e) { e.stopPropagation(); fx.pop(); dyeModal(d.u); },
    dyeSet(d) { dye[d.z] = d.c; fx.tab(); drawDye(); },
    dyePat(d) { dye.p = d.p; fx.tab(); drawDye(); },
    dyeSave() { const o = findOwned(dye.u); Object.assign(o, { c1: dye.c1, c2: dye.c2, p: dye.p }); fx.sparkle(); closeModal(true); mark(); rerender(); toast('Recolored! 🎨'); },
    dyeCopy() { const o = findOwned(dye.u); S.owned.push({ u: uid(), b: o.b, c1: dye.c1, c2: dye.c2, p: dye.p }); fx.sparkle(); closeModal(true); mark(); rerender(); toast('Saved as a new item! 🎨✨'); },
    surprise() { surprise(); },
    mirror() { fx.sparkle(); modal(`<h3>📸 Mirror pic</h3><div style="background:linear-gradient(#FDE7EE,#FFF9F2);border:3px solid var(--ink);border-radius:20px;padding:10px">${avatarSVG(eqItems(), LK(), { wet: S.wet })}<div style="font-family:'Patrick Hand';font-size:22px">${esc(S.name)} · Day ${day(S.t) + 1} ✨</div></div><p class="muted">Screenshot it to keep it! 💕</p><button class="btn p w" data-act="close">Cute!</button>`); },
    undress(d) { const c = panelArg.cat || 'top'; if (S.eq[c]) { delete S.eq[c]; fx.bloop(); mark(); rerender(); } },
    saveFit() { fx.pop(); saveFitModal(); },
    togDay(d, el) { el.classList.toggle('on'); fx.tab(); },
    doSaveFit() {
      const name = ($('#fitName').value || 'My fit').trim(), tags = $('#fitTags').value.split(',').map(s => s.trim()).filter(Boolean);
      const f = { id: 'f' + Date.now().toString(36), name, tags, eq: { ...S.eq } };
      S.fits.push(f); document.querySelectorAll('#fitDays .chip.on').forEach(c => S.week[c.dataset.d] = f.id);
      fx.sparkle(); closeModal(true); mark(); rerender(); toast(`Saved "${name}" to your Lookbook 💖`);
    },
    wearFit(d) { const f = S.fits.find(x => x.id === d.id); if (f) { wearFit(f); rerender(); toast(`Wearing ${f.name} ✨`); } },
    delFit(d) { if (!confirm('Delete this fit?')) return; S.fits = S.fits.filter(f => f.id !== d.id); Object.keys(S.week).forEach(k => S.week[k] === d.id && delete S.week[k]); mark(); rerender(); },
    // shop
    scat(d) { fx.tab(); panelArg.cat = d.cat; panelArg.page = 1; renderPanel(); },
    more() { panelArg.page = (panelArg.page || 1) + 1; rerender(); },
    product(d) { fx.pop(); productModal(d.id); },
    buy(d) { buy(d.id); },
    // glam
    gtab(d) { fx.tab(); panelArg.tab = d.tab; renderPanel(); },
    look(d) { S.look[d.k] = d.k === 'liner' ? !!d.v : d.v; fx.swish(); mark(); rerender(); },
    dry() { fx.pop(); dryGame(); },
    dryStyle(d) { if (d.v) S.look.hair = d.v; fx.sparkle(); closeModal(); mark(); renderAvatar(); if (panel) rerender(); },
    // pets
    petOpen(d) { const P = PETS[d.id]; fx[P.snd](); petModal(d.id); },
    petDo(d) { petDo(d.id, d.a); },
    // garden
    plant(d) { fx.pop(); modal(`<h3>🌱 Pick a seed</h3><div class="row wrap" style="justify-content:center">${Object.entries(SEEDS).map(([k, n]) => `<button class="btn" data-act="plantSeed" data-i="${d.i}" data-k="${k}">${n}</button>`).join('')}</div><button class="btn" style="margin-top:10px" data-act="close">Cancel</button>`); },
    plantSeed(d) { S.garden[+d.i] = { t: S.t, k: d.k }; closeModal(true); fx.bloop(); S.pets.chiki.bond++; mark(); rerender(); },
    harvest(d) { const k = S.garden[+d.i].k; S.garden[+d.i] = null; fx.sparkle(); S.pets.chiki.bond += 2; S.stats.flowers = (S.stats.flowers || 0) + 1; addCoins(60, 'for your flowers 🌸');
      if (Math.random() < .45) { const B_ = BASE[BOUQ[k]]; S.owned.push({ u: uid(), b: BOUQ[k], c1: B_.c1, c2: B_.c2, p: '' }); setTimeout(() => toast(`💐 Chiki made you a ${B_.name}! Place it in 🏠 Decorate`), 1200); } rerender(); },
    // letters / visit
    reread(d) { letterModal(S.letters[+d.i], false); },
    openLetter() { openLetter(); },
    // bath / sleep / dream
    bath() { fx.splash(); const el = $('.panel'); if (el) { el.remove(); panel = null; } bath(); },
    bathStep() { bathNext(); },
    sleep() { const el = $('.panel'); if (el) { el.remove(); panel = null; } sleep(); },
    dreamTap(d, el) { dreamTap(el); },
    wake() { wake(); },
    // settings
    speed(d) { S.speed = d.v; fx.tab(); mark(); rerender(); },
    richTog() { S.mode = rich() ? 'normal' : 'rich'; fx.kaching(); mark(); rerender(); updHUD(); toast(rich() ? '💸 Rich Girl Mode ON: shop everything!' : '🌸 Normal mode: earning Purrcoins'); },
    keepTog() { S.keep = !S.keep; fx.tab(); mark(); rerender(); },
    quit() { save(); fx.bloop(); closeModal(true); titleScreen(); },
  };
  Object.assign(A, {
    petReset() { S.petPos = {}; mark(); fx.swish(); renderPets(); rerender(); toast('Pets went back to their spots 🐾'); },
    studio() { fx.sparkle(); const el = $('.panel'); if (el && innerWidth < 1100) { el.remove(); panel = null; } caseStudio('cases'); },
    studioTab(d) { fx.tab(); studioTab = d.tab; studioRefresh(); },
    caseUse(d) { S.eq.phone = d.u; fx.swish(); studioRefresh(); },
    caseUseKind(d) { const o = S.owned.find(x => x.b === d.b); if (o) { S.eq.phone = o.u; studioTab = 'photo'; fx.swish(); studioRefresh(); } },
    caseColor(d) { const o = findOwned(S.eq.phone); o[d.z] = d.c; fx.tab(); studioRefresh(); },
    casePat(d) { const o = findOwned(S.eq.phone); o.p = d.p; fx.tab(); studioRefresh(); },
    casePhoto(d) { const o = findOwned(S.eq.phone); o.photo = d.id || ''; fx.sparkle(); studioRefresh(); },
    caseShop() { closeModal(true); openPanel('shop', { cat: 'phone' }); },
    install(d, el, e) { e && e.stopPropagation(); fx.pop(); installApp(); },
    addCart(d) { S.cart.push(d.id); fx.pop(); closeModal(true); mark(); rerender(); toast(`🛒 Added to cart (${S.cart.length})`); },
    cartOpen() { fx.pop(); cartModal(); },
    cartRm(d) { S.cart.splice(+d.i, 1); fx.bloop(); mark(); rerender(); cartModal(); },
    cartPay() { cartPay(); },
    openAll() { closeModal(true); openAll(); },
    dtab(d) { fx.tab(); panelArg.tab = d.tab; renderPanel(); },
    place(d) { const o = findOwned(d.u), sp = BASE[o.b].spot; if (S.decor[sp] === d.u) delete S.decor[sp]; else S.decor[sp] = d.u; fx.swish(); mark(); renderRoom(); rerender(); },
    roomSet(d) { S.room[d.k] = d.v; fx.tab(); mark(); renderRoom(); $('#room').style.background = S.room.wall; rerender(); },
    skincare() { fx.pop(); skincare(); }, skStep(d) { skStep(d.k); }, skDone() { skDone(); },
    pbOpen() { fx.pop(); closeModal(true); photobooth(); },
    pbSet(d, el) { pb[d.g] = d.v; fx.tab(); el.parentNode.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === el)); $('#pbScene').innerHTML = sceneSVG(pb); },
    snap() { pb.cap = ($('#pbCap') || {}).value || ''; snap({ ...pb }); },
    photoView(d) { photoView(+d.i); }, photoSave(d) { const ph = S.photos[+d.i]; fx.pop(); savePNG(sceneInner(ph), `kayth-photo-${ph.id}.png`); },
    photoDel(d) { if (!confirm('Delete this photo?')) return; S.photos.splice(+d.i, 1); mark(); closeModal(true); if (panel === 'photos') rerender(); },
    dateGo(d) { openDate(d.loc); }, dateDo(d) { dateDo(d.a); },
    flappy() { flappy(); }, memory() { memory(); }, mmFlip(d, el) { mmFlip(el); },
    snack(d) { fx.pop(); snackModal(d.id); },
    buySnack(d) { const s_ = SNACKS.find(x => x.id === d.id), n = +d.n, cost = s_.price * n; if (!rich() && S.coins < cost) { fx.error(); toast('Not enough Purrcoins 🥺'); return; } if (!rich()) S.coins -= cost; S.pantry[d.id] = (S.pantry[d.id] || 0) + n; S.stats.bought = (S.stats.bought || 0) + n; fx.kaching(); closeModal(true); updHUD(); mark(); rerender(); toast(`🛵 Bowy speed-delivered ${n}× ${s_.name} to your 🍬 pantry!`); },
    eat(d) { eat(d.id); },
    posture(d) { S.set.posture = +d.v; postureSec = 0; fx.tab(); mark(); rerender(); },
    postureDone() { const r = $('.remind'); if (r) r.remove(); S.stats.posture = (S.stats.posture || 0) + 1; fx.chime(); addCoins(5, 'good posture 🧘‍♀️'); },
  });
  app.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el || !app.contains(el)) return;
    if (el.tagName === 'SELECT' || (el.tagName === 'INPUT' && el.type !== 'button')) return;
    const fn = A[el.dataset.act]; if (fn) fn(el.dataset, el, e);
  });
  app.addEventListener('input', e => {
    const el = e.target, a = el.dataset.act; if (!a) return;
    if (a === 'vol') { S.set[el.dataset.k] = +el.value; Sound.setVol(el.dataset.k, +el.value); mark(); }
    if (a === 'blushAmt') { S.look.blushAmt = +el.value; mark(); const p = $('.panel .preview'); if (p) p.innerHTML = avatarSVG(eqItems(), LK(), { wet: S.wet, vb: '30 0 140 150' }); }
    if (a === 'lookCustom') { S.look[el.dataset.k] = el.value; mark(); const p = $('.panel .preview'); if (p) p.innerHTML = avatarSVG(eqItems(), LK(), { wet: S.wet, vb: '30 0 140 150' }); }
    if (a === 'dyeCustom') { dye[el.dataset.z] = el.value; const p = $('#dyePrev'); const o = findOwned(dye.u); if (p) p.innerHTML = thumbSVG({ b: o.b, c1: dye.c1, c2: dye.c2, p: dye.p }, S.look.skin); }
    if (a === 'rename') { S.name = el.value.trim() || 'Kayth'; mark(); }
    if (a === 'caseCustom') { const o = findOwned(S.eq.phone); o[el.dataset.z] = el.value; const sp = $('#stPhone'); if (sp) sp.innerHTML = phoneBack(o); renderAvatar(); mark(); }
    if (a === 'roomCustom') { S.room[el.dataset.k] = el.value; mark(); renderRoom(); $('#room').style.background = S.room.wall; }
  });
  app.addEventListener('change', e => {
    const el = e.target, a = el.dataset.act; if (!a) return;
    if (a === 'track') { S.set.track = el.value; updTrack(); mark(); }
    if (a === 'planDay') { if (el.value) S.week[el.dataset.d] = el.value; else delete S.week[el.dataset.d]; mark(); fx.tab(); rerender(); }
    if (a === 'lookCustom') rerender();
    if (a === 'dyeCustom') drawDye();
    if (a === 'roomCustom') rerender();
  });
  setInterval(() => { if (S) save(); }, 20000);
  // Purrcoin: replace the 🪙 emoji (grey on some devices) with a gold drawn coin everywhere
  const COIN_SVG = '<svg class="coin" viewBox="0 0 20 20" aria-label="Purrcoins"><circle cx="10" cy="10" r="8.6" fill="#F6C945" stroke="#B9851F" stroke-width="1.6"/><circle cx="10" cy="10" r="6" fill="#FBDA6A"/><g fill="#C9962A"><ellipse cx="10" cy="11.6" rx="2.6" ry="2.1"/><circle cx="7" cy="8.6" r="1.1"/><circle cx="9" cy="7.2" r="1.1"/><circle cx="11" cy="7.2" r="1.1"/><circle cx="13" cy="8.6" r="1.1"/></g><path d="M5.2,6.4 Q7,4.2 9.6,4" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".7"/></svg>';
  function coinify(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.indexOf('🪙') >= 0 && !(n.parentNode && n.parentNode.closest && n.parentNode.closest('svg')) ? 1 : 2 });
    const list = []; while (w.nextNode()) list.push(w.currentNode);
    list.forEach(n => { const t = document.createElement('span'); t.innerHTML = esc(n.nodeValue).replace(/🪙/g, COIN_SVG); n.replaceWith(...t.childNodes); });
  }
  new MutationObserver(ms => { for (const m of ms) m.addedNodes.forEach(n => { if (n.nodeType === 3) { if (n.parentNode) coinify(n.parentNode); } else if (n.nodeType === 1) coinify(n); }); })
    .observe(app, { childList: true, subtree: true });
  // tiny helper for testing in the browser console
  window.KPP = { standalone: (i) => standalone(i, '0 0 300 360', 900, 1080), scene: () => sceneInner(S.photos[0]), state: () => S, skip: m => { const a = S.t; S.t += m; advance(a, S.t); updHUD(); } };

  titleScreen();
})();
