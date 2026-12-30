// Mô hình 3D tương tác: dựng từ scene.js bằng three.js
{
  const T = window.THREE, HO = window.HOUSE, box = document.getElementById('view'), msg = document.getElementById('msg');
  const start = () => {
    const rnd = new T.WebGLRenderer({ antialias: true, alpha: true });
    rnd.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); rnd.outputEncoding = T.sRGBEncoding; rnd.toneMapping = T.ACESFilmicToneMapping;
    rnd.shadowMap.enabled = true; rnd.shadowMap.type = T.PCFSoftShadowMap; box.prepend(rnd.domElement);
    const el = rnd.domElement; el.tabIndex = 0; el.setAttribute('aria-label', 'Mô hình 3D căn hộ. Kéo để xoay, phím mũi tên để xoay từng nấc.');
    const sc = new T.Scene(), col = h => new T.Color(h).convertSRGBToLinear();

    // Vân bề mặt vẽ bằng canvas
    const tex = (s, draw, rep) => { const c = document.createElement('canvas'); c.width = c.height = s; draw(c.getContext('2d'), s); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep, rep); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; };
    let sd = 7; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const tile = n => (x, s) => { x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(${R() < .5 ? '90,95,95' : '255,255,255'},.028)`; x.beginPath(); x.ellipse(R() * s, R() * s, 20 + R() * 60, 8 + R() * 24, R() * 3, 0, 7); x.fill(); } x.strokeStyle = 'rgba(60,64,64,.75)'; x.lineWidth = 2.4; const w = s / n; for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * w, 0); x.lineTo(i * w, s); x.moveTo(0, i * w); x.lineTo(s, i * w); x.stroke(); } };
    const TX = {
      tile: tex(1024, tile(2), 1 / 1.2), tile30: tex(1024, tile(4), 1 / 1.2),
      oak: tex(512, (x, s) => { x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); for (let i = 0; i < 260; i++) { const a = R() * s; x.strokeStyle = `rgba(110,62,20,${.03 + R() * .06})`; x.lineWidth = .6 + R() * 3; x.beginPath(); x.moveTo(a, 0); x.bezierCurveTo(a + R() * 12 - 6, s / 3, a + R() * 12 - 6, s * 2 / 3, a, s); x.stroke(); } }, 1.4),
      plank: tex(1024, (x, s) => { const u = s / 1.2; for (let i = 0; i < 7; i++) for (let j = -1; j < 2; j++) { const y = i * s / 7, X = j * s + (i * .37 % 1) * s, k = 205 + R() * 50; x.fillStyle = `rgb(${k},${k * .985},${k * .96})`; x.fillRect(X, y, s, s / 7); for (let n = 0; n < 26; n++) { x.strokeStyle = `rgba(80,46,18,${.03 + R() * .07})`; x.lineWidth = .6 + R() * 2; const q = y + R() * s / 7; x.beginPath(); x.moveTo(X, q); x.lineTo(X + s, q + R() * 4 - 2); x.stroke(); } x.strokeStyle = 'rgba(50,30,16,.6)'; x.lineWidth = 1.6; x.strokeRect(X, y, s, s / 7); } }, 1 / 1.2),
      lime: tex(512, (x, s) => { x.fillStyle = '#fbfaf8'; x.fillRect(0, 0, s, s); for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(${R() < .5 ? '120,100,80' : '255,255,255'},.022)`; x.beginPath(); x.ellipse(R() * s, R() * s, 20 + R() * 80, 3 + R() * 10, R() * .3 - .15, 0, 7); x.fill(); } }, .6),
      stone: tex(512, (x, s) => { x.fillStyle = '#eee'; x.fillRect(0, 0, s, s); for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(${R() < .5 ? '60,62,66' : '255,255,255'},.06)`; x.beginPath(); x.ellipse(R() * s, R() * s, 10 + R() * 50, 4 + R() * 16, R() * 3, 0, 7); x.fill(); } }, 1),
      fab: tex(256, (x, s) => { x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(70,60,50,${R() * .12})`; x.fillRect(R() * s, R() * s, 2, 1.2); } }, 4)
    };
    const mats = {}, mat = n => { if (mats[n]) return mats[n]; const d = HO.MAT[n]; const m = new T.MeshStandardMaterial({ color: col(n === 'cap' ? HO.CAPWEB : d.c), roughness: d.r, metalness: d.k ? .75 : 0, map: TX[n === 'trav' ? 'lime' : d.tex] || null, envMapIntensity: .5 }); if (d.a) { m.transparent = true; m.opacity = d.a; m.depthWrite = false; } if (d.e) { m.emissive = col(d.c); m.emissiveIntensity = d.e / 4; } if (n === 'mirror') { m.metalness = 1; m.envMapIntensity = 1.4; } return mats[n] = m; };

    // Môi trường phản chiếu đơn giản
    { const e = new T.Scene(), pm = new T.PMREMGenerator(rnd); e.add(new T.Mesh(new T.BoxGeometry(10, 6, 10), new T.MeshBasicMaterial({ color: '#b9b4aa', side: T.BackSide }))); [[0, 2.9, 0, 6, .1, 6, '#ffffff'], [0, .5, 4.9, 7, 3, .1, '#eaf4ff'], [0, -2.9, 0, 10, .1, 10, '#6d6a65']].forEach(q => { const b = new T.Mesh(new T.BoxGeometry(q[3], q[4], q[5]), new T.MeshBasicMaterial({ color: q[6] })); b.position.set(q[0], q[1], q[2]); e.add(b); }); sc.environment = pm.fromScene(e, .04).texture; }

    const geo = (q, i) => {
      const p = q.p; let g;
      if (q.k === 'b') { const ep = (i * 7 % 23) * 6e-5, w = p[3] - p[0] - 2 * ep, h = p[5] - p[2] - 2 * ep, d = p[4] - p[1] - 2 * ep, r = Math.min(q.r, w * .49, h * .49, d * .49); g = r > .015 ? new T.RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d); g.translate((p[0] + p[3]) / 2, (p[2] + p[5]) / 2, (p[1] + p[4]) / 2); }
      else if (q.k === 'c') { if (q.ax) { g = new T.CylinderGeometry(p[5], p[4], p[3], 36); g.rotateX(Math.PI / 2); g.translate(p[0], p[2], p[1]); } else { g = new T.CylinderGeometry(p[5], p[4], p[3] - p[2], Math.max(p[4], p[5]) > .05 ? 32 : 10); g.translate(p[0], (p[2] + p[3]) / 2, p[1]); } }
      else if (q.k === 's') { g = new T.SphereGeometry(1, 20, 14); g.scale(p[3], p[5], p[4]); g.translate(p[0], p[2], p[1]); }
      else { const A = new T.Vector3(p[0], p[2], p[1]), B = new T.Vector3(p[3], p[5], p[4]), s = new T.Vector3(-(B.z - A.z), 0, B.x - A.x); s.lengthSq() < 1e-8 && s.set(1, 0, 0); s.normalize(); const v = []; let pr; [[0, .06], [.35, .25], [.6, 1], [.8, .8], [1, .04]].forEach(t => { const c = A.clone().lerp(B, t[0]); c.y += Math.sin(t[0] * Math.PI) * .04; const u = [c.clone().addScaledVector(s, -p[6] * t[1] / 2), c.clone().addScaledVector(s, p[6] * t[1] / 2)]; if (pr) [pr[0], pr[1], u[1], pr[0], u[1], u[0], pr[1], pr[0], u[1], u[1], pr[0], u[0]].forEach(z => v.push(z.x, z.y, z.z)); pr = u; }); g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); }
      if (q.rz) { g.translate(-q.rz[0], 0, -q.rz[1]); g.rotateY(-q.rz[2]); g.translate(q.rz[0], 0, q.rz[1]); }
      if (g.index) g = g.toNonIndexed();
      const P = g.attributes.position.array, N = g.attributes.normal.array, uv = [], X = q.k === 'b' ? [p[3] - p[0], p[5] - p[2], p[4] - p[1]] : [0, 1, 0], L = X.indexOf(Math.max(...X));
      for (let j = 0; j < P.length; j += 3) { const n = [Math.abs(N[j]), Math.abs(N[j + 1]), Math.abs(N[j + 2])], a = n.indexOf(Math.max(...n)), ax = [0, 1, 2].filter(z => z !== a); if (ax[0] === L && HO.MAT[q.m].tex === 'oak') ax.reverse(); const o = HO.MAT[q.m].tex === 'oak' ? i * .137 : 0; uv.push(P[j + ax[0]] + o, P[j + ax[1]] * (HO.MAT[q.m].tex === 'oak' ? .35 : 1)); }
      return { P, N, uv };
    };
    const make = mode => { const G = new T.Group(), by = {}; HO.build(mode).forEach((q, i) => { const key = (q.g === 'shell' ? 's' : q.g === 'leaf' ? 'l' : 'f') + '|' + q.m; if (q.rf && T.Reflector && mode === 'full') { const p = q.p, r = new T.Reflector(new T.PlaneGeometry(p[3] - p[0], p[5] - p[2]), { textureWidth: 1024, textureHeight: 1024, color: 0x7c807f, clipBias: .001 }); r.position.set((p[0] + p[3]) / 2, (p[2] + p[5]) / 2, p[4] + .001); r.userData = { f: true, m: 'mirror' }; G.add(r); return; } (by[key] = by[key] || []).push(geo(q, i)); });
      for (const key in by) { const [w, m] = key.split('|'), a = by[key], n = a.reduce((s, z) => s + z.P.length, 0), P = new Float32Array(n), N = new Float32Array(n), U = new Float32Array(n / 3 * 2); let o = 0; a.forEach(z => { P.set(z.P, o); N.set(z.N, o); U.set(z.uv, o / 3 * 2); o += z.P.length; }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('uv', new T.BufferAttribute(U, 2)); const me = new T.Mesh(g, mat(m)), d = HO.MAT[m]; me.castShadow = !d.a && !d.e; me.receiveShadow = !d.e; me.userData = { f: w === 'f', l: w === 'l', m }; G.add(me); }
      return G; };

    const sun = new T.DirectionalLight('#fff0dc', 2.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 50 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; sun.target.position.set(5.3, 0, 3.5); sc.add(sun, sun.target);
    const hemi = new T.HemisphereLight('#ffffff', '#b8ab9a', .55); sc.add(hemi);
    const lamps = [[1.6, 4.8], [7.4, 1.5], [6.9, 5.8], [4.3, 4.4], [4.3, 1.9], [8, 3.8]].map(q => { const l = new T.PointLight('#ffe4c2', .5, 5, 1.4); l.position.set(q[0], 2.35, q[1]); sc.add(l); return l; });

    const cam = new T.PerspectiveCamera(40, 1, .04, 120), ctl = new T.OrbitControls(cam, el); ctl.enablePan = false; ctl.enableDamping = false; ctl.enableZoom = true;
    el.addEventListener('wheel', e => { if (stage.classList.contains('fs')) { if (mode === 'full') { e.preventDefault(); e.stopImmediatePropagation(); zoom(e.deltaY > 0 ? 1.05 : .95); } } else if (!e.ctrlKey) e.stopImmediatePropagation(); }, { capture: true, passive: false });
    const G = {}, stage = document.getElementById('stage'), bar = stage.querySelector('.bar'); let S0 = 1, mode, cur = 'over', furn = true, need = true;
    const labels = document.getElementById('labels'); labels.innerHTML = HO.ROOMS.filter(r => !/wc|loggia|balcony/.test(r.id)).map(r => `<button data-v="${r.id}">${r.n.replace(/ và .*/, m => `<span class="lg">${m}</span>`)}</button>`).join('');
    const lb = [...labels.children].map(b => [b, HO.ROOMS.find(r => r.id === b.dataset.v), 0]); let up = false;
    const setMode = m => { if (!G[m]) { G[m] = make(m); sc.add(G[m]); } for (const k in G) G[k].visible = k === m; mode = m; const inn = m === 'full'; sun.position.set(...(inn ? [1, 14, 20] : [12, 17, 13])); sun.intensity = inn ? 3 : 2; hemi.intensity = inn ? .16 : .3; lamps.forEach(l => l.visible = inn); rnd.toneMappingExposure = inn ? .88 : .84; sc.background = inn ? col('#dceaf2') : null; showF(); };
    const showF = () => { for (const k in G) G[k].children.forEach(c => { if (c.userData.f) c.visible = furn; if (c.userData.l) c.visible = !(HO.CAM[cur] || {}).hide; }); need = true; };
    // Màn hình dọc thì xoay mô hình 90 độ cho vừa khung
    const tall = () => cam.aspect < .75, far = () => tall() ? Math.max(1.5, 1 / cam.aspect) : Math.max(1, 1.62 / cam.aspect);
    const fit = () => { const w = box.clientWidth, h = box.clientHeight; rnd.setSize(w, h, false); cam.aspect = w / h; if (mode === 'full') { const f = (HO.CAM[cur] || { f: 80 }).f, hf = T.MathUtils.degToRad(Math.min(f, cam.aspect < 1 ? 66 : f)); cam.fov = T.MathUtils.radToDeg(2 * Math.atan(Math.tan(hf / 2) / cam.aspect)); cam.fov = Math.min(cam.fov, 82); } else { cam.fov = 34; const k = far(); cam.position.sub(ctl.target).multiplyScalar(k / S0).add(ctl.target); S0 = k; } lb.forEach(q => q[2] = 0); cam.updateProjectionMatrix(); need = true; };
    const lookFrom = (e, t) => { const a = new T.Vector3(e[0], e[2], e[1]), d = new T.Vector3(t[0], t[2], t[1]).sub(a).normalize(); cam.position.copy(a); ctl.target.copy(a).addScaledVector(d, .02); };
    const go = v => {
      cur = v; const top = v === 'over' || v === 'plan'; setMode(top ? 'cut' : 'full'); fit();
      ctl.minPolarAngle = 0; ctl.maxPolarAngle = Math.PI; ctl.minDistance = 0; ctl.maxDistance = Infinity;
      if (top) { const s = far(), t = new T.Vector3(5.35, .1, 3.45); up = tall(); const d = (v === 'plan' ? (up ? new T.Vector3(.01, 14.6, 0) : new T.Vector3(0, 14.6, .01)) : up ? new T.Vector3(6.4, 14.4, .9) : new T.Vector3(-3.4, 11.4, 12.6).multiplyScalar(.87)).multiplyScalar(s); cam.position.copy(t).add(d); ctl.target.copy(t); ctl.minDistance = 5; ctl.maxDistance = 70; ctl.maxPolarAngle = 1.4; ctl.rotateSpeed = .8; }
      else { const c = HO.CAM[v]; lookFrom(c.e, c.t); ctl.minDistance = ctl.maxDistance = .02; ctl.minPolarAngle = .6; ctl.maxPolarAngle = 2.5; ctl.rotateSpeed = -.35; }
      ctl.update(); box.dataset.mode = top ? 'top' : 'in'; document.querySelectorAll('#tabs button').forEach(b => { const on = b.dataset.v === v; b.setAttribute('aria-pressed', on); if (on && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2 }); }); need = true;
    };
    document.getElementById('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(b.dataset.v); });
    labels.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(b.dataset.v); });
    document.getElementById('furn').addEventListener('click', e => { furn = !furn; e.currentTarget.setAttribute('aria-pressed', furn); showF(); });
    const zoom = k => { if (mode === 'full') { cam.fov = Math.max(25, Math.min(88, cam.fov * k)); cam.updateProjectionMatrix(); } else { const d = cam.position.clone().sub(ctl.target).multiplyScalar(k); if (d.length() > 5 && d.length() < 70) cam.position.copy(ctl.target).add(d); ctl.update(); } need = true; };
    document.getElementById('zin').addEventListener('click', () => zoom(.85)); document.getElementById('zout').addEventListener('click', () => zoom(1.18));
    document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { go(b.dataset.go); box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'center' }); }));
    el.addEventListener('keydown', e => { const k = { ArrowLeft: [.12, 0], ArrowRight: [-.12, 0], ArrowUp: [0, .08], ArrowDown: [0, -.08] }[e.key]; if (!k) return; e.preventDefault(); const s = new T.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)), q = mode === 'full' ? -1 : 1; s.theta -= k[0] * q; s.phi = Math.max(ctl.minPolarAngle + .01, Math.min(ctl.maxPolarAngle - .01, s.phi - k[1] * q)); cam.position.copy(ctl.target).add(new T.Vector3().setFromSpherical(s)); ctl.update(); need = true; });
    // Bấm xuống sàn để bước tới
    let dn; const ray = new T.Raycaster();
    el.addEventListener('pointerdown', e => dn = [e.clientX, e.clientY]);
    el.addEventListener('pointerup', e => { if (mode !== 'full' || !dn || Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 6) return; const r = el.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, cam); const h = ray.intersectObjects(G.full.children.filter(c => c.visible), false)[0]; if (!h || h.point.y > .03) return; const d = ctl.target.clone().sub(cam.position), a = cam.position.clone(), b = new T.Vector3(h.point.x, 1.55, h.point.z), t0 = performance.now(), D = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 550; const st = n => { const k = Math.min(1, (n - t0) / D), q = k * k * (3 - 2 * k); cam.position.lerpVectors(a, b, q); ctl.target.copy(cam.position).add(d); need = true; if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); });
    // Toàn màn hình: dùng API của trình duyệt nếu có, iPhone không có thì phủ kín trang
    const fsb = document.getElementById('fs'), rest = document.querySelectorAll('body>section,.hero>nav,.hero>header,.hero>.tip');
    const setFs = on => { stage.classList.toggle('fs', on); document.documentElement.classList.toggle('lock', on); rest.forEach(e => e.inert = on); fsb.querySelector('span').textContent = on ? 'Thoát' : 'Toàn màn hình'; fsb.querySelector('path').setAttribute('d', on ? 'M2 7h5V2M18 7h-5V2M2 13h5v5M18 13h-5v5' : 'M7 2H2v5M13 2h5v5M7 18H2v-5M13 18h5v-5'); if (mode === 'cut') go(cur); else fit(); };
    fsb.addEventListener('click', () => { const on = !stage.classList.contains('fs'); setFs(on); if (on) { const p = stage.requestFullscreen && stage.requestFullscreen({ navigationUI: 'hide' }); p && p.catch(() => {}); } else if (document.fullscreenElement) document.exitFullscreen(); });
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && stage.classList.contains('fs')) setFs(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.fullscreenElement && stage.classList.contains('fs')) setFs(false); });
    document.fonts && document.fonts.ready.then(() => { lb.forEach(q => q[2] = 0); need = true; });
    ctl.addEventListener('change', () => need = true);
    const v3 = new T.Vector3();
    const loop = () => { requestAnimationFrame(loop); if (!need) return; need = false; rnd.render(sc, cam); if (mode === 'cut') {
      const W = box.clientWidth, Hh = box.clientHeight, q = lb.map(l => { const [b, r] = l; if (!l[2]) l[2] = [b.offsetWidth, b.offsetHeight]; v3.set(r.at[0], .9, r.at[1]).project(cam); const [w, h] = l[2]; return { b, w, h, x: Math.max(w / 2 + 6, Math.min(W - w / 2 - 6, (v3.x + 1) / 2 * W)), y: (1 - v3.y) / 2 * Hh }; }).sort((a, b) => a.y - b.y);
      q.forEach((a, i) => { for (let j = 0; j < i; j++) { const c = q[j]; if (Math.abs(a.x - c.x) < (a.w + c.w) / 2 + 3 && Math.abs(a.y - c.y) < (a.h + c.h) / 2 + 3) a.y = c.y + (a.h + c.h) / 2 + 3; } a.b.style.transform = `translate(-50%,-50%) translate(${a.x}px,${Math.max(a.h / 2 + 6, Math.min(Hh - a.h / 2 - 6, a.y))}px)`; });
    } };
    const ro = new ResizeObserver(() => { fit(); if (mode === 'cut' && up !== tall()) go(cur); }); go('over'); ro.observe(box); loop(); msg.remove(); box.classList.add('ready'); window.__go = go;
  };
  try { start(); } catch (e) { msg.textContent = 'Trình duyệt này không mở được mô hình 3D, bạn xem ảnh phối cảnh bên dưới.'; console.error(e); }
}

