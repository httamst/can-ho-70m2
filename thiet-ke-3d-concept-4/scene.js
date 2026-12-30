// Dữ liệu căn hộ (đơn vị: mét). x = sang phải (đông), y = ra mặt tiền (nam), z = lên cao.
// Dùng chung cho mô hình 3D trên web, bản vẽ mặt bằng và bản render.
(function (root) {
  const CEIL = 2.75, CUT = 1.35, LEN = .3; // LEN: chiều cao len gạch chân tường
  const MAT = {
    wall: { c: '#f5f2ec', r: .9 }, cap: { c: '#4a4842', r: .8 }, ceil: { c: '#fbfaf7', r: .95 },
    tile: { c: '#a3a6a6', r: .38, tex: 'tile' }, tileWet: { c: '#c9c8c2', r: .5, tex: 'tile30' }, wetwall: { c: '#84878a', r: .3, tex: 'stone' },
    deck: { c: '#b39471', r: .7, tex: 'oak' }, oak: { c: '#dcc3a0', r: .5, tex: 'oak' }, oakDark: { c: '#a87c50', r: .5, tex: 'oak' },
    white: { c: '#f6f5f2', r: .45 }, offwhite: { c: '#e9e4da', r: .6 }, graph: { c: '#3a3f42', r: .5 }, black: { c: '#17191a', r: .35 },
    granite: { c: '#111314', r: .12 }, steel: { c: '#b9bdc0', r: .28, k: .9 }, brass: { c: '#c39a55', r: .3, k: .9 }, ceramic: { c: '#ffffff', r: .12 },
    glass: { c: '#dcecee', r: .03, a: .16 }, frost: { c: '#c8d8d6', r: .5, a: .55 }, mirror: { c: '#e6ecee', r: .02, k: 1 }, splash: { c: '#c3cacb', r: .12 },
    screen: { c: '#0b0d0f', r: .12 }, skirt: { c: '#c5c0b5', r: .3, tex: 'stone' }, skirtJ: { c: '#a09b90', r: .8 }, ochreA: { c: '#d8b56a', r: .5 }, butterA: { c: '#e8b93a', r: .55 }, bevel: { c: '#f4f8f8', r: .05, k: 1 }, alu: { c: '#fafafa', r: .35 },
    linen: { c: '#f4f0e8', r: .95, tex: 'fab' }, sheer: { c: '#ffffff', r: .9, a: .55 }, rug: { c: '#ddd5c6', r: 1, tex: 'fab' }, sofa: { c: '#c9c3b7', r: .95, tex: 'fab' },
    petrol: { c: '#34625c', r: .85, tex: 'fab' }, petrolP: { c: '#3f6f68', r: .6 }, coral: { c: '#e5694a', r: .85, tex: 'fab' },
    pink: { c: '#e3aaa2', r: .9, tex: 'fab' }, pinkP: { c: '#ecc6bd', r: .7 }, pinkDeep: { c: '#d08f84', r: .85, tex: 'fab' },
    blue: { c: '#2f6695', r: .85, tex: 'fab' }, blueP: { c: '#a9c8dc', r: .7 }, yellow: { c: '#f0b429', r: .7 }, 
    leaf: { c: '#4c7f43', r: .7 }, leaf2: { c: '#6b9a4f', r: .7 }, pot: { c: '#d9d4ca', r: .8 }, soil: { c: '#4a3a2c', r: 1 },
    led: { c: '#ffe3b8', r: 1, e: 5 }, lamp: { c: '#fff1da', r: 1, e: 3 }, red: { c: '#c4342b', r: .4 },
    ash: { c: '#dcc3a0', r: .5, tex: 'oak' }, milk: { c: '#f3eee4', r: .5 }, milkF: { c: '#f0e9dc', r: .9, tex: 'fab' }, blueWall: { c: '#d3cec3', r: .85 }, blueF: { c: '#a29d92', r: .9, tex: 'fab' }, blueP2: { c: '#c6bda9', r: .55 }, skyP: { c: '#e3dfd4', r: .7 },
    butterF: { c: '#dfbb68', r: .9, tex: 'fab' }, butterP: { c: '#dfbb68', r: .6 }, coralF: { c: '#a6ba99', r: .9, tex: 'fab' }, coralP: { c: '#d6e0cc', r: .7 }, sofaB: { c: '#d9d8d3', r: .95, tex: 'fab' }, fluted: { c: '#e2e4e0', r: .35, a: .45 },
    walnut: { c: '#7b553b', r: .45, tex: 'oak' }, ashwood: { c: '#c9a987', r: .5, tex: 'oak' }, floorW: { c: '#cdb291', r: .45, tex: 'plank' }, trav: { c: '#d8c9b3', r: .5, tex: 'stone' }, greige: { c: '#d6cbbd', r: .55 }, taupeP: { c: '#b9ab9b', r: .55 },
    taupe: { c: '#a89a8b', r: .95, tex: 'fab' }, cream: { c: '#eee6d8', r: .95, tex: 'fab' }, boucle: { c: '#ece3d5', r: 1, tex: 'fab' }, cognac: { c: '#94603f', r: .55, tex: 'fab' }, cognacP: { c: '#94603f', r: .5 }, rugD: { c: '#8d8378', r: 1, tex: 'fab' },
    sage: { c: '#a3b096', r: .7 }, sageF: { c: '#9aa98c', r: .9, tex: 'fab' }, ochre: { c: '#d3a04a', r: .9, tex: 'fab' }, ochreP: { c: '#d3a04a', r: .7 }, olive: { c: '#6d6f4e', r: .85 }, olive2: { c: '#6d6f4e', r: .85, tex: 'fab' }, oliveF: { c: '#77785a', r: .95, tex: 'fab' },
    smoke: { c: '#4a3a30', r: .06, a: .5 }, clear: { c: '#e8efee', r: .03, a: .1 }, art1: { c: '#e8d9c0', r: .8 },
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
    { a: [3.1, 2.7], b: [3.1, 5.7], t: .1, n: 1, o: [{ s: .1, e: .85, z0: 0, z1: 2.1, k: 'door' }] },
    { a: [0, 3.6], b: [3.1, 3.6], t: .08, n: 1, o: [{ s: .12, e: .82, z0: 0, z1: 2.1, k: 'door' }, { s: 2.3, e: 3, z0: 0, z1: 2.1, k: 'door' }] },
    { a: [1.56, 3.6], b: [1.56, 7], t: .08, n: 1 },
    { a: [5.8, 0], b: [5.8, 2.7], t: .1, n: 1, o: [{ s: .95, e: 1.7, z0: 0, z1: 2.1, k: 'door' }] }
  ];
  // Vách kính sọc và cửa lùa của bếp (mới)
  const GLASS = [[5.8, 2.75, 5.8, 5.7]];
  // Phòng: đa giác tính theo tim tường
  const ROOMS = [
    { id: 'girl', n: 'Phòng con gái', p: [[0, 3.6], [1.56, 3.6], [1.56, 7], [0, 7]], at: [.78, 5.2] },
    { id: 'boy', n: 'Phòng con trai', p: [[1.56, 3.6], [3.1, 3.6], [3.1, 7], [1.56, 7]], at: [2.33, 5.8] },
    { id: 'hall', n: 'Hành lang', p: [[0, 2.7], [3.1, 2.7], [3.1, 3.6], [0, 3.6]], at: [1.9, 3.15] },
    { id: 'master', n: 'Phòng vợ chồng', p: [[5.8, 0], [9.8, 0], [9.8, 1.1], [10.7, 1.1], [10.7, 2.7], [5.8, 2.7]], at: [8.4, 1.2] },
    { id: 'living', n: 'Khách và góc làm việc', p: [[3.1, 0], [5.8, 0], [5.8, 5.7], [3.1, 5.7]], at: [4.4, 3.1] },
    { id: 'kitchen', n: 'Bếp và ăn', p: [[5.8, 2.7], [9.8, 2.7], [9.8, 4.6], [8.6, 4.6], [8.6, 7], [5.8, 7]], at: [7.5, 4.2] },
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
      else if (r.id === 'kitchen') { B(5.8, 2.7, -.12, 9.8, 4.6, 0, m); B(5.8, 4.6, -.12, 8.6, 7, 0, m); }
      else if (r.id === 'master') { B(5.8, 0, -.12, 9.8, 2.7, .012, 'floorW'); B(9.8, 1.1, -.12, 10.7, 2.7, .012, 'floorW'); }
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
    B(5.86, 1.62, .015, 6.55, 1.66, dh, 'ash'); B(6.39, 1.59, 1, 6.51, 1.69, 1.02, 'black');
    g = 'shell';
    // Cột bê tông có sẵn
    [[5.68, 2.58, 5.95, 2.82], [5.68, 5.5, 5.92, 5.82], [2.98, 5.5, 3.22, 5.82]].forEach(c => { B(c[0], c[1], 0, c[2], c[3], H, 'wall'); B(c[0] - .0125, c[1] - .0125, 0, c[2] + .0125, c[3] + .0125, LEN, 'skirt'); cut && B(c[0], c[1], H, c[2], c[3], H + .014, 'cap'); });
    // Trần và đèn âm trần
    hi(() => {
      B(-.1, -.1, CEIL, 3.1, 7.1, CEIL + .1, 'ceil'); B(3.1, -.1, CEIL, 5.8, 5.78, CEIL + .1, 'ceil'); B(5.8, -.1, CEIL, 10.8, 4.6, CEIL + .1, 'ceil'); B(5.8, 4.6, CEIL, 8.6, 7.1, CEIL + .1, 'ceil'); B(8.6, 4.6, CEIL, 9.9, 7.1, CEIL + .1, 'ceil'); B(3.1, 5.7, CEIL, 5.8, 7.1, CEIL + .1, 'ceil');
      [[.6, 3.12], [1.6, 3.12], [2.6, 3.12], [.8, 6.4], [2.4, 6.4], [3.8, .7], [5.1, .9], [5.1, 2.2], [3.6, 3.4], [5.3, 3.4], [3.6, 5.3], [6.6, 3.8], [7.8, 3.8], [9, 3.8], [6.6, .7], [6.6, 2], [8.8, 1.6], [10.2, 1.9], [6.2, 4.9], [7.7, 5], [7.7, 6.5], [.85, .6], [.85, 1.8], [2.4, .7], [2.4, 1.9]].forEach(q => { C(q[0], q[1], CEIL - .012, CEIL - .002, .055, 'white'); C(q[0], q[1], CEIL - .016, CEIL - .011, .04, 'lamp'); });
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

    // Nồi chiên không dầu, nồi áp suất, nồi cơm (x, y là tâm, mặt trước quay về phía f)
    const fryer = (x, y, z, f) => { B(x - .145, y - .15, z, x + .145, y + .15, z + .33, 'graph', .05); B(x - .11, y + f * .15 - .006, z + .03, x + .11, y + f * .15 + .006, z + .19, 'black', .005); B(x - .025, y + f * .15, z + .1, x + .025, y + f * .22, z + .135, 'steel', .01); B(x - .08, y + f * .15 - .004, z + .23, x + .08, y + f * .15 + .004, z + .29, 'screen', .003); };
    const cooker = (x, y, z, f) => { C(x, y, z, z + .2, .15, 'steel'); C(x, y, z + .2, z + .225, .158, 'black'); C(x, y, z + .225, z + .27, .15, 'graph', .1); B(x - .05, y - .015, z + .27, x + .05, y + .015, z + .3, 'black', .01); C(x + .06, y, z + .26, z + .3, .012, 'steel'); B(x - .06, y + f * .148 - .006, z + .04, x + .06, y + f * .148 + .012, z + .15, 'black', .006); };
    const rice = (x, y, z) => { C(x, y, z, z + .2, .12, 'white'); C(x, y, z + .2, z + .235, .12, 'white', .09); };
    const sofaL = (y0, y1, m, a, b) => { const w = (y1 - y0 - .36) / 2; B(4.92, y0 + .04, .06, 5.7, y1 - .04, .3, m, .1); B(5.42, y0, .14, 5.73, y1, .78, m, .14); [y0, y1 - .18].forEach(y => B(4.86, y, .06, 5.72, y + .18, .58, m, .085)); [0, 1].forEach(i => B(4.86, y0 + .17 + i * w, .26, 5.5, y0 + .19 + (i + 1) * w, .47, m, .09)); B(5.24, y0 + .22, .46, 5.45, y0 + .58, .82, a, .08); B(5.24, y1 - .58, .46, 5.45, y1 - .22, .8, b, .08); };
    // Ghế quay mặt theo trục x: f = 1 nhìn Đông Bắc, f = -1 nhìn Tây Nam
    const chairX = (x, y, f, m) => { C(x, y, .05, .42, .025, 'graph'); C(x, y, .02, .06, .2, 'graph'); B(x - .22, y - .22, .42, x + .22, y + .22, .5, m, .03); B(x - f * .22 - .025, y - .2, .55, x - f * .22 + .025, y + .2, .92, m, .025); B(x - f * .22 - .02, y - .025, .4, x - f * .22 + .02, y + .025, .6, 'graph'); };
    // Bàn thờ Thần Tài, Ông Địa: đặt sát sàn, lưng tựa vách Đông Bắc, mặt quay Tây Nam
    const B_ = B, C_ = C, S_ = S, altar = (y0, w, m, R) => {
      const T = (x, y) => R ? [R[0] - (y - y0 - w / 2), R[1] - (5.735 - x)] : [x, y];
      const B = (a, b, c, d, e, f, m, r) => { const p = T(a, b), q = T(d, e); return B_(Math.min(p[0], q[0]), Math.min(p[1], q[1]), c, Math.max(p[0], q[0]), Math.max(p[1], q[1]), f, m, r); };
      const C = (x, y, ...k) => C_(...T(x, y), ...k), S = (x, y, z, rx, ry, rz, m) => S_(...T(x, y), z, R ? ry : rx, R ? rx : ry, rz, m);
      const x0 = 5.32, x1 = 5.735, y1 = y0 + w, ym = (y0 + y1) / 2;
      B(x0 - .02, y0 - .015, 0, x1, y1 + .015, .08, m, .006); B(x0, y0, .08, x1, y1, .1, m); [y0, y1 - .018].forEach(y => B(x0, y, .1, x1, y + .018, .66, m)); B(x1 - .015, y0 + .018, .1, x1, y1 - .018, .66, 'ochreA'); B(x0 - .02, y0 - .015, .66, x1, y1 + .015, .69, m, .006);
      B(x0, y0 + .018, .61, x0 + .014, y1 - .018, .66, 'brass'); [y0, y1 - .018].forEach(y => B(x0 - .004, y, .1, x0, y + .018, .61, 'brass')); B(x0 + .03, y0 + .03, .652, x0 + .05, y1 - .03, .66, 'led'); [y0 + .045, y1 - .045].forEach(y => S(x0 + .07, y, .625, .024, .024, .012, 'lamp'));
      B(5.58, y0 + .018, .1, x1 - .015, y1 - .018, .19, m); B(x1 - .025, ym - .055, .3, x1 - .015, ym + .055, .58, 'white'); B(x1 - .03, ym - .04, .33, x1 - .025, ym + .04, .55, 'brass');
      [[ym - w * .27, 1], [ym + w * .27, 0]].forEach(([y, t]) => { C(5.65, y, .19, .31, .055, t ? 'butterA' : 'white', .035); S(5.63, y, .235, .05, .05, .04, t ? 'butterA' : 'white'); S(5.65, y, .345, .03, .03, .036, 'ceramic'); C(5.65, y, .365, .39, t ? .042 : .034, t ? 'brass' : 'graph', t ? .02 : .028); });
      [-.035, 0, .035].forEach(d => C(5.62, ym + d, .19, .235, .015, 'ceramic', .017)); C(5.5, ym, .1, .165, .035, 'ceramic', .048); [-.012, 0, .012].forEach(d => C(5.5 + d, ym + d * .6, .165, .3, .0022, 'brass'));
      [[0, 0], [-.032, 0], [.032, 0], [0, -.032], [0, .032]].forEach(q => C(5.42 + q[0], ym + q[1], .1, .12, .011, 'ceramic', .013));
      C(5.46, y0 + .09, .1, .115, .05, 'ceramic', .062); [[0, 0], [.03, .02], [-.01, -.032]].forEach(q => S(5.46 + q[0], y0 + .09 + q[1], .135, .025, .025, .025, 'butterA')); S(5.46, y0 + .09, .165, .024, .024, .024, 'butterA');
      C(5.46, y1 - .09, .1, .2, .02, 'ceramic', .026); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .012 + i % 3 * .014; C(5.46 + Math.cos(a) * r, y1 - .09 + Math.sin(a) * r, .2, .27 + i % 4 * .018, .0025, 'leaf'); S(5.46 + Math.cos(a) * r * 1.4, y1 - .09 + Math.sin(a) * r * 1.4, .275 + i % 4 * .018, .016, .016, .014, 'butterA'); }
      C(5.36, ym, .1, .122, .03, 'ceramic', .042); S(5.37, y0 + .08, .12, .026, .022, .018, 'brass');
    };

    // ---- Hai phòng nhỏ của hai bé: u tính từ tường ngoài vào vách giữa, X đổi ra toạ độ thật
    const kid = (gid, xw, s, F, Pm, f2) => { g = gid; const X = u => xw + s * u, BX = (u0, y0, z0, u1, y1, z1, m, r) => B(X(u0), y0, z0, X(u1), y1, z1, m, r), T = 2.55, W0 = 1.44;
      BX(.8, 3.645, 0, W0, 4.17, .08, 'graph'); BX(.8, 3.645, .08, W0, 4.17, T, 'milk'); BX(.782, 3.65, .085, .8, 4.165, T - .003, 'milk', .003); BX(.768, 4.08, .95, .782, 4.1, 1.3, 'brass');
      BX(.545, 4.19, .05, W0, 6.1, .32, 'ash', .008); [4.2, 5.15].forEach(y => { BX(.527, y, .08, .547, y + .94, .3, 'white', .004); BX(.515, y + .4, .18, .53, y + .54, .2, Pm); }); BX(.56, 4.21, .32, W0 - .01, 6.08, .48, 'linen', .045); BX(.55, 4.8, .36, W0 - .005, 6.09, .53, F, .04); BX(.66, 4.26, .47, 1.33, 4.66, .61, 'white', .06); BX(.8, 4.6, .48, 1.2, 4.8, .64, f2, .06);
      hi(() => { BX(W0 - .008, 4.18, .5, W0, 6.1, 1.15, Pm); BX(W0 - .022, 4.18, 1.15, W0, 6.1, 1.175, 'ash'); BX(W0 - .2, 4.4, 1.5, W0, 5.8, 1.528, 'ash'); [4.5, 5.2].forEach(y => books(s > 0 ? X(W0 - .18) : X(W0 - .02), y, 1.528, 9, true)); C(X(.75), 5.3, 2.35, CEIL, .004, 'white'); S(X(.75), 5.3, 2.26, .14, .14, .12, 'lamp'); });
      BX(.005, 6.13, .7, .49, 6.92, .735, 'ash', .005); BX(.01, 6.14, 0, .47, 6.165, .7, 'ash'); BX(.01, 6.66, 0, .47, 6.91, .7, 'white', .004); [.05, .37].forEach(z => BX(.47, 6.665, z, .488, 6.905, z + .3, Pm, .003)); chairX(X(.76), 6.42, -s, F); BX(.12, 6.26, .735, .32, 6.56, .75, 'graph'); C(X(.07), 6.75, .735, 1.08, .008, 'white'); C(X(.12), 6.71, 1.04, 1.13, .055, Pm, .03);
      hi(() => { [1.35, 1.7].forEach(z => BX(.005, 5.7, z, .2, 6.85, z + .025, 'ash')); books(s > 0 ? X(.02) : X(.18), 5.75, 1.375, 13, true); books(s > 0 ? X(.02) : X(.18), 6.1, 1.725, 9, true); }); };
    kid('girl', .08, 1, 'coralF', 'coralP', 'butterF'); kid('boy', 3.045, -1, 'blueF', 'skyP', 'butterF'); C(.42, 5.0, .013, .024, .3, 'cream'); C(2.72, 5.0, .013, .024, .3, 'cream');
    hi(() => { drape(.72, .84, 6.87, .95, CEIL - .1, 'cream'); drape(1.4, 1.5, 6.87, .95, CEIL - .1, 'cream'); drape(1.64, 1.74, 6.87, .95, CEIL - .1, 'cream'); drape(2.36, 2.48, 6.87, .95, CEIL - .1, 'cream'); });
    // Hành lang chung: hai cửa lùa treo phía ngoài
    g = 'leaf'; [[.84, 1.53], [1.59, 2.28]].forEach(q => B(q[0], 3.51, .015, q[1], 3.545, Math.min(2.12, H), 'ash')); [.9, 2.2].forEach(x => B(x, 3.5, .95, x + .02, 3.512, 1.2, 'steel')); g = 'hall';
    // ---- Phòng vợ chồng: lối thay đồ giữa hai dãy tủ, giường quay đầu Tây Bắc, bàn trang điểm trong hốc cửa sổ
    g = 'master';
    ward(5.87, .085, 7.5, .66, 4, 1, 'milk', 2.55); ward(5.96, 2.07, 7.6, 2.645, 4, -1, 'milk', 2.55);
    B(7.9, .08, .1, 9.62, .2, 1.12, 'blueF', .045); B(7.95, .2, .05, 9.55, 2.13, .3, 'ash', .012); B(7.98, .2, .3, 9.52, 2.1, .5, 'linen', .05); B(7.93, .8, .33, 9.57, 2.14, .56, 'white', .05); B(7.91, 1.42, .4, 9.59, 1.95, .58, 'blueF', .04);
    [[8.02, 8.7], [8.8, 9.48]].forEach(q => { B(q[0], .22, .5, q[1], .6, .72, 'white', .07); B(q[0] + .04, .42, .52, q[1] - .04, .76, .7, 'cream', .07); }); B(8.5, .64, .54, 9.0, .82, .75, 'butterF', .07);
    B(7.53, .1, .24, 7.88, .48, .48, 'ash', .015); B(7.545, .48, .27, 7.865, .492, .45, 'white', .003); C(7.7, .3, .48, .5, .06, 'white'); C(7.7, .3, .5, .66, .012, 'white'); C(7.7, .3, .64, .81, .11, 'lamp', .075);
    hi(() => { B(7.52, .076, .08, 9.72, .083, 1.35, 'blueWall'); B(7.52, .076, 1.35, 9.72, .1, 1.375, 'ash'); C(8.6, 1.5, 2.35, CEIL, .004, 'ash'); C(8.6, 1.5, 2.2, 2.35, .25, 'cream', .2); C(8.6, 1.5, 2.195, 2.2, .22, 'lamp'); B(8.2, 2.42, 2.3, 9.1, 2.645, 2.58, 'white', .04); });
    B(7.7, .9, .013, 9.75, 2.5, .026, 'cream');
    B(10.16, 1.2, .72, 10.62, 2.61, .755, 'ash', .006); [1.21, 2.13].forEach(y => { B(10.18, y, .06, 10.61, y + .47, .72, 'milk'); [.07, .29, .51].forEach(z => B(10.162, y + .003, z, 10.18, y + .467, z + .205, 'white', .003)); }); B(10.18, 1.68, .6, 10.61, 2.13, .72, 'milk');
    B(10.575, 1.5, .755, 10.6, 2.3, 1.25, 'ash', .004); B(10.569, 1.525, .785, 10.576, 2.275, 1.225, 'mirror'); [[1.525, 1.54], [2.26, 2.275]].forEach(q => B(10.564, q[0], .785, 10.57, q[1], 1.225, 'led')); B(10.25, 2.35, .755, 10.45, 2.55, .765, 'white', .004); [[.0, .1, 'butterP'], [.06, .14, 'coralP'], [.12, .08, 'white']].forEach(q => C(10.29 + q[0], 2.45, .765, .765 + q[1], .024, q[2])); plant(10.42, 1.34, .755, .5); C(9.93, 1.9, 0, .42, .19, 'blueF'); C(9.93, 1.9, .42, .46, .195, 'blueF', .18);
    hi(() => { drape(9.86, 9.95, 2.57, .8, CEIL - .06, 'cream'); drape(10.52, 10.61, 2.57, .8, CEIL - .06, 'cream'); });

    // ---- Vách bếp: chân tường thấp, kính sọc phía trên, cửa lùa
    g = 'gpart';
    const gh = H - .001;
    const gseg = [[2.82, 3.6], [4.58, 5.52]];
    gseg.forEach(([a, b]) => { B(5.755, a, 0, 5.845, b, .85, 'wall'); B(5.7425, a, 0, 5.8575, b, LEN, 'skirt'); if (H > .85) { B(5.745, a, .85, 5.855, b, .88, 'ash'); B(5.795, a + .02, .88, 5.805, b - .02, gh, 'fluted'); [a, (a + b) / 2 - .017, b - .035].forEach(y => B(5.775, y, .88, 5.825, y + .035, gh, 'ash')); } if (cut) B(5.775, a, H, 5.825, b, H + .014, 'ash'); });
    hi(() => { B(5.77, 2.8, 2.2, 5.83, 5.52, 2.25, 'ash'); B(5.795, 3.6, 2.25, 5.805, 4.58, CEIL, 'fluted'); B(5.77, 2.8, CEIL - .03, 5.83, 5.52, CEIL, 'ash'); });
    const dz = Math.min(2.2, H); B(5.86, 2.84, .015, 5.895, 2.88, dz, 'ash'); B(5.86, 3.7, .015, 5.895, 3.74, dz, 'ash'); B(5.86, 2.84, .015, 5.895, 3.74, .1, 'ash'); hi(() => B(5.86, 2.84, 2.14, 5.895, 3.74, 2.2, 'ash')); B(5.872, 2.88, .1, 5.882, 3.7, dz - (cut ? 0 : .06), 'fluted'); B(5.895, 3.7, .9, 5.91, 3.72, 1.25, 'steel');

    // ---- Khách
    g = 'living';
    // Tivi và sofa ở giữa nhà, cách cửa ban công hơn 2 m
    B(3.155, 0.97, 0, 3.172, 2.72, Math.min(CEIL, H), 'blueWall'); B(3.172, 1.0, .22, 3.48, 2.7, .5, 'milk', .02); B(3.17, 1.0, .5, 3.49, 2.7, .525, 'ash', .004); B(3.175, 1.55, .92, 3.21, 2.67, 1.55, 'screen', .006); C(3.32, 1.17, .525, .72, .05, 'butterP', .035);
    sofaL(1.85, 3.5, 'sofaB', 'butterF', 'blueF'); B(3.75, 1.6500000000000001, .001, 5.35, 3.7, .014, 'cream');
    { const x = 4.35, y = 2.675; C(x, y, .37, .4, .3, 'ash'); [[-.17, -.16], [.17, -.16], [0, .2]].forEach(q => C(x + q[0], y + q[1], .015, .37, .025, 'ash')); B(x - .12, y - .1, .4, x + .1, y + .06, .425, 'book2'); C(x + .08, y + .13, .4, .5, .035, 'white'); hi(() => { C(x, y, 2.4, CEIL, .004, 'ash'); C(x, y, 2.24, 2.4, .3, 'cream', .22); C(x, y, 2.235, 2.24, .27, 'lamp'); }); }
    plant(5.36, 5.28, 0, 1.0); hi(() => { const y = 5.56; B(3.2, y - .05, CEIL - .1, 5.7, y + .05, CEIL - .02, 'white'); drape(3.2, 3.32, y, .03, CEIL - .1, 'cream'); drape(5.5, 5.68, y, .03, CEIL - .1, 'cream'); });
    // Góc làm việc với laptop, gần cửa sổ
    B(3.155, 4.4, .72, 3.66, 5.25, .755, 'ash', .006); B(3.17, 4.42, 0, 3.62, 4.74, .72, 'milk', .004); [.06, .38].forEach(z => B(3.615, 4.430000000000001, z, 3.635, 4.73, z + .3, 'white', .004)); B(3.17, 5.22, 0, 3.62, 5.245, .72, 'ash');
    chairX(3.86, 4.9, -1, 'blueF'); B(3.33, 4.73, .755, 3.55, 5.05, .768, 'graph'); B(3.3, 4.73, .768, 3.32, 5.05, .97, 'screen'); C(3.28, 4.5, .755, .86, .04, 'butterP');
    hi(() => { B(3.155, 4.4, 1.42, 3.4, 5.25, 1.448, 'ash'); B(3.3, 4.430000000000001, 1.412, 3.32, 5.22, 1.42, 'led'); books(3.18, 4.45, 1.448, 11, true, .16); });
    altar(1.05, 0.48, 'ashwood', [4.47, 5.61]);
    // Kệ sách tựa tường trái: dưới có cánh, trên để hở
    const bookcase = (x0, y0, x1, y1, top, m, dm, back, bays) => {
      B(x0, y0, 0, x1 - .02, y1, .07, 'graph'); B(x0, y0, .07, x0 + .012, y1, top, back); [y0, y1 - .022].forEach(y => B(x0, y, .07, x1, y + .022, top, m)); const w = (y1 - y0) / bays;
      for (let i = 1; i < bays; i++) B(x0 + .012, y0 + i * w - .011, .72, x1 - .004, y0 + i * w + .011, top, m);
      B(x0 + .012, y0 + .022, .07, x1 - .02, y1 - .022, .70, dm); const nd = bays * (w > .5 ? 2 : 1), dw = (y1 - y0 - .044) / nd; for (let i = 0; i < nd; i++) { B(x1 - .02, y0 + .022 + i * dw + .002, .075, x1 - .002, y0 + .022 + (i + 1) * dw - .002, .695, dm, .003); const hy = i % 2 ? y0 + .022 + i * dw + .04 : y0 + .022 + (i + 1) * dw - .05; B(x1 - .002, hy, .5, x1 + .012, hy + .012, .64, m); }
      const n = Math.floor((top - .72) / .345), st = (top - .022 - .70) / n; for (let k = 0; k <= n; k++) B(x0 + .012, y0 + .022, .70 + k * st, x1 - .004, y1 - .022, .722 + k * st, m);
      for (let i = 0; i < bays; i++) for (let k = 0; k < n; k++) { const z = .722 + k * st, y = y0 + i * w + .03, q = (i * 2 + k) % 4, full = Math.floor((w - .07) / .033);
        if (q === 0) books(x0 + .04, y, z, full, true, .17); else if (q === 1) { books(x0 + .04, y, z, Math.floor(full * .55), true, .17); C(x0 + .13, y0 + (i + 1) * w - .13, z, z + .17, .05, 'pot', .035); } else if (q === 2) { B(x0 + .03, y, z, x0 + .21, y + w * .42, z + .19, dm, .012); books(x0 + .04, y + w * .47, z, Math.floor(full * .42), true, .17); } else { plant(x0 + .13, y + .1, z, .36); books(x0 + .04, y + .24, z, Math.floor(full * .5), true, .17); } }
    };
    bookcase(3.155, 3.68, 3.435, 4.33, 2.55, 'ash', 'milk', 'skyP', 1);
    // Lối vào
    // Tủ đa năng kín tường: hộc dép, khoang giày, hốc mở chừa tủ điện, hai tầng tủ trên
    { const m = 'milk', t = 'ash', h = 'ash', X0 = 3.93, X1 = 4.66, xm = (X0 + X1) / 2, Y = .43, T = 2.72;
      [X0, X1 - .02].forEach(x => B(x, .08, 0, x + .02, Y, T, m)); B(X0 + .02, .08, .015, X1 - .02, Y - .01, .035, t);
      B(X0 + .02, .08, .22, X1 - .02, Y, 1.29, m); B(X0 + .02, .08, 1.29, X1 - .02, Y + .012, 1.315, t); B(X0 + .02, .08, 1.68, X1 - .02, Y, T, m); [X0 + .02, X1 - .026].forEach(x => B(x, .08, 1.315, x + .006, Y - .002, 1.68, t));
      const door = (a, b, z0, z1, hx, hz) => { B(a + .002, Y, z0 + .002, b - .002, Y + .018, z1 - .002, m, .003); B(hx - .006, Y + .018, hz, hx + .006, Y + .03, hz + .16, h); };
      [[X0, xm, xm - .035], [xm, X1, xm + .035]].forEach(q => { door(q[0], q[1], .22, 1.29, q[2], 1.05); door(q[0], q[1], 1.68, 2.21, q[2], 1.73); door(q[0], q[1], 2.21, T, q[2], 2.26); });
      // Gương đứng 55 x 180, khung nổi 3 cm, viền vát, treo giữa khoảng tường cạnh cửa WC 2
      const g0 = 3.265, g1 = 3.815, b0 = .32, b1 = Math.min(2.12, H), f = .018; [[g0, b0, g0 + f, b1], [g1 - f, b0, g1, b1], [g0 + f, b0, g1 - f, b0 + f], [g0 + f, b1 - f, g1 - f, b1]].forEach(q => B(q[0], .076, q[1], q[2], .108, q[3], 'ash', .003));
      B(g0 + f, .078, b0 + f, g1 - f, .097, b1 - f, 'bevel'); B(g0 + f + .012, .097, b0 + f + .012, g1 - f - .012, .099, b1 - f - .012, 'mirror').rf = 1;
      hi(() => { B(X0 + .04, .3, 1.672, X1 - .04, .32, 1.68, 'led'); B(4.5, .076, 1.42, 4.57, .088, 1.54, 'white'); B(3.148, .18, 2.2, 3.154, .82, 2.34, 'graph'); [2.235, 2.27, 2.305].forEach(z => B(3.153, .19, z, 3.157, .81, z + .012, 'alu')); });
      [[4.0, 'blueF'], [4.22, 'coralF'], [4.44, 'graph']].forEach(q => [0, .085].forEach(d => { B(q[0] + d, .16, .036, q[0] + d + .072, .4, .052, q[1], .006); B(q[0] + d, .16, .052, q[0] + d + .072, .27, .085, q[1], .014); }));
      C(4.54, .3, 1.315, 1.35, .06, 'butterP', .08); B(4.0, .2, 1.315, 4.2, .36, 1.335, 'butterP', .004); } hi(() => { B(4.12, .076, 1.38, 4.45, .09, 1.6, 'splash'); B(4.88, .076, 2.22, 5.15, .13, 2.36, 'white'); });

    // ---- Bếp riêng và bàn ăn
    g = 'kitchen';
    B(6.1, 2.76, 0, 6.12, 3.4, 2.55, 'milk'); B(6.14, 2.78, .03, 6.84, 3.42, 1.8, 'white', .012); B(6.14, 3.42, .7, 6.84, 3.424, .705, 'graph'); B(6.17, 3.42, .8, 6.19, 3.45, 1.5, 'steel'); hi(() => { B(6.12, 2.76, 1.86, 6.86, 3.36, 2.55, 'milk'); [6.125, 6.495].forEach(x => B(x, 3.36, 1.865, x + .36, 3.378, 2.545, 'milk', .003)); });
    B(6.9, 2.8, 0, 9.72, 3.28, .1, 'graph'); B(6.88, 2.76, .1, 9.72, 3.32, .82, 'milk'); B(6.88, 2.755, .82, 9.72, 3.37, .86, 'granite', .003);
    [[6.89, .46], [7.36, .46], [9.04, .67]].forEach(q => { B(q[0], 3.32, .11, q[0] + q[1], 3.34, .8, 'blueP2', .003); B(q[0] + .05, 3.34, .72, q[0] + q[1] - .05, 3.355, .735, 'ash'); }); [.11, .345, .58].forEach(z => { B(7.83, 3.32, z, 8.42, 3.34, z + .225, 'blueP2', .003); B(7.9, 3.34, z + .16, 8.35, 3.355, z + .175, 'ash'); }); B(8.43, 3.32, .2, 9.03, 3.342, .8, 'black', .004); B(8.48, 3.342, .72, 8.98, 3.37, .735, 'steel');
    B(7.05, 2.86, .861, 7.85, 3.28, .868, 'steel', .002); [[7.09, 7.43], [7.47, 7.81]].forEach(q => B(q[0], 2.92, .864, q[1], 3.25, .872, 'graph')); C(7.45, 2.83, .86, 1.16, .014, 'steel'); B(7.44, 2.83, 1.15, 7.46, 3.02, 1.17, 'steel'); C(7.45, 3.02, 1.08, 1.17, .013, 'steel');
    fryer(8.75, 3.03, .86, 1); cooker(9.14, 3.03, .86, 1); rice(9.5, 3.02, .86); B(8.094, 4.72, 1.02, 8.112, 5.27, 1.38, 'black', .004); B(8.09, 4.75, 1.06, 8.095, 5.08, 1.34, 'graph'); B(6.88, 2.752, .86, 9.72, 2.76, 1.5, 'splash'); B(8.0, 2.8, .86, 8.03, 3.02, 1.16, 'ash', .01); C(8.2, 2.88, .86, 1.0, .05, 'white'); 
    hi(() => { B(6.88, 2.76, 1.5, 8.43, 3.1, 2.55, 'milk'); B(8.43, 2.76, 1.95, 9.72, 3.1, 2.55, 'milk'); B(6.9, 3.02, 1.492, 8.42, 3.04, 1.5, 'led'); B(8.45, 2.8, 1.942, 9.7, 2.82, 1.95, 'led'); [6.885, 7.4, 7.915].forEach((x, i) => B(x, 3.1, 1.505, x + .51, 3.118, 2.545, i === 0 ? 'ash' : 'milk', .003)); [8.435, 9.08].forEach(x => B(x, 3.1, 1.955, x + .635, 3.118, 2.545, 'milk', .003)); });
    // Dãy tủ kho và quầy pha chế
    const TK = Math.min(2.55, 2.55); B(8.12, 4.68, 0, 8.52, 5.3, TK, 'milk'); B(8.12, 6.3, 0, 8.52, 6.92, TK, 'milk'); [4.685, 4.995, 6.305, 6.615].forEach(y => { B(8.102, y, .06, 8.12, y + .3, 2.53, 'milk', .003); }); [4.95, 5.01, 6.57, 6.63].forEach(y => B(8.09, y, .95, 8.104, y + .018, 1.35, 'ash'));
    // Bếp từ quay lưng ra Tây Nam, sát vách lô gia để ống khói thoát thẳng ra ngoài
    B(7.98, 5.302, 0, 8.52, 6.298, .86, 'blueP2'); [5.31, 5.81].forEach(y => { B(7.962, y, .08, 7.98, y + .48, .82, 'blueP2', .003); B(7.948, y + .05, .74, 7.962, y + .43, .755, 'ash'); }); B(7.95, 5.302, .86, 8.52, 6.298, .89, 'trav', .003); B(8.505, 5.302, .89, 8.52, 6.298, 1.6, 'splash');
    B(8.03, 5.5, .891, 8.46, 6.1, .9, 'black', .002); [5.66, 5.94].forEach(y => C(8.25, y, .9, .902, .09, 'graph')); C(8.25, 5.94, .902, 1.02, .1, 'steel'); C(8.25, 5.94, 1.02, 1.03, .102, 'butterP'); C(8.42, 5.38, .89, 1.0, .03, 'butterP');
    hi(() => { B(8.2, 5.302, 1.72, 8.52, 6.298, 2.55, 'milk'); [5.305, 5.805].forEach(y => B(8.182, y, 1.725, 8.2, y + .49, 2.545, 'ash', .003)); B(8.06, 5.5, 1.6, 8.52, 6.1, 1.72, 'steel', .004); B(8.12, 5.55, 1.592, 8.14, 6.05, 1.6, 'led'); });
    // Băng ghế và bàn ăn 6 chỗ
    B(5.86, 4.72, 0, 6.28, 6.9, .42, 'ash', .006); [4.74, 5.46, 6.18].forEach(y => B(6.275, y, .05, 6.293, y + .7, .38, 'milk', .004)); B(5.87, 4.73, .42, 6.3, 6.89, .49, 'blueF', .03); B(5.86, 5.84, .56, 5.95, 6.89, .92, 'blueF', .04); B(5.9, 6.5, .49, 6.08, 6.85, .8, 'butterF', .07);
    B(6.22, 4.98, .71, 6.94, 6.5, .75, 'ash', .015); [[6.36, 5.08], [6.86, 5.08], [6.36, 6.4], [6.86, 6.4]].forEach(q => C(q[0], q[1], 0, .71, .025, 'ash')); [5.24, 6.3].forEach(y => chairD(7.02, y, Math.PI, 'milkF')); 
    C(6.58, 5.75, .75, .79, .13, 'white', .17); [[6.54, 5.72], [6.63, 5.77], [6.57, 5.82]].forEach(q => S(q[0], q[1], .82, .04, .04, .04, 'butterP')); [5.3, 6.2].forEach(y => [6.38, 6.79].forEach(x => C(x, y, .75, .762, .105, 'white')));
    hi(() => { B(6.555, 5.0, 1.62, 6.605, 6.5, 1.68, 'ash', .01); B(6.562, 5.05, 1.612, 6.598, 6.45, 1.62, 'lamp'); [5.3, 6.2].forEach(y => C(6.58, y, 1.68, CEIL, .003, 'graph')); });
    curtain(6.38, 7.9, 6.87, 'cream', .95);
    // ---- WC
    g = 'wet';
    const wt = Math.min(2.4, H);
    [[.075, .075, .085, 2.65], [1.64, .075, 1.65, 2.65], [.075, .075, 1.65, .085], [1.75, .075, 1.76, 2.65], [1.75, .075, 3.05, .085], [1.75, 2.64, 3.05, 2.65], [3.04, .9, 3.05, 2.65], [.075, 2.64, .88, 2.65]].forEach(q => B(q[0], q[1], 0, q[2], q[3], wt - .002, 'wetwall'));
    const wc = (x, y) => { B(x, y - .19, .4, x + .18, y + .19, .78, 'ceramic', .03); B(x + .12, y - .13, 0, x + .55, y + .13, .36, 'ceramic', .05); add({ k: 's', p: [x + .42, y, .39, .26, .19, .045], m: 'ceramic' }); };
    const ba = (x, y) => { B(x, y - .32, .5, x + .42, y + .32, .78, 'ash', .006); B(x, y - .33, .78, x + .45, y + .33, .84, 'ceramic', .02); C(x + .08, y, .84, 1, .015, 'steel'); hi(() => { B(x, y - .3, 1.15, x + .03, y + .3, 1.95, 'mirror'); B(x, y - .3, 1.13, x + .02, y + .3, 1.14, 'led'); }); };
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
    ['living', 'Sofa 2 chỗ', '165 × 87 × 78', 'Vải xám sáng, tháo giặt được'],
    ['living', 'Kệ TV treo', '172 × 31 × 30', 'Trắng sữa, mặt tần bì, TV 50 inch'],
    ['living', 'Bàn trà tròn', 'Ø60 × 40', 'Tần bì'],
    ['living', 'Bàn làm việc cạnh cửa sổ', '85 × 50 × 76', 'Mặt tần bì, một hộc kéo, dùng laptop, ngồi nhìn Tây Nam'],
    ['living', 'Kệ sách trên bàn', '85 × 25', 'Tần bì, đèn gầm'],
    ['living', 'Kệ sách kịch trần', '65 × 28 × 255', 'Tần bì, 5 tầng hở, dưới có 2 cánh'],
    ['living', 'Tủ đa năng cạnh cửa', '73 × 36 × 272', 'Trắng sữa, hốc tần bì, khoảng 18 đôi giày, hốc để chìa khoá, hai tầng tủ trên'],
    ['living', 'Bàn thờ Thần Tài, Ông Địa', '48 × 41 × 61', 'Gỗ, đế 8 cm, đèn LED, đặt sát sàn, mặt quay Tây Bắc, lưng tựa tường dưới cửa sổ'],
    ['living', 'Gương đứng cạnh cửa WC 2', '55 × 3 × 180', 'Khung mảnh nổi 3 cm, kính mài vát cạnh'],
    ['kitchen', 'Tủ bếp dưới, giữ mặt đá đen', '284 × 56 × 82', 'MDF chống ẩm, cánh màu cát'],
    ['kitchen', 'Tủ bếp trên', '284 × 34 × 105', 'Trắng sữa, đoạn trên quầy thiết bị nâng cao lên 195 cm'],
    ['kitchen', 'Tủ lạnh', '70 × 64 × 180', 'Trắng, có khung bao'],
    ['kitchen', 'Quầy bếp từ sát vách lô gia', '100 × 57 × 89', 'Người nấu quay lưng về Tây Nam, hút mùi thoát ra lô gia'],
    ['kitchen', 'Hai tủ kho hai bên bếp', '62 × 40 × 255', 'Trắng sữa, đồ khô, chổi, máy hút bụi, một tủ có hốc lò vi sóng'],
    ['kitchen', 'Bàn ăn 5 chỗ', '152 × 72 × 75', 'Tần bì'],
    ['kitchen', 'Băng ghế có ngăn kéo', '218 × 42 × 49', 'Tần bì, nệm xám ấm'],
    ['kitchen', 'Ghế ăn (2)', '44 × 44 × 82', 'Tần bì, nệm kem'],
    ['kitchen', 'Quầy nồi chiên, nồi áp suất, nồi cơm', '129 × 61 × 86', 'Trên mặt đá có sẵn, ổ cắm riêng'],
    ['master', 'Giường đôi', '160 × 200', 'Tần bì, đầu giường nỉ xám ấm, đầu quay Tây Bắc'],
    ['master', 'Tủ áo dãy trên', '163 × 58 × 255', 'Trắng sữa, 4 cánh'],
    ['master', 'Tủ áo dãy dưới', '164 × 58 × 255', 'Trắng sữa, 4 cánh, tựa vách bếp'],
    ['master', 'Bàn trang điểm trong hốc cửa sổ', '141 × 46 × 76', 'Tần bì, 6 ngăn kéo, ngồi nhìn Đông Bắc'],
    ['master', 'Gương trong nắp bàn trang điểm', '75 × 44', 'Có đèn viền, gập xuống khi ngủ để không soi giường'],
    ['master', 'Tab đầu giường', '35 × 38 × 24', 'Tần bì'],
    ['girl', 'Giường đơn có ngăn kéo', '90 × 190 × 48', 'Tần bì, nệm xanh lá nhạt, đầu quay Tây Bắc'],
    ['girl', 'Bàn học cạnh cửa sổ', '79 × 49 × 74', 'Mặt tần bì, ngồi nhìn Tây Nam'],
    ['girl', 'Tủ áo kịch trần', '64 × 52 × 255', 'Trắng sữa, mở về phía lối đi'],
    ['girl', 'Kệ treo trên giường và trên bàn', '140 × 20 và 115 × 20', 'Tần bì'],
    ['boy', 'Giường đơn có ngăn kéo', '90 × 190 × 48', 'Tần bì, nệm xám ấm, đầu quay Tây Bắc'],
    ['boy', 'Bàn học cạnh cửa sổ', '79 × 49 × 74', 'Mặt tần bì, ngồi nhìn Đông Bắc'],
    ['boy', 'Tủ áo kịch trần', '64 × 52 × 255', 'Trắng sữa, mở về phía lối đi'],
    ['boy', 'Kệ treo trên giường và trên bàn', '140 × 20 và 115 × 20', 'Tần bì']
  ];
  const CAM = {
    hall: { e: [4.0, 3.3, 1.5], t: [.6, 3.1, 1.1], f: 58 },
    boy: { e: [2.78, 3.8, 1.6], t: [2.28, 6.3, .75], f: 92, hide: 'leaf' },
    girl: { e: [.35, 3.8, 1.6], t: [.85, 6.3, .75], f: 92, hide: 'leaf' },
    nook: { e: [8.0, 4.42, 1.5], t: [9.0, 2.9, 1.15], f: 74 },
    tv: { e: [4.35, 4.35, 1.6], t: [4.5, 1.7, .85], f: 88 },
    altar: { e: [4.6, 4.42, .8], t: [4.48, 5.6, .32], f: 78 },
    living: { e: [4.95, .3, 1.58], t: [4.3, 4.3, .75], f: 80 }, mirror: { e: [4.38, 2.12, 1.4], t: [3.68, .1, 1.19], f: 76 }, entry: { e: [4.65, 3.1, 1.42], t: [4.0, .2, 1.26], f: 80 }, study: { e: [4.45, 2.6, 1.6], t: [4.5, 5.3, .8], f: 88 }, kitchen: { e: [6.05, 6.75, 1.48], t: [7.95, 3.4, 1.0], f: 88 }, dining: { e: [7.85, 3.62, 1.55], t: [6.5, 5.75, .85], f: 82 },
    master: { e: [6.05, 1.36, 1.6], t: [9.2, 1.3, .8], f: 86, hide: 'leaf' },  vanity: { e: [8.0, 2.35, 1.55], t: [10.5, 1.75, .85], f: 74 }, 
  };
  const CAPWEB = '#ecd9bd';
  root.HOUSE = { CAPWEB, GLASS, CEIL, CUT, MAT, W, ROOMS, FURN, CAM, build };
  if (typeof module !== 'undefined') module.exports = root.HOUSE;
})(typeof window !== 'undefined' ? window : globalThis);
