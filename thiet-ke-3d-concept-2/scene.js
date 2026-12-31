// Dữ liệu căn hộ (đơn vị: mét), kích thước vỏ nhà theo bản vẽ kiến trúc. x = sang phải (đông), y = ra mặt tiền (nam), z = lên cao.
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
    { a: [0, 0], b: [9.65, 0], t: .15, o: [{ s: 4.52, e: 5.42, z0: 0, z1: 2.1, k: 'main' }] },
    { a: [0, 0], b: [0, 7.05], t: .15 },
    { a: [0, 7.05], b: [2.825, 7.05], t: .15, o: [{ s: 1.08, e: 2.58, z0: 1, z1: 2.2, k: 'win' }] },
    { a: [2.825, 5.97], b: [2.825, 7.05], t: .1 },
    { a: [2.825, 5.97], b: [5.675, 5.97], t: .1, o: [{ s: .15, e: .93, z0: 0, z1: 2.2, k: 'gdoor' }, { s: .97, e: 1.95, z0: 1, z1: 2.2, k: 'win' }] },
    { a: [5.675, 5.97], b: [5.675, 7.05], t: .1 },
    { a: [5.675, 7.05], b: [8.525, 7.05], t: .15, o: [{ s: .125, e: 1.635, z0: 1, z1: 2.2, k: 'win' }] },
    { a: [8.525, 4.475], b: [8.525, 7.05], t: .1 },
    { a: [8.525, 4.475], b: [9.65, 4.475], t: .1, o: [{ s: .2, e: .96, z0: 0, z1: 2.2, k: 'gdoor' }] },
    { a: [9.65, 4.475], b: [9.65, 7.05], t: .15 },
    { a: [8.525, 7.05], b: [9.65, 7.05], t: .12, h: 1.05 },
    { a: [9.65, 2.875], b: [9.65, 4.475], t: .15, o: [{ s: 1.09, e: 1.545, z0: .1, z1: 2.3, k: 'tall' }] },
    { a: [5.675, 2.875], b: [9.65, 2.875], t: .1 },
    { a: [9.65, 3.495], b: [10.9, 3.495], t: .15, o: [{ s: .13, e: 1.13, z0: 1, z1: 2.2, k: 'win' }] },
    { a: [10.9, .895], b: [10.9, 3.495], t: .15 }, { a: [9.65, .895], b: [10.9, .895], t: .15 }, { a: [9.65, 0], b: [9.65, .895], t: .15 },
    { a: [2.825, 0], b: [2.825, 2.625], t: .1, o: [{ s: .36, e: 1.07, z0: 0, z1: 2.05, k: 'wc' }] },
    { a: [0, 2.625], b: [2.825, 2.625], t: .1, o: [{ s: .66, e: 1.39, z0: 0, z1: 2.05, k: 'wc' }] },
    { a: [1.475, 0], b: [1.475, 2.625], t: .1 },
    { a: [2.825, 2.625], b: [2.825, 5.97], t: .1, n: 1, o: [{ s: 1.0, e: 1.78, z0: 0, z1: 2.1, k: 'door' }] },
    { a: [5.675, 0], b: [5.675, 2.875], t: .1, n: 1, o: [{ s: 0.95, e: 1.7, z0: 0, z1: 2.1, k: 'door' }] },
    { a: [5.675, 4.475], b: [8.525, 4.475], t: .1, n: 1, o: [{ s: 0.83, e: 1.58, z0: 0, z1: 2.1, k: 'door' }, { s: 1.795, e: 2.795, z0: 0, z1: 2.2, k: 'niche' }] },
    { a: [5.675, 4.475], b: [5.675, 5.97], t: .1, n: 1 }
  ];
  const GLASS = [];
  // Phòng: p = đa giác theo tim tường, i = lọt lòng theo bản vẽ (dùng để tính diện tích)
  const ROOMS = [
    { id: 'master', n: 'Phòng ngủ chính', p: [[0, 2.625], [2.825, 2.625], [2.825, 7.05], [0, 7.05]], i: [[.075, 2.675], [2.775, 2.675], [2.775, 6.975], [.075, 6.975]], at: [1.4, 6.15] },
    { id: 'girl', n: 'Phòng con gái', p: [[5.675, 0], [9.65, 0], [9.65, .895], [10.9, .895], [10.9, 3.495], [9.65, 3.495], [9.65, 2.875], [5.675, 2.875]], i: [[5.725, .075], [9.575, .075], [9.575, .97], [10.825, .97], [10.825, 3.42], [9.725, 3.42], [9.725, 2.825], [5.725, 2.825]], at: [8.2, 1.3] },
    { id: 'boy', n: 'Phòng con trai', p: [[5.675, 4.475], [8.525, 4.475], [8.525, 7.05], [5.675, 7.05]], i: [[5.725, 4.525], [8.475, 4.525], [8.475, 6.975], [5.725, 6.975]], at: [6.6, 5.9] },
    { id: 'living', n: 'Khách và ăn', p: [[2.825, 0], [5.675, 0], [5.675, 5.97], [2.825, 5.97]], i: [[2.875, 0.075], [5.625, 0.075], [5.625, 5.92], [2.875, 5.92]], at: [4.2, 3.2] },
    { id: 'kitchen', n: 'Bếp', p: [[5.675, 2.875], [9.65, 2.875], [9.65, 4.475], [5.675, 4.475]], i: [[5.725, 2.925], [9.575, 2.925], [9.575, 4.425], [5.725, 4.425]], at: [7.5, 3.95] },
    { id: 'wc1', n: 'WC 1', p: [[0, 0], [1.475, 0], [1.475, 2.625], [0, 2.625]], i: [[0.075, 0.075], [1.425, 0.075], [1.425, 2.575], [0.075, 2.575]], at: [.95, 1.5] },
    { id: 'wc2', n: 'WC 2', p: [[1.475, 0], [2.825, 0], [2.825, 2.625], [1.475, 2.625]], i: [[1.525, 0.075], [2.775, 0.075], [2.775, 2.575], [1.525, 2.575]], at: [2.35, 1.4] },
    { id: 'balcony', n: 'Ban công', p: [[2.825, 5.97], [5.675, 5.97], [5.675, 7.05], [2.825, 7.05]], i: [[2.875, 6.02], [5.475, 6.02], [5.475, 6.975], [2.875, 6.975]], at: [4.1, 6.55] },
    { id: 'loggia', n: 'Lô gia giặt', p: [[8.525, 4.475], [9.65, 4.475], [9.65, 7.05], [8.525, 7.05]], i: [[8.575, 4.525], [9.575, 4.525], [9.575, 6.975], [8.575, 6.975]], at: [9.07, 5.3] }
  ];
  ROOMS.forEach(r => { let s = 0; r.i.forEach((q, k) => { const n = r.i[(k + 1) % r.i.length]; s += q[0] * n[1] - n[0] * q[1]; }); r.area = Math.abs(s) / 2; });

  const inRoom = q => ROOMS.some(r => { let c = false; r.p.forEach((a, i) => { const b = r.p[(i + 1) % r.p.length]; if (a[1] > q[1] !== b[1] > q[1] && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }); return c; });

  function build(mode) { // mode: 'cut' (nhìn từ trên) | 'full' (nhìn trong phòng)
    const H = mode === 'cut' ? CUT : CEIL, P = [], cut = mode === 'cut';
    let g = 'shell';
    // Dời đồ theo tường thật: món nào bám tường nào thì đi theo tường đó, khoảng trống ở giữa co giãn. zone(trục x, trục y): số = dời đều, bảng [[cũ, mới]] = nội suy, 0 = toạ độ thật
    let zx = null, zy = null;
    const lin = (K, v) => { if (!K) return v; if (typeof K === 'number') return v + K; const n = K.length; if (v <= K[0][0]) return v - K[0][0] + K[0][1]; for (let i = 1; i < n; i++) if (v <= K[i][0]) return K[i - 1][1] + (v - K[i - 1][0]) * (K[i][1] - K[i - 1][1]) / (K[i][0] - K[i - 1][0]); return v - K[n - 1][0] + K[n - 1][1]; };
    const zone = (x, y) => { zx = x; zy = y; }, X_ = v => lin(zx, v), Y_ = v => lin(zy, v);
    const fit = o => { const p = o.p; if (o.k === 'b' || o.k === 't') { p[0] = X_(p[0]); p[1] = Y_(p[1]); p[3] = X_(p[3]); p[4] = Y_(p[4]); } else if (o.k === 'm') { for (let i = 0; i < p.length; i += 3) { p[i] = X_(p[i]); p[i + 1] = Y_(p[i + 1]); } } else { const a = X_(p[0]), b = Y_(p[1]); if (o.k === 'l') { p[3] += a - p[0]; p[4] += b - p[1]; } p[0] = a; p[1] = b; } return o; };
    const add = o => { o.g = g; P.push(zx || zy ? fit(o) : o); return o; };
    const B = (x0, y0, z0, x1, y1, z1, m, r) => add({ k: 'b', p: [Math.min(x0, x1), Math.min(y0, y1), z0, Math.max(x0, x1), Math.max(y0, y1), z1], m, r: r || 0 });
    const C = (x, y, z0, z1, r, m, r2) => add({ k: 'c', p: [x, y, z0, z1, r, r2 === undefined ? r : r2], m });
    const S = (x, y, z, rx, ry, rz, m) => add({ k: 's', p: [x, y, z, rx, ry === undefined ? rx : ry, rz === undefined ? rx : rz], m });
    const hi = f => { if (!cut) f(); };

    // ---- Vỏ nhà
    ROOMS.forEach(r => {
      const m = /wc|loggia/.test(r.id) ? 'tileWet' : r.id === 'balcony' ? 'deck' : 'floorW', h = ['girl', 'master', 'boy'].includes(r.id) ? .012 : 0;
      (r.i.length < 5 ? [[r.p[0][0], r.p[0][1], r.p[2][0], r.p[2][1]]] : r.id === 'kitchen' ? [[5.675, 2.875, 9.65, 4.475], [5.675, 4.475, 8.525, 7.05]] : r.p[1][0] < 3 ? (r.id === 'girl' ? [[0, 3.56, 1.46, 6.135], [0, 6.135, 1.6, 7.05]] : [[1.46, 3.56, 2.825, 6.135], [1.6, 6.135, 2.825, 7.05]]) : [[5.675, 0, 9.65, 2.875], [9.65, .895, 10.9, 3.495]]).forEach(q => B(q[0], q[1], -.12, q[2], q[3], h, m));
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
    zone(-.125, [[1.1, 1.1], [4.4, 4.275]]); B(5.86, .985, .015, 6.58, 1.025, dh, 'walnut'); B(6.42, .955, 1, 6.54, 1.055, 1.02, 'black'); B(5.83, 4.492, .015, 6.61, 4.53, dh, 'walnut'); B(6.52, 4.478, .9, 6.54, 4.492, 1.2, 'black'); hi(() => B(5.83, 4.485, 2.12, 7.4, 4.535, 2.17, 'black')); zone(0, 0); // cửa phòng con trai: trượt, treo phía bếp
    g = 'shell';
    // Cột bê tông có sẵn, đo trên bản vẽ
    B(5.475, 6, 0, 5.68, 6.98, H, 'wall'); cut && B(5.475, 6, H, 5.68, 6.98, H + .013, 'cap');
    [[5.468, 0, 5.742, .61], [5.468, 5.63, 5.742, 6.23], [-.074, 0, .185, .61], [-.074, 5.63, .185, 6.23], [9.52, 0, 9.724, .61], [9.52, 5.63, 9.724, 6.23]].forEach(c => { B(c[0], c[1], 0, c[2], c[3], H, 'wall'); B(c[0] - .0125, c[1] - .0125, 0, c[2] + .0125, c[3] + .0125, LEN, 'skirt'); cut && B(c[0], c[1], H, c[2], c[3], H + .014, 'cap'); });
    // Trần và đèn âm trần
    hi(() => {
      B(-.1, -.1, CEIL, 9.75, 7.15, CEIL + .1, 'ceil'); B(9.75, .8, CEIL, 11, 3.6, CEIL + .1, 'ceil'); zone([[0, 0], [3.1, 2.825], [5.8, 5.675], [9.8, 9.65], [10.7, 10.8]], [[0, 0], [2.7, 2.75], [4.6, 4.475], [7, 7.05]]);
      [[.8, 3.4], [2.3, 3.7], [.8, 6.4], [2.4, 6.4], [3.8, .7], [5.1, .9], [5.1, 2.2], [3.5, 5.0], [6.6, 3.8], [7.8, 3.8], [9, 3.8], [6.6, .7], [6.6, 2], [8.8, 1.6], [10.2, 1.9], [6.3, 5.2], [6.4, 6.4], [8, 6.4], [.85, .6], [.85, 1.8], [2.4, .7], [2.4, 1.9]].forEach(q => { C(q[0], q[1], CEIL - .012, CEIL - .002, .055, 'white'); C(q[0], q[1], CEIL - .016, CEIL - .011, .04, 'lamp'); });
      [[4.45, 3.9], [8, 1.5], [1.6, 4.9]].forEach(q => S(q[0], q[1], CEIL - .02, .045, .045, .04, 'red')); zone(0, 0);
    });

    // ---- Hàm nội thất
    const drape = (x0, x1, y, z0, z1, m) => { const n = Math.max(2, Math.round((x1 - x0) / .07)); for (let i = 0; i <= n; i++) C(x0 + (x1 - x0) * i / n, y + (i % 2 ? .012 : -.012), z0, z1, .042, m); };
    const curtain = (x0, x1, y, m, z0) => hi(() => { const z = z0 || .06; B(x0 - .1, y - .05, CEIL - .1, x1 + .1, y + .05, CEIL - .02, 'white'); drape(x0 - .05, x0 + .28, y, z, CEIL - .1, m); drape(x1 - .28, x1 + .05, y, z, CEIL - .1, m); });
    const inB = (x, y, v) => y > 5.8 && x > 3.2 && x < 5.72 && zy ? Math.min(5.66, Math.max(3.22, v)) : v; // lá cây ban công không xuyên tường
    const plant = (x, y, z, s, m) => { C(x, y, z, z + .28 * s, .1 * s, m || 'pot', .14 * s); C(x, y, z + .26 * s, z + .285 * s, .125 * s, 'soil'); for (let i = 0; i < 15; i++) { const a = i * 2.4, q = .07 + .022 * i % .24, zz = .42 + (i * 37 % 60) / 100; add({ k: 'l', p: [x, y, z + .27 * s, inB(x, y, x + Math.cos(a) * q * 1.5 * s), Math.max(.1, y + Math.sin(a) * q * 1.5 * s), z + zz * s, .1 * s], m: i % 3 ? 'leaf' : 'leaf2' }); } };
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

    // ---- Phòng ngủ chính
    g = 'master';
    // Cửa trượt ốp trong phòng
    zone(-.275, .2); B(3.0, 4.22, .015, 3.035, 5.06, Math.min(2.1, H), 'walnut'); hi(() => B(2.985, 3.36, 2.12, 3.045, 5.08, 2.17, 'black')); B(2.992, 4.3, .95, 3.002, 4.33, 1.25, 'brass');
    // Giường về phía cửa sổ (toạ độ thật), chừa chỗ cho bàn 2 m
    zone(0, 0); B(.08, 5.11, .08, .188, 6.97, 1.3, 'walnut', .004); for (let i = 0; i < 8; i++) B(.188, 5.115 + i * .2315, .1, .265, 5.115 + (i + 1) * .2315 - .006, 1.3, 'cognac', .03); B(.08, 5.11, 1.3, .275, 6.97, 1.33, 'walnut'); B(.1, 5.13, 1.332, .11, 6.95, 1.345, 'led');
    zone(.1, 1.145); B(.17, 3.98, .08, 2.2, 5.82, .26, 'walnut', .02); B(.35, 4.2, 0, 2.0, 5.6, .08, 'black'); B(.18, 4.0, .26, 2.18, 5.8, .48, 'linen', .05); B(.8, 3.985, .3, 2.19, 5.815, .545, 'cream', .05); B(1.4, 3.98, .36, 1.98, 5.82, .565, 'taupe', .04);
    [[4.08, 4.82], [4.98, 5.72]].forEach(q => { B(.2, q[0], .48, .58, q[1], .7, 'taupe', .07); B(.4, q[0] + .04, .5, .74, q[1] - .04, .7, 'white', .07); }); B(.62, 4.62, .52, .82, 5.18, .74, 'cognac', .07);
    zone(0, 0); B(.9, 4.6, .013, 2.6, 6.95, .026, 'rugD');
    // Tủ áo phủ kín tường quanh cửa WC 1, sát trần: ngăn trái cánh lùa, khoang trên cửa, ngăn phải cánh kính khói
    zone([[.08, .08], [.86, .66], [1.7, 1.42], [3.04, 2.77]], -.075);
    { const T = Math.min(2.72, H), hs = [.08, .75, 1.15, 2.1, 2.7].filter(z => z < T);
      // Ngăn trái quay cửa về phía lối vào WC 1, bớt 12 cm để đủ bàn 2 m
      zone(0, 0); B(.08, 2.685, 0, .62, 3.085, .08, 'black'); B(.08, 2.685, .08, .642, 3.09, T, 'walnut', .003); B(.642, 2.688, .085, .66, 3.087, T - .003, 'walnut', .003); B(.66, 3.05, .95, .668, 3.064, 1.35, 'brass'); zone([[.08, .08], [.86, .66], [1.7, 1.42], [3.04, 2.77]], -.075);
      hi(() => { B(.86, 2.76, 2.12, 1.7, 3.3, T, 'walnut'); [.863, 1.282].forEach(x => B(x, 3.3, 2.125, x + .415, 3.318, T - .003, 'walnut', .003)); [1.245, 1.3].forEach(x => B(x, 3.318, 2.17, x + .014, 3.33, 2.33, 'brass')); B(.9, 3.18, 2.112, 1.65, 3.2, 2.12, 'led'); });
      B(1.7, 2.76, 0, 3.04, 3.3, .08, 'black'); B(1.7, 2.76, .08, 3.04, 2.79, T, 'walnut'); [1.7, 2.36, 3.02].forEach(x => B(x, 2.76, .08, x + .02, 3.3, T, 'walnut')); hs.forEach(z => B(1.72, 2.78, z, 3.02, 3.28, z + .02, 'walnut'));
      hi(() => { [2.08, 2.68].forEach(z => B(1.74, 3.22, z, 3.0, 3.235, z + .012, 'led')); [[1.76, 'cream'], [2.42, 'taupe']].forEach(q => [0, .29].forEach((d, i) => B(q[0] + d, 2.85, 2.12, q[0] + d + .26, 3.18, 2.36 + i * .06, i ? 'greige' : q[1], .02))); [1.8, 2.46].forEach(x => B(x, 2.86, .77, x + .42, 3.18, .95, 'cream', .02)); });
      for (let i = 0; i < 9; i++) { B(1.8 + i * .055, 2.85, 1.3, 1.825 + i * .055, 3.2, 2.0, ['cream', 'taupe', 'black', 'cognac'][i % 4], .008); B(2.45 + i * .055, 2.85, 1.3 + (i % 2) * .1, 2.475 + i * .055, 3.2, 2.0, ['white', 'taupe', 'olive', 'cream'][i % 4], .008); }
      [[1.705, 2.365], [2.37, 3.035]].forEach(q => { B(q[0], 3.31, .09, q[1], 3.318, T - .01, 'smoke'); [q[0], q[1] - .02].forEach(x => B(x, 3.3, .09, x + .02, 3.325, T - .01, 'black')); [.09, T - .03].forEach(z => B(q[0], 3.3, z, q[1], 3.325, z + .02, 'black')); }); }
    // Bàn đôi 2 m áp vách Tây Nam (toạ độ thật): trang điểm phía tủ áo, làm việc phía giường
    { const y0 = 3.1, y1 = y0 + 2, W = 'walnut', M = 'greige'; zone(0, 0);
      B(.08, y0, .72, .58, y1, .755, W, .005); [y0 + .005, y1 - .03].forEach(y => B(.09, y, 0, .56, y + .025, .72, W, .003)); B(.09, y0 + .86, 0, .54, y0 + 1.2, .72, M, .004); [.06, .28, .5].forEach(z => { B(.54, y0 + .863, z, .558, y0 + 1.197, z + .21, M, .003); B(.558, y0 + .96, z + .165, .57, y0 + 1.1, z + .177, 'brass'); });
      B(.1, y0 + .035, .62, .55, y0 + .855, .72, M, .004); B(.55, y0 + .37, .665, .562, y0 + .52, .677, 'brass');
      B(.095, y0 + .15, .757, .11, y0 + .75, 1.25, W, .003); B(.11, y0 + .17, .775, .117, y0 + .73, 1.235, 'mirror'); [y0 + .175, y0 + .707].forEach(y => B(.117, y, .79, .123, y + .018, 1.22, 'led')); [[.06, .13, 'cognacP'], [.1, .09, 'pot'], [.81, .15, 'cognacP']].forEach(q => C(.2, y0 + q[0], .755, .755 + q[1], .024, q[2])); B(.28, y0 + .35, .755, .42, y0 + .57, .77, 'offwhite', .004);
      C(.72, y0 + .45, 0, .42, .18, W); C(.72, y0 + .45, .42, .47, .19, 'taupe', .175); chairX(.84, y0 + 1.58, -1, 'cognac');
      B(.27, y0 + 1.41, .755, .49, y0 + 1.74, .768, 'graph', .003); B(.255, y0 + 1.41, .768, .27, y0 + 1.74, .985, 'screen', .002); C(.18, y0 + 1.14, .755, .775, .07, 'brass'); C(.18, y0 + 1.14, .775, 1.12, .008, 'brass'); C(.24, y0 + 1.18, 1.08, 1.17, .065, 'brass', .035); S(.24, y0 + 1.18, 1.09, .035, .035, .03, 'lamp'); C(.2, y0 + 1.86, .755, .86, .04, 'pot', .035);
      hi(() => { B(.08, y0, 1.74, .3, y1, 1.765, W); B(.08, y0 + .98, 1.38, .3, y1, 1.405, W); B(.08, y0 + .98, 1.405, .3, y0 + 1.0, 1.74, W); B(.1, y0 + 1.0, 1.372, .12, y1 - .02, 1.38, 'led'); B(.1, y0 + .04, 1.732, .12, y0 + .94, 1.74, 'led');
        books(.11, y0 + 1.03, 1.405, 14, true); plant(.19, y0 + 1.6, 1.405, .34); books(.11, y0 + 1.74, 1.405, 6, true); books(.11, y0 + .06, 1.765, 11, true); C(.19, y0 + .52, 1.765, 1.93, .05, 'pot', .035); B(.11, y0 + .68, 1.765, .27, y0 + .98, 1.93, 'cognacP', .02); books(.11, y0 + 1.1, 1.765, 12, true); plant(.19, y0 + 1.78, 1.765, .4); }); }
    hi(() => B(2.555, 4.5, 2.3, 2.77, 5.4, 2.58, 'white', .04));
    zone(0, 0); curtain(1.02, 2.5, 6.92, 'taupe', .78);

    // ---- Phòng con gái: giường 1,8 m, tủ áo chữ L có kệ góc bo, bàn trang điểm trong hốc cửa sổ
    g = 'girl'; zone(0, 0);
    const bed = (x, y, d, w, l, z, o) => {
      const Q = (a, b, c, e, f, h, m, r) => d === 'w' ? B(x + a, y + b, z + c, x + e, y + f, z + h, m, r) : B(x + b, y + a, z + c, x + f, y + e, z + h, m, r), h = w / 2;
      if (o.base) { Q(0, -h, .06, l + .02, h, .26, 'walnut', .01); Q(.1, -h + .1, 0, l - .1, h - .1, .06, 'graph'); }
      const b = o.base ? .26 : 0; Q(.03, -h + .01, b, l, h - .01, b + .22, 'linen', .05); Q(.62, -h - .015, b + .04, l + .015, h + .015, b + .27, o.m1, .05); Q(l - .72, -h - .02, b + .1, l - .2, h + .02, b + .29, o.m2, .04);
      const n = w > 1.3 ? 2 : 1, s = (w - .16) / n; for (let i = 0; i < n; i++) { const c = -h + .08 + i * s; Q(.05, c + .03, b + .2, .43, c + s - .03, b + .34, 'white', .06); Q(.24, c + .1, b + .22, .56, c + s - .1, b + .38, 'cream', .06); }
      Q(.46, -.22, b + .23, .64, .22, b + .42, o.m3, .06); };
    const wardX = (x0, y0, x1, y1, n, f, m, H0) => { B(x0, y0, 0, x1, y1, .08, 'graph'); B(x0, y0, .08, x1, y1, H0, m); const w = (y1 - y0) / n, X = f > 0 ? x1 : x0, d = .018 * f; for (let i = 0; i < n; i++) { B(X, y0 + i * w + .003, .085, X + d, y0 + (i + 1) * w - .003, H0 - .003, m, .003); const h = i % 2 ? y0 + i * w + .05 : y0 + (i + 1) * w - .05; B(X + d, h - .008, .95, X + d * 2, h + .008, 1.35, 'brass'); } };
    const lampT = (x, y, z) => { C(x, y, z, z + .02, .07, 'brass'); C(x, y, z + .02, z + .26, .008, 'brass'); C(x, y, z + .24, z + .4, .1, 'offwhite', .07); S(x, y, z + .27, .04, .04, .035, 'lamp'); };
    B(6.475, .08, 0, 8.32, .14, 1.05, 'sageF', .02); [6.935, 7.397, 7.859].forEach(x => B(x - .003, .138, .1, x + .003, .144, 1.04, 'walnut'));
    bed(7.397, .14, 'n', 1.8, 2, .012, { base: 1, m1: 'cream', m2: 'sageF', m3: 'ochre' });
    B(5.76, .08, .12, 6.455, .48, .5, 'greige', .006); B(5.75, .078, .5, 6.46, .49, .52, 'walnut', .004); B(5.765, .48, .13, 6.45, .496, .49, 'walnut', .004); lampT(6.14, .27, .52); books(5.8, .12, .52, 5, false, .2);
    wardX(8.97, .08, 9.515, 1.06, 2, -1, 'greige', 2.55); ward(9.735, .975, 10.82, 1.5, 3, 1, 'greige', 2.55);
    [.012, .43, .85, 1.27, 1.69, 2.11, 2.525].forEach((z, i) => { if (z > (cut ? 1.3 : 9)) return; B(9.17, 1.06, z, 9.735, 1.5, z + .025, 'walnut'); B(8.97, 1.06, z, 9.17, 1.3, z + .025, 'walnut'); C(9.17, 1.3, z + .0006, z + .0244, .1995, 'walnut'); if (i > 5) return; if (i % 3 === 0) B(9.2, 1.1, z + .025, 9.6, 1.4, z + .24, i ? 'sage' : 'ochreP', .015); else if (i % 3 === 1) books(9.12, 1.12, z + .025, 14, false, .2); else { plant(9.24, 1.27, z + .025, .4); books(9.4, 1.12, z + .025, 8, false, .2); } });
    B(9.71, 1.06, 0, 9.735, 1.5, cut ? 1.35 : 2.55, 'greige');
    // Bàn học kiêm trang điểm dọc vách Đông Bắc, cửa sổ ở bên phải người ngồi
    B(10.3, 2.215, .72, 10.82, 3.415, .755, 'walnut', .005); B(10.33, 2.24, .62, 10.81, 3.395, .72, 'greige', .004); [2.52, 3.1].forEach(y => B(10.318, y - .07, .665, 10.33, y + .07, .677, 'brass')); [2.235, 3.37].forEach(y => B(10.33, y, 0, 10.81, y + .03, .62, 'walnut', .003));
    B(10.8, 2.9, .92, 10.822, 3.34, 1.62, 'walnut', .003); B(10.796, 2.915, .935, 10.8, 3.325, 1.605, 'mirror'); [[3.2, .13, 'ochreP'], [3.13, .09, 'sage'], [3.06, .15, 'pot']].forEach((q, i) => C(10.74, q[0], .755, .755 + q[1], .024, q[2]));
    books(10.6, 2.45, .755, 9, true, .2); C(10.73, 2.31, .755, .775, .07, 'brass'); C(10.73, 2.31, .775, 1.12, .008, 'brass'); C(10.67, 2.36, 1.08, 1.17, .06, 'sage', .03); S(10.67, 2.36, 1.09, .035, .035, .03, 'lamp'); B(10.37, 2.5, .755, 10.56, 2.76, .765, 'ochreP', .002);
    chairX(10.13, 2.63, 1, 'sageF');
    B(7.95, 2.25, .013, 9.35, 2.78, .026, 'rugD');
    hi(() => { drape(9.78, 9.9, 3.36, .8, CEIL - .08, 'sageF'); drape(10.62, 10.76, 3.36, .8, CEIL - .08, 'sageF'); B(5.73, 1.75, 2.3, 5.95, 2.6, 2.58, 'white', .04); B(8.36, .078, 1.3, 8.76, .095, 1.85, 'walnut'); B(8.38, .095, 1.32, 8.74, .1, 1.83, 'art1'); B(8.46, .1, 1.42, 8.66, .104, 1.72, 'sage'); });

    // ---- Phòng con trai, trước mắt dành cho người thân ngủ lại
    g = 'boy';
    zone([[5.86, 5.735], [6.6, 6.5], [7.3, 7.25], [8.52, 8.47]], [[4.61, 4.485], [4.9, 4.79], [4.93, 4.98], [6.92, 6.97]]);
    hi(() => B(7.53, 4.61, 2.2, 8.52, 4.9, CEIL, 'wall'));
    // Giường 1,2 m, gầm có giường phụ 90 cm kéo ra
    B(7.34, 4.93, .03, 8.51, 6.92, .3, 'walnut', .01); B(7.32, 4.96, .05, 7.342, 6.9, .28, 'ashwood', .004); [5.35, 6.35].forEach(y => B(7.306, y, .2, 7.32, y + .16, .214, 'black'));
    B(7.36, 4.96, .3, 8.5, 6.9, .52, 'linen', .05); B(7.34, 5.62, .36, 8.505, 6.91, .56, 'cream', .045); B(7.335, 6.1, .4, 8.507, 6.65, .578, 'taupe', .04); [[7.42, 7.9], [7.98, 8.46]].forEach(q => B(q[0], 5.0, .52, q[1], 5.36, .68, 'white', .06)); B(7.7, 5.36, .54, 8.18, 5.55, .74, 'cognac', .06);
    B(7.54, 4.9, .3, 8.52, 4.95, 1.15, 'taupe', .02); B(7.32, 4.66, 0, 7.53, 4.92, .6, 'walnut', .004); C(7.425, 4.79, .6, .62, .05, 'black'); C(7.425, 4.79, .62, .74, .008, 'black'); C(7.425, 4.79, .74, .87, .075, 'cream', .05); S(7.425, 4.79, .79, .035, .035, .035, 'lamp');
    hi(() => { B(8.512, 4.95, .3, 8.524, 6.92, 1.15, 'greige'); B(8.5, 4.95, 1.15, 8.524, 6.92, 1.172, 'walnut'); B(8.495, 5.6, 1.45, 8.52, 6.25, 1.92, 'walnut'); B(8.49, 5.63, 1.48, 8.496, 6.22, 1.89, 'art1'); });
    zone(0, 0);
    // Võng xếp khung thép sát vách Tây Nam, gấp lại được khi kéo giường phụ
    { const xc = 6.11, ya = 4.72, yb = 6.72, zt = .98, T = (...p) => add({ k: 't', p, m: 'black' });
      [-.31, .31].forEach(d => { T(xc + d, ya + .16, .035, xc + d, yb - .16, .035, .015); [[ya, ya + .16], [yb, yb - .16]].forEach(q => T(xc + d, q[1], .035, xc, q[0], zt, .016)); [ya + .16, yb - .16].forEach(y => C(xc + d, y, .012, .05, .022, 'black')); });
      [ya + .16, yb - .16].forEach(y => T(xc - .31, y, .035, xc + .31, y, .035, .015)); [ya, yb].forEach(y => S(xc, y, zt, .026, .026, .026, 'black'));
      const nx = 12, ny = 36, v = [], z = s => .36 + .5 * Math.pow(Math.abs(2 * s - 1), 2.1); for (let k = 0; k <= ny; k++) { const s = k / ny, w = .045 + .27 * Math.pow(Math.sin(Math.PI * s), .55), y = ya + .1 + (yb - ya - .2) * s; for (let n = 0; n <= nx; n++) { const u = n / nx * 2 - 1; v.push(xc + u * w, y, z(s) + .17 * Math.sin(Math.PI * s) * u * u + .006 * Math.sin(n * 2.6) * (1 - Math.sin(Math.PI * s) * .8)); } }
      add({ k: 'm', n: [nx, ny], p: v, m: 'cognac' }); [[ya, ya + .1], [yb, yb - .1]].forEach(q => [-.035, 0, .035].forEach(d => add({ k: 't', p: [xc, q[0], zt, xc + d, q[1], .862, .005], m: 'cream' })));
      S(xc, 5.12, .665, .17, .1, .055, 'cream'); }
    zone([[5.86, 5.735], [6.6, 6.5], [7.3, 7.25], [8.52, 8.47]], [[4.61, 4.485], [4.9, 4.79], [4.93, 4.98], [6.92, 6.97]]);
    hi(() => { B(5.95, 4.652, 1.72, 6.5, 4.67, 1.8, 'walnut'); [6.03, 6.215, 6.4].forEach(x => B(x, 4.67, 1.745, x + .02, 4.717, 1.765, 'brass')); B(5.877, 5.75, 2.3, 6.1, 6.6, 2.58, 'white', .04); C(6.95, 5.75, 2.3, CEIL, .004, 'black'); C(6.95, 5.75, 2.18, 2.3, .2, 'black', .06); S(6.95, 5.75, 2.19, .06, .06, .05, 'lamp'); });
    zone(0, 0); curtain(5.95, 7.2, 6.92, 'taupe', .62);

    // Vách tivi kín kệ (toạ độ thật): tủ dưới sâu 35 cm, kệ và tủ trên sâu 28 cm. a, b là hai mép ô tivi
    const deco = (x, y, z, w, k, bx) => { const f = Math.floor((w - .04) / .034); if (k === 0) books(x, y + .02, z, f, true, .18); else if (k === 1) { books(x, y + .02, z, Math.floor(f * .5), true, .18); C(x + .1, y + w - .1, z, z + .16, .05, 'pot', .035); } else if (k === 2) { B(x, y + .02, z, x + .2, y + w - .03, z + .2, bx, .012); } else if (k === 3) plant(x + .11, y + w / 2, z, .36); else if (k === 4) { C(x + .1, y + w * .36, z, z + .2, .045, 'pot', .03); C(x + .12, y + w * .68, z, z + .11, .05, 'brass', .035); } else { books(x, y + w * .45, z, Math.floor(f * .5), true, .18); B(x + .02, y + .03, z, x + .18, y + w * .38, z + .045, 'book2'); B(x + .03, y + .035, z + .045, x + .17, y + w * .36, z + .08, 'book3'); } };
    const tvwall = (y0, a, b, y1, o) => {
      const X = 2.89, D = 3.24, U = 3.17, T = 2.72, Z = .47, Q = 1.99, R0 = 1.64, zs = [.495, .87, 1.245, 1.62], N = o.n, w = (y1 - y0) / N;
      B(X, y0, 0, D - .05, y1, .07, 'graph'); B(X, y0, .07, D - .019, y1, Z, o.m); for (let i = 0; i < N; i++) B(D - .018, y0 + i * w + .002, .075, D, y0 + (i + 1) * w - .002, Z - .02, o.d, .003); B(X, y0 - .003, Z, D + .006, y1 + .003, .495, o.t, .003);
      B(X, y0, .495, X + .012, y1, T, o.back); const V = [y0, a, b, y1].filter((v, i, L) => !i || v - L[i - 1] > .03); V.forEach((v, i) => B(X + .012, i === 0 ? v : i === V.length - 1 ? v - .02 : v - .01, .495, U, i === 0 ? v + .02 : i === V.length - 1 ? v : v + .01, Q, o.t));
      // Tủ kín sát trần chạy suốt
      B(X + .012, y0, Q, U - .019, y1, T, o.m); B(X + .012, y0, Q, U - .002, y1, Q + .018, o.t); for (let i = 0; i < N; i++) B(U - .018, y0 + i * w + .002, Q + .02, U, y0 + (i + 1) * w - .002, T - .003, o.hd || o.d, .003);
      // Hai cột kệ hở
      const col = (c0, c1, n, s) => { if (c1 - c0 < .1) return; const e = (c1 - c0) / n; for (let i = 1; i < n; i++) B(X + .012, c0 + i * e - .009, .495, U - .004, c0 + i * e + .009, Q, o.t); zs.forEach((z, k) => { if (k) B(X + .012, c0, z - .02, U - .006, c1, z, o.t); for (let i = 0; i < n; i++) deco(X + .03, c0 + i * e + .012, z, e - .024, s[(k * n + i) % s.length], o.bx); }); };
      col(y0 + .02, a - .01, o.nl, o.sl); if (y1 - b > .03) col(b + .01, y1 - .02, 1, o.sr);
      // Ô tivi, hàng kệ hở phía trên, đèn hắt
      const e = b >= y1 - .03 ? y1 - .02 : b - .01, s = a + .01, c = (s + e) / 2; o.pan(X + .012, s, e, .495, R0);
      B(X + .012, s, R0, U - .006, e, R0 + .02, o.t); B(X + .06, s + .04, R0 - .009, X + .09, e - .04, R0, 'led'); const m = (e - s) / 2; B(X + .012, s + m - .009, R0 + .02, U - .006, s + m + .009, Q, o.t); [0, 1].forEach(i => deco(X + .03, s + i * m + .012, R0 + .02, m - .024, o.st[i], o.bx));
      B(X + .034, c - o.w / 2, .8, X + .07, c + o.w / 2, .8 + o.h, 'screen', .006); B(X + .1, c - .42, .495, X + .19, c + .42, .56, 'graph', .02);
    };
    // ---- Khách: tường TV đúng bức có ổ điện và dây chờ
    g = 'living';
    zone([[3.15, 2.875], [3.9, 3.625], [4.3, 4.05], [5.4, 5.25], [5.75, 5.625]], [[0, 0], [.5, .5], [.93, 1.13], [5.15, 5.35], [5.19, 5.46], [5.7, 5.97]]);
    zone(0, 0); tvwall(1.16, 1.96, 3.3, 3.57, { n: 5, nl: 2, m: 'walnut', d: 'walnut', hd: 'greige', t: 'walnut', back: 'taupeP', bx: 'greige', w: 1.23, h: .7, sl: [5, 0, 2, 3, 0, 1, 4, 5], sr: [4, 3, 0, 2], st: [1, 5], pan: (x, s, e, z0, z1) => B(x, s, z0, x + .012, e, z1, 'trav') });
    hi(() => B(3.166, 1.182, .9, 3.172, 1.55, 1.985, 'smoke'));
    // Sofa bo tròn, dời về phía cửa chính cho thoáng miệng bếp
    zone([[3.15, 2.875], [3.9, 3.625], [4.3, 4.05], [5.4, 5.25], [5.75, 5.625]], -.05);
    B(4.92, 2.36, .06, 5.7, 3.62, .3, 'boucle', .1); B(5.42, 2.32, .14, 5.73, 3.66, .78, 'boucle', .14); [2.32, 3.48].forEach(y => B(4.86, y, .06, 5.72, y + .18, .58, 'boucle', .085)); [2.49, 2.99].forEach(y => B(4.86, y, .26, 5.5, y + .5, .47, 'boucle', .09)); B(5.24, 2.54, .46, 5.45, 2.9, .82, 'cognac', .08); B(5.24, 3.08, .46, 5.45, 3.44, .8, 'olive2', .08);
    B(3.85, 1.95, .001, 5.35, 3.95, .014, 'rugD'); C(4.5, 2.9, .34, .4, .24, 'trav'); C(4.5, 2.9, .015, .34, .11, 'trav', .15); C(4.42, 3.36, .44, .46, .17, 'black'); C(4.42, 3.36, .015, .44, .014, 'black'); B(4.42, 2.81, .4, 4.6, 2.97, .425, 'book4'); C(4.42, 3.36, .46, .54, .035, 'cognacP');
    hi(() => { B(4.42, .9, CEIL - .03, 4.46, 5.2, CEIL - .002, 'black'); [1.4, 2.2, 3.0, 3.8].forEach(y => { C(4.44, y, CEIL - .15, CEIL - .03, .03, 'black'); C(4.44, y, CEIL - .155, CEIL - .148, .024, 'lamp'); }); });
    // Tủ giày đa năng theo MẪU 5: tủ 98 cm sát trần, 6 cánh, băng ngồi 60 cm dưới tủ điện
    zone(0, 0);
    { const Y = .37, T = 2.72, m = 'walnut'; [2.88, 3.37].forEach((a, i) => { const b = a + .49; B(a, .08, 0, b, Y - .018, .1, 'graph'); B(a, .08, .1, b, Y, T, m); [[.1, 1.1], [1.1, 2.2], [2.2, T]].forEach(z => B(a + .003, Y, z[0] + .003, b - .003, Y + .018, z[1] - .003, m, .003)); const h = i ? a + .04 : b - .04; [[.85, 1.02], [1.2, 1.37], [2.24, 2.36]].forEach(z => B(h - .006, Y + .018, z[0], h + .006, Y + .03, z[1], 'black')); });
      B(3.863, .08, .4, 4.46, Y, .44, 'walnut', .004); B(4.44, .08, 0, 4.46, Y, .4, 'walnut'); B(3.863, .08, .17, 4.44, Y - .01, .19, 'walnut'); B(3.875, .1, .44, 4.45, Y - .005, .49, 'cognac', .02);
      [[3.885, 'cognac'], [4.07, 'olive2'], [4.255, 'graph']].forEach(q => [0, .08].forEach(d => [.191, .002].forEach(z => { B(q[0] + d, .13, z, q[0] + d + .072, .355, z + .016, q[1], .006); B(q[0] + d, .13, z + .016, q[0] + d + .072, .24, z + .048, q[1], .014); })));
      hi(() => { B(3.905, .076, 1.38, 4.235, .09, 1.6, 'splash'); B(4.25, .076, 1.42, 4.32, .088, 1.54, 'white'); B(4.47, .076, 2.22, 4.77, .13, 2.36, 'white'); B(3.92, .076, 1.2, 4.4, .1, 1.24, 'walnut'); [4.0, 4.16, 4.32].forEach(x => C(x, .12, 1.18, 1.195, .012, 'black')); B(2.873, .4, 2.2, 2.879, 1.03, 2.34, 'graph'); [2.235, 2.27, 2.305].forEach(z => B(2.878, .41, z, 2.882, 1.02, z + .012, 'alu')); }); }
    zone([[3.15, 2.875], [3.9, 3.625], [4.86, 4.735], [5.75, 5.625]], -.05); altar(1.83, 0.41, 'walnut', [5.525, 2.245]); B(5.3, 2.245, 0, 5.75, 2.27, .95, 'walnut', .004);
    zone([[3.15, 2.875], [3.9, 3.625], [4.86, 4.735], [5.75, 5.625]], [[0, 0], [.5, .5], [.93, 1.13], [5.15, 5.35], [5.19, 5.46], [5.7, 5.97]]); // Kệ sách tựa tường trái: dưới có cánh, trên để hở
    // Quầy nước, cà phê kiêm tủ chén thay kệ sách cũ
    zone(0, 0); { const X = 2.89, F = 3.24, a = 4.49, b = 5.41, n = 3, w = (b - a) / n; B(X, a, 0, F - .05, b, .07, 'graph'); B(X, a, .07, F - .019, b, .86, 'walnut'); for (let i = 0; i < n; i++) { const p = a + i * w, c = p + w / 2; B(F - .018, p + .002, .075, F, p + w - .002, .66, 'walnut', .003); B(F - .018, p + .002, .665, F, p + w - .002, .855, 'walnut', .003); [.6, .8].forEach(z => B(F, c - .06, z, F + .012, c + .06, z + .012, 'champ')); } B(X, a - .005, .86, F + .01, b + .005, .885, 'trav', .004);
      B(X + .04, 5.13, .885, X + .29, 5.38, 1.3, 'white', .02); B(X + .29, 5.16, 1.12, X + .294, 5.35, 1.27, 'screen', .002); C(X + .31, 5.255, 1.05, 1.08, .012, 'steel'); B(X + .27, 5.17, .885, X + .338, 5.34, .905, 'graph', .003); C(X + .305, 5.255, .905, .99, .028, 'clear');
      B(X + .06, 4.53, .885, X + .28, 4.75, 1.2, 'black', .02); B(X + .2, 4.55, .9, X + .3, 4.73, .92, 'steel', .004); C(X + .25, 4.64, .92, .985, .032, 'cream'); B(X + .07, 4.79, .885, X + .28, 5.08, .9, 'walnut', .004); C(X + .17, 4.86, .9, 1.06, .055, 'cognacP', .04); [[.12, 4.96], [.22, 4.96], [.17, 5.03]].forEach(q => C(X + q[0], q[1], .9, .985, .03, 'cream'));
      hi(() => { B(X, a, .885, X + .012, b, 1.48, 'trav'); const U = X + .26; [[a, 1.48, a + .02, 2.4], [b - .02, 1.48, b, 2.4], [a + .45, 1.48, a + .47, 2.4]].forEach(q => B(X, q[0], q[1], U, q[2], q[3], 'walnut')); [1.48, 1.78, 2.08, 2.38].forEach(z => B(X, a + .02, z, U - .004, b - .02, z + .02, 'walnut')); B(X, a, 1.5, X + .012, b, 2.4, 'taupeP'); B(X + .04, a + .04, 1.472, X + .07, b - .04, 1.48, 'led');
        B(U - .002, a + .022, 1.5, U + .004, a + .45, 2.38, 'smoke'); B(U + .004, a + .41, 1.6, U + .016, a + .422, 1.8, 'champ'); [1.5, 1.8, 2.1].forEach(z => [0, 1, 2, 3, 4].forEach(i => C(X + .13, a + .07 + i * .08, z, z + (i % 2 ? .12 : .15), .03, i % 2 ? 'cream' : 'clear'))); deco(X + .03, a + .48, 1.5, .42, 2, 'greige'); deco(X + .03, a + .48, 1.8, .42, 4, 'greige'); deco(X + .03, a + .48, 2.1, .42, 3, 'greige'); }); }
    zone(-.2, .2); // Bàn ăn tròn cạnh cửa sổ ban công
    C(4.9, 4.92, .71, .75, .52, 'walnut'); C(4.9, 4.92, .02, .71, .07, 'black', .1); C(4.9, 4.92, 0, .03, .28, 'black'); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(q => { const x = 4.9 + q[0] * .47, y = 4.92 + q[1] * .47; C(x, y, .4, .48, .22, 'cognac'); [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]].forEach(e => C(x + e[0], y + e[1], 0, .4, .013, 'black')); for (let k = -3; k <= 3; k++) { const a = Math.atan2(q[1], q[0]) + k * .24; B(x + Math.cos(a) * .205 - .03, y + Math.sin(a) * .205 - .03, .46, x + Math.cos(a) * .205 + .03, y + Math.sin(a) * .205 + .03, .76, 'cognac', .025); } });
    C(4.9, 4.92, .75, .8, .15, 'trav', .19); [[4.85, 4.67], [4.95, 4.7], [4.89, 4.77]].forEach(q => S(q[0], q[1], .83, .042, .042, .042, 'olive2')); hi(() => { C(4.9, 4.92, 1.95, CEIL, .005, 'black'); C(4.9, 4.92, 1.66, 1.95, .3, 'cream', .1); S(4.9, 4.92, 1.72, .08, .08, .07, 'lamp'); });
    zone(0, 0); hi(() => { const y = 5.83; B(2.92, y - .05, CEIL - .1, 5.46, y + .05, CEIL - .02, 'white'); drape(2.93, 3.05, y, .03, CEIL - .1, 'taupe'); drape(5.3, 5.44, y, .03, CEIL - .1, 'taupe'); }); zone([[3.15, 2.875], [3.9, 3.625], [4.86, 4.735], [5.75, 5.625]], [[0, 0], [.5, .5], [.93, 1.13], [5.15, 5.35], [5.19, 5.46], [5.7, 5.97]]);

    // ---- Bếp
    g = 'kitchen';
    zone(-.15, .175);
    B(6.1, 2.76, 0, 6.12, 3.4, 2.55, 'walnut'); B(6.14, 2.78, .03, 6.84, 3.42, 1.8, 'black', .012); B(6.14, 3.42, .7, 6.84, 3.424, .705, 'graph'); B(6.17, 3.42, .8, 6.19, 3.45, 1.5, 'steel'); hi(() => { B(6.12, 2.76, 1.86, 6.86, 3.36, 2.55, 'walnut'); [6.125, 6.495].forEach(x => B(x, 3.36, 1.865, x + .36, 3.378, 2.545, 'walnut', .003)); });
    B(6.9, 2.8, 0, 8.42, 3.28, .1, 'black'); B(6.88, 2.76, .1, 8.44, 3.32, .82, 'taupeP'); B(6.88, 2.755, .82, 8.46, 3.37, .86, 'granite', .003); B(6.88, 3.325, .79, 8.44, 3.33, .815, 'black');
    B(9.2, 2.78, 0, 9.72, 3.74, .1, 'graph'); B(9.17, 2.76, .1, 9.72, 3.76, .82, 'taupeP'); B(9.13, 2.755, .82, 9.72, 3.765, .86, 'granite', .003); B(9.712, 2.76, .86, 9.72, 3.765, 1.5, 'splash');
    [[2.765, .185], [3.57, .185]].forEach(q => { B(9.15, q[0], .11, 9.17, q[0] + q[1], .8, 'walnut', .003); B(9.135, q[0] + .02, .775, 9.15, q[0] + q[1] - .02, .79, 'black'); }); B(9.148, 2.96, .2, 9.17, 3.56, .8, 'black', .004); B(9.12, 3.0, .72, 9.148, 3.52, .735, 'steel');
    B(9.2, 2.96, .861, 9.64, 3.56, .87, 'black', .002); [3.11, 3.41].forEach(y => C(9.42, y, .87, .872, .09, 'graph')); C(9.42, 3.41, .872, .99, .1, 'steel'); C(9.42, 3.41, .99, 1, .102, 'walnut');
    hi(() => { B(9.38, 2.76, 1.62, 9.72, 3.76, 2.55, 'taupeP'); [3.125, 3.442].forEach(y => B(9.362, y, 1.63, 9.38, y + .313, 2.545, 'taupeP', .003)); B(9.362, 2.76, 1.63, 9.38, 3.1, 1.85, 'taupeP'); B(9.24, 2.96, 1.5, 9.72, 3.56, 1.62, 'steel', .004); B(9.3, 3.0, 1.492, 9.32, 3.52, 1.5, 'led'); });
    [[6.89, .46], [7.36, .46]].forEach(q => B(q[0], 3.32, .11, q[0] + q[1], 3.34, .78, 'walnut', .003)); [.11, .335, .56].forEach(z => B(7.83, 3.32, z, 8.42, 3.34, z + .22, 'walnut', .003));
    B(7.05, 2.86, .861, 7.85, 3.28, .868, 'steel', .002); [[7.09, 7.43], [7.47, 7.81]].forEach(q => B(q[0], 2.92, .864, q[1], 3.25, .872, 'graph')); C(7.45, 2.83, .86, 1.16, .014, 'steel'); B(7.44, 2.83, 1.15, 7.46, 3.02, 1.17, 'steel'); C(7.45, 3.02, 1.08, 1.17, .013, 'steel');
    B(6.88, 2.752, .86, 9.72, 2.76, 1.5, 'splash');
    // Kệ gia vị ba tầng bên tay trái người nấu
    (cut ? [.98, 1.22] : [.98, 1.22, 1.46]).forEach((z, k) => { B(8.5, 2.76, z, 9.1, 2.885, z + .018, 'walnut', .003); B(8.5, 2.878, z + .055, 9.1, 2.884, z + .062, 'brass'); for (let i = 0; i < 10; i++) { const x = 8.535 + i * .058, m = ['cognacP', 'ochreP', 'olive', 'book4', 'book1'][(i * 2 + k * 3) % 5]; if (k === 0 && i > 5) { if (i % 2 === 0) { C(x, 2.825, z + .018, z + .15, .027, i === 6 ? 'cognacP' : 'black'); C(x, 2.825, z + .15, z + .2, .027, i === 6 ? 'cognacP' : 'black', .01); } } else { C(x, 2.825, z + .018, z + .097, .022, m); C(x, 2.825, z + .097, z + .114, .023, 'black'); } } });
    B(8.0, 2.8, .86, 8.03, 3.02, 1.16, 'walnut', .01); C(8.2, 2.88, .86, 1.0, .05, 'trav'); C(8.32, 2.88, .86, .96, .04, 'cognacP');
    hi(() => { B(6.88, 2.76, 1.85, 9.38, 3.1, 2.55, 'taupeP'); [0, 1, 2, 3, 4].forEach(i => B(6.883 + i * .495, 3.1, 1.855, 6.883 + i * .495 + .49, 3.118, 2.545, 'taupeP', .003)); B(8.46, 2.8, 1.84, 9.36, 2.82, 1.85, 'led'); B(6.88, 2.76, 1.5, 6.9, 3.08, 1.85, 'walnut'); B(8.42, 2.76, 1.5, 8.44, 3.08, 1.85, 'walnut'); B(6.88, 2.762, 1.5, 8.44, 3.08, 1.525, 'walnut'); B(6.9, 2.8, 1.49, 8.42, 2.82, 1.5, 'led'); B(6.9, 2.8, 1.84, 8.42, 2.82, 1.85, 'led'); [7.0, 7.12, 7.24].forEach(x => C(x, 2.9, 1.525, 1.62, .04, 'trav')); books(7.6, 2.8, 1.525, 10); C(8.2, 2.9, 1.525, 1.7, .06, 'black', .04); });
    zone(-.05, -.125);
    B(7.55, 4.6, 0, 8.5, 4.88, .08, 'graph'); B(7.55, 4.58, .08, 8.5, 4.88, .82, 'taupeP'); [7.555, 8.03].forEach(x => { B(x, 4.56, .09, x + .465, 4.58, .81, 'walnut', .003); }); B(7.95, 4.545, .5, 7.965, 4.56, .7, 'black'); B(8.085, 4.545, .5, 8.1, 4.56, .7, 'black');
    B(7.55, 4.545, .82, 8.5, 4.88, .86, 'granite', .003); [7.53, 8.5].forEach(x => B(x, 4.55, 0, x + .02, 4.9, Math.min(2.2, H), 'taupeP')); B(7.55, 4.88, 0, 8.5, 4.9, Math.min(2.2, H), 'walnut');
    hi(() => { B(7.55, 4.58, 1.7, 8.5, 4.88, 2.2, 'taupeP'); [7.555, 8.03].forEach(x => B(x, 4.56, 1.705, x + .465, 4.58, 2.195, 'walnut', .003)); B(7.57, 4.84, 1.69, 8.48, 4.86, 1.7, 'led'); }); fryer(7.75, 4.71, .86, -1); cooker(8.1, 4.71, .86, -1); rice(8.37, 4.72, .86);
    // ---- WC
    zone(0, 0); g = 'wet';
    const wt = Math.min(2.4, H);
    [[.075, .075, .085, 2.575], [1.415, .075, 1.425, 2.575], [.075, .075, 1.425, .085], [1.525, .075, 1.535, 2.575], [1.525, .075, 2.775, .085], [1.525, 2.565, 2.775, 2.575], [2.765, 1.09, 2.775, 2.575], [.075, 2.565, .64, 2.575], [.075, .075, .5, .625]].forEach(q => B(q[0], q[1], 0, q[2], q[3], wt - .002, 'wetwall'));
    const wc = (x, y) => { B(x, y - .19, .4, x + .18, y + .19, .78, 'ceramic', .03); B(x + .12, y - .13, 0, x + .55, y + .13, .36, 'ceramic', .05); add({ k: 's', p: [x + .42, y, .39, .26, .19, .045], m: 'ceramic' }); };
    const ba = (x, y) => { B(x, y - .32, .5, x + .42, y + .32, .78, 'walnut', .006); B(x, y - .33, .78, x + .45, y + .33, .84, 'ceramic', .02); C(x + .08, y, .84, 1, .015, 'steel'); hi(() => { B(x, y - .3, 1.15, x + .03, y + .3, 1.95, 'mirror'); B(x, y - .3, 1.13, x + .02, y + .3, 1.14, 'led'); }); };
    ba(.09, 2.1); wc(.09, 1.48); B(.085, 1.02, 0, .9, 1.03, Math.min(2, H), 'glass'); hi(() => { C(.98, .12, .9, 1.95, .01, 'steel'); C(.98, .25, 1.93, 1.95, .1, 'steel'); });
    ba(1.54, .625); wc(1.54, 1.28); B(1.535, 1.67, 0, 2.3, 1.68, Math.min(2, H), 'glass'); hi(() => { C(1.64, 2.45, .9, 1.95, .01, 'steel'); C(1.76, 2.35, 1.93, 1.95, .1, 'steel'); });
    // ---- Ban công, lô gia
    g = 'out';
    zone([[3.17, 2.9], [5.73, 5.46]], [[5.78, 6.02], [6.94, 6.98]]); const rail = Math.min(1.1, H); for (let x = 3.2; x < 5.75; x += .11) C(x, 6.97, .1, rail, .011, 'alu'); B(3.17, 6.94, rail, 5.73, 7, rail + .04, 'alu'); B(3.17, 6.94, .06, 5.73, 7, .1, 'alu');
    B(4.95, 6.05, .05, 5.7, 6.35, .62, 'white', .02); add({ k: 'c', ax: 'y', p: [5.25, 6.36, .34, .02, .22, .22], m: 'graph' }); B(4.9, 6.0, .72, 5.72, 6.42, .75, 'oak');
    plant(3.42, 6.72, 0, 1.3); plant(3.85, 6.78, 0, 1); plant(5.5, 6.75, 0, 1.2); plant(5.2, 6.2, .75, .6); chairD(4.45, 6.4, Math.PI / 2, 'oak');
    zone([[8.675, 8.575], [9.3, 9.2], [9.725, 9.575]], [[4.675, 4.525], [6.2, 6.24], [6.95, 7.0]]); B(8.68, 6.95, 1.05, 9.72, 7.02, 1.09, 'alu'); B(8.7, 6.2, .03, 9.3, 6.82, .86, 'white', .02); add({ k: 'c', ax: 'y', p: [9, 6.195, .45, .02, .19, .19], m: 'graph' }); hi(() => { B(8.7, 6.24, .88, 9.3, 6.82, 1.71, 'white', .02); add({ k: 'c', ax: 'y', p: [9, 6.235, 1.3, .02, .19, .19], m: 'graph' }); [5.0, 5.25, 5.5].forEach(y => B(8.72, y, 2.35, 9.68, y + .015, 2.365, 'steel')); }); B(9.35, 6.25, 0, 9.7, 6.82, .85, 'offwhite', .006); B(9.34, 6.24, .85, 9.71, 6.83, .88, 'granite');
    zone(0, 0); return P;
  }

  // Danh mục nội thất: phòng, tên, kích thước D x R x C (cm), chất liệu
  const FURN = [
    ['living', 'Vách tivi kín kệ', '241 × 35 × 272', 'Vân óc chó, ô tivi ốp vân đá be, TV 55 inch, hai cột kệ sách, tủ dưới óc chó, tủ trên be sáng', ["tv"]],
    ['living', 'Sofa 2 chỗ bo tròn', '134 × 93 × 78', 'Vải bouclé kem, nên chọn loại chống bám bẩn', ["sofa", "Tây Nam"]],
    ['living', 'Bàn trà nhỏ và bàn phụ', 'Ø48 và Ø34', 'Mặt vân đá, thép đen', ["tea", "", "Mặt tròn, không có góc nhọn"]],
    ['living', 'Quầy nước, cà phê kiêm tủ chén', '92 × 35 × 89', 'Vân óc chó, mặt vân đá be, 3 ngăn kéo, 3 cánh, máy lọc nước để bàn', ["water"]],
    ['living', 'Tủ ly treo trên quầy', '92 × 26 × 92', 'Vân óc chó, một nửa cánh kính khói, một nửa kệ hở', ["upper"]],
    ['living', 'Tủ giày đa năng sát trần', '98 × 31 × 272', 'Vân óc chó, 6 cánh, khoảng 20 đôi giày', ["shoe", "", "Cách bàn thờ hơn 1 m"]],
    ['living', 'Bàn thờ Thần Tài, Ông Địa', '41 × 41 × 61', 'Gỗ, cao 61 cm chưa tính đế 8 cm, đèn LED, đặt sát sàn, mặt quay Tây Bắc, vách gỗ sau lưng cao 95 cm', ["altar", "Tây Bắc", "Gần như đối thẳng cửa chính và đứng sát sofa", 1]],
    ['living', 'Băng ngồi thay giày', '60 × 29 × 49', 'Óc chó, nệm nâu, hai tầng để giày', ["shoe", "", "Cách bàn thờ hơn 1 m"]],
    ['living', 'Bàn ăn tròn', 'Ø104 × 75', 'Mặt vân óc chó, chân thép đen', ["dine", "", "Thẳng hàng với cửa chính nhưng cách khoảng 4,6 m, có sofa che bớt", 1]],
    ['living', 'Ghế ăn (4)', '46 × 46 × 76', 'Giả da nâu vàng, dễ lau', ["seat"]],
    ['kitchen', 'Tủ bếp dưới, giữ mặt đá đen', '156 × 56 × 82', 'MDF chống ẩm, vân óc chó, tay nắm âm, cắt bớt đoạn cuối, chưa tính mặt đá dày 4 cm', ["sink", "", "Cách bếp từ khoảng 1,3 m"]],
    ['kitchen', 'Kệ hở có đèn', '156 × 32 × 35', 'Vân óc chó', ["upper"]],
    ['kitchen', 'Tủ treo chạy liền quanh tường', '250 × 34 × 70 và 100 × 34 × 93', 'Màu nâu xám, cánh nhấn mở, nối liền qua góc bếp', ["upper"]],
    ['kitchen', 'Kệ gia vị ba tầng', '60 × 12, ba tầng', 'Vân óc chó, thanh chắn vàng đồng, khoảng 25 hũ và chai', ["spice"]],
    ['kitchen', 'Tủ lạnh', '70 × 64 × 180', 'Đen, có khung bao', ["fridge", "", "Cách bếp từ hơn 2 m"]],
    ['master', 'Giường bục thấp', '180 × 200', 'Vân óc chó, đầu giường ốp da nâu vàng dài 186 cm, đầu quay Tây Nam, một bên sát tường cửa sổ', ["bed", "Tây Nam", "Không đối cửa phòng"]],
    ['master', 'Tủ áo phủ kín tường, ngăn phải', '135 × 56 × 272', 'Hai cánh lùa kính khói mờ để không soi giường và không vướng lối đi, đèn trong tủ', ["ward", "", "Kính mờ nên không soi giường"]],
    ['master', 'Tủ áo phủ kín tường, ngăn trái', '58 × 41 × 272', 'Vân óc chó, cánh mở về phía lối vào WC 1 để bàn không chắn', ["ward"]],
    ['master', 'Khoang trên cửa WC 1', '76 × 56 × 60', 'Vân óc chó, để chăn, vali', ["loft"]],
    ['master', 'Bàn đôi làm việc và trang điểm', '200 × 50 × 76', 'Vân óc chó, áp vách Tây Nam, hộc 3 ngăn ở giữa, ngăn kéo mỹ phẩm, cả hai chỗ ngồi nhìn Tây Nam', ["desk", "Tây Nam", "Cửa phòng ở phía sau lưng, nên đóng cửa khi ngồi làm việc", 1]],
    ['master', 'Gương gập và đôn trang điểm', '60 × 49, đôn Ø38', 'Đèn hai bên, gập xuống mặt bàn khi không dùng', ["vmir", "", "Nhìn ra cửa phòng, gập lại khi không dùng", 1]],
    ['master', 'Ghế làm việc', '47 × 44 × 92', 'Nâu vàng, xoay được, ngồi nhìn Tây Nam', ["chair", "Tây Nam", "Cửa phòng ở phía sau lưng, nên đóng cửa khi ngồi", 1]],
    ['master', 'Kệ treo trên bàn', '200 × 22 và 102 × 22', 'Vân óc chó, hai tầng, đèn gầm', ["over", "", "Nông hơn mặt bàn, không nằm ngay trên đầu người ngồi"]],
    ['girl', 'Giường đôi', '184 × 208', 'Gỗ óc chó, nệm 180 × 200, đầu giường nỉ xanh lá nhạt, đầu quay Tây Bắc', ["bed", "Tây Bắc", "Cửa phòng ở bên hông, không đối chân giường"]],
    ['girl', 'Tab đầu giường', '71 × 41 × 52', 'Be xám, mặt óc chó', ["tab"]],
    ['girl', 'Tủ áo chữ L, cánh quay ra giường', '98 × 55 × 255', 'MDF be xám, 2 cánh, tay nắm vàng đồng', ["ward", "", "Cánh đặc, không có gương"]],
    ['girl', 'Tủ áo chữ L, cánh trong hốc', '109 × 53 × 255', 'MDF be xám, 3 cánh, tay nắm vàng đồng', ["ward"]],
    ['girl', 'Kệ góc bo tròn', '77 × 44 × 255', 'Óc chó, 6 tầng hở, để sách và đồ chơi', ["shelf"]],
    ['girl', 'Bàn học và trang điểm dọc vách Đông Bắc', '120 × 52 × 76', 'Mặt óc chó, ngăn kéo be xám, gương gắn vách, ngồi nhìn Đông Bắc, cửa sổ bên phải', ["desk", "Đông Bắc", "Gương không soi giường, cửa phòng không nằm thẳng sau lưng"]],
    ['girl', 'Ghế học', '47 × 44 × 92', 'Nỉ xanh lá nhạt, xoay được', ["chair", "Đông Bắc"]],
    ['boy', 'Giường 1,2 m có giường phụ kéo ra', '120 × 200, giường phụ 90 × 190', 'Vân óc chó, ngủ được 3 người, đầu quay Tây Bắc', ["bed", "Tây Bắc", "Sau đầu giường là hốc nồi chiên, cần lớp cách nhiệt", 1]],
    ['boy', 'Võng xếp khung thép', '200 × 66 × 100', 'Vải bố nâu vàng, đầu nằm quay Tây Bắc, gấp gọn dựng vào góc khi kéo giường phụ', ["ham", "Tây Bắc"]],
    ['boy', 'Tab đầu giường', '21 × 38 × 60', 'Vân óc chó, có ổ cắm và đèn ngủ', ["tab"]],
    ['boy', 'Móc treo đồ', '55 × 6', 'Vân óc chó, 3 móc, ở vách cạnh cửa', ["hook"]],
    ['kitchen', 'Quầy bếp từ ở tường cuối', '100 × 59 × 86', 'Dùng lại đoạn đá cắt ra, người nấu quay lưng về Tây Nam', ["stove", "Tây Nam", "Cách chậu rửa khoảng 1,3 m"]],
    ['kitchen', 'Hốc nồi chiên, nồi áp suất, nồi cơm', '95 × 34 × 84', 'Âm vào vách, mặt đá cao 86 cm, ổ cắm riêng, dưới và trên có tủ', ["heat", "", "Sau vách là đầu giường con trai, cần lớp cách nhiệt", 1]]
  ];
  const CAM = {
    tvw: { e: [5.56, 2.85, 1.42], t: [2.9, 2.38, 1.33], f: 92 },
    nook: { e: [6.87, 3.59, 1.5], t: [8.01, 4.59, 1.1], f: 78 },
    altar: { e: [5.04, 0.74, 0.8], t: [5.38, 2.15, 0.38], f: 60 },
    living: { e: [5.41, 1.25, 1.55], t: [3.72, 3.5, 0.95], f: 88 }, sofa: { e: [3.03, 4.15, 1.5], t: [5.15, 2.4, 0.85], f: 74 }, entry: { e: [4.75, 3.05, 1.5], t: [3.75, 0.2, 1.15], f: 78 }, dining: { e: [4.99, 3.5, 1.6], t: [3.72, 5.2, 1], f: 88 }, kitchen: { e: [6.85, 4.22, 1.6], t: [8.85, 3.13, 1.3], f: 88 }, spice: { e: [7.81, 3.92, 1.5], t: [8.95, 2.97, 1.32], f: 72 },
    ward: { e: [2.3, 6.1, 1.65], t: [1.15, 2.73, 1.15], f: 84 }, desk: { e: [2.5, 4.6, 1.6], t: [0.3, 4.1, 0.95], f: 80 },
    master: { e: [2.45, 3.4, 1.75], t: [0.7, 5.4, 0.62], f: 98 }, girl: { e: [5.95, 2.45, 1.65], t: [8.5, 0.7, 0.7], f: 94, hide: 'leaf' }, girlw: { e: [8.0, 2.6, 1.6], t: [9.75, 0.95, 1.15], f: 88 }, girlv: { e: [9.0, 2.0, 1.6], t: [10.6, 2.85, 0.92], f: 74 }, boy: { e: [6.9, 4.62, 1.62], t: [6.72, 6.3, 0.62], f: 94 }, hammock: { e: [7.11, 6.75, 1.5], t: [6.08, 5.28, 0.62], f: 88 }
  };
  const CAPWEB = '#c9a987';
  root.HOUSE = { CAPWEB, GLASS, CEIL, CUT, MAT, W, ROOMS, FURN, CAM, build };
  if (typeof module !== 'undefined') module.exports = root.HOUSE;
})(typeof window !== 'undefined' ? window : globalThis);
