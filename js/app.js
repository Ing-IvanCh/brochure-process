{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const C = window.CONFIG, N = {}; window.NODES.forEach(n => N[n.id] = n);
const EN = window.NODES_EN || {};
let lang = 'es'; try { lang = localStorage.getItem('ps-lang') || (navigator.language || '').startsWith('en') && 'en' || 'es'; } catch (e) {}
let pendingProduct = '';
const T = () => window.TXT[lang];
const img = f => 'img/' + f;
// translated field of a node (falls back to Spanish)
const F = (n, k) => (lang === 'en' && EN[n.id] && EN[n.id][k] != null) ? EN[n.id][k] : n[k];
const title = n => F(n, 'title');
const thumb = n => n ? (n.img || (n.icons && n.icons[0]) || n.hero || (n.groups || []).map(g => g.img).find(Boolean) || n.children.map(c => thumb(N[c])).find(Boolean) || '') : '';
const path = n => { const p = []; let c = n; while (c) { p.unshift(c); c = N[c.parent]; } return p; };
const levelOf = n => { const root = path(n)[0]; return window.PYRAMID.find(l => l.ids.includes(root.id)); };
const ICON = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2m0 18a8 8 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20m4.4-5.9c-.2-.1-1.4-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3"/></svg>',
  doc: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg>',
  qr: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>',
  quote: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v12H8l-4 4z"/></svg>',
  pin: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12"/><circle cx="12" cy="9" r="2.5"/></svg>'
};

/* ---------- chrome ---------- */
const SECTIONS = ['inicio', 'soluciones', 'planta', 'videos', 'sedes', 'contacto'];
function chrome() {
  document.documentElement.lang = lang;
  $('#nav').innerHTML = T().nav.map((l, i) => `<a href="#${SECTIONS[i]}">${esc(l)}</a>`).join('');
  $('#q').placeholder = matchMedia('(max-width:560px)').matches ? T().searchShort : T().search;
  $('#lang').textContent = T().lang;
  $('#foot').textContent = T().foot + ' · ' + C.email;
  const wa = C.whatsapp ? `<a class="wa" href="https://wa.me/${esc(C.whatsapp)}" target="_blank" rel="noopener" aria-label="${T().wa}">${ICON.wa}</a>` : '';
  $('#fab').innerHTML = wa + `<a class="ml" href="mailto:${esc(C.email)}" aria-label="${T().mail}: ${esc(C.email)}" title="${esc(C.email)}">${ICON.mail}</a><a href="#contacto" aria-label="${T().quote}" title="${T().quote}">${ICON.quote.replace('class="ic" ', '')}</a>`;
  const logo = `<img src="img/image1.png" alt="Process Solutions" style="height:34px">`;
  $('#phead').innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #0B2A5B;padding-bottom:8px;margin-bottom:8px">${logo}<span>${esc(T().heroT)}</span></div>`;
  $('#pfoot').innerHTML = `<div style="border-top:2px solid #0B2A5B;padding-top:8px;margin-top:16px;font-size:10pt">${esc(C.email)} · ${esc(C.phone)} · ${window.OFFICES.map(o => o.city).join(' · ')}</div>`;
}

