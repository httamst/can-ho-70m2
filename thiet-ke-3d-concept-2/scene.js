// Dữ liệu căn hộ (đơn vị: mét). x = sang phải (đông), y = ra mặt tiền (nam), z = lên cao.
// Dùng chung cho mô hình 3D trên web, bản vẽ mặt bằng và bản render.
(function (root) {
  const CEIL = 2.75, CUT = 1.35, LEN = .3; // LEN: chiều cao len gạch chân tường
  const MAT = {
    wall: { c: '#ece6dc', r: .9 }, cap: { c: '#3a2a20', r: .8 }, ceil: { c: '#fbfaf7', r: .95 },
    tile: { c: '#a3a6a6', r: .38, tex: 'tile' }, tileWet: { c: '#c9c8c2', r: .5, tex: 'tile30' }, wetwall: { c: '#84878a', r: .3, tex: 'stone' },
    deck: { c: '#8a6a50', r: .7, tex: 'oak' }, oak: { c: '#7b553b', r: .5, tex: 'oak' }, oakDark: { c: '#a87c50', r: .5, tex: 'oak' },
    white: { c: '#f6f5f2', r: .45 }, offwhite: { c: '#e9e4da', r: .6 }, graph: { c: '#3a3f42', r: .5 }, black: { c: '#17191a', r: .35 },
    granite: { c: '#111314', r: .12 }, steel: { c: '#b9bdc0', r: .28, k: .9 }, brass: { c: '#c39a55', r: .3, k: .9 }, ceramic: { c: '#ffffff', r: .12 },
    glass: { c: '#dcecee', r: .03, a: .16 }, frost: { c: '#c8d8d6', r: .5, a: .55 }, mirror: { c: '#e6ecee', r: .02, k: 1 }, splash: { c: '#c3cacb', r: .12 },
    screen: { c: '#0b0d0f', r: .12 }, skirt: { c: '#c4b196', r: .3, tex: 'stone' }, skirtJ: { c: '#a08d73', r: .8 }, ochreA: { c: '#d8b56a', r: .5 }, butterA: { c: '#e8b93a', r: .55 }, bevel: { c: '#f4f8f8', r: .05, k: 1 }, alu: { c: '#fafafa', r: .35 },
    linen: { c: '#f4f0e8', r: .95, tex: 'fab' }, sheer: { c: '#ffffff', r: .9, a: .55 }, rug: { c: '#ddd5c6', r: 1, tex: 'fab' }, sofa: { c: '#c9c3b7', r: .95, tex: 'fab' },
    petrol: { c: '#b59c6e', r: .85, tex: 'fab' }, petrolP: { c: '#3f6f68', r: .6 }, coral: { c: '#e0bd6c', r: .85, tex: 'fab' },
    pink: { c: '#e3aaa2', r: .9, tex: 'fab' }, pinkP: { c: '#ecc6bd', r: .7 }, pinkDeep: { c: '#d08f84', r: .85, tex: 'fab' },
    blue: { c: '#2f6695', r: .85, tex: 'fab' }, blueP: { c: '#a9c8dc', r: .7 }, yellow: { c: '#f0b429', r: .7 }, 
    leaf: { c: '#4c7f43', r: .7 }, leaf2: { c: '#6b9a4f', r: .7 }, pot: { c: '#d9d4ca', r: .8 }, soil: { c: '#4a3a2c', r: 1 },
    led: { c: '#ffe3b8', r: 1, e: 5 }, lamp: { c: '#fff1da', r: 1, e: 3 }, red: { c: '#c4342b', r: .4 },
    walnut: { c: '#7b553b', r: .45, tex: 'oak' }, ashwood: { c: '#c9a987', r: .5, tex: 'oak' }, floorW: { c: '#a98767', r: .45, tex: 'plank' }, trav: { c: '#d8c9b3', r: .5, tex: 'stone' }, greige: { c: '#d6cbbd', r: .55 }, taupeP: { c: '#b9ab9b', r: .55 },
    taupe: { c: '#a89a8b', r: .95, tex: 'fab' }, cream: { c: '#eee6d8', r: .95, tex: 'fab' }, boucle: { c: '#ece3d5', r: 1, tex: 'fab' }, cognac: { c: '#ad8455', r: .55, tex: 'fab' }, cognacP: { c: '#ad8455', r: .5 }, rugD: { c: '#8d8378', r: 1, tex: 'fab' },
    sage: { c: '#a3b096', r: .7 }, sageF: { c: '#9aa98c', r: .9, tex: 'fab' }, ochre: { c: '#dcb566', r: .9, tex: 'fab' }, ochreP: { c: '#dcb566', r: .7 }, olive: { c: '#9b8f75', r: .85 }, olive2: { c: '#c9a65c', r: .85, tex: 'fab' }, oliveF: { c: '#b3a78f', r: .95, tex: 'fab' },
    smoke: { c: '#4a3a30', r: .45, a: .62 }, champ: { c: '#96805c', r: .35, k: .8 }, clear: { c: '#e8efee', r: .03, a: .1 }, art1: { c: '#e8d9c0', r: .8 },
    book1: { c: '#b88d5a', r: .8 }, book2: { c: '#8f9c9f', r: .8 }, book3: { c: '#e0b04a', r: .8 }, book4: { c: '#eee8dc', r: .8 }
  };

  // ---- Tường. ex = tường có sẵn thấy trong video, new = vách nhẹ xây thêm
  const W = [
    { a: [0, 0], b: [9.8, 0], t: .15, o: [{ s: 4.7, e: 5.6, z0: 0, z1: 2.1, k: 'main' }] },
    { a: [0, 0], b: [0, 7], t: .15 },
    { a: [0, 7], b: [3.1, 7], t: .15, o: [{ s: .85, e: 2.35, z0: 1, z1: 2.2, k: 'win' }] },
    { a: [3.1, 5.7], b: [3.1, 7], t: .15 },
    { a: [3.1, 5.7], b: [5.8, 5.7], t: .15, o: [{ s: .25, e: 1.05, z0: 0, z1: 2.2, k: 'gdoor' }, { s: 1.13, e: 2.33, z0: 1, z1: 2.2, k: 'win' }] },
    { a: [5.8, 5.7], b: [5.8, 7], t: .15 },
    { a: [5.8, 7], b: [8.6, 7], t: .15, o: [{ s: .6, e: 2.1, z0: 1, z1: 2.2, k: 'win' }] },
    { a: [8.6, 4.6], b: [8.6, 7], t: .15 },
    { a: [8.6, 4.6], b: [9.8, 4.6], t: .15, o: [{ s: .2, e: .95, z0: 0, z1: 2.2, k: 'gdoor' }] },
    { a: [9.8, 4.6], b: [9.8, 7], t: .15 },
    { a: [8.6, 7], b: [9.8, 7], t: .12, h: 1.05 },
    { a: [9.8, 2.7], b: [9.8, 4.6], t: .15, o: [{ s: 1.08, e: 1.63, z0: .1, z1: 2.3, k: 'tall' }] },
    { a: [5.8, 2.7], b: [9.8, 2.7], t: .1 },
    { a: [9.8, 2.7], b: [10.7, 2.7], t: .15, o: [{ s: .13, e: .8, z0: 1, z1: 2.2, k: 'win' }] },
    { a: [10.7, 1.1], b: [10.7, 2.7], t: .15 }, { a: [9.8, 1.1], b: [10.7, 1.1], t: .15 }, { a: [9.8, 0], b: [9.8, 1.1], t: .15 },
    { a: [3.1, 0], b: [3.1, 2.7], t: .1, o: [{ s: .15, e: .85, z0: 0, z1: 2.05, k: 'wc' }] },
    { a: [0, 2.7], b: [3.1, 2.7], t: .1, o: [{ s: .9, e: 1.65, z0: 0, z1: 2.05, k: 'wc' }] },
    { a: [1.7, 0], b: [1.7, 2.7], t: .1 },
    { a: [3.1, 2.7], b: [3.1, 5.7], t: .1, n: 1, o: [{ s: .7, e: 1.5, z0: 0, z1: 2.1, k: 'door' }] },
    { a: [5.8, 0], b: [5.8, 2.7], t: .1, n: 1, o: [{ s: .95, e: 1.7, z0: 0, z1: 2.1, k: 'door' }] }
  ];
  // Vách kính khung đen (mới)
  const GLASS = [[5.8, 4.6, 8.6, 4.6], [5.8, 4.6, 5.8, 5.7]];
  // Phòng: đa giác tính theo tim tường
  const ROOMS = [
    { id: 'master', n: 'Phòng ngủ chính', p: [[0, 2.7], [3.1, 2.7], [3.1, 7], [0, 7]], at: [1.55, 6.2] },
    { id: 'kids', n: 'Phòng hai bé', p: [[5.8, 0], [9.8, 0], [9.8, 1.1], [10.7, 1.1], [10.7, 2.7], [5.8, 2.7]], at: [8.4, 1.2] },
    { id: 'flex', n: 'Phòng đa năng', p: [[5.8, 4.6], [8.6, 4.6], [8.6, 7], [5.8, 7]], at: [6.7, 5.9] },
    { id: 'living', n: 'Khách và ăn', p: [[3.1, 0], [5.8, 0], [5.8, 5.7], [3.1, 5.7]], at: [4.4, 3.1] },
    { id: 'kitchen', n: 'Bếp', p: [[5.8, 2.7], [9.8, 2.7], [9.8, 4.6], [5.8, 4.6]], at: [7.6, 3.8] },
    { id: 'wc1', n: 'WC 1', p: [[0, 0], [1.7, 0], [1.7, 2.7], [0, 2.7]], at: [1.05, 1.5] },
    { id: 'wc2', n: 'WC 2', p: [[1.7, 0], [3.1, 0], [3.1, 2.7], [1.7, 2.7]], at: [2.6, 1.4] },
    { id: 'balcony', n: 'Ban công', p: [[3.1, 5.7], [5.8, 5.7], [5.8, 7], [3.1, 7]], at: [4.2, 6.5] },
    { id: 'loggia', n: 'Lô gia giặt', p: [[8.6, 4.6], [9.8, 4.6], [9.8, 7], [8.6, 7]], at: [9.2, 5.3] }
  ];
  ROOMS.forEach(r => { let s = 0; r.p.forEach((q, i) => { const n = r.p[(i + 1) % r.p.length]; s += q[0] * n[1] - n[0] * q[1]; }); r.area = Math.abs(s) / 2; });

  const inRoom = q => ROOMS.some(r => { let c = false; r.p.forEach((a, i) => { const b = r.p[(i + 1) % r.p.length]; if (a[1] > q[1] !== b[1] > q[1] && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }); return c; });

  function build(mode) { // mode: 'cut' (nhìn từ trên) | 'full' (nhìn trong phòng)
    const H = mode === 'cut' ? CUT : CEIL, P = [], cut = mode === 'cut';
    let g = 'shell';
    const add = o => { o.g = g; P.push(o); return o; };
    const B = (x0, y0, z0, x1, y1, z1, m, r) => add({ k: 'b', p: [Math.min(x0, x1), Math.min(y0, y1), z0, Math.max(x0, x1), Math.max(y0, y1), z1], m, r: r || 0 });
    const C = (x, y, z0, z1, r, m, r2) => add({ k: 'c', p: [x, y, z0, z1, r, r2 === undefined ? r : r2], m });
    const S = (x, y, z, rx, ry, rz, m) => add({ k: 's', p: [x, y, z, rx, ry === undefined ? rx : ry, rz === undefined ? rx : rz], m });
    const hi = f => { if (!cut) f(); };

    // ---- Vỏ nhà
    ROOMS.forEach(r => {
      const m = /wc|loggia/.test(r.id) ? 'tileWet' : r.id === 'balcony' ? 'deck' : 'floorW';
      if (r.id === 'kids') { B(5.8, 0, -.12, 9.8, 2.7, .012, 'floorW'); B(9.8, 1.1, -.12, 10.7, 2.7, .012, 'floorW'); }
      else if (r.id === 'master' || r.id === 'flex') B(r.p[0][0], r.p[0][1], -.12, r.p[2][0], r.p[2][1], .012, 'floorW');
      else B(r.p[0][0], r.p[0][1], -.12, r.p[2][0], r.p[2][1], 0, m);
    });
    W.forEach(w => {
      const ver = w.a[0] === w.b[0], L = ver ? w.b[1] - w.a[1] : w.b[0] - w.a[0], h = w.t / 2, top = Math.min(H, w.h || H);
      const seg = (s, e, z0, z1, m, t) => { t = t || h; if (z1 - z0 < .001) return; ver ? B(w.a[0] - t, w.a[1] + s, z0, w.a[0] + t, w.a[1] + e, z1, m) : B(w.a[0] + s, w.a[1] - t, z0, w.a[0] + e, w.a[1] + t, z1, m); };
      const ws = (s, e, z0, z1) => { seg(s, e, z0, z1, 'wall'); if (cut && z1 >= top - .001) seg(s, e, top, top + .012, 'cap'); if (z0 === 0 && !w.h) [-1, 1].forEach(v => { const at = k => ver ? [w.a[0] + v * (h + .1), w.a[1] + k] : [w.a[0] + k, w.a[1] + v * (h + .1)]; if (![s + .1, (s + e) / 2, e - .1].some(k => inRoom(at(k)))) return; const sd = (a, b, m, t) => ver ? B(w.a[0], w.a[1] + a, 0, w.a[0] + v * t, w.a[1] + b, LEN, m) : B(w.a[0] + a, w.a[1], 0, w.a[0] + b, w.a[1] + v * t, LEN, m); sd(s, e, 'skirt', h + .0125); for (let k = s + .6; k < e - .1; k += .6) sd(k, k + .003, 'skirtJ', h + .0132); }); };
      let c = -h; const os = w.o || [];
      os.forEach(o => {
        ws(c, o.s, 0, top); c = o.e;
        if (o.z0 > 0) ws(o.s, o.e, 0, Math.min(o.z0, top));
        if (o.z1 < top) ws(o.s, o.e, o.z1, top);
        const t1 = Math.min(o.z1, top), fm = o.k === 'main' || o.k === 'door' ? 'oak' : 'alu', q = o.k === 'main' || o.k === 'door' ? h + .015 : .035;
        if (o.k !== 'win' && o.k !== 'tall') { seg(o.s, o.s + .045, 0, t1, fm, q); seg(o.e - .045, o.e, 0, t1, fm, q); if (o.z1 < top) seg(o.s, o.e, o.z1 - .045, o.z1, fm, q); }
        if (o.k === 'win' || o.k === 'tall') {
          const f = .05, m0 = (o.s + o.e) / 2;
          seg(o.s, o.e, o.z0, o.z0 + f, 'alu', .035); if (o.z1 <= top) seg(o.s, o.e, o.z1 - f, o.z1, 'alu', .035);
          seg(o.s, o.s + f, o.z0, t1, 'alu', .035); seg(o.e - f, o.e, o.z0, t1, 'alu', .035);
          if (o.k === 'win') { seg(m0 - .03, m0 + .03, o.z0, t1, 'alu', .035); for (let z = o.z0 + .2; z < t1 - .1; z += .2) seg(o.s, o.e, z, z + .014, 'alu', .008); }
          else if (!cut) seg(o.s, o.e, 1.1, 1.16, 'alu', .035);
          seg(o.s, o.e, o.z0, t1, 'glass', .004);
        }
        if (o.k === 'main') { seg(o.s + .045, o.e - .045, .01, t1 - (cut ? 0 : .045), 'oak', .02); }
        if (o.k === 'gdoor' || o.k === 'wc') { const m = o.k === 'wc' ? 'frost' : 'glass'; seg(o.s + .045, o.e - .045, .08, t1 - .05, m, .006); seg(o.s + .045, o.e - .045, .01, .12, 'alu', .02); seg(o.s + .045, o.s + .12, .01, t1, 'alu', .02); seg(o.e - .12, o.e - .045, .01, t1, 'alu', .02); if (!cut) seg(o.s + .045, o.e - .045, o.z1 - .12, o.z1 - .045, 'alu', .02); }
      });
      ws(c, L + h, 0, top);
    });
    // Cánh cửa phòng đang mở 90 độ
    const dh = Math.min(2.05, H); g = 'leaf';
    B(5.86, .985, .015, 6.58, 1.025, dh, 'walnut'); B(6.42, .955, 1, 6.54, 1.055, 1.02, 'black');
    g = 'shell';
    // Cột bê tông có sẵn
    [[5.68, 2.58, 5.95, 2.82], [5.68, 5.5, 5.92, 5.82], [2.98, 5.5, 3.22, 5.82]].forEach(c => { B(c[0], c[1], 0, c[2], c[3], H, 'wall'); B(c[0] - .0125, c[1] - .0125, 0, c[2] + .0125, c[3] + .0125, LEN, 'skirt'); cut && B(c[0], c[1], H, c[2], c[3], H + .014, 'cap'); });
    // Trần và đèn âm trần
    hi(() => {
      B(-.1, -.1, CEIL, 3.1, 7.1, CEIL + .1, 'ceil'); B(3.1, -.1, CEIL, 5.8, 5.78, CEIL + .1, 'ceil'); B(5.8, -.1, CEIL, 10.8, 4.6, CEIL + .1, 'ceil'); B(5.8, 4.6, CEIL, 8.6, 7.1, CEIL + .1, 'ceil'); B(8.6, 4.6, CEIL, 9.9, 7.1, CEIL + .1, 'ceil'); B(3.1, 5.7, CEIL, 5.8, 7.1, CEIL + .1, 'ceil');
      [[.8, 3.4], [2.3, 3.7], [.8, 6.4], [2.4, 6.4], [3.8, .7], [5.1, .9], [5.1, 2.2], [3.5, 5.0], [6.6, 3.8], [7.8, 3.8], [9, 3.8], [6.6, .7], [6.6, 2], [8.8, 1.6], [10.2, 1.9], [6.3, 5.2], [6.4, 6.4], [8, 6.4], [.85, .6], [.85, 1.8], [2.4, .7], [2.4, 1.9]].forEach(q => { C(q[0], q[1], CEIL - .012, CEIL - .002, .055, 'white'); C(q[0], q[1], CEIL - .016, CEIL - .011, .04, 'lamp'); });
      [[4.45, 3.9], [8, 1.5], [1.6, 4.9]].forEach(q => S(q[0], q[1], CEIL - .02, .045, .045, .04, 'red'));
    });

    // ---- Hàm nội thất
    const drape = (x0, x1, y, z0, z1, m) => { const n = Math.max(2, Math.round((x1 - x0) / .07)); for (let i = 0; i <= n; i++) C(x0 + (x1 - x0) * i / n, y + (i % 2 ? .012 : -.012), z0, z1, .042, m); };
    const curtain = (x0, x1, y, m, z0) => hi(() => { const z = z0 || .06; B(x0 - .1, y - .05, CEIL - .1, x1 + .1, y + .05, CEIL - .02, 'white'); drape(x0 - .05, x0 + .28, y, z, CEIL - .1, m); drape(x1 - .28, x1 + .05, y, z, CEIL - .1, m); });
    const plant = (x, y, z, s, m) => { C(x, y, z, z + .28 * s, .1 * s, m || 'pot', .14 * s); C(x, y, z + .26 * s, z + .285 * s, .125 * s, 'soil'); for (let i = 0; i < 15; i++) { const a = i * 2.4, q = .07 + .022 * i % .24, zz = .42 + (i * 37 % 60) / 100; add({ k: 'l', p: [x, y, z + .27 * s, x + Math.cos(a) * q * 1.5 * s, y + Math.sin(a) * q * 1.5 * s, z + zz * s, .1 * s], m: i % 3 ? 'leaf' : 'leaf2' }); } };
    const books = (x, y, z, n, ver, d) => { const ms = ['book1', 'book4', 'book2', 'book3', 'book4']; let p = 0; for (let i = 0; i < n; i++) { const w = .022 + (i * 7 % 4) * .006, h = .19 + (i * 5 % 4) * .018; ver ? B(x, y + p, z, x + (d || .15), y + p + w, z + h, ms[(i * 3 + n) % 5]) : B(x + p, y, z, x + p + w, y + (d || .15), z + h, ms[(i * 3 + n) % 5]); p += w + .002; } };
    const ward = (x0, y0, x1, y1, n, face, m, h) => { const H0 = h || 2.45; B(x0, y0, 0, x1, y1, .08, 'graph'); B(x0, y0, .08, x1, y1, H0, m); const w = (x1 - x0) / n, fy = face > 0 ? y1 : y0, d = .018 * face; for (let i = 0; i < n; i++) { B(x0 + i * w + .003, fy, .085, x0 + (i + 1) * w - .003, fy + d, H0 - .003, m, .003); const hx = i % 2 ? x0 + i * w + .05 : x0 + (i + 1) * w - .05; B(hx - .008, fy + d, .95, hx + .008, fy + d * 2, 1.35, 'brass'); } };
    const chairD = (x, y, dir, m) => { const c = Math.cos(dir), s = Math.sin(dir); [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]].forEach(q => C(x + q[0], y + q[1], 0, .43, .014, 'oakDark')); B(x - .22, y - .22, .42, x + .22, y + .22, .48, m, .025); const bx = x - c * .2, by = y - s * .2; Math.abs(c) > .5 ? B(bx - .02, by - .21, .56, bx + .02, by + .21, .82, m, .02) : B(bx - .21, by - .02, .56, bx + .21, by + .02, .82, m, .02); [-.18, .18].forEach(q => Math.abs(c) > .5 ? C(bx, by + q, .42, .8, .012, 'oakDark') : C(bx + q, by, .42, .8, .012, 'oakDark')); };
    const chairO = (x, y, f, m) => { C(x, y, .05, .42, .025, 'graph'); C(x, y, .02, .06, .2, 'graph'); B(x - .22, y - .22, .42, x + .22, y + .22, .5, m, .03); B(x - .2, y - f * .22 - .025, .55, x + .2, y - f * .22 + .025, .95, m, .025); B(x - .025, y - f * .22 - .02, .4, x + .025, y - f * .22 + .02, .6, 'graph'); };

    // Ghế quay mặt theo trục x: f = 1 nhìn Đông Bắc, f = -1 nhìn Tây Nam
    const chairX = (x, y, f, m) => { C(x, y, .05, .42, .025, 'graph'); C(x, y, .02, .06, .2, 'graph'); B(x - .22, y - .22, .42, x + .22, y + .22, .5, m, .03); B(x - f * .22 - .025, y - .2, .55, x - f * .22 + .025, y + .2, .92, m, .025); B(x - f * .22 - .02, y - .025, .4, x - f * .22 + .02, y + .025, .6, 'graph'); };
    // Bàn thờ Thần Tài, Ông Địa: đặt sát sàn, lưng tựa vách Đông Bắc, mặt quay Tây Nam
    const altar = (y0, w, m) => {
      const x0 = 5.32, x1 = 5.735, y1 = y0 + w, ym = (y0 + y1) / 2;
      B(x0 - .02, y0 - .015, 0, x1, y1 + .015, .08, m, .006); B(x0, y0, .08, x1, y1, .1, m); [y0, y1 - .018].forEach(y => B(x0, y, .1, x1, y + .018, .66, m)); B(x1 - .015, y0 + .018, .1, x1, y1 - .018, .66, 'ochreA'); B(x0 - .02, y0 - .015, .66, x1, y1 + .015, .69, m, .006);
      B(x0, y0 + .018, .61, x0 + .014, y1 - .018, .66, 'brass'); [y0, y1 - .018].forEach(y => B(x0 - .004, y, .1, x0, y + .018, .61, 'brass')); B(x0 + .03, y0 + .03, .652, x0 + .05, y1 - .03, .66, 'led'); [y0 + .045, y1 - .045].forEach(y => S(x0 + .07, y, .63, .014, .014, .014, 'lamp'));
      B(5.58, y0 + .018, .1, x1 - .015, y1 - .018, .19, m); B(x1 - .025, ym - .055, .3, x1 - .015, ym + .055, .58, 'white'); B(x1 - .03, ym - .04, .33, x1 - .025, ym + .04, .55, 'brass');
      [[ym - w * .27, 1], [ym + w * .27, 0]].forEach(([y, t]) => { C(5.65, y, .19, .31, .055, t ? 'butterA' : 'white', .035); S(5.63, y, .235, .05, .05, .04, t ? 'butterA' : 'white'); S(5.65, y, .345, .03, .03, .036, 'ceramic'); C(5.65, y, .365, .39, t ? .042 : .034, t ? 'brass' : 'graph', t ? .02 : .028); });
      [-.035, 0, .035].forEach(d => C(5.62, ym + d, .19, .235, .015, 'ceramic', .017)); C(5.5, ym, .1, .165, .035, 'ceramic', .048); [-.012, 0, .012].forEach(d => C(5.5 + d, ym + d * .6, .165, .3, .0022, 'brass'));
      [[0, 0], [-.032, 0], [.032, 0], [0, -.032], [0, .032]].forEach(q => C(5.42 + q[0], ym + q[1], .1, .12, .011, 'ceramic', .013));
      C(5.46, y0 + .09, .1, .115, .05, 'ceramic', .062); [[0, 0], [.03, .02], [-.01, -.032]].forEach(q => S(5.46 + q[0], y0 + .09 + q[1], .135, .025, .025, .025, 'butterA')); S(5.46, y0 + .09, .165, .024, .024, .024, 'butterA');
      C(5.46, y1 - .09, .1, .2, .02, 'ceramic', .026); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .012 + i % 3 * .014; C(5.46 + Math.cos(a) * r, y1 - .09 + Math.sin(a) * r, .2, .27 + i % 4 * .018, .0025, 'leaf'); S(5.46 + Math.cos(a) * r * 1.4, y1 - .09 + Math.sin(a) * r * 1.4, .275 + i % 4 * .018, .016, .016, .014, 'butterA'); }
      C(5.36, ym, .1, .122, .03, 'ceramic', .042); S(5.37, y0 + .08, .12, .026, .022, .018, 'brass');
    };

    // ---- Phòng ngủ chính
    g = 'master';
    // Cửa trượt ốp trong phòng
    B(3.0, 4.22, .015, 3.035, 5.06, Math.min(2.1, H), 'walnut'); hi(() => B(2.985, 3.36, 2.12, 3.045, 5.08, 2.17, 'black')); B(2.992, 4.3, .95, 3.002, 4.33, 1.25, 'brass');
    for (let i = 0; i < 14; i++) B(.08, 3.32 + i * .216, .1, .16, 3.32 + (i + 1) * .216 - .006, 1.3, 'cognac', .03); B(.08, 3.32, 1.3, .17, 6.34, 1.33, 'walnut'); B(.09, 3.34, 1.332, .1, 6.32, 1.345, 'led');
    B(.17, 3.98, .08, 2.2, 5.82, .26, 'walnut', .02); B(.35, 4.2, 0, 2.0, 5.6, .08, 'black'); B(.18, 4.1, .26, 2.14, 5.7, .48, 'linen', .05); B(.8, 4.05, .3, 2.17, 5.75, .545, 'cream', .05); B(1.4, 4.03, .36, 1.98, 5.77, .565, 'taupe', .04);
    [[4.18, 4.84], [4.96, 5.62]].forEach(q => { B(.2, q[0], .48, .58, q[1], .7, 'taupe', .07); B(.4, q[0] + .04, .5, .74, q[1] - .04, .7, 'white', .07); }); B(.62, 4.62, .52, .82, 5.18, .74, 'cognac', .07);
    [[.34, 3.72], [.34, 6.08]].forEach(q => { C(q[0], q[1], 0, .46, .18, 'walnut'); C(q[0], q[1], .46, .48, .19, 'trav'); }); C(.32, 6.08, .48, .52, .06, 'black'); C(.32, 6.08, .52, .72, .015, 'black'); S(.32, 6.08, .8, .1, .1, .1, 'lamp'); hi(() => { S(.24, 3.72, 1.62, .07, .07, .07, 'lamp'); B(.08, 3.69, 1.59, .19, 3.75, 1.65, 'black'); }); books(.28, 3.66, .48, 3, true, .15);
    B(.8, 3.6, .013, 2.7, 6.1, .026, 'rugD');
    // Tủ áo cánh kính khói
    B(1.76, 2.76, 0, 3.04, 3.3, .08, 'black'); B(1.76, 2.76, .08, 3.04, 2.79, 2.55, 'walnut'); [1.76, 2.385, 3.02].forEach(x => B(x, 2.76, .08, x + .02, 3.3, 2.55, 'walnut')); [.08, .75, 1.15, 2.1, 2.53].forEach(z => B(1.78, 2.78, z, 3.02, 3.28, z + .02, 'walnut')); [2.08, 2.51].forEach(z => B(1.8, 3.22, z, 3.0, 3.235, z + .012, 'led')); for (let i = 0; i < 9; i++) { B(1.86 + i * .055, 2.85, 1.3, 1.885 + i * .055, 3.2, 2.0, ['cream', 'taupe', 'black', 'cognac'][i % 4], .008); B(2.48 + i * .055, 2.85, 1.3 + (i % 2) * .1, 2.505 + i * .055, 3.2, 2.0, ['white', 'taupe', 'olive', 'cream'][i % 4], .008); } [[1.765, 2.4], [2.405, 3.035]].forEach(q => { B(q[0], 3.31, .09, q[1], 3.318, 2.54, 'smoke'); [q[0], q[1] - .02].forEach(x => B(x, 3.3, .09, x + .02, 3.325, 2.54, 'black')); [.09, 2.52].forEach(z => B(q[0], 3.3, z, q[1], 3.325, z + .02, 'black')); });
    // Bàn làm việc dưới cửa sổ và tủ cao cạnh hốc
    B(.09, 6.42, .72, 2.38, 6.92, .76, 'walnut', .006); B(.1, 6.46, 0, .5, 6.9, .72, 'greige', .004); [.05, .28, .51].forEach(z => B(.11, 6.445, z, .49, 6.462, z + .2, 'walnut', .003)); chairO(1.45, 6.28, 1, 'cognac'); B(1.2, 6.55, .76, 1.6, 6.82, .775, 'graph'); C(2.05, 6.75, .76, .78, .07, 'black'); C(2.05, 6.75, .78, 1.12, .008, 'black'); C(1.97, 6.7, 1.08, 1.18, .07, 'black', .035); S(1.97, 6.7, 1.09, .035, .035, .03, 'lamp'); C(.75, 6.8, .76, .92, .04, 'trav'); 
    B(2.45, 5.95, 0, 3.02, 6.92, 2.55, 'greige'); B(2.432, 5.96, .06, 2.45, 6.43, 2.53, 'greige', .003); B(2.432, 6.44, .79, 2.45, 6.91, 2.53, 'greige', .003); B(2.436, 6.44, .06, 2.45, 6.91, .78, 'greige'); B(2.42, 6.4, .95, 2.434, 6.42, 1.35, 'brass'); B(2.42, 6.45, .95, 2.434, 6.47, 1.35, 'brass');
    curtain(.45, 2.25, 6.87, 'taupe', .78); hi(() => B(.7, 2.761, 2.3, 1.6, 2.98, 2.58, 'white', .04));

    // ---- Phòng hai bé: giường tầng, bàn đôi, góc đọc trong hốc cửa sổ
    g = 'kids';
    B(7.72, .09, .06, 9.71, 1.12, .28, 'ashwood', .008); [7.74, 8.73].forEach(x => { B(x, 1.112, .08, x + .97, 1.135, .26, 'sage', .004); B(x + .42, 1.13, .16, x + .55, 1.145, .18, 'brass'); });
    [[7.7, .09], [9.65, .09], [7.7, 1.06], [9.65, 1.06]].forEach(q => B(q[0], q[1], 0, q[0] + .07, q[1] + .07, 1.98, 'ashwood', .006));
    [[.3, .46, 'ochre'], [1.4, 1.56, 'sageF']].forEach(q => { B(7.75, .12, q[0], 9.68, 1.1, q[1], 'linen', .04); B(7.76, .12, q[0] + .03, 9.0, 1.115, q[1] + .04, q[2], .035); B(9.2, .25, q[1], 9.6, .95, q[1] + .13, 'white', .05); });
    B(7.7, .1, 1.24, 9.71, 1.12, 1.4, 'ashwood', .006); [1.68, 1.9].forEach(z => { B(8.3, 1.08, z, 9.71, 1.115, z + .07, 'ashwood', .006); B(7.7, .1, z, 7.735, 1.12, z + .07, 'ashwood', .006); }); B(8.3, 1.08, 1.4, 8.35, 1.115, 1.97, 'ashwood');
    [0, 1, 2, 3].forEach(i => { const z = .31 * (i + 1), y0 = .1; B(7.0 + i * .175, y0, 0, 7.175 + i * .175, .6, z, 'ashwood', .004); B(7.008 + i * .175, .6, .02, 7.167 + i * .175, .615, z - .03, i % 2 ? 'white' : 'sage', .003); });
    hi(() => { B(7.8, .085, .98, 9.6, .1, 1.0, 'led'); B(9.0, .09, 1.95, 9.6, .25, 1.98, 'ashwood'); books(9.05, .1, 1.98, 8); B(5.86, .078, .05, 7.0, .085, 1.35, 'sage'); });
    B(5.92, .09, 0, 6.95, .42, .62, 'white', .006); [0, 1, 2].forEach(i => [.05, .34].forEach((z, j) => B(5.935 + i * .34, .415, z, 6.255 + i * .34, .435, z + .26, ['sage', 'white', 'ochreP'][(i + j) % 3], .005))); B(5.92, .09, .62, 6.95, .43, .645, 'ashwood'); books(6.0, .14, .645, 8); S(6.65, .26, .75, .1, .1, .1, 'ochreP');
    ward(5.98, 2.08, 7.5, 2.645, 4, -1, 'greige', 2.55);
    // Bệ đọc sách thay chỗ bàn học cũ
    B(7.56, 2.12, 0, 9.66, 2.645, .4, 'ashwood', .006); [7.57, 8.27, 8.97].forEach(x => B(x, 2.102, .05, x + .68, 2.122, .37, 'white', .004)); B(7.57, 2.12, .4, 9.65, 2.63, .5, 'cream', .04); B(7.62, 2.42, .5, 8.1, 2.62, .86, 'sageF', .07); B(9.15, 2.42, .5, 9.62, 2.62, .86, 'ochre', .07);
    hi(() => { [1.38, 1.76].forEach(z => B(7.58, 2.42, z, 9.64, 2.645, z + .028, 'ashwood')); books(7.7, 2.45, 1.408, 14); books(8.8, 2.45, 1.408, 10); books(8.2, 2.45, 1.788, 12); B(9.3, 2.45, 1.788, 9.55, 2.6, 1.96, 'sage', .02); plant(7.85, 2.53, 1.788, .5); });
    // Bàn học đôi trong hốc cửa sổ, cả hai bé nhìn về Đông Bắc
    B(10.12, 1.2, .7, 10.62, 2.61, .735, 'ashwood', .005); [[1.21, 1.235], [1.75, 2.06], [2.575, 2.6]].forEach((q, i) => B(10.15, q[0], 0, 10.61, q[1], .7, i === 1 ? 'white' : 'ashwood', .004)); [.05, .37].forEach((z, i) => B(10.132, 1.76, z, 10.15, 2.05, z + .3, i ? 'ochreP' : 'sage', .003)); chairX(9.92, 1.48, 1, 'sageF'); chairX(9.92, 2.32, 1, 'ochre');
    [[1.48, 'graph', 'sage'], [2.32, 'book4', 'ochreP']].forEach(q => { B(10.22, q[0] - .15, .735, 10.42, q[0] + .15, .75, q[1]); C(10.55, q[0] + .16, .735, 1.08, .008, 'black'); C(10.5, q[0] + .12, 1.04, 1.13, .055, q[2], .03); S(10.5, q[0] + .12, 1.05, .032, .032, .03, 'lamp'); });
    hi(() => { [1.4, 1.75].forEach(z => { B(10.44, 1.2, z, 10.62, 2.05, z + .025, 'ashwood'); books(10.46, 1.3, z + .025, 11, true); }); drape(9.86, 9.95, 2.57, .55, CEIL - .06, 'sageF'); drape(10.52, 10.61, 2.57, .55, CEIL - .06, 'sageF'); });
    C(8.3, 1.62, .013, .024, .4, 'cream'); hi(() => { B(5.86, 1.95, 2.3, 5.95, 2.05, 2.4, 'white'); C(7.6, 1.5, 2.25, CEIL, .004, 'black'); S(7.6, 1.5, 2.16, .17, .17, .14, 'lamp'); B(6.1, .076, 2.32, 6.95, .3, 2.6, 'white', .04); });

    // ---- Phòng đa năng: vách kính khung vàng đồng, giường ban ngày, bàn dài
    g = 'gpart';
    const gh = H - .001, gz = Math.min(2.2, H);
    const GP = (ver, k, s, e, n, off, nob) => { const p = (a, b, z0, z1, m, t) => ver ? B(k - t + off, a, z0, k + t + off, b, z1, m) : B(a, k - t + off, z0, b, k + t + off, z1, m), w = (e - s) / n; for (let i = 0; i <= n; i++) p(s + i * w - .014, s + i * w + .014, 0, nob ? gz : gh, 'champ', .018); [0, .72, 1.46, 2.17].forEach(z => z + .025 < gh && (!nob || z < 2.2) && p(s, e, z, z + .028, 'champ', .016)); if (!nob && !cut) p(s, e, gh - .03, gh, 'champ', .02); p(s, e, .02, nob ? gz - .02 : gh, 'clear', .003); };
    GP(true, 5.8, 4.66, 5.52, 2, 0); GP(false, 4.6, 5.86, 6.72, 2, 0); GP(false, 4.6, 7.62, 8.51, 2, 0); GP(false, 4.6, 7.6, 8.48, 2, .06, true); hi(() => { B(6.72, 4.57, 2.17, 7.62, 4.63, 2.2, 'champ'); B(6.72, 4.597, 2.2, 7.62, 4.603, CEIL, 'clear'); }); B(5.74, 4.54, 0, 5.86, 4.66, gh, 'champ');
    if (cut) { B(5.78, 4.66, H, 5.82, 5.52, H + .014, 'champ'); B(5.86, 4.58, H, 6.72, 4.62, H + .014, 'champ'); B(7.62, 4.58, H, 8.51, 4.62, H + .014, 'champ'); }
    g = 'flex';
    hi(() => { drape(5.9, 6.12, 4.72, .05, CEIL - .05, 'cream'); B(5.86, 4.69, CEIL - .05, 8.5, 4.75, CEIL - .02, 'white'); });
    B(7.56, 4.9, .05, 8.51, 6.91, .3, 'walnut', .01); [4.92, 5.92].forEach(y => B(7.542, y, .07, 7.562, y + .97, .28, 'walnut', .004)); B(7.58, 4.92, .3, 8.5, 6.9, .48, 'oliveF', .05); [4.95, 5.62, 6.29].forEach((y, i) => B(8.28, y, .46, 8.5, y + .6, .88, i === 1 ? 'cream' : 'oliveF', .08)); B(8.05, 6.45, .48, 8.3, 6.86, .82, 'cognac', .07); B(7.6, 5.5, .47, 8.2, 5.95, .5, 'cream', .012);
    hi(() => { B(8.16, 4.9, 1.75, 8.522, 6.91, 2.5, 'greige'); [4.905, 5.575, 6.245].forEach(y => B(8.142, y, 1.755, 8.16, y + .66, 2.495, 'greige', .003)); B(8.2, 4.92, 1.742, 8.22, 6.9, 1.75, 'led'); B(8.5, 4.9, .9, 8.52, 6.91, 1.74, 'walnut'); });
    // Bàn làm việc tựa vách Tây Nam, lưng người ngồi hướng về tường đặc
    B(5.925, 5.5, .71, 6.46, 6.92, .75, 'walnut', .005); B(5.87, 5.83, .71, 5.93, 6.92, .75, 'walnut'); B(5.94, 6.53, 0, 6.42, 6.9, .71, 'greige', .004); [.05, .37].forEach(z => B(6.42, 6.54, z, 6.438, 6.89, z + .3, 'walnut', .003)); B(5.94, 5.52, 0, 6.42, 5.55, .71, 'champ'); chairX(6.74, 6.05, -1, 'cognac'); B(6.0, 5.75, .75, 6.04, 6.35, 1.12, 'screen', .005); B(5.96, 6.0, .75, 6.12, 6.1, .76, 'black'); B(6.2, 5.85, .75, 6.32, 6.25, .765, 'graph'); C(6.15, 6.72, .75, .84, .035, 'trav');
    B(6.64, 6.6, 0, 7.46, 6.92, .7, 'walnut', .006); [6.65, 7.055].forEach(x => B(x, 6.584, .05, x + .395, 6.602, .67, 'greige', .004)); plant(7.24, 6.76, .7, .6); hi(() => { [1.25, 1.6].forEach(z => B(5.88, 5.8, z, 6.08, 6.36, z + .025, 'walnut')); books(5.9, 5.85, 1.275, 9, true); books(5.9, 6.0, 1.625, 8, true); B(5.95, 5.8, 2.3, 6.17, 6.65, 2.58, 'white', .04); C(6.9, 5.6, 2.2, CEIL, .004, 'black'); C(6.9, 5.6, 2.08, 2.2, .2, 'black', .06); S(6.9, 5.6, 2.09, .06, .06, .05, 'lamp'); });
    C(6.85, 5.55, .013, .024, .55, 'rugD'); curtain(6.38, 7.5, 6.87, 'cream', .78);

    // ---- Khách: tường TV đúng bức có ổ điện và dây chờ
    g = 'living';
    B(3.155, .93, 0, 3.175, 3.36, Math.min(CEIL, H), 'trav'); hi(() => { [1.74, 2.55].forEach(y => B(3.174, y, 0, 3.177, y + .004, CEIL, 'taupe')); B(3.16, .915, .02, 3.18, .93, CEIL, 'led'); });
    B(3.175, .98, .2, 3.47, 3.3, .46, 'walnut', .006); [1.565, 2.145, 2.72].forEach(y => B(3.468, y, .21, 3.473, y + .004, .45, 'black')); B(3.2, 1.0, .185, 3.4, 3.28, .198, 'led'); B(3.18, 2.05, .85, 3.215, 3.28, 1.55, 'screen', .006); C(3.32, 1.25, .46, .7, .06, 'black', .04); C(3.32, 1.42, .46, .58, .05, 'trav'); books(3.26, 1.62, .46, 6, true, .15);
    // Sofa bo tròn
    B(4.92, 2.36, .06, 5.7, 3.62, .3, 'boucle', .1); B(5.42, 2.32, .14, 5.73, 3.66, .78, 'boucle', .14); [2.32, 3.48].forEach(y => B(4.86, y, .06, 5.72, y + .18, .58, 'boucle', .085)); [2.49, 2.99].forEach(y => B(4.86, y, .26, 5.5, y + .5, .47, 'boucle', .09)); B(5.24, 2.54, .46, 5.45, 2.9, .82, 'cognac', .08); B(5.24, 3.08, .46, 5.45, 3.44, .8, 'olive2', .08);
    B(3.85, 1.95, .001, 5.35, 3.95, .014, 'rugD'); C(4.5, 2.9, .34, .4, .24, 'trav'); C(4.5, 2.9, .015, .34, .11, 'trav', .15); C(4.42, 3.36, .44, .46, .17, 'black'); C(4.42, 3.36, .015, .44, .014, 'black'); B(4.42, 2.81, .4, 4.6, 2.97, .425, 'book4'); C(4.42, 3.36, .46, .54, .035, 'cognacP');
    C(5.6, 3.84, 0, .02, .13, 'black'); C(5.6, 3.84, .02, 1.5, .01, 'black'); hi(() => S(5.6, 3.84, 1.58, .13, .13, .13, 'lamp'));
    hi(() => { B(4.42, .9, CEIL - .03, 4.46, 5.2, CEIL - .002, 'black'); [1.4, 2.2, 3.0, 3.8].forEach(y => { C(4.44, y, CEIL - .15, CEIL - .03, .03, 'black'); C(4.44, y, CEIL - .155, CEIL - .148, .024, 'lamp'); }); });
    // Tủ đa năng kín tường: hộc dép, khoang giày, hốc mở chừa tủ điện, hai tầng tủ trên
    { const m = 'walnut', t = 'trav', h = 'black', X0 = 3.93, X1 = 4.66, xm = (X0 + X1) / 2, Y = .43, T = 2.72;
      [X0, X1 - .02].forEach(x => B(x, .08, 0, x + .02, Y, T, m)); B(X0 + .02, .08, .015, X1 - .02, Y - .01, .035, t);
      B(X0 + .02, .08, .22, X1 - .02, Y, 1.29, m); B(X0 + .02, .08, 1.29, X1 - .02, Y + .012, 1.315, t); B(X0 + .02, .08, 1.68, X1 - .02, Y, T, m); [X0 + .02, X1 - .026].forEach(x => B(x, .08, 1.315, x + .006, Y - .002, 1.68, t));
      const door = (a, b, z0, z1, hx, hz) => { B(a + .002, Y, z0 + .002, b - .002, Y + .018, z1 - .002, m, .003); B(hx - .006, Y + .018, hz, hx + .006, Y + .03, hz + .16, h); };
      [[X0, xm, xm - .035], [xm, X1, xm + .035]].forEach(q => { door(q[0], q[1], .22, 1.29, q[2], 1.05); door(q[0], q[1], 1.68, 2.21, q[2], 1.73); door(q[0], q[1], 2.21, T, q[2], 2.26); });
      // Gương đứng 55 x 180, khung nổi 3 cm, viền vát, treo giữa khoảng tường cạnh cửa WC 2
      const g0 = 3.265, g1 = 3.815, b0 = .32, b1 = Math.min(2.12, H), f = .018; [[g0, b0, g0 + f, b1], [g1 - f, b0, g1, b1], [g0 + f, b0, g1 - f, b0 + f], [g0 + f, b1 - f, g1 - f, b1]].forEach(q => B(q[0], .076, q[1], q[2], .108, q[3], 'black', .003));
      B(g0 + f, .078, b0 + f, g1 - f, .097, b1 - f, 'bevel'); B(g0 + f + .012, .097, b0 + f + .012, g1 - f - .012, .099, b1 - f - .012, 'mirror').rf = 1;
      hi(() => { B(X0 + .04, .3, 1.672, X1 - .04, .32, 1.68, 'led'); B(4.5, .076, 1.42, 4.57, .088, 1.54, 'white'); B(3.148, .18, 2.2, 3.154, .82, 2.34, 'graph'); [2.235, 2.27, 2.305].forEach(z => B(3.153, .19, z, 3.157, .81, z + .012, 'alu')); });
      [[4.0, 'cognac'], [4.22, 'olive2'], [4.44, 'graph']].forEach(q => [0, .085].forEach(d => { B(q[0] + d, .16, .036, q[0] + d + .072, .4, .052, q[1], .006); B(q[0] + d, .16, .052, q[0] + d + .072, .27, .085, q[1], .014); }));
      C(4.54, .3, 1.315, 1.35, .06, 'black', .08); B(4.0, .2, 1.315, 4.2, .36, 1.335, 'black', .004); } hi(() => { B(4.12, .076, 1.38, 4.45, .09, 1.6, 'splash'); B(4.88, .076, 2.22, 5.15, .13, 2.36, 'white'); });
    altar(1.83, 0.41, 'walnut');
    // Kệ sách tựa tường trái: dưới có cánh, trên để hở
    const bookcase = (x0, y0, x1, y1, top, m, dm, back, bays) => {
      B(x0, y0, 0, x1 - .02, y1, .07, 'graph'); B(x0, y0, .07, x0 + .012, y1, top, back); [y0, y1 - .022].forEach(y => B(x0, y, .07, x1, y + .022, top, m)); const w = (y1 - y0) / bays;
      for (let i = 1; i < bays; i++) B(x0 + .012, y0 + i * w - .011, .72, x1 - .004, y0 + i * w + .011, top, m);
      B(x0 + .012, y0 + .022, .07, x1 - .02, y1 - .022, .70, dm); const nd = bays * (w > .5 ? 2 : 1), dw = (y1 - y0 - .044) / nd; for (let i = 0; i < nd; i++) { B(x1 - .02, y0 + .022 + i * dw + .002, .075, x1 - .002, y0 + .022 + (i + 1) * dw - .002, .695, dm, .003); const hy = i % 2 ? y0 + .022 + i * dw + .04 : y0 + .022 + (i + 1) * dw - .05; B(x1 - .002, hy, .5, x1 + .012, hy + .012, .64, m); }
      const n = Math.floor((top - .72) / .345), st = (top - .022 - .70) / n; for (let k = 0; k <= n; k++) B(x0 + .012, y0 + .022, .70 + k * st, x1 - .004, y1 - .022, .722 + k * st, m);
      for (let i = 0; i < bays; i++) for (let k = 0; k < n; k++) { const z = .722 + k * st, y = y0 + i * w + .03, q = (i * 2 + k) % 4, full = Math.floor((w - .07) / .033);
        if (q === 0) books(x0 + .04, y, z, full, true, .17); else if (q === 1) { books(x0 + .04, y, z, Math.floor(full * .55), true, .17); C(x0 + .13, y0 + (i + 1) * w - .13, z, z + .17, .05, 'pot', .035); } else if (q === 2) { B(x0 + .03, y, z, x0 + .21, y + w * .42, z + .19, dm, .012); books(x0 + .04, y + w * .47, z, Math.floor(full * .42), true, .17); } else { plant(x0 + .13, y + .1, z, .36); books(x0 + .04, y + .24, z, Math.floor(full * .5), true, .17); } }
    };
    bookcase(3.155, 4.28, 3.415, 5.4, 2.55, 'walnut', 'walnut', 'taupeP', 2);
    // Bàn ăn tròn cạnh cửa sổ ban công
    C(4.9, 4.7, .71, .75, .52, 'walnut'); C(4.9, 4.7, .02, .71, .07, 'black', .1); C(4.9, 4.7, 0, .03, .28, 'black'); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(q => { const x = 4.9 + q[0] * .47, y = 4.7 + q[1] * .47; C(x, y, .4, .48, .22, 'cognac'); [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]].forEach(e => C(x + e[0], y + e[1], 0, .4, .013, 'black')); for (let k = -3; k <= 3; k++) { const a = Math.atan2(q[1], q[0]) + k * .24; B(x + Math.cos(a) * .205 - .03, y + Math.sin(a) * .205 - .03, .46, x + Math.cos(a) * .205 + .03, y + Math.sin(a) * .205 + .03, .76, 'cognac', .025); } });
    C(4.9, 4.7, .75, .8, .15, 'trav', .19); [[4.85, 4.67], [4.95, 4.7], [4.89, 4.77]].forEach(q => S(q[0], q[1], .83, .042, .042, .042, 'olive2')); hi(() => { C(4.9, 4.7, 1.95, CEIL, .005, 'black'); C(4.9, 4.7, 1.66, 1.95, .3, 'cream', .1); S(4.9, 4.7, 1.72, .08, .08, .07, 'lamp'); });
    hi(() => { const y = 5.56; B(3.2, y - .05, CEIL - .1, 5.7, y + .05, CEIL - .02, 'white'); drape(3.2, 3.34, y, .03, CEIL - .1, 'taupe'); drape(5.3, 5.62, y, .03, CEIL - .1, 'taupe'); });

    // ---- Bếp
    g = 'kitchen';
    B(6.1, 2.76, 0, 6.12, 3.4, 2.55, 'walnut'); B(6.14, 2.78, .03, 6.84, 3.42, 1.8, 'black', .012); B(6.14, 3.42, .7, 6.84, 3.424, .705, 'graph'); B(6.17, 3.42, .8, 6.19, 3.45, 1.5, 'steel'); hi(() => { B(6.12, 2.76, 1.86, 6.86, 3.36, 2.55, 'walnut'); [6.125, 6.495].forEach(x => B(x, 3.36, 1.865, x + .36, 3.378, 2.545, 'walnut', .003)); });
    B(6.9, 2.8, 0, 9.72, 3.28, .1, 'black'); B(6.88, 2.76, .1, 9.72, 3.32, .82, 'taupeP'); B(6.88, 2.755, .82, 9.72, 3.37, .86, 'granite', .003); B(6.88, 3.325, .79, 9.72, 3.33, .815, 'black');
    [[6.89, .46], [7.36, .46], [9.04, .67]].forEach(q => B(q[0], 3.32, .11, q[0] + q[1], 3.34, .78, 'walnut', .003)); [.11, .335, .56].forEach(z => B(7.83, 3.32, z, 8.42, 3.34, z + .22, 'walnut', .003)); B(8.43, 3.32, .2, 9.03, 3.342, .78, 'black', .004); B(8.48, 3.342, .7, 8.98, 3.37, .715, 'steel');
    B(7.05, 2.86, .861, 7.85, 3.28, .868, 'steel', .002); [[7.09, 7.43], [7.47, 7.81]].forEach(q => B(q[0], 2.92, .864, q[1], 3.25, .872, 'graph')); C(7.45, 2.83, .86, 1.16, .014, 'steel'); B(7.44, 2.83, 1.15, 7.46, 3.02, 1.17, 'steel'); C(7.45, 3.02, 1.08, 1.17, .013, 'steel');
    B(8.45, 2.88, .861, 9.05, 3.3, .87, 'black', .002); [[8.6, 3.1], [8.9, 3.1]].forEach(q => C(q[0], q[1], .87, .872, .09, 'graph')); C(8.6, 3.1, .872, 1.02, .11, 'black'); C(8.6, 3.1, 1.02, 1.03, .112, 'cognacP'); B(6.88, 2.752, .86, 9.72, 2.76, 1.5, 'splash');
    B(8.0, 2.8, .86, 8.03, 3.02, 1.16, 'walnut', .01); C(8.2, 2.88, .86, 1.0, .05, 'trav'); plant(9.5, 2.98, .86, .55); C(8.32, 2.88, .86, .96, .04, 'cognacP');
    hi(() => { B(6.88, 2.76, 1.85, 9.72, 3.1, 2.55, 'taupeP'); [6.885, 7.41, 7.935, 9.06].forEach((x, i) => B(x, 3.1, 1.855, x + (i > 2 ? .655 : .515), 3.118, 2.545, 'taupeP', .003)); B(6.88, 2.76, 1.5, 6.9, 3.08, 1.85, 'walnut'); B(8.42, 2.76, 1.5, 8.44, 3.08, 1.85, 'walnut'); B(6.88, 2.762, 1.5, 8.44, 3.08, 1.525, 'walnut'); B(6.9, 2.8, 1.49, 8.42, 2.82, 1.5, 'led'); B(6.9, 2.8, 1.84, 8.42, 2.82, 1.85, 'led'); [7.0, 7.12, 7.24].forEach(x => C(x, 2.9, 1.525, 1.62, .04, 'trav')); books(7.6, 2.8, 1.525, 10); C(8.2, 2.9, 1.525, 1.7, .06, 'black', .04); B(8.45, 2.76, 1.5, 9.05, 3.14, 1.85, 'black', .004); B(9.06, 2.76, 1.5, 9.72, 3.1, 1.85, 'taupeP'); });
    // ---- WC
    g = 'wet';
    const wt = Math.min(2.4, H);
    [[.075, .075, .085, 2.65], [1.64, .075, 1.65, 2.65], [.075, .075, 1.65, .085], [1.75, .075, 1.76, 2.65], [1.75, .075, 3.05, .085], [1.75, 2.64, 3.05, 2.65], [3.04, .9, 3.05, 2.65], [.075, 2.64, .88, 2.65]].forEach(q => B(q[0], q[1], 0, q[2], q[3], wt - .002, 'wetwall'));
    const wc = (x, y) => { B(x, y - .19, .4, x + .18, y + .19, .78, 'ceramic', .03); B(x + .12, y - .13, 0, x + .55, y + .13, .36, 'ceramic', .05); add({ k: 's', p: [x + .42, y, .39, .26, .19, .045], m: 'ceramic' }); };
    const ba = (x, y) => { B(x, y - .32, .5, x + .42, y + .32, .78, 'walnut', .006); B(x, y - .33, .78, x + .45, y + .33, .84, 'ceramic', .02); C(x + .08, y, .84, 1, .015, 'steel'); hi(() => { B(x, y - .3, 1.15, x + .03, y + .3, 1.95, 'mirror'); B(x, y - .3, 1.13, x + .02, y + .3, 1.14, 'led'); }); };
    ba(.09, 2.22); wc(.09, 1.5); B(.085, 1.0, 0, 1.0, 1.01, Math.min(2, H), 'glass'); hi(() => { C(.2, .12, .9, 1.95, .01, 'steel'); C(.3, .22, 1.93, 1.95, .1, 'steel'); });
    ba(1.765, .55); wc(1.765, 1.3); B(1.76, 1.75, 0, 2.5, 1.76, Math.min(2, H), 'glass'); hi(() => { C(1.86, 2.5, .9, 1.95, .01, 'steel'); C(1.98, 2.4, 1.93, 1.95, .1, 'steel'); });
    // ---- Ban công, lô gia
    g = 'out';
    const rail = Math.min(1.1, H); for (let x = 3.2; x < 5.75; x += .11) C(x, 6.97, .1, rail, .011, 'alu'); B(3.17, 6.94, rail, 5.73, 7, rail + .04, 'alu'); B(3.17, 6.94, .06, 5.73, 7, .1, 'alu');
    B(4.95, 6.05, .05, 5.7, 6.35, .62, 'white', .02); add({ k: 'c', ax: 'y', p: [5.25, 6.36, .34, .02, .22, .22], m: 'graph' }); B(4.9, 6.0, .72, 5.72, 6.42, .75, 'oak');
    plant(3.42, 6.72, 0, 1.3); plant(3.85, 6.78, 0, 1); plant(5.5, 6.75, 0, 1.2); plant(5.2, 6.2, .75, .6); chairD(4.45, 6.4, Math.PI / 2, 'oak');
    B(8.68, 6.95, 1.05, 9.72, 7.02, 1.09, 'alu'); B(8.7, 6.2, .03, 9.3, 6.82, .86, 'white', .02); add({ k: 'c', ax: 'y', p: [9, 6.195, .45, .02, .19, .19], m: 'graph' }); hi(() => { B(8.7, 6.24, .88, 9.3, 6.82, 1.71, 'white', .02); add({ k: 'c', ax: 'y', p: [9, 6.235, 1.3, .02, .19, .19], m: 'graph' }); [5.0, 5.25, 5.5].forEach(y => B(8.72, y, 2.35, 9.68, y + .015, 2.365, 'steel')); }); B(9.35, 6.25, 0, 9.7, 6.82, .85, 'offwhite', .006); B(9.34, 6.24, .85, 9.71, 6.83, .88, 'granite');
    return P;
  }

  // Danh mục nội thất: phòng, tên, kích thước D x R x C (cm), chất liệu
  const FURN = [
    ['living', 'Vách TV ốp vân đá be', '243 × 275', 'Tấm PVC hoặc than tre vân travertine, đi dây âm'],
    ['living', 'Kệ TV treo dài', '232 × 30 × 26', 'Vân óc chó, đèn gầm, TV 55 inch'],
    ['living', 'Sofa 2 chỗ bo tròn', '134 × 87 × 78', 'Vải bouclé kem, nên chọn loại chống bám bẩn'],
    ['living', 'Bàn trà nhỏ và bàn phụ', 'Ø48 và Ø34', 'Mặt vân đá, thép đen'],
    ['living', 'Kệ sách kịch trần', '112 × 26 × 255', 'Vân óc chó, 2 khoang 5 tầng hở, dưới có cánh'],
    ['living', 'Tủ đa năng cạnh cửa', '73 × 36 × 272', 'Vân óc chó, hốc vân đá be, khoảng 18 đôi giày, hốc để chìa khoá, hai tầng tủ trên'],
    ['living', 'Bàn thờ Thần Tài, Ông Địa', '41 × 41 × 61', 'Gỗ, đế 8 cm, đèn LED, đặt sát sàn, mặt quay Tây Nam'],
    ['living', 'Gương đứng cạnh cửa WC 2', '55 × 3 × 180', 'Khung mảnh nổi 3 cm, kính mài vát cạnh'],
    ['living', 'Bàn ăn tròn', 'Ø104 × 75', 'Mặt vân óc chó, chân thép đen'],
    ['living', 'Ghế ăn (4)', '46 × 46 × 76', 'Giả da nâu vàng, dễ lau'],
    ['kitchen', 'Tủ bếp dưới, giữ mặt đá đen', '284 × 56 × 82', 'MDF chống ẩm, vân óc chó, tay nắm âm'],
    ['kitchen', 'Kệ hở có đèn', '156 × 32 × 35', 'Vân óc chó'],
    ['kitchen', 'Tủ bếp trên và máy hút mùi', '284 × 34 × 70', 'Màu nâu xám, cánh nhấn mở'],
    ['kitchen', 'Tủ lạnh', '70 × 64 × 180', 'Đen, có khung bao'],
    ['master', 'Giường bục thấp', '160 × 200', 'Vân óc chó, đầu giường ốp da nâu vàng dài 302 cm, đầu quay Tây Nam'],
    ['master', 'Tủ áo cánh kính khói', '128 × 56 × 255', 'Kính khói mờ để không soi giường, đèn trong tủ'],
    ['master', 'Tủ cao cạnh cửa sổ', '97 × 59 × 255', 'Màu be xám, 2 cánh'],
    ['master', 'Bàn làm việc và trang điểm', '229 × 50 × 76', 'Vân óc chó, hộc 3 ngăn'],
    ['master', 'Tab tròn (2)', 'Ø38 × 48', 'Vân óc chó, mặt vân đá'],
    ['kids', 'Giường tầng có ngăn kéo', '201 × 103 × 198', 'Gỗ tần bì, lan can tầng trên, đầu quay Đông Bắc'],
    ['kids', 'Bậc thang có hộc', '70 × 50 × 124', '4 bậc, mỗi bậc một ngăn'],
    ['kids', 'Bàn học đôi trong hốc cửa sổ', '141 × 50 × 74', 'Hai chỗ, đèn riêng, ngồi nhìn Đông Bắc'],
    ['kids', 'Tủ áo kịch trần', '152 × 57 × 255', '4 cánh, mỗi bé một nửa'],
    ['kids', 'Bệ đọc sách và kệ treo', '210 × 53 × 50', '3 ngăn kéo, nệm vải'],
    ['kids', 'Tủ đồ chơi thấp', '103 × 34 × 65', '6 ngăn'],
    ['flex', 'Vách kính lùa khung vàng đồng', '390 × 275', 'Kính cường lực, kèm rèm che'],
    ['flex', 'Giường ban ngày', '201 × 95 × 48', 'Ngồi ban ngày, ngủ được một người'],
    ['flex', 'Bàn làm việc cạnh cửa sổ', '142 × 54 × 75', 'Vân óc chó, ngồi nhìn Tây Nam'],
    ['flex', 'Tủ treo trên giường', '201 × 36 × 75', 'Màu be xám, 3 cánh'],
    ['flex', 'Tủ hồ sơ thấp dưới cửa sổ', '82 × 32 × 70', 'Vân óc chó']
  ];
  const CAM = {
    altar: { e: [4.3, 1.8, .66], t: [5.6, 2.02, .36], f: 64 },
    living: { e: [5.55, 1.05, 1.55], t: [3.95, 3.3, .95], f: 88 }, sofa: { e: [3.3, 3.95, 1.5], t: [5.3, 2.2, .85], f: 74 }, mirror: { e: [4.38, 2.12, 1.4], t: [3.68, .1, 1.19], f: 76 }, entry: { e: [4.55, 3.3, 1.4], t: [4.05, .2, 1.28], f: 78 }, dining: { e: [5.15, 3.3, 1.6], t: [3.95, 5.0, 1.0], f: 88 }, kitchen: { e: [9.5, 4.12, 1.58], t: [7.1, 3.1, 1.15], f: 84 },
    master: { e: [2.92, 3.5, 1.6], t: [.95, 5.55, .8], f: 88 }, kids: { e: [5.95, 1.55, 1.6], t: [9.3, 1.3, .95], f: 86, hide: 'leaf' }, flex: { e: [6.0, 4.9, 1.65], t: [7.7, 6.4, .75], f: 92 }
  };
  const CAPWEB = '#c9a987';
  root.HOUSE = { CAPWEB, GLASS, CEIL, CUT, MAT, W, ROOMS, FURN, CAM, build };
  if (typeof module !== 'undefined') module.exports = root.HOUSE;
})(typeof window !== 'undefined' ? window : globalThis);
