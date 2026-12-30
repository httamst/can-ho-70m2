// Giao diện trang concept: chọn phòng, đổi kiểu xem, ảnh, mục thông tin, xem ảnh lớn
{
  const { R, tbl, A, vn, V } = window.APP, $ = i => document.getElementById(i), H = window.HOUSE, G3 = (...a) => window.V3 && window.V3.go(...a), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const room = id => R.find(r => r[0] === id), short = r => r[1].replace(/,.*/, ''), pressed = (el, k, v) => el.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset[k] === v));
  const view = im => Object.keys(V).find(k => V[k][0] === im);
  let cur = null, mode = 'house', spot = null, list = [], pic = 0;
  $('rooms').innerHTML = `<button data-r="">Cả căn<small>${vn(H.ROOMS.reduce((s, r) => s + r.area, 0), 0)} m²</small></button>` + R.map(r => `<button data-r="${r[0]}">${short(r)}<small>${vn(A(r[0]))} m²</small></button>`).join('');
  const seg = () => { const o = cur ? [['room', 'Trọn phòng'], ['in', 'Đứng trong phòng']] : [['house', 'Nhìn nghiêng'], ['plan', 'Từ trên xuống']]; $('modes').innerHTML = o.map(q => `<button data-m="${q[0]}" aria-pressed="${q[0] === mode}">${q[1]}</button>`).join('');
    const s = $('spots'), im = cur ? cur[2].filter(i => view(i[0])) : []; s.hidden = !(cur && mode === 'in' && im.length > 1); s.innerHTML = '<span>Góc đứng</span>' + im.map(i => { const v = view(i[0]); return `<button data-v="${v}" aria-pressed="${v === spot}">${V[v][1]}</button>`; }).join(''); };
  const set = (m, v) => { mode = m; spot = m === 'in' ? v || view(cur[2][0][0]) : null; G3(m, cur && cur[0], spot); seg(); };
  const photo = i => { pic = i; const q = cur[2][i], v = view(q[0]), f = $('ph'); f.innerHTML = `<img src="anh/${q[0]}.jpg" alt="${q[1]}"><figcaption><span>${q[1]}</span>${v ? `<button class="bt l" data-v="${v}">Đứng ở góc này trong 3D</button>` : ''}</figcaption>`; const t = $('th'); t && pressed(t, 'i', i + ''); };
  const pick = (id, scroll) => { cur = id ? room(id) : null; pressed($('rooms'), 'r', id || ''); const b = $('rooms').querySelector('[aria-pressed=true]'), n = $('rooms'); n.scrollTo({ left: b.offsetLeft - (n.clientWidth - b.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' });
    set(cur ? 'room' : 'house'); try { history.replaceState(null, '', id ? '#phong-' + id : location.pathname + location.search); } catch (e) {}
    if (!cur) $('info').innerHTML = `<h2>Chọn một phòng để xem</h2><div class="cards">${R.map(r => `<button data-r="${r[0]}"><img src="anh/${r[2][0][0]}.jpg" alt="" loading="lazy"><b>${r[1]}<span>${vn(A(r[0]))} m²</span></b></button>`).join('')}</div>`;
    else { $('info').innerHTML = `<div class="rm"><div><figure class="pic" id="ph"></figure>${cur[2].length > 1 ? `<div class="th" id="th">${cur[2].map((i, n) => `<button data-i="${n}" aria-label="${i[1]}"><img src="anh/${i[0]}.jpg" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div><div><h2>${cur[1]}</h2><p class="ar">${vn(A(cur[0]))} m²</p><p>${cur[4]}</p></div></div><div class="fu"><h3>Danh mục nội thất</h3><div class="sc">${tbl(cur[5])}</div></div>`; photo(0); }
    list = cur ? cur[2].map(i => ['anh/' + i[0] + '.jpg', i[1]]) : [];
    if (scroll) $('stage').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); };
  $('rooms').onclick = e => { const b = e.target.closest('button'); if (b) pick(b.dataset.r); };
  $('labels').onclick = e => { const b = e.target.closest('button'); if (b && room(b.dataset.r)) pick(b.dataset.r); };
  $('modes').onclick = e => { const b = e.target.closest('button'); if (b) set(b.dataset.m); };
  $('spots').onclick = e => { const b = e.target.closest('button'); if (b) { set('in', b.dataset.v); const i = cur[2].findIndex(q => view(q[0]) === b.dataset.v); if (i >= 0) photo(i); } };
  $('info').onclick = e => { const b = e.target.closest('button'); if (!b) { if (e.target.matches('.pic>img')) big(pic); return; } if ('r' in b.dataset) pick(b.dataset.r, true); else if (b.dataset.i) photo(+b.dataset.i); else if (b.dataset.v) { set('in', b.dataset.v); $('stage').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); } };
  // Mục thông tin
  const P = [...document.querySelectorAll('.pn')], sub = $('sub'), open = (id, go) => { P.forEach(p => p.hidden = p.id !== id); sub.querySelectorAll('button').forEach(b => { const on = b.dataset.p === id; b.setAttribute('aria-selected', on); on && sub.scrollTo({ left: b.offsetLeft - (sub.clientWidth - b.offsetWidth) / 2 }); }); go && $('more').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); };
  sub.innerHTML = P.map(p => `<button role="tab" data-p="${p.id}" aria-controls="${p.id}">${p.dataset.t}</button>`).join(''); sub.onclick = e => { const b = e.target.closest('button'); if (b) open(b.dataset.p, $('more').getBoundingClientRect().top < 0); }; open(P[0].id);
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href').slice(1); if (P.some(p => p.id === id)) { e.preventDefault(); open(id, true); } });
  // Toàn màn hình: iPhone không có API thì phủ kín trang
  const st = $('stage'), fsb = $('fs'), rest = document.querySelectorAll('.top,.hd,#info,#more,.ft'), setFs = on => { st.classList.toggle('fs', on); document.documentElement.classList.toggle('lock', on); rest.forEach(e => e.inert = on); fsb.querySelector('span').textContent = on ? 'Thoát' : 'Toàn màn hình'; fsb.setAttribute('aria-label', on ? 'Thoát toàn màn hình' : 'Toàn màn hình'); fsb.querySelector('path').setAttribute('d', on ? 'M2 7h5V2M18 7h-5V2M2 13h5v5M18 13h-5v5' : 'M7 2H2v5M13 2h5v5M7 18H2v-5M13 18h5v-5'); };
  fsb.onclick = () => { const on = !st.classList.contains('fs'); setFs(on); if (on) { const p = st.requestFullscreen && st.requestFullscreen({ navigationUI: 'hide' }); p && p.catch(() => {}); } else if (document.fullscreenElement) document.exitFullscreen(); };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && st.classList.contains('fs')) setFs(false); }); document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.fullscreenElement && st.classList.contains('fs')) setFs(false); });
  // Xem ảnh lớn
  const d = document.createElement('dialog'); d.id = 'lb'; d.setAttribute('aria-label', 'Xem ảnh cỡ lớn'); d.innerHTML = '<div class="ls"></div><footer><p></p><button class="ar" aria-label="Ảnh trước">‹</button><button class="ar" aria-label="Ảnh sau">›</button><button>Đóng</button></footer>'; document.body.append(d);
  const ls = d.querySelector('.ls'), [pv, nx, cl] = d.querySelectorAll('button'), pl = $('plan'); let k = 0, isPlan = false;
  const zm = z => { ls.classList.toggle('z', z); ls.scrollLeft = (ls.scrollWidth - ls.clientWidth) / 2; ls.scrollTop = (ls.scrollHeight - ls.clientHeight) / 2; }, put = (c, t, ar) => { ls.style.setProperty('--ar', ar); ls.replaceChildren(c); zm(false); d.querySelector('p').textContent = t + '. Chạm vào ảnh để phóng to.'; pv.hidden = nx.hidden = isPlan || list.length < 2; if (!d.open) d.showModal(); };
  const big = i => { isPlan = false; k = (i + list.length) % list.length; const m = new Image(); m.src = list[k][0]; m.alt = list[k][1]; put(m, list[k][1], 1.6); };
  pl.addEventListener('click', () => { isPlan = true; const c = pl.cloneNode(true); c.removeAttribute('id'); put(c, 'Mặt bằng, kích thước tính bằng mét', 13.1 / 9.8); });
  pv.onclick = () => big(k - 1); nx.onclick = () => big(k + 1); cl.onclick = () => d.close(); ls.onclick = e => { if (e.target !== ls) zm(!ls.classList.contains('z')); }; d.addEventListener('keydown', e => { if (isPlan) return; if (e.key === 'ArrowLeft') big(k - 1); if (e.key === 'ArrowRight') big(k + 1); });
  const h = location.hash.slice(1); pick(h.startsWith('phong-') && room(h.slice(6)) ? h.slice(6) : null); if (P.some(p => p.id === h)) open(h, true); window.__pick = pick;
}