/* ---------- home ---------- */
function pyramidHTML() {
  const t = T();
  return `<div class="pyr"><div class="tiers">${window.PYRAMID.map((l, i) => `<button class="tier" data-lvl="${i}" aria-expanded="false"><div><small>${t.level} ${l.lvl}</small><span>${esc(l[lang][0])}</span></div></button>`).join('')}</div>
  <button class="svc" data-go="${window.SERVICE_ID}" title="${esc(t.allLevels)}">Engineering &amp; Service</button>
  <div class="pick" id="pick" aria-live="polite"></div></div>`;
}
function pickLevel(i) {
  const l = window.PYRAMID[i], t = T();
  $$('.tier').forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-expanded', j === i); });
  $('#pick').innerHTML = `<h4>${t.level} ${l.lvl} · ${esc(l[lang][1])}</h4><div class="chips">${l.ids.map(id => { const n = N[id], th = thumb(n); return `<a class="chip" href="#p-${id}">${th ? `<img src="${img(th)}" alt="">` : ''}${esc(title(n))}</a>`; }).join('')}</div>`;
}
function plantSVG() {
  return `<svg viewBox="0 0 1200 600" role="img" aria-label="Planta de proceso ilustrada">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8d4f1"/><stop offset="1" stop-color="#eaf2fb"/></linearGradient>
  <linearGradient id="tank" x1="0" x2="1"><stop offset="0" stop-color="#cfd9e6"/><stop offset=".45" stop-color="#ffffff"/><stop offset="1" stop-color="#9fb1c8"/></linearGradient>
  <linearGradient id="pipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8da2bd"/><stop offset=".4" stop-color="#e6edf6"/><stop offset="1" stop-color="#5f7594"/></linearGradient>
  <linearGradient id="bld" x1="0" x2="1"><stop offset="0" stop-color="#143B78"/><stop offset="1" stop-color="#0B2A5B"/></linearGradient></defs>
  <rect width="1200" height="600" fill="url(#sky)"/>
  <g fill="#fff" opacity=".95"><ellipse cx="1010" cy="96" rx="74" ry="30"/><ellipse cx="968" cy="104" rx="46" ry="24"/><ellipse cx="1058" cy="106" rx="50" ry="22"/><ellipse cx="1016" cy="76" rx="40" ry="26"/></g>
  <path d="M1010 128v40M1010 168l-30 30M1010 168l30 30" stroke="#3BB8E8" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
  <path d="M0 330 C160 290 300 320 420 300 S700 280 860 300 1100 290 1200 310 V400 H0Z" fill="#a9c2de"/>
  <rect y="380" width="1200" height="220" fill="#d5dfeb"/><rect y="380" width="1200" height="6" fill="#bfcde0"/>
  <path d="M0 560 H1200" stroke="#c3d0e1" stroke-width="40"/><path d="M0 560 H1200" stroke="#fff" stroke-width="3" stroke-dasharray="30 26"/>
  <!-- control room -->
  <rect x="110" y="240" width="180" height="145" fill="url(#bld)"/><rect x="100" y="228" width="200" height="16" fill="#0B2A5B"/>
  <rect x="130" y="266" width="140" height="62" rx="4" fill="#1c5fd4"/><path d="M140 312 l20-18 18 10 22-24 22 14 20-12 18 8" stroke="#3BB8E8" stroke-width="3" fill="none"/>
  <rect x="180" y="340" width="40" height="45" fill="#3BB8E8" opacity=".5"/>
  <!-- lab -->
  <rect x="24" y="372" width="118" height="96" fill="#fff" stroke="#9fb1c8" stroke-width="2"/><rect x="18" y="364" width="130" height="12" fill="#4A5A73"/>
  <rect x="38" y="392" width="34" height="28" fill="#cfe6f8"/><rect x="92" y="392" width="34" height="28" fill="#cfe6f8"/><path d="M52 448 v-14 l-6 14z M100 448 h12" stroke="#1C5FD4" stroke-width="3"/>
  <!-- tower -->
  <path d="M478 160 L452 385 M478 160 L504 385 M458 330 L498 330 M462 280 L494 280 M467 230 L489 230 M458 330 L494 280 L467 230" stroke="#4A5A73" stroke-width="3" fill="none"/>
  <circle cx="478" cy="152" r="7" fill="#1C5FD4"/><path d="M462 136 a22 22 0 0 1 32 0 M452 126 a36 36 0 0 1 52 0" stroke="#1C5FD4" stroke-width="3" fill="none"/>
  <!-- cabinet -->
  <rect x="326" y="336" width="54" height="112" rx="3" fill="#e9eef5" stroke="#7d8fa8" stroke-width="2"/><rect x="334" y="346" width="38" height="40" fill="#0B2A5B"/><circle cx="342" cy="400" r="4" fill="#1fa855"/><circle cx="354" cy="400" r="4" fill="#f2b705"/><path d="M370 410 v20" stroke="#7d8fa8" stroke-width="3"/>
  <!-- tank -->
  <path d="M560 236 Q640 196 720 236" fill="#b9c7dc"/><rect x="560" y="236" width="160" height="170" fill="url(#tank)"/><ellipse cx="640" cy="406" rx="80" ry="10" fill="#9fb1c8"/>
  <path d="M560 290 h160 M560 350 h160" stroke="#9fb1c8" stroke-width="2"/><rect x="632" y="206" width="16" height="22" fill="#0B2A5B"/>
  <!-- adsorber tower -->
  <rect x="1088" y="214" width="44" height="190" rx="22" fill="url(#tank)" stroke="#9fb1c8" stroke-width="2"/><path d="M1088 270h44M1088 340h44" stroke="#9fb1c8" stroke-width="2"/><rect x="1102" y="196" width="16" height="22" fill="#4A5A73"/>
  <!-- pipes -->
  <rect x="640" y="404" width="14" height="80" fill="url(#pipe)"/>
  <rect x="740" y="442" width="470" height="18" fill="url(#pipe)"/><rect x="1103" y="400" width="14" height="44" fill="url(#pipe)"/>
  <!-- motor + pump -->
  <rect x="598" y="472" width="64" height="38" rx="6" fill="#1C5FD4"/><path d="M606 476v30M616 476v30M626 476v30M636 476v30" stroke="#143B78" stroke-width="3"/><rect x="662" y="484" width="22" height="12" fill="#4A5A73"/>
  <circle cx="716" cy="490" r="30" fill="#0B2A5B"/><circle cx="716" cy="490" r="14" fill="#3BB8E8"/><rect x="736" y="444" width="12" height="40" fill="#0B2A5B"/><rect x="590" y="510" width="160" height="10" fill="#7d8fa8"/>
  <!-- instruments -->
  <rect x="794" y="410" width="12" height="32" fill="#4A5A73"/><rect x="784" y="394" width="32" height="24" rx="5" fill="#fff" stroke="#0B2A5B" stroke-width="3"/>
  <path d="M870 460 v26 h60 v-26" stroke="#4A5A73" stroke-width="12" fill="none" stroke-linejoin="round"/><rect x="888" y="476" width="24" height="20" rx="4" fill="#0B2A5B"/>
  <rect x="995" y="414" width="10" height="28" fill="#4A5A73"/><circle cx="1000" cy="408" r="15" fill="#fff" stroke="#0B2A5B" stroke-width="3"/>
  <path d="M1076 436 l32 18 v-36z M1140 436 l-32 18 v-36z" fill="#0B2A5B"/><rect x="1080" y="410" width="0" height="0"/>
  <rect x="1070" y="404" width="0" height="0"/>
  <!-- buried pipeline -->
  <path d="M960 540 H1200" stroke="#f2b705" stroke-width="6" stroke-dasharray="14 10"/><rect x="1140" y="500" width="8" height="40" fill="#f2b705"/><rect x="1128" y="494" width="32" height="10" fill="#0B2A5B"/>
  </svg>`;
}
function mapSVG() {
  const P = (lat, lon) => [(lon + 96) / 34 * 400, (30 - lat) / 50 * 500];
  const o = window.OFFICES.map(of => [...P(of.lat, of.lon), of]);
  let dots = ''; for (let x = -290; x < 700; x += 20) for (let y = 10; y < 500; y += 20) dots += `<circle cx="${x}" cy="${y}" r="1.4"/>`;
  const arc = (a, b) => { const mx = (a[0] + b[0]) / 2 + 60, my = (a[1] + b[1]) / 2; return `<path d="M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}"/>`; };
  // simplified coastlines (lat, lon) of the Gulf, the Caribbean and northern South America, drawn in the same projection
  const shape = pts => 'M' + pts.map(([la, lo]) => P(la, lo).map(n => n.toFixed(1)).join(' ')).join('L') + 'Z';
  const land = [
    [[32, -118], [32, -81], [30.3, -81.4], [28.5, -80.6], [27, -80.1], [25.8, -80.1], [25.2, -80.4], [25.1, -81.1], [25.9, -81.7], [26.7, -82.2], [27.9, -82.8], [29, -82.8], [29.9, -84], [30.4, -86.5], [30.3, -88], [30.2, -89.6], [29.2, -89.2], [29.5, -90.5], [29.6, -92.3], [29.7, -93.8], [29.3, -94.8], [28.4, -96.5], [27.8, -97.2], [25, -97.5], [22.5, -97.8], [21, -97.3], [19.2, -96.1], [18.6, -95], [18.2, -94.4], [18.6, -92.5], [18.7, -91.8], [19.8, -90.6], [21.1, -90.3], [21.5, -88.5], [21.5, -87.1], [20, -87.4], [18.5, -87.8], [17.3, -88.3], [15.9, -88.6], [15.8, -87], [16, -85], [15, -83.3], [13, -83.6], [11, -83.7], [10, -83], [9.3, -82.2], [9, -81], [9.4, -79.9], [9.5, -79], [8.8, -77.4], [8.6, -76.9], [9.4, -76], [10.4, -75.5], [11, -74.8], [11.3, -74.2], [11.6, -72.8], [12.4, -71.7], [11.5, -71.4], [10.6, -71.6], [11.1, -70.2], [11.7, -70.2], [10.9, -68.3], [10.5, -66.9], [10.6, -64.2], [10.7, -61.5], [8.6, -60.5], [6.8, -58.2], [5.8, -55], [5, -52], [2, -50], [-0.5, -48.5], [-1.3, -48], [-2.5, -44], [-2.9, -40], [-4.5, -37.3], [-5.2, -35.3], [-8, -34.9], [-10.5, -36.5], [-13, -38.5], [-17, -39.2], [-21, -40.8], [-21, -70.2], [-18.5, -70.3], [-17, -72], [-15.5, -75], [-14, -76.3], [-12.1, -77.1], [-9, -78.6], [-6, -81.1], [-4.5, -81.3], [-3.5, -80.3], [-2.2, -80.9], [-1, -80.4], [0.8, -80.1], [1.5, -78.9], [2.6, -78], [4, -77.3], [6.2, -77.4], [7.5, -78.2], [8, -78.4], [9, -79.5], [8, -80.4], [7.3, -80.2], [8.2, -81.7], [8.4, -83], [9.6, -85], [10.5, -85.7], [11.2, -85.9], [12.5, -87.5], [13.3, -88.5], [13.9, -90.8], [14.6, -92.2], [15.7, -93.7], [16.2, -95], [15.7, -96.5], [16.8, -99.9], [17.9, -102], [19.1, -104.3], [20.6, -105.3], [21.5, -105.2], [22.8, -106], [24.5, -107.6], [26, -109.2], [27.9, -110.9], [29.5, -112.3], [31.3, -113.5]],
    [[23.1, -82.4], [23.2, -80.9], [22.4, -78.3], [21.5, -76.5], [20.6, -74.5], [20, -74.2], [19.9, -75.5], [19.9, -77.7], [20.7, -78], [21.5, -79.5], [21.8, -81.5], [21.9, -83], [22, -84.9], [22.7, -83.5]],
    [[19.9, -72.8], [19.7, -70.9], [19.2, -69.3], [18.6, -68.4], [18.2, -68.8], [18.4, -70], [18.2, -71.2], [18, -72.5], [18.3, -74.4], [18.6, -74.3], [18.5, -72.5], [19.6, -72.9]],
    [[18.5, -78.3], [18.5, -76.6], [17.9, -76.2], [17.9, -77.5], [18.2, -78.4]],
    [[18.5, -67.2], [18.4, -65.6], [18, -65.8], [18, -67.2]]
  ].map(shape).join('');
  const sea = (la, lo, es, en) => { const [x, y] = P(la, lo); return `<text x="${x}" y="${y}" text-anchor="middle">${lang === 'en' ? en : es}</text>`; };
  return `<svg viewBox="0 0 400 500" role="img" aria-label="Sedes: Miami, Bogotá y Lima">
  <path d="${land}" fill="#123a6e" stroke="#3BB8E8" stroke-opacity=".45" stroke-width="1.2" stroke-linejoin="round"/>
  <g fill="#ffffff22">${dots}</g>
  <g fill="#9fc0ea" fill-opacity=".55" font-size="11" font-style="italic" font-family="Inter" letter-spacing=".5">${sea(25.5, -91, 'Golfo de México', 'Gulf of Mexico')}${sea(14.5, -75, 'Mar Caribe', 'Caribbean Sea')}${sea(-2, -88, 'Océano Pacífico', 'Pacific Ocean')}${sea(-4, -67, 'América del Sur', 'South America')}</g>
  <path d="M-300 ${P(0, 0)[1]} H700" stroke="#3BB8E855" stroke-dasharray="4 6"/><text x="8" y="${P(0, 0)[1] - 6}" fill="#9fc0ea" font-size="11" font-family="Inter">Ecuador · 0°</text>
  <g fill="none" stroke="#3BB8E8" stroke-width="2" stroke-dasharray="5 5">${arc(o[2], o[0])}${arc(o[0], o[1])}</g>
  ${o.map(([x, y, of]) => `<g><circle cx="${x}" cy="${y}" r="16" fill="#1C5FD455"/><circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#1C5FD4" stroke-width="4"/>
  <text x="${x + 18}" y="${y - 2}" fill="#fff" font-size="17" font-weight="700" font-family="Montserrat">${esc(of.city)}</text><text x="${x + 18}" y="${y + 16}" fill="#9fc0ea" font-size="12" font-family="Inter">${esc(of.country[lang])}</text></g>`).join('')}</svg>`;
}
function home() {
  const t = T(), vids = Object.entries(C.videos || {}).filter(([id]) => N[id]);
  return `<section class="hero band" id="inicio"><div class="wrap">
    <div><div class="k">${esc(t.heroK)}</div><h1>${esc(t.heroT)}</h1><p>${esc(t.heroP)}</p>
    <div class="cta"><a class="btn pri" href="#contacto">${esc(t.heroCta)}</a><a class="btn" href="#planta">${esc(t.heroCta2)}</a></div></div>
    <div class="stats" id="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))">${t.stats.map(s => `<div class="stat"><b data-n="${s[0]}">${s[0]}</b><span>${esc(s[1])}</span></div>`).join('')}</div></div></section>

  <section class="band alt"><div class="wrap two"><div><h2>${esc(t.valueT)}</h2><ul class="vlist">${t.value.map(v => `<li>${esc(v)}</li>`).join('')}</ul></div>
    <div class="photo"><img src="img/image5.jpg" alt="" loading="lazy"></div></div></section>

  <section class="band"><div class="wrap"><h2>${esc(t.timeT)}</h2><div class="tl" id="tl"><span class="fill"></span>${t.time.map(e => `<div class="ev"><b>${esc(e[0])}</b><p>${esc(e[1])}</p></div>`).join('')}</div></div></section>

  <section class="band alt"><div class="wrap two" style="align-items:start"><div><h2>${esc(t.brandsT)}</h2><div class="brands">${t.brands.map(b => `<div><b>${esc(b[0])}</b><span>${esc(b[1])}</span></div>`).join('')}</div></div>
    <div><h2>${esc(t.certT)}</h2><div class="grid3">${t.certs.map(c => `<div class="card cert"><b>${esc(c[0])}</b><p>${esc(c[1])}</p></div>`).join('')}</div>
    <div class="partner card"><img src="img/image7.png" alt="Honeywell Platinum Channel Partner" loading="lazy"><div><h3>${esc(t.partnerT)}</h3><p>${esc(t.partnerP)}</p></div></div></div></div></section>

  <section class="clients"><h2 class="clients-t">${esc(t.clientsT)}</h2>${marquee()}</section>

  <section class="band alt"><div class="wrap"><h2>${esc(t.howT)}</h2><div class="steps">${t.how.map(s => `<div class="card"><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div></div></section>

  <section class="hero band" id="soluciones"><div class="wrap">
    <div><h2>${esc(t.pyrT)}</h2><p>${esc(t.pyrP)}</p></div>
    <div>${pyramidHTML()}</div></div></section>

  <section class="band" id="planta"><div class="wrap"><h2>${esc(t.plantT)}</h2><p class="lead">${esc(t.plantP)}</p>
    <div class="plant" id="plant">${plantSVG()}${window.PLANT.map((p, i) => `<button class="hs" style="left:${p.x / 12}%;top:${p.y / 6}%" data-i="${i}" aria-label="${esc(p[lang])}">${i + 1}</button>`).join('')}<div class="tip" id="tip"></div></div>
    <ol class="plist">${window.PLANT.map(p => `<li><a href="#p-${p.id}">${esc(p[lang])}</a></li>`).join('')}</ol></div></section>

  <section class="band deep" id="videos"><div class="wrap"><h2>${esc(t.videoT)}</h2><p class="lead">${esc(t.videoP)}</p>
    <div class="vids">${vids.map(([id, yt]) => videoCard(N[id], yt)).join('')}</div></div></section>

  <section class="band" id="sedes"><div class="wrap"><h2>${esc(t.officeT)}</h2><div class="offs">
    <div>${window.OFFICES.map(of => `<div class="office"><b>${esc(of.city)}, ${esc(of.country[lang])}</b><span>${esc(of.addr)}</span>
      <div class="row"><a class="btn sm" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(of.q)}" target="_blank" rel="noopener">${ICON.pin}${esc(t.officeMap)}</a></div></div>`).join('')}
      <div class="office"><span>${esc(t.call)}: <a href="tel:${C.phone.replace(/\s/g, '')}">${esc(C.phone)}</a></span><span>${esc(t.mail)}: <a href="mailto:${esc(C.email)}">${esc(C.email)}</a></span><span>LinkedIn: <a href="${esc(C.linkedin)}" target="_blank" rel="noopener">Process Solutions SAS</a></span></div></div>
    <div class="map">${mapSVG()}</div></div></div></section>

  <section class="band alt" id="contacto"><div class="wrap" style="max-width:860px"><h2>${esc(t.formT)}</h2><p class="lead">${esc(t.formP)}</p>${formHTML()}</div></section>`;
}
function marquee() {
  const row = (hidden) => `<ul class="mq-row"${hidden ? ' aria-hidden="true"' : ''}>${window.CLIENTS.map(([f, name]) => `<li><img src="img/clientes/${esc(f)}" alt="${hidden ? '' : esc(name)}" title="${esc(name)}"></li>`).join('')}</ul>`;
  return `<div class="mq" role="region" aria-label="${esc(T().clientsT)}"><div class="mq-track">${row(false)}${row(true)}</div></div>`;
}
function videoCard(n, yt, bare) {
  const th = thumb(n);
  const box = `<button class="vbox" data-yt="${esc(yt)}" aria-label="${esc(T().video)}: ${esc(title(n))}">${th ? `<img src="${img(th)}" alt="" loading="lazy">` : ''}<i></i></button>`;
  if (bare) return `<div class="vwrap">${box}<p style="margin-top:10px"><a href="https://www.youtube.com/watch?v=${esc(yt)}" target="_blank" rel="noopener">${esc(T().videoOpen)} ↗</a></p></div>`;
  return `<div class="vid">${box}<div class="vt"><b><a href="#p-${n.id}" style="color:#fff;text-decoration:none">${esc(title(n))}</a></b><a href="https://www.youtube.com/watch?v=${esc(yt)}" target="_blank" rel="noopener">${esc(T().videoOpen)} ↗</a></div></div>`;
}
function formHTML() {
  const f = T().f;
  const inp = (k, type = 'text', req = false, full = false) => `<label class="${full ? 'full' : ''}">${esc(f[k])}${req ? ' *' : ''}<input name="${k}" id="f-${k}" type="${type}" ${req ? 'required' : ''} autocomplete="${{ name: 'name', email: 'email', phone: 'tel', company: 'organization', country: 'country-name' }[k] || 'off'}"></label>`;
  return `<form class="q" id="form" novalidate>${inp('name', 'text', true)}${inp('company')}${inp('email', 'email', true)}${inp('phone', 'tel')}${inp('country')}${inp('product')}
  <label class="full">${esc(f.msg)} *<textarea name="msg" id="f-msg" required></textarea></label>
  <div class="full"><button class="btn pri" type="submit">${esc(f.send)}</button></div><div class="msg" id="fmsg" role="status"></div></form>`;
}

/* ---------- catalogue page ---------- */
function crumbs(n) {
  const t = T(), lv = levelOf(n);
  return `<nav class="crumbs" aria-label="breadcrumb"><a href="#inicio">${esc(t.home)}</a><i>›</i><a href="#soluciones">${lv ? esc(t.level + ' ' + lv.lvl) : esc(t.menu)}</a>${path(n).map((p, i, a) => '<i>›</i>' + (i < a.length - 1 ? `<a href="#p-${p.id}">${esc(title(p))}</a>` : `<span>${esc(title(p))}</span>`)).join('')}</nav>`;
}
function groupBody(g) {
  let h = '';
  if (g.paras) h += g.paras.map(p => `<p>${esc(p)}</p>`).join('');
  if (g.list) h += `<ul class="blist">${g.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (g.pairs) h += `<table class="spec"><tbody>${g.pairs.map(p => `<tr><th>${esc(p[0])}</th><td>${esc(p[1])}</td></tr>`).join('')}</tbody></table>`;
  if (g.note) h += `<div class="note">${esc(g.note)}</div>`;
  return h;
}
function page(n) {
  const t = T(), par = N[n.parent], lv = levelOf(n);
  const gp = par && N[par.parent];
  const kicker = F(n, 'kicker') || (par ? (gp ? title(gp) + ' · ' : '') + title(par) :lv ? `${t.level} ${lv.lvl} · ${lv[lang][1]}` : '');
  const desc = F(n, 'desc'), intro = F(n, 'intro') || [], groups = F(n, 'groups') || [];
  const pic = n.img || n.hero || (n.kind === 'menu' && thumb(n));
  const yt = (C.videos || {})[n.id];
  const acts = `<div class="acts"><a class="btn pri" href="#contacto" data-quote="${esc(title(n))}">${ICON.quote}${esc(t.quote)}</a>${n.kind === 'detail' ? `<button class="btn" data-act="pdf">${ICON.doc}${esc(t.pdf)}</button>` : ''}<button class="btn" data-act="share">${ICON.qr}${esc(t.share)}</button></div>`;
  let h = `<section class="band"><div class="wrap">${crumbs(n)}
    <div class="phead ${pic ? '' : 'noimg'}"><div><div class="k" style="color:var(--blue)">${esc(kicker)}</div><h1>${esc(title(n))}</h1>
    ${desc ? `<p class="lead">${esc(desc)}</p>` : ''}${intro.map(x => x.note ? `<div class="note">${esc(x.note)}</div>` : `<p class="lead">${esc(x.p)}</p>`).join('')}${acts}</div>
    ${pic ? `<button class="pimg" data-zoom="${esc(pic)}" aria-label="${esc(t.gallery)}"><img src="${img(pic)}" alt="${esc(title(n))}"><span class="z">${esc(t.zoom)} ＋</span></button>` : ''}</div>`;
  if (n.kind === 'detail') {
    if (n.layout === 'cards') {
      h += `<div class="gcards" style="margin-top:34px">${groups.map((g, i) => `<div class="card">${n.groups[i].img ? `<img src="${img(n.groups[i].img)}" data-zoom="${esc(n.groups[i].img)}" alt="${esc(g.h)}" loading="lazy">` : ''}<h3>${esc(g.h)}</h3>${groupBody(g)}</div>`).join('')}</div>`;
      if (yt) h += `<h3 style="margin-top:34px">${esc(t.video)}</h3>${videoCard(n, yt, true)}`;
    } else if (groups.length > 2) {
      h += `<div class="cols" style="margin-top:34px">${groups.map(g => `<div class="card"><h3>${esc(g.h)}</h3>${g.list ? `<ul>${g.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : groupBody(g)}${g.pairs && g.list ? groupBody({ pairs: g.pairs }) : ''}</div>`).join('')}</div>`;
      if (yt) h += `<h3 style="margin-top:34px">${esc(t.video)}</h3>${videoCard(n, yt, true)}`;
    } else {
      const tabs = groups.map(g => g.h); if (yt) tabs.push(t.video);
      h += `<div class="tabs" role="tablist">${tabs.map((x, i) => `<button role="tab" data-tab="${i}" class="${i ? '' : 'on'}" aria-selected="${!i}">${esc(x)}</button>`).join('')}</div>
      ${groups.map((g, i) => `<div class="panel ${i ? '' : 'on'}" data-panel="${i}"><h3 class="ph">${esc(g.h)}</h3>${groupBody(g)}</div>`).join('')}
      ${yt ? `<div class="panel" data-panel="${groups.length}">${videoCard(n, yt, true)}</div>` : ''}`;
    }
  }
  if (n.children.length) {
    h += `<div class="kids-wrap"><h2 style="margin-top:44px">${esc(t.children)}</h2><div class="kids">${n.children.map(id => { const c = N[id], th = thumb(c); return `<a class="kid" href="#p-${id}"><div class="ki ${th ? '' : 'ph'}">${th ? `<img src="${img(th)}" alt="" loading="lazy">` : esc(title(c).slice(0, 1))}</div><div class="t">${esc(title(c))}</div></a>`; }).join('')}</div></div>`;
  }
  // siblings for quick navigation
  const sib = par ? par.children.filter(id => id !== n.id) : [];
  if (sib.length && !n.children.length) h += `<div class="kids-wrap"><h3 style="margin-top:44px">${esc(title(par))}</h3><div class="chips" style="margin-top:10px">${sib.map(id => `<a class="btn sm" href="#p-${id}">${esc(title(N[id]))}</a>`).join('')}</div></div>`;
  return h + `</div></section>`;
}

/* ---------- router ---------- */
let current = '';
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const view = $('#view');
  $('#nav').classList.remove('open'); $('#res').classList.remove('open'); closeModals();
  if (h.startsWith('p-') && N[h.slice(2)]) {
    current = h; view.innerHTML = page(N[h.slice(2)]); document.title = title(N[h.slice(2)]) + ' · Process Solutions';
    window.scrollTo(0, 0); bindPage();
  } else {
    if (current !== 'home') { current = 'home'; view.innerHTML = home(); bindHome(); document.title = 'Process Solutions · Brochure 2026'; }
    const target = SECTIONS.includes(h) && h !== 'inicio' ? document.getElementById(h) : null;
    if (target) { target.scrollIntoView(); requestAnimationFrame(() => setTimeout(() => target.scrollIntoView(), 60)); } else window.scrollTo(0, 0);
    if (h === 'contacto' && pendingProduct) { $('#f-product').value = pendingProduct; pendingProduct = ''; setTimeout(() => $('#f-msg').focus({ preventScroll: true }), 300); }
  }
  $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h));
}

/* ---------- bindings ---------- */
function bindHome() {
  pickLevel(1);
  // counters
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    if (e.target.id === 'tl') { e.target.classList.add('in'); return; }
    $$('b[data-n]', e.target).forEach(b => { const end = +b.dataset.n, start = end > 1000 ? end - 40 : 0, t0 = performance.now();
      const step = now => { const k = Math.min(1, (now - t0) / 1400), v = Math.round(start + (end - start) * (1 - (1 - k) ** 3)); b.textContent = v; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
  }), { threshold: .3 });
  io.observe($('#stats')); io.observe($('#tl'));
  bindForm();
}
function showTip(i) {
  const p = window.PLANT[i], n = N[p.id], tip = $('#tip'), box = $('#plant'), th = thumb(n);
  $$('.hs').forEach((b, j) => b.classList.toggle('on', j === i));
  tip.innerHTML = `${th ? `<img src="${img(th)}" alt="">` : ''}<b>${esc(title(n))}</b><small>${esc(p[lang])}</small><a class="btn pri sm" href="#p-${n.id}">${esc(T().see)} →</a>`;
  tip.classList.add('open');
  const W = box.clientWidth, H = box.clientHeight, x = p.x / 1200 * W, y = p.y / 600 * H, tw = tip.offsetWidth, th2 = tip.offsetHeight;
  tip.style.left = Math.max(8, Math.min(W - tw - 8, x - tw / 2)) + 'px';
  tip.style.top = (y - th2 - 26 > 8 ? y - th2 - 26 : Math.min(H - th2 - 8, y + 26)) + 'px';
}
function bindPage() {}
function bindForm() {
  const form = $('#form'); if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const t = T(), d = Object.fromEntries(new FormData(form)), out = $('#fmsg');
    const bad = ['name', 'email', 'msg'].find(k => !String(d[k] || '').trim()) || (!/^\S+@\S+\.\S+$/.test(d.email) && 'email');
    if (bad) { const el = $('#f-' + bad); el.focus(); el.reportValidity && el.reportValidity(); return; }
    const body = Object.entries(t.f).filter(([k]) => d[k]).map(([k, l]) => `${l}: ${d[k]}`).join('\n');
    const btn = $('button[type=submit]', form); btn.disabled = true; btn.textContent = t.f.sending;
    out.className = 'msg show';
    if (C.web3formsKey) {
      try {
        const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: C.web3formsKey, subject: 'Brochure web: ' + (d.product || d.company || d.name), from_name: d.name, replyto: d.email, ...d }) });
        const j = await r.json(); if (!j.success) throw 0;
        out.textContent = t.formOk; form.reset();
      } catch (err) { out.innerHTML = `${esc(t.formErr)} <a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`; }
    } else {
      const subj = 'Solicitud desde el brochure web' + (d.product ? ': ' + d.product : '');
      location.href = `mailto:${C.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
      out.innerHTML = `${esc(t.formMail)} <b>${esc(C.email)}</b><pre>${esc(body)}</pre><button type="button" class="btn sm" id="cp">${esc(t.copy)}</button>`;
      $('#cp').onclick = () => copy(body, $('#cp'));
    }
    btn.disabled = false; btn.textContent = t.f.send;
  });
}
function copy(text, btn) {
  const done = () => { if (btn) btn.textContent = T().copied; };
  try { navigator.clipboard.writeText(text).then(done, () => { fallbackCopy(text); done(); }); } catch (e) { fallbackCopy(text); done(); }
}
function fallbackCopy(text) { const a = document.createElement('textarea'); a.value = text; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove(); }
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 5000); }
function share() {
  const t = T(), base = C.siteUrl || (/^https?:/.test(location.protocol) && !/claude|claudeusercontent/.test(location.host) ? location.href.split('#')[0] : '');
  const url = base ? base.replace(/#.*$/, '') + (location.hash || '') : '';
  $('#shT').textContent = t.shareT; $('#shP').textContent = url ? t.shareP : t.shareNoUrl;
  $('#shU').value = url || location.href; $('#shC').textContent = t.copy;
  const q = $('#shQ'); q.innerHTML = '';
  if (url && window.qrcode) { const qr = window.qrcode(0, 'M'); qr.addData(url); qr.make(); q.innerHTML = `<div class="qr" style="width:max-content">${qr.createSvgTag({ cellSize: 5, margin: 2 })}</div>`; }
  openModal('#mShare');
}
function openModal(s) { const m = $(s); m.classList.add('open'); const b = $('.x', m); b && b.focus(); }
function closeModals() { $$('.modal.open').forEach(m => m.classList.remove('open')); $('#lb').classList.remove('zoomed'); }

// A product cut-out has white or transparent corners and should sit whole on its white box; a photo has
// coloured corners and should fill the box instead of floating inside a white frame. Decide from the pixels.
const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
document.addEventListener('load', e => {
  const im = e.target;
  if (im.tagName !== 'IMG' || !im.matches('.kid .ki img, .pimg img, .gcards .card img')) return;
  try {
    probe.canvas.width = probe.canvas.height = 20;
    probe.clearRect(0, 0, 20, 20);
    probe.drawImage(im, 0, 0, 20, 20);
    const d = probe.getImageData(0, 0, 20, 20).data;
    const plain = [[0, 0], [19, 0], [0, 19], [19, 19], [10, 0], [10, 19]].filter(([x, y]) => {
      const i = (y * 20 + x) * 4;
      return d[i + 3] < 40 || Math.min(d[i], d[i + 1], d[i + 2]) > 228;
    }).length;
    // software screenshots have busy corners but must never be cropped
    const photo = plain < 4 && !/image62\./.test(im.src);
    im.classList.toggle('photo', photo);
    const box = im.closest('.pimg'); if (box) box.classList.toggle('photo', photo);
  } catch (_) { /* unreadable image: keep the safe "contain" look */ }
}, true);

document.addEventListener('click', e => {
  const el = e.target.closest('[data-lvl],[data-go],.hs,[data-tab],[data-zoom],[data-act],[data-quote],.vbox,[data-close],#shC,#lb,#lang,#burger');
  if (!el) { if (!e.target.closest('.tip')) $('#tip')?.classList.remove('open'); if (!e.target.closest('.srch')) $('#res').classList.remove('open'); return; }
  if (el.dataset.lvl) pickLevel(+el.dataset.lvl);
  else if (el.dataset.go) location.hash = 'p-' + el.dataset.go;
  else if (el.classList.contains('hs')) showTip(+el.dataset.i);
  else if (el.dataset.tab) { const i = el.dataset.tab; $$('[data-tab]').forEach(b => { b.classList.toggle('on', b === el); b.setAttribute('aria-selected', b === el); }); $$('[data-panel]').forEach(p => p.classList.toggle('on', p.dataset.panel === i)); }
  else if (el.dataset.zoom) { $('#lbI').src = img(el.dataset.zoom); openModal('#mImg'); }
  else if (el.id === 'lb') el.classList.toggle('zoomed');
  else if (el.dataset.quote) pendingProduct = el.dataset.quote;
  else if (el.dataset.act === 'share') share();
  else if (el.dataset.act === 'pdf') { if (window.self !== window.top) toast(T().pdfFail); else { $$('.panel').forEach(p => p.style.display = ''); window.print(); } }
  else if (el.classList.contains('vbox')) { const id = el.dataset.yt; el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; }
  else if (el.dataset.close !== undefined) closeModals();
  else if (el.id === 'shC') copy($('#shU').value, el);
  else if (el.id === 'lang') { lang = lang === 'es' ? 'en' : 'es'; try { localStorage.setItem('ps-lang', lang); } catch (err) {} chrome(); current = ''; buildIndex(); route(); }
  else if (el.id === 'burger') $('#nav').classList.toggle('open');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModals(); $('#tip')?.classList.remove('open'); $('#res').classList.remove('open'); } });