// Xem ảnh và mặt bằng cỡ lớn
{
  const it = [...document.querySelectorAll('.pic>img')].map(e => [e, e.alt]), pl = document.getElementById('plan'); if (pl) it.unshift([pl, 'Mặt bằng bố trí, kích thước tính bằng mét']);
  const d = document.createElement('dialog'); d.id = 'lb'; d.setAttribute('aria-label', 'Xem ảnh cỡ lớn');
  d.innerHTML = '<div class="ls"></div><footer><p></p><button class="ar" aria-label="Ảnh trước">‹</button><button class="ar" aria-label="Ảnh sau">›</button><button>Đóng</button></footer>'; document.body.append(d);
  const ls = d.querySelector('.ls'), [pv, nx, cl] = d.querySelectorAll('button'); let k = 0;
  const zm = z => { ls.classList.toggle('z', z); ls.scrollLeft = (ls.scrollWidth - ls.clientWidth) / 2; ls.scrollTop = (ls.scrollHeight - ls.clientHeight) / 2; };
  const show = i => { k = (i + it.length) % it.length; const [e, t] = it[k], c = e.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('loading'); ls.style.setProperty('--ar', e === pl ? 13.1 / 9.8 : 1.6); ls.replaceChildren(c); zm(false); d.querySelector('p').textContent = t + '. Chạm vào ảnh để phóng to.'; if (!d.open) d.showModal(); };
  pv.onclick = () => show(k - 1); nx.onclick = () => show(k + 1); cl.onclick = () => d.close(); ls.onclick = e => { if (e.target !== ls) zm(!ls.classList.contains('z')); };
  d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(k - 1); if (e.key === 'ArrowRight') show(k + 1); });
  it.forEach(([e, t], i) => { e.addEventListener('click', () => show(i)); const b = document.createElement('button'); b.className = 'big'; b.setAttribute('aria-label', 'Xem lớn: ' + t); b.innerHTML = '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 2H2v5M13 2h5v5M7 18H2v-5M13 18h5v-5"/></svg>'; b.onclick = () => show(i); if (e === pl) { const w = document.createElement('div'); w.className = 'pw'; e.parentNode.before(w); w.append(e.parentNode, b); } else e.after(b); });
}