$$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModals(); }));

/* ---------- search ---------- */
let IDX = [];
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function buildIndex() {
  IDX = window.NODES.map(n => {
    const g = F(n, 'groups') || [];
    const text = [F(n, 'kicker'), F(n, 'desc'), ...(F(n, 'intro') || []).map(x => x.p || x.note), ...g.flatMap(x => [x.h, ...(x.list || []), ...(x.pairs || []).flat(), ...(x.paras || []), x.note])].filter(Boolean).join(' · ');
    return { n, t: title(n), tn: norm(title(n)), text, xn: norm(text), where: path(n).slice(0, -1).map(title).join(' › ') };
  });
}
function search(q) {
  const res = $('#res'), words = norm(q).split(/\s+/).filter(w => w.length > 1);
  if (!words.length) { res.classList.remove('open'); return; }
  const hits = IDX.map(e => { let s = 0; for (const w of words) { if (e.tn.includes(w)) s += 5; else if (e.xn.includes(w)) s += 1; else return null; } return [s, e]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 12);
  const mark = (s, w) => { let out = esc(s); for (const x of w) out = out.replace(new RegExp('(' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); return out; };
  const snip = e => { const i = e.xn.indexOf(words[0]); if (i < 0 || e.tn.includes(words[0])) return e.where; return '…' + e.text.slice(Math.max(0, i - 30), i + 60) + '…'; };
  // accents: highlight on the raw text, so also try plain words
  res.innerHTML = hits.length ? hits.map(([, e], i) => `<a href="#p-${e.n.id}" class="${i ? '' : 'sel'}" role="option"><b>${mark(e.t, words)}</b><small>${mark(snip(e), words)}</small></a>`).join('') : `<div class="none">${esc(T().searchNone)} “${esc(q)}”</div>`;
  res.classList.add('open');
}
const qi = $('#q');
qi.addEventListener('input', () => search(qi.value));
qi.addEventListener('focus', () => qi.value && search(qi.value));
qi.addEventListener('keydown', e => {
  const items = $$('#res a'), i = items.findIndex(a => a.classList.contains('sel'));
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const j = Math.max(0, Math.min(items.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))); items.forEach((a, k) => a.classList.toggle('sel', k === j)); items[j] && items[j].scrollIntoView({ block: 'nearest' }); }
  if (e.key === 'Enter' && items[i]) { e.preventDefault(); location.hash = items[i].getAttribute('href').slice(1); qi.value = ''; qi.blur(); $('#res').classList.remove('open'); }
});
$('#res').addEventListener('click', e => { if (e.target.closest('a')) { qi.value = ''; $('#res').classList.remove('open'); } });

window.addEventListener('hashchange', route);
window.addEventListener('afterprint', () => $$('.panel').forEach(p => p.style.display = ''));
chrome(); buildIndex(); route();
}
