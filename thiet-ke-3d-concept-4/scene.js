// Dữ liệu căn hộ (đơn vị: mét), kích thước vỏ nhà theo bản vẽ kiến trúc. x = sang phải (đông), y = ra mặt tiền (nam), z = lên cao.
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
    // Phòng vợ chồng: be và nâu đất
    earthF: { c: '#98836c', r: .95, tex: 'fab' }, earthF2: { c: '#b7a58d', r: .95, tex: 'fab' }, earthWall: { c: '#e2d0ae', r: .85 }, ochreF: { c: '#cdb481', r: .95, tex: 'fab' }, clay: { c: '#b89c80', r: .7 },
    // Túi xách và mỹ phẩm trên kệ trang điểm
    leaC: { c: '#eadfcd', r: .5 }, leaT: { c: '#b29578', r: .5 }, leaB: { c: '#5f4636', r: .45 }, perfA: { c: '#dfb473', r: .08 }, perfB: { c: '#e6c5b8', r: .08 }, lip1: { c: '#a5493f', r: .4 }, lip2: { c: '#c97c6c', r: .4 }, nude: { c: '#dcb9a2', r: .5 },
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
    { a: [6.53, 2.875], b: [9.65, 2.875], t: .1 },
    // Khối tường có sẵn cạnh quầy rửa (chỗ có công tắc), đo từ ảnh thực tế
    { a: [6.53, 2.875], b: [6.53, 3.54], t: .1 },
    { a: [9.65, 3.495], b: [10.9, 3.495], t: .15, o: [{ s: .13, e: 1.13, z0: 1, z1: 2.2, k: 'win' }] },
    { a: [10.9, .895], b: [10.9, 3.495], t: .15 }, { a: [9.65, .895], b: [10.9, .895], t: .15 }, { a: [9.65, 0], b: [9.65, .895], t: .15 },
    { a: [2.825, 0], b: [2.825, 2.625], t: .1, o: [{ s: .36, e: 1.07, z0: 0, z1: 2.05, k: 'wc' }] },
    { a: [0, 2.625], b: [2.825, 2.625], t: .1, o: [{ s: .66, e: 1.39, z0: 0, z1: 2.05, k: 'wc' }] },
    { a: [1.475, 0], b: [1.475, 2.625], t: .1 },
    // Vách phòng con gái đẩy ra phía khách 50 cm ở đoạn y 3,235 đến 4,94, gần ngang mặt vách tivi
    { a: [2.825, 2.625], b: [2.825, 3.235], t: .1, n: 1 }, { a: [2.825, 3.235], b: [3.325, 3.235], t: .1, n: 1 },
    { a: [3.325, 3.235], b: [3.325, 4.94], t: .1, n: 1, o: [{ s: .085, e: .785, z0: 0, z1: 2.1, k: 'door', tr: 1 }] },
    { a: [2.825, 4.94], b: [3.325, 4.94], t: .08, n: 1 }, { a: [2.825, 4.94], b: [2.825, 5.97], t: .1, n: 1, o: [{ s: .16, e: .86, z0: 0, z1: 2.1, k: 'door' }] },
    // Vách ngang giữa hai phòng cao 2,1 m, để hở phía trên cho phòng trong lấy sáng, gió và dùng chung máy lạnh
    { a: [0, 4.94], b: [2.825, 4.94], t: .08, n: 1, h: 2.1 },
    // Vách phòng vợ chồng kéo thẳng từ khối tường có sẵn tới tường cửa chính, lùi sau cột 74 cm
    { a: [6.53, 0], b: [6.53, 2.875], t: .1, n: 1, o: [{ s: 1.08, e: 1.83, z0: 0, z1: 2.1, k: 'door' }] }
  ];
  // Bếp mở thông ra phòng khách, không có vách kính
  const GLASS = [];
  // Phòng: p = đa giác theo tim tường, i = lọt lòng theo bản vẽ (dùng để tính diện tích)
  const ROOMS = [
    { id: 'girl', n: 'Phòng con gái', f: [[0, 2.625, 2.825, 4.94], [2.825, 3.235, 3.325, 4.94]], p: [[0, 2.625], [2.825, 2.625], [2.825, 3.235], [3.325, 3.235], [3.325, 4.94], [0, 4.94]], i: [[.075, 2.675], [2.775, 2.675], [2.775, 3.285], [3.275, 3.285], [3.275, 4.9], [.075, 4.9]], at: [1.75, 3.58] },
    { id: 'boy', n: 'Phòng con trai', p: [[0, 4.94], [2.825, 4.94], [2.825, 7.05], [0, 7.05]], i: [[.075, 4.98], [2.775, 4.98], [2.775, 6.975], [.075, 6.975]], at: [1.75, 5.95] },
    { id: 'master', n: 'Phòng vợ chồng', p: [[6.53, 0], [9.65, 0], [9.65, .895], [10.9, .895], [10.9, 3.495], [9.65, 3.495], [9.65, 2.875], [6.53, 2.875]], i: [[6.58, .075], [9.575, .075], [9.575, .97], [10.825, .97], [10.825, 3.42], [9.725, 3.42], [9.725, 2.825], [6.58, 2.825]], at: [8.55, 1.3] },
    { id: 'living', n: 'Khách và góc làm việc', f: [[2.825, 0, 6.53, 3.235], [3.325, 3.235, 6.53, 3.59], [3.325, 3.59, 5.675, 4.94], [2.825, 4.94, 5.675, 5.97]], p: [[2.825, 0], [6.53, 0], [6.53, 3.59], [5.675, 3.59], [5.675, 5.97], [2.825, 5.97], [2.825, 4.94], [3.325, 4.94], [3.325, 3.235], [2.825, 3.235]], i: [[2.875, .075], [6.48, .075], [6.48, 3.59], [5.675, 3.59], [5.675, 5.92], [2.875, 5.92], [2.875, 4.98], [3.375, 4.98], [3.375, 3.185], [2.875, 3.185]], at: [4.3, 3.2] },
    { id: 'kitchen', n: 'Bếp và ăn', f: [[6.53, 2.875, 9.65, 3.59], [5.675, 3.59, 9.65, 4.475], [5.675, 4.475, 8.525, 7.05]], p: [[6.53, 2.875], [9.65, 2.875], [9.65, 4.475], [8.525, 4.475], [8.525, 7.05], [5.675, 7.05], [5.675, 3.59], [6.53, 3.59]], i: [[6.58, 2.925], [9.575, 2.925], [9.575, 4.425], [8.475, 4.425], [8.475, 6.975], [5.725, 6.975], [5.725, 5.92], [5.675, 5.92], [5.675, 3.59], [6.58, 3.59]], at: [7.4, 4.2] },
    { id: 'wc1', n: 'WC 1', p: [[0, 0], [1.475, 0], [1.475, 2.625], [0, 2.625]], i: [[0.075, 0.075], [1.425, 0.075], [1.425, 2.575], [0.075, 2.575]], at: [.95, 1.5] },
    { id: 'wc2', n: 'WC 2', p: [[1.475, 0], [2.825, 0], [2.825, 2.625], [1.475, 2.625]], i: [[1.525, 0.075], [2.775, 0.075], [2.775, 2.575], [1.525, 2.575]], at: [2.35, 1.4] },
    { id: 'balcony', n: 'Ban công', p: [[2.825, 5.97], [5.675, 5.97], [5.675, 7.05], [2.825, 7.05]], i: [[2.875, 6.02], [5.475, 6.02], [5.475, 6.975], [2.875, 6.975]], at: [4.1, 6.55] },
    { id: 'loggia', n: 'Lô gia giặt', p: [[8.525, 4.475], [9.65, 4.475], [9.65, 7.05], [8.525, 7.05]], i: [[8.575, 4.525], [9.575, 4.525], [9.575, 6.975], [8.575, 6.975]], at: [9.07, 5.3] }
  ];
  ROOMS.forEach(r => { let s = 0; r.i.forEach((q, k) => { const n = r.i[(k + 1) % r.i.length]; s += q[0] * n[1] - n[0] * q[1]; }); r.area = Math.abs(s) / 2; });

  const inRoom = q => ROOMS.some(r => { let c = false; r.p.forEach((a, i) => { const b = r.p[(i + 1) % r.p.length]; if (a[1] > q[1] !== b[1] > q[1] && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }); return c; });

  function build(mode, mo) { // mo: mở cánh tủ giày để chụp bên trong
    // mode: 'cut' (nhìn từ trên) | 'full' (nhìn trong phòng)
    const H = mode === 'cut' ? CUT : CEIL, P = [], cut = mode === 'cut';
    let g = 'shell';
    // Dời đồ theo tường thật: món nào bám tường nào thì đi theo tường đó, khoảng trống ở giữa co giãn. zone(trục x, trục y): số = dời đều, bảng [[cũ, mới]] = nội suy, 0 = toạ độ thật
    let zx = null, zy = null;
    const lin = (K, v) => { if (!K) return v; if (typeof K === 'number') return v + K; const n = K.length; if (v <= K[0][0]) return v - K[0][0] + K[0][1]; for (let i = 1; i < n; i++) if (v <= K[i][0]) return K[i - 1][1] + (v - K[i - 1][0]) * (K[i][1] - K[i - 1][1]) / (K[i][0] - K[i - 1][0]); return v - K[n - 1][0] + K[n - 1][1]; };
    const zone = (x, y) => { zx = x; zy = y; }, X_ = v => lin(zx, v), Y_ = v => lin(zy, v);
    const fit = o => { const p = o.p; if (o.k === 'b' || o.k === 't') { p[0] = X_(p[0]); p[1] = Y_(p[1]); p[3] = X_(p[3]); p[4] = Y_(p[4]); } else if (o.k === 'm') { for (let i = 0; i < p.length; i += 3) { p[i] = X_(p[i]); p[i + 1] = Y_(p[i + 1]); } } else { const a = X_(p[0]), b = Y_(p[1]); if (o.k === 'l') { p[3] += a - p[0]; p[4] += b - p[1]; } p[0] = a; p[1] = b; } return o; };
    const add = o => { o.g = g; if (tg) o.t = tg; P.push(zx || zy ? fit(o) : o); return o; };
    const B = (x0, y0, z0, x1, y1, z1, m, r) => add({ k: 'b', p: [Math.min(x0, x1), Math.min(y0, y1), z0, Math.max(x0, x1), Math.max(y0, y1), z1], m, r: r || 0 });
    const C = (x, y, z0, z1, r, m, r2) => add({ k: 'c', p: [x, y, z0, z1, r, r2 === undefined ? r : r2], m });
    const S = (x, y, z, rx, ry, rz, m) => add({ k: 's', p: [x, y, z, rx, ry === undefined ? rx : ry, rz === undefined ? rx : rz], m });
    const hi = f => { if (!cut) f(); };
    // t: 'w' rèm cửa sổ mặt ngoài, 'p' đèn thả; góc cả căn dùng để ẩn rèm cùng tường phía người xem và bỏ bóng đèn in xuống sàn
    let tg = ''; const tag = (t, f) => { tg = t; f(); tg = ''; };

    // ---- Vỏ nhà
    ROOMS.forEach(r => {
      const m = /wc|loggia/.test(r.id) ? 'tileWet' : r.id === 'balcony' ? 'deck' : 'floorW', h = ['master', 'girl', 'boy'].includes(r.id) ? .012 : 0;
      (r.f ? r.f : r.i.length < 5 ? [[r.p[0][0], r.p[0][1], r.p[2][0], r.p[2][1]]] : r.id === 'kitchen' ? [[5.675, 2.875, 9.65, 4.475], [5.675, 4.475, 8.525, 7.05]] : r.p[1][0] < 3 ? (r.id === 'girl' ? [[0, 3.56, 1.46, 6.135], [0, 6.135, 1.6, 7.05]] : [[1.46, 3.56, 2.825, 6.135], [1.6, 6.135, 2.825, 7.05]]) : [[6.53, 0, 9.65, 2.875], [9.65, .895, 10.9, 3.495]]).forEach(q => B(q[0], q[1], -.12, q[2], q[3], h, m));
    });
    W.forEach(w => {
      const ver = w.a[0] === w.b[0], L = ver ? w.b[1] - w.a[1] : w.b[0] - w.a[0], h = w.t / 2, top = Math.min(H, w.h || H);
      const seg = (s, e, z0, z1, m, t) => { t = t || h; if (z1 - z0 < .001) return; ver ? B(w.a[0] - t, w.a[1] + s, z0, w.a[0] + t, w.a[1] + e, z1, m) : B(w.a[0] + s, w.a[1] - t, z0, w.a[0] + e, w.a[1] + t, z1, m); };
      const ws = (s, e, z0, z1) => { seg(s, e, z0, z1, 'wall'); if (cut && z1 >= top - .001) seg(s, e, top, top + .012, 'cap'); if (z0 === 0 && (!w.h || w.n)) [-1, 1].forEach(v => { const at = k => ver ? [w.a[0] + v * (h + .1), w.a[1] + k] : [w.a[0] + k, w.a[1] + v * (h + .1)]; if (![s + .1, (s + e) / 2, e - .1].some(k => inRoom(at(k)))) return; const sd = (a, b, m, t) => ver ? B(w.a[0], w.a[1] + a, 0, w.a[0] + v * t, w.a[1] + b, LEN, m) : B(w.a[0] + a, w.a[1], 0, w.a[0] + b, w.a[1] + v * t, LEN, m); sd(s, e, 'skirt', h + .0125); for (let k = s + .6; k < e - .1; k += .6) sd(k, k + .003, 'skirtJ', h + .0132); }); };
      let c = -h; const os = w.o || [];
      os.forEach(o => {
        ws(c, o.s, 0, top); c = o.e;
        if (o.z0 > 0) ws(o.s, o.e, 0, Math.min(o.z0, top));
        if (o.z1 < top) { if (o.tr) { ws(o.s, o.e, o.z1, 2.16); seg(o.s, o.e, 2.16, 2.62, 'fluted', .006); [[o.s, o.s + .03], [o.e - .03, o.e]].forEach(q => seg(q[0], q[1], 2.16, 2.62, 'ash', .025)); ws(o.s, o.e, 2.62, top); } else ws(o.s, o.e, o.z1, top); }
        if (o.k === 'band') { if (!cut) { seg(o.s, o.e, o.z0, o.z1, 'fluted', .006); seg(o.s, o.e, o.z0, o.z0 + .03, 'ash', .042); seg(o.s, o.e, o.z1 - .03, o.z1, 'ash', .042); [0, 1, 2, 3].forEach(i => { const p = o.s + (o.e - o.s - .03) * i / 3; seg(p, p + .03, o.z0, o.z1, 'ash', .042); }); } return; }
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
    B(6.6, 1.127, .015, 7.26, 1.163, dh, 'ash'); B(7.1, 1.095, 1, 7.22, 1.195, 1.02, 'black');
    g = 'shell';
    // Cột bê tông có sẵn, đo trên bản vẽ
    B(5.475, 6, 0, 5.68, 6.98, H, 'wall'); cut && B(5.475, 6, H, 5.68, 6.98, H + .013, 'cap');
    [[5.468, 0, 5.742, .61], [5.468, 5.63, 5.742, 6.23], [-.074, 0, .185, .61], [-.074, 5.63, .185, 6.23], [9.52, 0, 9.724, .61], [9.52, 5.63, 9.724, 6.23]].forEach(c => { B(c[0], c[1], 0, c[2], c[3], H, 'wall'); B(c[0] - .0125, c[1] - .0125, 0, c[2] + .0125, c[3] + .0125, LEN, 'skirt'); cut && B(c[0], c[1], H, c[2], c[3], H + .014, 'cap'); });
    // Trần và đèn âm trần
    hi(() => {
      B(-.1, -.1, CEIL, 9.75, 7.15, CEIL + .1, 'ceil'); B(9.75, .8, CEIL, 11, 3.6, CEIL + .1, 'ceil'); zone([[0, 0], [3.1, 2.825], [5.8, 5.675], [9.8, 9.65], [10.7, 10.8]], [[0, 0], [2.7, 2.75], [4.6, 4.475], [7, 7.05]]);
      [[.6, 3.12], [1.6, 3.12], [2.6, 3.12], [.8, 6.4], [2.4, 6.4], [3.8, .7], [5.1, .9], [5.1, 2.2], [3.6, 3.4], [5.3, 3.4], [3.6, 5.3], [6.6, 3.8], [7.8, 3.8], [9, 3.8], [6.25, 1.25], [7.35, .95], [7.35, 2], [8.8, 1.6], [10.2, 1.9], [6.2, 4.9], [7.7, 5], [7.7, 6.5], [.85, .6], [.85, 1.8], [2.4, .7], [2.4, 1.9]].forEach(q => { C(q[0], q[1], CEIL - .012, CEIL - .002, .055, 'white'); C(q[0], q[1], CEIL - .016, CEIL - .011, .04, 'lamp'); });
      [[4.45, 3.9], [8, 1.5], [1.6, 4.9]].forEach(q => S(q[0], q[1], CEIL - .02, .045, .045, .04, 'red')); zone(0, 0);
    });

    // Dầm có sẵn nối hai cột và dầm sát tường cửa chính, đáy khoảng 2,43 và 2,4 m đo từ ảnh
    g = 'drop'; hi(() => { B(5.468, .61, 2.43, 5.742, 5.63, CEIL - .002, 'wall'); B(5.742, .076, 2.4, 6.48, .2, CEIL - .002, 'wall'); B(6.58, .076, 2.4, 9.52, .2, CEIL - .002, 'wall'); }); g = 'shell';

    // ---- Hàm nội thất
    const drape = (x0, x1, y, z0, z1, m) => { const n = Math.max(2, Math.round((x1 - x0) / .07)); for (let i = 0; i <= n; i++) C(x0 + (x1 - x0) * i / n, y + (i % 2 ? .012 : -.012), z0, z1, .042, m); };
    const curtain = (x0, x1, y, m, z0) => hi(() => tag('w', () => { const z = z0 || .06; B(x0 - .1, y - .05, CEIL - .1, x1 + .1, y + .05, CEIL - .02, 'white'); drape(x0 - .05, x0 + .28, y, z, CEIL - .1, m); drape(x1 - .28, x1 + .05, y, z, CEIL - .1, m); }));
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
    // Bàn thờ Thần Tài, Ông Địa: đặt sát sàn. R = [x lưng, y giữa, 1]: lưng tựa vách Tây Nam, mặt quay Đông Bắc
    const B_ = B, C_ = C, S_ = S, altar = (y0, w, m, R) => {
      const M = R && R[2], T = (x, y) => M ? [R[0] + 5.735 - x, R[1] + y - y0 - w / 2] : R ? [R[0] - (y - y0 - w / 2), R[1] - (5.735 - x)] : [x, y];
      const B = (a, b, c, d, e, f, m, r) => { const p = T(a, b), q = T(d, e); return B_(Math.min(p[0], q[0]), Math.min(p[1], q[1]), c, Math.max(p[0], q[0]), Math.max(p[1], q[1]), f, m, r); };
      const C = (x, y, ...k) => C_(...T(x, y), ...k), S = (x, y, z, rx, ry, rz, m) => S_(...T(x, y), z, R && !M ? ry : rx, R && !M ? rx : ry, rz, m);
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

    // ---- Hai phòng của hai bé, ngăn ngang (toạ độ thật)
    const desk3 = (x, f, y0, y1, dr, F, Pm, f2) => { // bàn học áp tường x, bé nhìn về phía f (1 Đông Bắc, -1 Tây Nam). dr: hộc kéo ở đầu y1
      const BX = (u0, a, z0, u1, b, z1, m, r) => B(x - f * u0, a, z0, x - f * u1, b, z1, m, r), T = .735, h = y1 - y0, d0 = dr ? y1 - .36 : y0 + .02, c = dr ? (y0 + d0) / 2 : (d0 + .34 + y1) / 2;
      BX(.003, y0, .7, .5, y1, T, 'ash', .005); [y0 + .005, y1 - .03].forEach(y => BX(.01, y, 0, .48, y + .025, .7, 'ash')); BX(.02, d0, 0, .46, d0 + .34, .7, 'white', .004); [.05, .27, .49].forEach(z => { BX(.46, d0 + .004, z, .478, d0 + .336, z + .2, Pm, .003); BX(.478, d0 + .12, z + .15, .49, d0 + .22, z + .162, 'ash'); });
      chairX(x - f * .78, c, f, F); BX(.2, c - .15, T, .42, c + .15, T + .007, 'white'); C(x - f * .13, d0 + .1, T, T + .015, .06, 'white'); C(x - f * .13, d0 + .1, T + .015, 1.06, .008, 'white'); C(x - f * .2, d0 + .13, 1.02, 1.11, .055, Pm, .03); S(x - f * .2, d0 + .13, 1.03, .03, .03, .02, 'lamp'); C(x - f * .12, dr ? y0 + .1 : y1 - .1, T, .84, .035, Pm);
      hi(() => { const bx = u => Math.min(x - f * u, x - f * (u + .16)); BX(.003, y0 + .04, .8, .016, y1 - .04, 1.14, Pm); [.2, .45, .7].forEach((k, i) => BX(.016, y0 + h * k, .88 + i % 2 * .06, .02, y0 + h * k + .11, 1.0 + i % 2 * .06, i % 2 ? f2 : 'white'));
        [1.2, 1.52].forEach(z => BX(.003, y0, z, .225, y1, z + .022, 'ash')); [y0, y0 + h / 2 - .01, y1 - .02].forEach(y => BX(.003, y, 1.2, .225, y + .02, 1.542, 'ash')); BX(.18, y0 + .04, 1.192, .2, y1 - .04, 1.2, 'led');
        const m = y0 + h / 2; books(bx(.03), y0 + .04, 1.222, 12, true, .16); BX(.03, m + .05, 1.222, .2, y1 - .06, 1.4, 'white', .012); BX(.03, y0 + .05, 1.542, .2, m - .06, 1.74, Pm, .012); books(bx(.03), m + .03, 1.542, 13, true, .16); }); };
    // Phòng trong, con gái: giường 1m4 dọc vách ngang, đầu quay Tây Nam; bàn học dọc tường WC 2, nhìn Tây Bắc, bo góc phía cửa WC 1; tủ áo ở góc sau cửa phòng
    g = 'girl'; zone(0, 0);
    B(.1, 3.482, .05, 2.04, 4.885, .32, 'ash', .008); [.66, 1.35].forEach(x => { B(x, 3.477, .08, x + .68, 3.49, .3, 'white', .004); B(x + .25, 3.475, .28, x + .43, 3.479, .3, 'coralP'); }); B(.077, 3.477, .05, .1, 4.885, .95, 'coralP', .01); B(.105, 3.482, .32, 2.03, 4.88, .48, 'linen', .045); B(.72, 3.477, .36, 2.035, 4.883, .53, 'coralF', .04); B(2.04, 3.472, .03, 2.068, 4.888, .9, 'ash', .012); B(2.0365, 3.53, .57, 2.041, 4.83, .86, 'coralP', .002); /* tấm chân giường cao 90 cm che phía cửa phòng, dày 2,8 cm, kẹp giữa giường và tủ áo */ [3.53, 4.2].forEach(y => B(.15, y, .47, .56, y + .62, .61, 'white', .06)); B(.52, 3.97, .48, .72, 4.39, .64, 'butterF', .06);
    ward(2.07, 4.36, 3.268, 4.888, 4, -1, 'ash', 2.1); cut && B(2.07, 4.342, 2.1, 3.268, 4.888, 2.104, 'ash');
    { const a = 1.42, b = 2.765, w = 2.683, d = 3.083, T = .735, q = .25, I = [...Array(13).keys()], xi = i => a + q - q * Math.cos(Math.PI * i / 24), e = i => d - q + q * Math.sin(Math.PI * i / 24); // mặt bàn chữ nhật 134 x 40, góc phía cửa WC 1 bo tròn 25 cm
      B(a + q - .001, w, .7, b, d, T, 'ash'); B(a, w, .7, a + .01, d - q, T, 'ash'); add({ k: 'm', n: [12, 1], m: 'ash', p: [...I.flatMap(i => [xi(i), w, T]), ...I.flatMap(i => [xi(i), e(i), T]), ...I.flatMap(i => [xi(i), w, .7]), ...I.flatMap(i => [xi(i), e(i), .7])] }); add({ k: 'm', n: [12, 1], m: 'ash', p: [...I.flatMap(i => [xi(i), e(i), T]), ...I.flatMap(i => [xi(i), e(i), .7]), ...I.flatMap(i => [xi(i) + .002, e(i) - .01, T]), ...I.flatMap(i => [xi(i) + .002, e(i) - .01, .7])] });
      B(1.655, w, 0, 1.68, d - .02, .7, 'ash'); B(b - .025, w, 0, b, d - .02, .7, 'ash'); B(1.68, w + .01, .06, 2.04, d - .035, .7, 'white', .004); [.08, .29, .5].forEach(z => { B(1.685, d - .035, z, 2.036, d - .02, z + .195, 'coralP', .003); B(1.785, d - .022, z + .17, 1.935, d - .018, z + .19, 'ash'); });
      chairO(2.4, 3.26, -1, 'coralF'); B(2.25, 2.8, T, 2.55, 3.02, T + .006, 'white'); C(2.02, 2.82, T, T + .015, .06, 'white'); C(2.02, 2.82, T + .015, 1.04, .008, 'white'); C(2.06, 2.85, 1.0, 1.09, .055, 'coralP', .03); S(2.06, 2.85, 1.01, .03, .03, .02, 'lamp'); C(2.68, 2.78, T, .84, .035, 'coralP'); books(1.49, 2.7, T, 10, false, .16);
      hi(() => { B(2.12, 2.677, .82, 2.74, 2.69, 1.12, 'coralP'); [2.2, 2.38, 2.56].forEach((x, i) => B(x, 2.69, .9 + i % 2 * .05, x + .1, 2.694, 1.01 + i % 2 * .05, i % 2 ? 'butterP' : 'white'));
        [1.2, 1.52].forEach(z => B(a, 2.677, z, b, 2.9, z + .022, 'ash')); [a, 1.86, 2.305, b - .02].forEach(x => B(x, 2.677, 1.2, x + .02, 2.9, 1.542, 'ash')); B(a + .04, 2.86, 1.192, b - .04, 2.88, 1.2, 'led');
        books(1.46, 2.7, 1.222, 12, false, .16); B(1.9, 2.7, 1.222, 2.28, 2.88, 1.4, 'white', .012); books(2.345, 2.7, 1.222, 13, false, .16); B(1.46, 2.7, 1.542, 1.82, 2.88, 1.74, 'coralP', .012); books(1.95, 2.7, 1.542, 14, false, .16); plant(2.6, 2.79, 1.542, .3); }); }
    hi(() => { B(.64, 2.715, 2.16, 1.435, 2.735, 2.18, 'ash'); drape(1.21, 1.4, 2.725, .04, 2.16, 'cream'); }); // rèm che cửa WC 1
    hi(() => { B(.65, 2.677, 2.34, 1.58, 2.89, 2.64, 'white', .04); B(.075, 4.892, 2.1, 2.775, 4.988, 2.125, 'ash'); B(.1, 4.888, .5, 2.04, 4.899, 1.15, 'coralP'); B(.1, 4.878, 1.15, 2.04, 4.899, 1.175, 'ash'); tag('p', () => { C(2.5, 3.75, 2.35, CEIL, .004, 'white'); S(2.5, 3.75, 2.26, .15, .15, .13, 'lamp'); }); });
    // Phòng ngoài, con trai: giường 1m4 tựa vách ngang, đầu quay Tây Bắc; bàn học áp vách phòng khách, cửa sổ bên phải, ghế nằm ngoài dầm
    g = 'boy';
    B(.2, 5.01, .05, 1.66, 6.955, .32, 'ash', .008); [5.53, 6.24].forEach(y => { B(1.658, y, .08, 1.678, y + .7, .3, 'white', .004); B(1.678, y + .28, .18, 1.69, y + .42, .2, 'skyP'); }); B(.2, 4.983, .05, 1.66, 5.01, .95, 'skyP', .01); B(.21, 5.015, .32, 1.65, 6.945, .48, 'linen', .045); B(.205, 5.63, .36, 1.655, 6.95, .53, 'blueF', .04); [.27, .96].forEach(x => B(x, 5.06, .47, x + .63, 5.45, .61, 'white', .06)); B(.72, 5.41, .48, 1.14, 5.61, .64, 'butterF', .06);
    B(.077, 4.983, 0, .197, 5.6, .6, 'milk'); B(.077, 4.983, .6, .197, 5.6, .62, 'ash'); C(.137, 5.2, .62, .74, .035, 'butterP');
    desk3(2.773, 1, 5.86, 6.965, 0, 'blueF', 'skyP', 'butterP');
    hi(() => { [1.25, 1.58].forEach(z => B(.077, 6.26, z, .25, 6.94, z + .022, 'ash')); books(.09, 6.29, 1.272, 11, true, .14); B(.09, 6.68, 1.272, .24, 6.9, 1.42, 'skyP', .02); plant(.165, 6.42, 1.602, .32); books(.09, 6.6, 1.602, 9, true, .14);
      tag('w', () => { B(1.05, 6.915, 2.24, 2.61, 6.972, 2.32, 'white', .01); B(1.07, 6.943, 1.86, 2.59, 6.948, 2.25, 'cream'); B(1.07, 6.934, 1.84, 2.59, 6.956, 1.862, 'white'); }); });
    // Trần hạ che dầm (dầm ở y 5,92 đến 6,23, đáy ước lượng 2,4 m), đèn hắt ở mép. Nhóm riêng để ẩn khi xem trọn phòng từ trên
    g = 'drop'; hi(() => { B(.076, 5.85, 2.36, 2.774, 6.974, CEIL - .002, 'ceil'); B(.076, 5.79, 2.36, 2.774, 5.85, 2.4, 'ceil'); B(.09, 5.81, 2.4, 2.76, 5.83, 2.41, 'led'); [6.2, 6.68].forEach(y => { C(1.6, y, 2.348, 2.358, .055, 'white'); C(1.6, y, 2.344, 2.349, .04, 'lamp'); }); });
    // Che chỗ hai đoạn tường chồng nhau
    g = 'shell'; B(2.7715, 5.9, 0, 2.776, 6.04, H, 'wall'); B(2.7605, 5.9, 0, 2.7715, 6.04, LEN, 'skirt');
    // Hai cánh cửa đang mở vào trong phòng
    g = 'leaf'; [[2.615, 3.955, 1], [2.115, 5.15, -1]].forEach(q => { B(q[0], q[1], .015, q[0] + .615, q[1] + .036, Math.min(2.05, H), 'ash'); B(q[0] + .035, q[1] - .03, 1, q[0] + .155, q[1] + .066, 1.02, 'black'); });
    // ---- Phòng vợ chồng: lối thay đồ giữa hai dãy tủ, giường quay đầu Tây Bắc, bàn trang điểm trong hốc cửa sổ
    g = 'master';
    g = 'master'; zone(-.13, [[1.5, 1.5], [2.0, 2.175], [2.645, 2.82]]);
    { const q = [zx, zy]; zone(0, 0); ward(6.59, .085, 7.37, .642, 2, 1, 'milk', 2.35);
      // Dãy dưới tựa vách phòng khách, cánh mở về phía giường
      const a = 1.88, b = 2.82, X = 7.15, T = 2.55, w = (b - a) / 2; B(6.59, a, 0, X, b, .08, 'graph'); B(6.59, a, .08, X, b, T, 'milk'); [0, 1].forEach(i => { B(X, a + i * w + .003, .085, X + .018, a + (i + 1) * w - .003, T - .003, 'milk', .003); const y = a + w + (i ? .05 : -.05); B(X + .018, y - .008, .95, X + .036, y + .008, 1.35, 'brass'); }); zone(q[0], q[1]); }
    zone(-.12, 0); B(7.9, .08, .1, 9.62, .2, 1.12, 'earthF', .045); B(7.95, .2, .05, 9.55, 2.2, .3, 'ash', .012); B(7.98, .2, .3, 9.52, 2.19, .5, 'linen', .05); B(7.93, .8, .33, 9.57, 2.22, .56, 'white', .05); B(7.91, 1.42, .4, 9.59, 1.95, .58, 'earthF2', .04);
    [[8.02, 8.7], [8.8, 9.48]].forEach(q => { B(q[0], .22, .5, q[1], .6, .72, 'white', .07); B(q[0] + .04, .42, .52, q[1] - .04, .76, .7, 'cream', .07); }); B(8.5, .64, .54, 9.0, .82, .75, 'butterF', .07);
    B(7.53, .1, .24, 7.88, .48, .48, 'ash', .015); B(7.545, .48, .27, 7.865, .492, .45, 'white', .003); C(7.7, .3, .48, .64, .055, 'clay', .035); C(7.7, .3, .64, .81, .11, 'lamp', .075);
    hi(() => { B(7.52, .076, .08, 9.72, .083, 1.35, 'earthWall'); B(7.52, .076, 1.35, 9.72, .1, 1.375, 'ash'); tag('p', () => { C(8.6, 1.5, 2.35, CEIL, .004, 'ash'); C(8.6, 1.5, 2.2, 2.35, .25, 'cream', .2); C(8.6, 1.5, 2.195, 2.2, .22, 'lamp'); }); B(8.2, 2.6, 2.3, 9.1, 2.82, 2.58, 'white', .04); });
    B(7.7, .9, .013, 9.65, 2.5, .026, 'cream');
    zone([[9.6, 9.75], [9.9, 10.1], [10.62, 10.82]], [[1.2, 1.75], [2.61, 3.4]]);
    B(10.16, 1.2, .72, 10.62, 2.61, .755, 'ash', .006); [1.21, 2.13].forEach(y => { B(10.18, y, .06, 10.61, y + .47, .72, 'milk'); [.07, .29, .51].forEach(z => B(10.162, y + .003, z, 10.18, y + .467, z + .205, 'white', .003)); }); B(10.18, 1.68, .6, 10.61, 2.13, .72, 'milk');
    B(10.575, 1.5, .755, 10.6, 2.3, 1.25, 'ash', .004); B(10.569, 1.525, .785, 10.576, 2.275, 1.225, 'mirror'); [[1.525, 1.54], [2.26, 2.275]].forEach(q => B(10.564, q[0], .785, 10.57, q[1], 1.225, 'led')); B(10.25, 2.35, .755, 10.45, 2.55, .765, 'white', .004); C(9.93, 1.9, 0, .42, .19, 'ochreF'); C(9.93, 1.9, .42, .46, .195, 'ochreF', .18);
    zone([[9.86, 9.76], [9.98, 9.88], [10.52, 10.7], [10.61, 10.79]], .8); hi(() => { drape(9.86, 9.95, 2.57, .8, CEIL - .06, 'cream'); drape(10.52, 10.61, 2.57, .8, CEIL - .06, 'cream'); });

    // Kệ kín tường chữ L quanh bàn trang điểm (toạ độ thật): tường bàn y .99-3.28, tường bên trái x 9.745-10.81, cao sát trần
    { zone(0, 0); const a = .99, b = 1.745, F = 10.36, U = 10.53, E = 10.81, T = 2.7, hz = [1.13, 1.48, 1.83], z4 = 2.18, L = 9.745, D = 1.205, m = 2.5, e = 3.28;
      // góc dưới cạnh bàn: tủ một cánh
      B(F + .04, a, 0, E, b, .06, 'graph'); B(F + .02, a, .06, E, b, .72, 'milk'); B(F + .002, D + .015, .07, F + .02, b - .003, .717, 'white', .003); B(F - .012, b - .06, .5, F + .002, b - .048, .68, 'brass'); B(F, a, .72, E, b, .755, 'ash', .004);
      // tường bên trái: kệ hở từ sàn
      B(L + .03, a, 0, F, D - .03, .06, 'graph'); B(L, .985, 0, L + .022, D, Math.min(T, H), 'ash', .002); B(F - .022, .985, .06, F, D, .72, 'ash', .002); B(L + .022, .978, .06, U, .988, H > 2 ? z4 : H, 'milk');
      [.06, .39].forEach(z => B(L + .022, .988, z, F - .022, D - .003, z + .022, 'ash')); B(L + .022, .988, .72, F, D, .755, 'ash', .003); B(L + .022, .988, hz[0], U + .01, D, hz[0] + .022, 'ash', .002);
      B(L + .04, 1.0, .082, 10.035, D - .015, .3, 'butterF', .02); B(10.055, 1.0, .082, F - .035, D - .015, .3, 'earthF2', .02); books(L + .05, 1.0, .412, 10, false, .16); B(10.1, 1.0, .412, F - .035, D - .015, .6, 'milkF', .02);
      // tường bàn: khung đứng và tầng cạnh bàn
      B(U, a, .755, E, a + .022, Math.min(T, H), 'ash', .002); B(U, b - .022, .755, E, b, Math.min(T, H), 'ash', .002); B(E - .012, a + .022, .755, E, b - .022, H > 2 ? z4 : H, 'milk'); B(U, a + .022, hz[0], E - .012, b - .022, hz[0] + .022, 'ash');
      hi(() => { [m - .011, e - .022].forEach(y => B(U, y, hz[1], E, y + .022, T, 'ash', .002)); B(E - .012, b, hz[1], E, e, z4, 'milk');
        [hz[1], hz[2]].forEach(z => { B(U, a + .022, z, E - .012, b - .022, z + .022, 'ash'); B(U, b, z, E - .012, e - .022, z + .022, 'ash'); B(L + .022, .988, z, U + .01, D, z + .022, 'ash', .002); });
        [hz[0], hz[1], hz[2], z4].forEach(z => { B(U + .02, D + .01, z - .008, U + .035, b - .04, z, 'led'); B(L + .04, D - .035, z - .008, U, D - .02, z, 'led'); }); [hz[1], hz[2], z4].forEach(z => [[b + .02, m - .03], [m + .03, e - .04]].forEach(q => B(U + .02, q[0], z - .008, U + .035, q[1], z, 'led')));
        // hàng tủ kín sát trần
        B(U + .02, a, z4, E, e, T, 'milk'); B(L + .022, .988, z4, U + .02, D - .02, T, 'milk'); [[D, b - .022], [b, (b + m) / 2], [(b + m) / 2, m - .011], [m + .011, (m + e) / 2], [(m + e) / 2, e - .022]].forEach(q => B(U, q[0] + .003, z4 + .003, U + .02, q[1] - .003, T - .003, 'white', .003)); [[L + .022, 10.14], [10.14, U]].forEach(q => B(q[0] + .003, D - .02, z4 + .003, q[1] - .003, D, T - .003, 'white', .003));
        B(U, D, T, E, e, CEIL, 'milk'); B(L, .985, T, E, D, CEIL, 'milk');
      });
        // Đồ bày: t = 0 là kệ tường bàn (u theo y), t = 1 là kệ tường trái (u theo x); v tính từ mép trước kệ vào trong
        const pt = (t, u, v, z) => t ? [u, D - v, z] : [U + v, u, z], bx = (t, u0, v0, z0, u1, v1, z1, m, r) => { const a = pt(t, u0, v0), b = pt(t, u1, v1); B(a[0], a[1], z0, b[0], b[1], z1, m, r); }, cy = (t, u, v, z0, z1, r, m, r2) => { const a = pt(t, u, v); C(a[0], a[1], z0, z1, r, m, r2); };
        const tube = (t, q, r, m) => q.slice(1).forEach((c, i) => add({ k: 't', p: [...pt(t, ...q[i]), ...pt(t, ...c), r], m })), arc = (t, u, v, z, w, h, r, m) => tube(t, [...Array(13).keys()].map(i => [u - w * Math.cos(Math.PI * i / 12), v, z + h * Math.sin(Math.PI * i / 12)]), r, m);
        // túi: tote hai quai, túi nắp gập quai xích, túi dây rút, ví cầm tay, hộp mũ
        const tote = (t, u, z, w, h, m, n) => { bx(t, u - w / 2, .045, z, u + w / 2, .165, z + h, m, .018); bx(t, u - w / 2 - .001, .043, z + h - .026, u + w / 2 + .001, .167, z + h - .012, n, .003); bx(t, u - w / 2 + .006, .0435, z + .004, u + w / 2 - .006, .1665, z + .03, n, .004); [.05, .16].forEach(v => { arc(t, u, v, z + h - .03, w * .24, .1, .0052, n); [-1, 1].forEach(k => bx(t, u + k * w * .24 - .008, v - .009, z + h - .06, u + k * w * .24 + .008, v + .009, z + h - .026, n, .003)); }); bx(t, u - .012, .04, z + h * .5, u + .012, .046, z + h * .5 + .03, 'brass', .002); };
        const flap = (t, u, z, w, h, m, n) => { bx(t, u - w / 2, .05, z, u + w / 2, .14, z + h, m, .018); bx(t, u - w / 2 - .003, .04, z + h * .4, u + w / 2 + .003, .144, z + h + .005, m, .014); bx(t, u - .017, .034, z + h * .4 - .006, u + .017, .042, z + h * .4 + .018, 'brass', .003); bx(t, u - w / 2 + .012, .0385, z + h * .4 + .012, u + w / 2 - .012, .041, z + h * .4 + .0145, n); arc(t, u, .095, z + h - .002, w * .4, .1, .0036, 'brass'); };
        const pouch = (t, u, z, r, h, m, n) => { cy(t, u, .11, z, z + h, r * .9, m, r); cy(t, u, .11, z, z + .02, r * .91, n); cy(t, u, .11, z + h - .035, z + h - .025, r + .0015, n); cy(t, u, .11, z + h - .001, z + h + .001, r * .9, n); arc(t, u, .11, z + h - .03, r, .13, .005, n); tube(t, [[u - .012, .11 - r, z + h - .03], [u - .02, .1 - r, z + h * .45]], .003, n); tube(t, [[u + .012, .11 - r, z + h - .03], [u + .018, .1 - r, z + h * .5]], .003, n); };
        const wallet = (t, u, z, w, h, m) => { bx(t, u - w / 2, .06, z, u + w / 2, .1, z + h, m, .012); bx(t, u - w / 2 - .001, .056, z + h * .45, u + w / 2 + .001, .075, z + h + .003, m, .008); cy(t, u, .054, z + h * .45, z + h * .45 + .014, .008, 'brass'); };
        const hat = (t, u, z, r, h, m, n) => { cy(t, u, .108, z, z + h, r - .004, m); cy(t, u, .108, z + h - .035, z + h, r, m); cy(t, u, .108, z + h * .35, z + h * .35 + .018, r - .002, n); cy(t, u, .108, z + h, z + h + .01, .018, n, .012); };
        // mỹ phẩm
        const pump = (t, u, v, z, h, m) => { cy(t, u, v, z, z + h, .021, m); cy(t, u, v, z + h, z + h + .016, .012, 'brass'); cy(t, u, v, z + h + .016, z + h + .03, .004, 'brass'); bx(t, u - .008, v - .026, z + h + .03, u + .008, v + .008, z + h + .038, 'brass', .002); }, drop = (t, u, v, z, m) => { cy(t, u, v, z, z + .062, .016, m); cy(t, u, v, z + .062, z + .07, .008, m); cy(t, u, v, z + .068, z + .086, .0095, 'white'); cy(t, u, v, z + .086, z + .106, .0065, 'graph', .005); };
        const jar = (t, u, v, z, r, m, n) => { cy(t, u, v, z, z + .034, r, m); cy(t, u, v, z + .035, z + .051, r + .001, n); }, cream = (t, u, v, z, h, m) => { cy(t, u, v, z, z + .02, .0155, 'white'); cy(t, u, v, z + .02, z + h, .0165, m, .0185); }, lip = (t, u, v, z, c, m) => { cy(t, u, v, z, z + .03, .0085, m); cy(t, u, v, z + .03, z + .042, .0068, 'brass'); cy(t, u, v, z + .042, z + .06, .0058, c, .0042); };
        const scent = (t, u, v, z, w, h, m, n) => { bx(t, u - w / 2, v - .014, z, u + w / 2, v + .014, z + h, m, .006); cy(t, u, v, z + h, z + h + .01, .007, 'brass'); bx(t, u - .011, v - .01, z + h + .01, u + .011, v + .01, z + h + .034, n, .003); }, tray = (t, u0, u1, v0, v1, z, m) => { bx(t, u0, v0, z, u1, v1, z + .008, m, .003); };
        const brush = (t, u, v, z) => { cy(t, u, v, z, z + .085, .03, 'leaC', .034); cy(t, u, v, z + .085, z + .086, .031, 'leaB'); [[-.016, -.008, .15, .011], [.004, .012, .17, .014], [.017, -.006, .145, .009], [-.006, -.016, .135, .008], [.012, .016, .155, .01]].forEach(([a, d, h, k]) => { tube(t, [[u + a * .5, v + d * .5, z + .05], [u + a * 1.5, v + d * 1.5, z + h]], .0032, 'leaB'); const c = pt(t, u + a * 1.62, v + d * 1.62); S(c[0], c[1], z + h + .014, k, k, .019, 'nude'); }); };
        const pal = (t, u, v, z) => { bx(t, u - .06, v, z, u + .06, v + .07, z + .012, 'leaB', .003); ['nude', 'lip2', 'perfA', 'clay', 'perfB', 'lip1', 'butterP', 'leaT'].forEach((m, i) => bx(t, u - .053 + i % 4 * .027, v + .007 + (i > 3 ? .03 : 0), z + .011, u - .053 + i % 4 * .027 + .024, v + .034 + (i > 3 ? .03 : 0), z + .0135, m)); bx(t, u - .06, v + .07, z, u + .06, v + .078, z + .08, 'leaB', .003); bx(t, u - .053, v + .068, z + .008, u + .053, v + .0705, z + .073, 'mirror'); };
        const shades = (t, u, v, z) => { [-1, 1].forEach(k => { const c = pt(t, u + k * .033, v); t ? S(c[0], c[1], z + .024, .027, .004, .022, 'black') : S(c[0], c[1], z + .024, .004, .027, .022, 'black'); tube(t, [[u + k * .06, v, z + .034], [u + k * .058, v + .1, z + .03]], .0025, 'leaB'); }); tube(t, [[u - .01, v, z + .03], [u + .01, v, z + .03]], .003, 'brass'); };
        const z0 = .755, z1 = hz[0] + .022, z2 = hz[1] + .022, z3 = hz[2] + .022;
        // ngang mặt bàn: túi, trang sức, cọ, son; chừa trống phần gương gập xuống (y 2.10-3.04)
        tote(1, 9.93, z0, .27, .21, 'cognacP', 'leaB'); flap(1, 10.22, z0, .22, .15, 'leaC', 'leaT');
        bx(0, 1.49, .03, z0, 1.7, .2, z0 + .15, 'ash', .006); [0, 1, 2].forEach(i => { bx(0, 1.498, .024, z0 + .01 + i * .046, 1.692, .032, z0 + .052 + i * .046, 'leaC', .003); cy(0, 1.595, .02, z0 + .026 + i * .046, z0 + .036 + i * .046, .005, 'brass'); }); shades(0, 1.595, .06, z0 + .15);
        cy(0, 1.33, .1, z0, z0 + .012, .045, 'leaC'); cy(0, 1.33, .1, z0 + .012, z0 + .25, .005, 'brass'); tube(0, [[1.25, .1, z0 + .25], [1.41, .1, z0 + .25]], .006, 'brass'); [[1.33, .065, -.13, 'brass'], [1.33, .045, -.09, 'ceramic'], [1.33, .026, -.055, 'brass']].forEach(([u, w, h, m], i) => arc(0, u, .092 - i * .003, z0 + .248, w, h, i === 1 ? .0036 : .0022, m)); cy(0, 1.43, .05, z0, z0 + .014, .03, 'ceramic', .036);
        brush(0, 1.84, .1, z0); cy(0, 1.93, .02, z0, z0 + .018, .034, 'leaC'); cy(0, 1.93, .02, z0 + .018, z0 + .02, .026, 'brass'); [1.955, 1.985, 2.015].forEach((u, i) => lip(0, u, .15, z0, ['lip1', 'nude', 'lip2'][i], 'graph')); cream(0, 1.92, .15, z0, .11, 'perfB');
        pump(0, 3.14, .06, .765, .13, 'coralP'); jar(0, 3.2, .05, .765, .028, 'leaC', 'brass'); scent(0, 3.15, -.03, .765, .05, .07, 'perfA', 'graph'); cy(0, 3.22, -.03, .765, .825, .03, 'ceramic');
        hi(() => {
        // tường trái: túi xách, hộp mũ, khăn
        plant(9.86, 1.095, z1, .26); pouch(1, 10.1, z1, .07, .16, 'leaT', 'leaB'); flap(1, 10.33, z1, .21, .145, 'leaB', 'cognacP');
        hat(1, 9.875, z2, .092, .15, 'cream', 'leaT'); tote(1, 10.125, z2, .23, .165, 'leaC', 'cognacP'); wallet(1, 10.38, z2, .19, .12, 'butterP');
        B(L + .05, 1.0, z3, 10.05, D - .02, z3 + .178, 'butterF', .02); hat(1, 10.165, z3, .088, .12, 'leaT', 'leaC'); ['leaC', 'coralP', 'clay', 'nude', 'milk'].forEach((m, i) => bx(1, 10.285 + i % 2 * .004, .035, z3 + i * .026, 10.475 - i % 2 * .004, .175, z3 + i * .026 + .025, m, .01));
        // góc cạnh bàn: nước hoa, túi, sách
        tray(0, 1.235, 1.7, .03, .2, z1, 'leaC'); [[1.275, .08, .05, .075, 'perfA', 'graph'], [1.345, .11, .036, .1, 'perfB', 'brass'], [1.415, .075, .058, .055, 'coralP', 'white'], [1.49, .12, .042, .09, 'perfA', 'white'], [1.56, .08, .05, .065, 'perfB', 'leaB'], [1.64, .11, .04, .11, 'leaC', 'brass']].forEach(q => scent(0, q[0], q[1], z1 + .008, q[2], q[3], q[4], q[5]));
        flap(0, 1.475, z2, .27, .17, 'leaT', 'leaB'); books(U + .07, 1.27, z3, 7, true, .17); B(U + .05, 1.5, z3, E - .03, b - .05, z3 + .16, 'earthF2', .02);
        // trên bàn, tầng dưới: dưỡng da bên trái; son, sơn móng, phấn, cọ bên phải
        tray(0, 1.79, 2.21, .025, .2, z2, 'milk'); pump(0, 1.825, .13, z2 + .008, .13, 'leaC'); pump(0, 1.88, .145, z2 + .008, .11, 'coralP'); pump(0, 1.935, .135, z2 + .008, .14, 'white'); [[1.99, 'cognacP'], [2.035, 'perfA'], [2.08, 'cognacP']].forEach(q => drop(0, q[0], .13, z2 + .008, q[1])); cream(0, 2.13, .14, z2 + .008, .12, 'nude'); cream(0, 2.175, .135, z2 + .008, .105, 'coralP'); [[1.84, .028, 'leaC', 'brass'], [1.91, .024, 'perfB', 'white'], [1.975, .027, 'white', 'brass'], [2.045, .023, 'nude', 'leaB'], [2.11, .027, 'coralP', 'white']].forEach(q => jar(0, q[0], .065, z2 + .008, q[1], q[2], q[3])); plant(U + .14, 2.35, z2, .3);
        [0, 1, 2].forEach(k => { bx(0, 2.55, .04 + k * .035, z2, 2.75, .075 + k * .035, z2 + .012 + k * .022, 'leaC', .002); for (let i = 0; i < 7; i++) lip(0, 2.566 + i * .028, .057 + k * .035, z2 + .012 + k * .022, ['lip1', 'nude', 'lip2', 'perfB', 'lip1', 'lip2', 'nude'][(i + k * 2) % 7], k === 1 ? 'leaB' : 'graph'); });
        [0, 1].forEach(k => { bx(0, 2.79, .05 + k * .04, z2, 2.945, .09 + k * .04, z2 + .01 + k * .03, 'ash', .002); for (let i = 0; i < 5; i++) { const u = 2.806 + i * .031, z = z2 + .01 + k * .03; cy(0, u, .07 + k * .04, z, z + .032, .0115, ['nude', 'perfB', 'lip2', 'coralP', 'butterP'][(i + k * 2) % 5]); cy(0, u, .07 + k * .04, z + .032, z + .064, .0065, 'white', .0055); } }); pal(0, 3.04, .07, z2); brush(0, 3.18, .11, z2);
        // trên bàn, tầng trên: túi dùng thưa và hộp mũ
        tote(0, 1.925, z3, .26, .175, 'leaC', 'leaB'); flap(0, 2.22, z3, .22, .15, 'coralP', 'sage'); wallet(0, 2.405, z3, .13, .1, 'leaB'); hat(0, 2.635, z3, .1, .15, 'leaT', 'leaC'); tote(0, 2.875, z3, .22, .16, 'cognacP', 'leaB'); flap(0, 3.125, z3, .2, .14, 'butterP', 'ochreP');
      }); }

    // Vách tivi kín kệ (toạ độ thật): tủ dưới sâu 35 cm, kệ và tủ trên sâu 28 cm. a, b là hai mép ô tivi
    const deco = (x, y, z, w, k, bx) => { const f = Math.floor((w - .04) / .034); if (k === 0) books(x, y + .02, z, f, true, .18); else if (k === 1) { books(x, y + .02, z, Math.floor(f * .5), true, .18); C(x + .1, y + w - .1, z, z + .16, .05, 'pot', .035); } else if (k === 2) { B(x, y + .02, z, x + .2, y + w - .03, z + .2, bx, .012); } else if (k === 3) plant(x + .11, y + w / 2, z, .36); else if (k === 4) { C(x + .1, y + w * .36, z, z + .2, .045, 'pot', .03); C(x + .12, y + w * .68, z, z + .11, .05, 'butterP', .035); } else { books(x, y + w * .45, z, Math.floor(f * .5), true, .18); B(x + .02, y + .03, z, x + .18, y + w * .38, z + .045, 'book2'); B(x + .03, y + .035, z + .045, x + .17, y + w * .36, z + .08, 'book3'); } };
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
    // ---- Khách
    g = 'living';
    // Tivi và sofa ở giữa nhà, cách cửa ban công hơn 2 m
    g = 'living'; zone([[3.15, 2.875], [3.9, 3.625], [4.86, 4.735], [5.75, 5.625]], [[.97, 1.13], [2.72, 2.69]]);
    zone(0, 0); tvwall(1.14, 1.54, 2.78, 3.18, { n: 4, nl: 1, sr: [2, 0, 4, 1], m: 'milk', d: 'milk', t: 'ash', back: 'milk', bx: 'skyP', w: 1.11, h: .64, sl: [0, 3, 5, 0], st: [0, 1], pan: (x, s, e, z0, z1) => B(x, s, z0, x + .012, e, z1, 'blueWall') });
    zone([[3.15, 2.875], [3.9, 3.625], [4.86, 4.735], [5.75, 5.625]], [[0, 0], [.5, .5], [.93, 1.13], [5.15, 5.35], [5.19, 5.46], [5.7, 5.97]]); { const q = [zx, zy]; zone(.74, 0); sofaL(1.925, 3.575, 'sofaB', 'butterF', 'blueF'); zone(0, 0); B(3.95, 1.75, .001, 5.85, 3.6, .014, 'cream'); zone(q[0], q[1]); }
    { const q = [zx, zy]; zone(0, 0); const x = 4.85, y = 2.75; C(x, y, .37, .4, .3, 'ash'); [[-.17, -.16], [.17, -.16], [0, .2]].forEach(q => C(x + q[0], y + q[1], .015, .37, .025, 'ash')); B(x - .12, y - .1, .4, x + .1, y + .06, .425, 'book2'); C(x + .08, y + .13, .4, .5, .035, 'white'); hi(() => tag('p', () => { C(x, y, 2.4, CEIL, .004, 'ash'); C(x, y, 2.24, 2.4, .3, 'cream', .22); C(x, y, 2.235, 2.24, .27, 'lamp'); })); zone(q[0], q[1]); }
    zone(0, 0); plant(5.3, 4.86, 0, .95); hi(() => tag('w', () => { const y = 5.83; B(2.92, y - .05, CEIL - .1, 3.77, y + .05, CEIL - .02, 'white'); drape(2.93, 3.05, y, .03, CEIL - .1, 'cream'); B(3.78, 5.85, 2.24, 4.79, 5.915, 2.31, 'white', .006); B(3.8, 5.885, 1.74, 4.77, 5.892, 2.24, 'cream'); B(3.8, 5.88, 1.72, 4.77, 5.897, 1.74, 'white'); })); zone([[3.15, 2.875], [3.9, 3.625], [4.86, 4.735], [5.75, 5.625]], [[0, 0], [.5, .5], [.93, 1.13], [5.15, 5.35], [5.19, 5.46], [5.7, 5.97]]);
    // Bàn làm việc 1m6 có sẵn, áp tường dưới cửa sổ, ngồi nhìn Đông Nam, ghế lưng cao
    { const q = [zx, zy]; zone(0, 0); const a = 3.84, b = 5.44, y0 = 5.3, y1 = 5.9; B(a, y0, .72, b, y1, .75, 'ash', .006); [a + .03, b - .07].forEach(x => { [y0 + .03, y1 - .07].forEach(y => B(x, y, 0, x + .04, y + .04, .72, 'graph')); B(x, y0 + .07, .68, x + .04, y1 - .07, .72, 'graph'); });
      chairO(4.72, 5.08, 1, 'blueF'); B(4.52, 4.835, .9, 4.92, 4.885, 1.2, 'blueF', .025); B(4.56, 5.44, .75, 4.88, 5.66, .763, 'graph'); B(4.56, 5.66, .763, 4.88, 5.68, .965, 'screen'); C(5.28, 5.72, .75, .77, .07, 'white'); C(5.28, 5.72, .77, 1.12, .008, 'white'); C(5.23, 5.68, 1.08, 1.17, .06, 'butterP', .03); S(5.23, 5.68, 1.09, .035, .035, .03, 'lamp'); B(5.0, 5.42, .75, 5.22, 5.6, .76, 'book4'); C(4.1, 5.75, .75, .855, .04, 'butterP'); zone(q[0], q[1]); }
    { const q = [zx, zy]; zone(0, 0); altar(1.05, 0.48, 'ashwood', [3.39, 4.48, 1]); zone(q[0], q[1]); }
    // Lối vào
    // Tủ trong khoảng dư sau cột (toạ độ thật): lưng áp tường cửa chính, mặt quay ra ban công. d = sâu từ mặt tủ, v = ngang từ cột
    zone(0, 0);
    { const K = .53, v0 = .018, v1 = .553, v2 = .571, v3 = .714, W1 = .732, T = 2.35, m = 'milk', px = v => 5.745 + v, py = d => .61 - d;
      const Q = (d0, a, z0, d1, b, z1, m, r) => B(px(a), py(d0), z0, px(b), py(d1), z1, m, r), QC = (d, v, ...k) => C(px(v), py(d), ...k), QS = (d, v, z, rd, rv, rz, m) => S(px(v), py(d), z, rv, rd, rz, m);
      const sh = (z, f) => Q((f || 0) + .004, v0, z, K - .01, v1, z + .018, 'ash');
      [[0, v0], [v1, v2], [v3, W1]].forEach(q => Q(0, q[0], 0, K, q[1], T, m)); Q(K - .01, v0, 0, K, v3, T, m); Q(0, v0, T - .018, K, v3, T, m); Q(0, v0, 0, K - .01, v3, .03, 'ash');
      [.222, 1.242, 1.482].forEach(z => sh(z, -.004)); [1, 2, 3, 4, 5].forEach(k => sh(.24 + k * .167, .02)); [1.782, 2.072].forEach(z => sh(z, .02));
      const shoe = (v, w, L, z, c, lo) => [0, w + .006].forEach(e => { Q(.035, v + e, z, .035 + L, v + e + w, z + .018, c, .006); Q(.035 + (lo ? L * .05 : L * .42), v + e + .002, z + .018, .035 + (lo ? L * .5 : L), v + e + w - .002, z + (lo ? .045 : .095), c, .014); if (!lo) Q(.04, v + e + .004, z + .018, .035 + L * .5, v + e + w - .004, z + .055, c, .014); });
      const row = (z, c, lo) => { shoe(v0 + .012, .08, .27, z, c[0], lo); shoe(v0 + .2, .08, .27, z, c[1], lo); shoe(v0 + .388, .062, .2, z, c[2], lo); };
      row(.03, ['blueF', 'graph', 'sage'], 1); [['graph', 'white', 'butterP'], ['cognacP', 'graph', 'white'], ['white', 'skyP', 'coralP'], ['book1', 'graph', 'sage'], ['graph', 'cream', 'blueP2'], ['cognacP', 'white', 'graph']].forEach((c, k) => row(.24 + k * .167 + .018, c));
      QC(.17, v0 + .13, 1.26, 1.295, .055, 'butterP', .07); Q(.08, v0 + .27, 1.26, .26, v0 + .45, 1.285, 'cognacP', .004); hi(() => Q(.03, v0 + .02, 1.474, .05, v1 - .02, 1.482, 'led'));
      [[1.5, 'graph', 'white'], [1.8, 'butterP', 'sage']].forEach(q => [0, 1].forEach(k => { const v = v0 + .135 + k * .265, c = q[1 + k]; QS(.185, v, q[0] + .125, .145, .118, .12, c); QS(.12, v, q[0] + .14, .087, .1, .045, 'screen'); QC(.19, v, q[0], q[0] + .035, .1, 'graph'); }));
      Q(.05, v0 + .02, 2.09, K - .04, v0 + .25, 2.27, 'milkF', .01); Q(.05, v0 + .27, 2.09, K - .04, v1 - .02, 2.25, 'ochreF', .01);
      // khoang đứng 14 cm: máy hút bụi cầm tay, chổi, cây lau, dù
      const c = (v2 + v3) / 2; Q(.06, c - .05, .03, .3, c + .05, .09, 'graph', .01); QC(.18, c, .09, .95, .016, 'steel'); QC(.18, c, .7, 1.05, .045, 'white'); Q(.1, c - .03, 1.05, .26, c + .03, 1.13, 'graph', .02); [[.38, 'ash', 1.45], [.45, 'steel', 1.35]].forEach(q => { QC(q[0], c, .2, q[2], .011, q[1]); Q(q[0] - .03, c - .055, .03, q[0] + .03, c + .055, .2, q[1] === 'ash' ? 'sage' : 'skyP', .01); });
      Q(.02, v2, 1.6, K - .01, v3, 1.618, 'ash'); [0, 1, 2].forEach(i => QC(.1 + i * .12, c, 1.618, 1.84, .045, ['skyP', 'white', 'butterP'][i]));
      const h = (v1 + v2) / 2 - .001, leaf = [[0, h / 2, 0], [h / 2, h, 1]], dr = (q, z0, z1) => mo ? Q(-.27, q[2] ? q[1] - .018 : q[0], z0, 0, q[2] ? q[1] : q[0] + .018, z1, m, .003) : (Q(-.018, q[0] + .002, z0, 0, q[1] - .002, z1, m, .003), (hv => Q(-.022, hv, z0 < 1 ? 1.0 : 1.53, -.017, hv + .012, (z0 < 1 ? 1.0 : 1.53) + .18, 'ash'))(q[2] ? q[0] + .012 : q[1] - .024));
      [[.242, 1.24], [1.502, T]].forEach(z => leaf.forEach(q => dr(q, z[0], z[1]))); mo ? Q(-.165, W1 - .018, .033, 0, W1, T, m, .003) : (Q(-.018, h + .002, .033, 0, W1 - .002, T, m, .003), Q(-.022, h + .012, 1.0, -.017, h + .024, 1.18, 'ash'));
      hi(() => Q(.02, -.002, T, .41, .734, CEIL - .002, m)); }
    // Cánh mỏng che tủ điện trên tường bên trái cửa chính
    zone([[3.265, 2.96], [3.815, 3.51], [3.93, 3.6], [4.66, 4.46], [4.88, 4.75]], 0);
    { hi(() => { B(4.06, .076, 1.33, 4.51, .094, 1.65, 'ash', .003); B(4.075, .094, 1.345, 4.495, .098, 1.635, 'milkF'); });
      // Băng ghế mang giày 120 x 28 và một tranh núi 60 x 80 (toạ độ thật), mép ghế không lấn cửa WC 2, không che tủ điện
      { const q0 = zx; zone(0, 0); const a = 2.96, b = 4.16, y = .355, m = 3.55; B(a, .09, .4, b, y, .43, 'ash', .006); [a, m, b - .025].forEach(x => B(x, .09, 0, x + .025, y - .008, .4, 'ash')); [[a + .025, m], [m + .025, b - .025]].forEach(q => B(q[0], .1, .2, q[1], y - .015, .218, 'ash')); B(a + .01, .1, .43, b - .01, y, .48, 'milkF', .022);
        [[3.03, 'graph'], [3.27, 'blueF']].forEach(k => [0, .1].forEach(d => B(k[0] + d, .13, 0, k[0] + d + .085, .34, .055, k[1], .02))); B(3.01, .115, .218, 3.24, .33, .37, 'earthF2', .02); B(3.28, .115, .218, 3.52, .33, .37, 'milkF', .02); B(3.6, .115, .218, 4.11, .33, .37, 'ochreF', .02);
        hi(() => { const x0 = 3.015, x1 = 3.615, z0 = 1.25, z1 = 2.05, f = .02, u0 = x0 + f, u1 = x1 - f, N = 24, I = [...Array(N + 1).keys()]; B(x0, .076, z0, x1, .1, z1, 'ash', .003); B(u0, .1, z0 + f, u1, .102, z1 - f, 'milkF'); add({ k: 'c', ax: 'y', p: [3.45, .1025, 1.86, .002, .05, .05], m: 'ochreF' });
          [['greige', 1.62, .09, 1.1, .4], ['butterP', 1.53, .075, 1.6, 2.1], ['clay', 1.43, .06, 1.3, 4.1], ['book1', 1.35, .035, 1.8, 5.6]].forEach(([c, z, k, w, s], j) => { const Y = .1035 + j * .0012, zt = i => z + k * (Math.sin(s + i / N * Math.PI * 2 * w) + .35 * Math.sin(s * 2 + i / N * Math.PI * 5 * w)); add({ k: 'm', n: [N, 1], m: c, p: [Y, Y - .0006].flatMap(v => [...I.flatMap(i => [u0 + (u1 - u0) * i / N, v, zt(i)]), ...I.flatMap(i => [u0 + (u1 - u0) * i / N, v, z0 + f])]) }); }); }); zone(q0, 0); }
      hi(() => { B(4.6, .076, 1.42, 4.67, .088, 1.54, 'white'); const q_ = zx; zone(0, 0); B(2.873, .4, 2.2, 2.879, 1.03, 2.34, 'graph'); [2.235, 2.27, 2.305].forEach(z => B(2.878, .41, z, 2.882, 1.02, z + .012, 'alu')); zone(q_, 0); });
    } hi(() => { B(4.88, .076, 2.22, 5.15, .13, 2.36, 'white'); });

    // ---- Bếp mở và bàn ăn
    g = 'kitchen';
    // Tủ lạnh trong khung có sẵn giữa khối tường và quầy rửa, rộng khoảng 75 cm (đo từ video)
    zone(0, 0); B(6.605, 2.95, .03, 7.305, 3.57, 1.8, 'white', .012); B(6.605, 3.57, .7, 7.305, 3.574, .705, 'graph'); B(7.255, 3.57, .8, 7.275, 3.6, 1.5, 'steel'); hi(() => { B(6.583, 2.93, 1.86, 7.327, 3.53, 2.55, 'milk'); [6.585, 6.957].forEach(x => B(x, 3.53, 1.865, x + .368, 3.548, 2.545, 'milk', .003)); });
    // Quầy rửa: giữ chậu và 1,3 m mặt đá đen, phần còn lại cắt ra
    zone(.45, .175); B(6.9, 2.8, 0, 8.2, 3.28, .1, 'graph'); B(6.88, 2.76, .1, 8.2, 3.32, .82, 'milk'); B(6.88, 2.755, .82, 8.2, 3.37, .86, 'granite', .003);
    [[6.89, .43], [7.33, .43], [7.77, .42]].forEach(q => { B(q[0], 3.32, .11, q[0] + q[1], 3.34, .8, 'blueP2', .003); B(q[0] + .05, 3.34, .72, q[0] + q[1] - .05, 3.355, .735, 'ash'); });
    B(7.05, 2.86, .861, 7.85, 3.28, .868, 'steel', .002); [[7.09, 7.43], [7.47, 7.81]].forEach(q => B(q[0], 2.92, .864, q[1], 3.25, .872, 'graph')); C(7.45, 2.83, .86, 1.16, .014, 'steel'); B(7.44, 2.83, 1.15, 7.46, 3.02, 1.17, 'steel'); C(7.45, 3.02, 1.08, 1.17, .013, 'steel');
    B(6.88, 2.752, .86, 8.2, 2.76, 1.5, 'splash'); B(7.96, 2.8, .86, 7.99, 3.02, 1.16, 'ash', .01); C(8.1, 2.9, .86, 1.0, .05, 'white');
    hi(() => { B(6.88, 2.76, 1.5, 8.2, 3.1, 2.55, 'milk'); B(6.9, 3.02, 1.492, 8.18, 3.04, 1.5, 'led'); [6.883, 7.323, 7.763].forEach((x, i) => B(x, 3.1, 1.505, x + .434, 3.118, 2.545, i === 0 ? 'ash' : 'milk', .003)); });
    // Tủ kịch trần thay cho phần mặt đá cắt ra: góc cà phê có lò vi sóng bên dưới, tủ đồ khô và chổi ở cuối dãy
    zone(-.15, .175);
    { const T = 2.55, Y = 3.36, F = (x0, x1, z0, z1, m) => B(x0 + .002, Y, z0 + .002, x1 - .002, Y + .018, z1 - .002, m || 'milk', .003), hv = (x, z) => B(x - .007, Y + .018, z, x + .007, Y + .032, z + .3, 'ash'), hh = (x0, x1, z) => B(x0, Y + .018, z, x1, Y + .032, z + .014, 'ash'), a = 8.8, b = 9.38, c = (a + b) / 2;
      B(a, 2.76, 0, 9.72, 3.32, .08, 'graph'); B(a, 2.76, .08, b, Y, .87, 'milk'); B(a + .02, 2.76, .87, b - .02, Y + .02, .9, 'granite', .003); [a, b - .02].forEach(x => B(x, 2.76, .87, x + .02, Y, T, 'milk')); B(a + .02, 2.76, .9, b - .02, 2.775, 1.62, 'ash'); B(a + .02, 2.775, 1.33, b - .02, 2.97, 1.35, 'ash', .003); B(a + .02, 2.76, 1.62, b - .02, Y, T, 'milk'); B(a + .04, 3.1, 1.612, b - .04, 3.12, 1.62, 'led');
      F(a, b, .08, .45, 'blueP2'); hh(a + .08, b - .08, .36); B(a + .02, Y, .46, b - .02, Y + .012, .85, 'black', .004); B(a + .04, Y + .012, .48, b - .16, Y + .016, .83, 'screen', .003); B(b - .135, Y + .012, .54, b - .125, Y + .035, .76, 'steel');
      F(a, c, 1.63, T); F(c, b, 1.63, T); hv(c - .035, 1.7); hv(c + .035, 1.7);
      B(8.86, 2.82, .9, 9.08, 3.14, .93, 'graph', .01); B(8.86, 2.82, .93, 9.08, 2.95, 1.2, 'graph', .02); B(8.86, 2.82, 1.13, 9.08, 3.12, 1.24, 'graph', .02); C(8.97, 3.05, 1.09, 1.13, .03, 'steel'); C(8.97, 3.05, .93, .99, .032, 'white', .038);
      B(9.17, 2.8, .9, 9.32, 3.1, 1.27, 'white', .02); B(9.19, 3.1, 1.1, 9.3, 3.104, 1.23, 'screen'); C(9.245, 3.13, 1.03, 1.07, .012, 'steel'); C(9.245, 3.16, .9, 1.0, .03, 'glass', .034);
      [8.87, 8.97, 9.07].forEach((x, i) => C(x, 2.87, 1.35, 1.44, .032, ['white', 'butterP', 'coralP'][i], .037)); C(9.22, 2.87, 1.35, 1.5, .045, 'pot'); C(9.22, 2.87, 1.5, 1.52, .047, 'ash');
      B(b, 2.76, .08, 9.72, Y, T, 'milk'); F(b, 9.72, .08, T); hv(b + .04, .95); }
    // Khu nấu chạy hết vách lô gia: kệ gia vị, bếp từ, chỗ đặt nồi chiên, nồi áp suất, nồi cơm. Người nấu quay lưng về Tây Nam
    zone(-.05, [[4.61, 4.52], [4.68, 4.59], [5.07, 5.14], [6.9, 6.97]]);
    { const Y0 = 4.62, Y1 = 6.9, D = (y0, y1, z0, z1) => { B(7.962, y0 + .002, z0, 7.98, y1 - .002, z1, 'blueP2', .003); if (y1 - y0 > .3) B(7.948, y0 + .05, z1 - .08, 7.962, y1 - .05, z1 - .066, 'ash'); else B(7.948, (y0 + y1) / 2 - .007, z1 - .3, 7.962, (y0 + y1) / 2 + .007, z1 - .06, 'ash'); };
      B(8.02, Y0 + .02, 0, 8.52, Y1, .08, 'graph'); B(7.98, Y0, .08, 8.52, Y1, .86, 'blueP2'); B(7.95, Y0 - .01, .86, 8.52, Y1, .89, 'trav', .003); B(8.505, Y0, .89, 8.52, Y1, Math.min(1.72, H), 'splash');
      D(Y0, 5.07, .085, .85); D(5.07, 5.29, .085, .85); [[5.29, 5.91], [5.91, 6.4], [6.4, Y1]].forEach(q => { D(q[0], q[1], .085, .465); D(q[0], q[1], .47, .85); });
      B(8.03, 5.3, .891, 8.46, 5.9, .9, 'black', .002); [5.46, 5.74].forEach(y => C(8.25, y, .9, .902, .09, 'graph')); C(8.25, 5.74, .902, 1.02, .1, 'steel'); C(8.25, 5.74, 1.02, 1.03, .102, 'butterP'); S(8.25, 5.74, 1.045, .015, .015, .012, 'graph');
      // Kệ gia vị hai tầng, chai dầu mắm, ống đũa
      (cut ? [1.17] : [1.17, 1.41]).forEach((z, k) => { B(8.385, 4.66, z, 8.505, 5.26, z + .016, 'ash', .003); B(8.385, 4.66, z + .055, 8.391, 5.26, z + .062, 'steel'); for (let i = 0; i < 10; i++) { const y = 4.695 + i * .058, m = ['book1', 'cognacP', 'butterP', 'sage', 'book4'][(i * 2 + k * 3) % 5]; C(8.45, y, z + .016, z + .095, .022, m); C(8.45, y, z + .095, z + .112, .023, 'steel'); } });
      [[4.72, 'cognacP', .25], [4.8, 'butterP', .22], [4.88, 'graph', .2]].forEach(q => { C(8.42, q[0], .89, .89 + q[2] * .7, .032, q[1]); C(8.42, q[0], .89 + q[2] * .7, .89 + q[2], .032, q[1], .012); }); C(8.42, 5.12, .89, 1.03, .045, 'white'); [[-.015, 0], [.015, .012], [0, -.018]].forEach((q, i) => C(8.42 + q[0], 5.12 + q[1], 1.0, 1.13 + i * .015, .006, 'ash')); B(8.02, 4.7, .891, 8.3, 5.06, .91, 'ash', .006);
      // Thiết bị quay mặt ra bàn ăn
      const x = 8.27; B(x - .15, 5.955, .89, x + .15, 6.245, 1.22, 'graph', .05); B(x - .156, 5.99, .92, x - .144, 6.21, 1.08, 'black', .005); B(x - .22, 6.075, .99, x - .15, 6.125, 1.025, 'steel', .01); B(x - .154, 6.02, 1.12, x - .146, 6.18, 1.18, 'screen', .003);
      C(x, 6.43, .89, 1.09, .15, 'steel'); C(x, 6.43, 1.09, 1.115, .158, 'black'); C(x, 6.43, 1.115, 1.16, .15, 'graph', .1); B(x - .015, 6.38, 1.16, x + .015, 6.48, 1.19, 'black', .01); B(x - .16, 6.37, .93, x - .142, 6.49, 1.04, 'black', .006); rice(x, 6.735, .89);
      // Hốc thờ ông Táo trong dãy tủ trên, bên trái máy hút mùi (toạ độ thật): lọt lòng 48 x 30 x 57, lưng tựa vách lô gia, mặt quay Tây Nam
      hi(() => { const q0 = zx, q1 = zy; zone(0, 0); const F = 8.15, K = 8.47, a = 4.842, b = 5.36, z0 = 1.74, z1 = 2.31, m = (a + b) / 2, e = .019;
        B(F, 4.53, 1.72, K, a, 2.55, 'milk'); B(8.132, 4.532, 1.725, F, a - .002, 2.545, 'ash', .003);
        B(F - .018, a, 1.72, K, b, z0, 'trav', .002); [[a, a + e], [b - e, b]].forEach(y => B(F - .018, y[0], z0, K, y[1], z1, 'trav')); B(K - .02, a + e, z0, K, b - e, z1, 'trav'); B(F - .018, a, z1, K, b, z1 + .02, 'trav', .002); B(F, a, z1 + .02, K, b, 2.55, 'milk'); B(8.132, a + .002, z1 + .023, F, b - .002, 2.545, 'ash', .003);
        B(F - .012, a + e, z0, K - .1, b - e, z0 + .006, 'steel', .002); B(F - .016, a + e, z0, F - .01, b - e, z0 + .016, 'steel'); B(F + .02, a + .04, z1 - .01, F + .035, b - .04, z1 - .001, 'led');
        B(K - .034, m - .085, z0 + .1, K - .02, m + .085, z0 + .46, 'brass', .003); B(K - .038, m - .07, z0 + .115, K - .034, m + .07, z0 + .445, 'red'); [.19, .27, .35].forEach(h => B(K - .041, m - .028, z0 + h, K - .038, m + .028, z0 + h + .05, 'brass')); B(K - .1, a + e, z0, K - .02, b - e, z0 + .09, 'trav');
        C(8.27, m, z0, z0 + .085, .042, 'ceramic', .058); C(8.27, m, z0 + .085, z0 + .088, .05, 'soil'); [-.012, 0, .012].forEach(d => C(8.27 + d * .5, m + d, z0 + .085, z0 + .25, .0022, 'brass')); [a + .075, b - .075].forEach(y => { C(8.41, y, z0 + .09, z0 + .17, .018, 'brass', .012); S(8.41, y, z0 + .2, .026, .026, .034, 'lamp'); });
        C(8.25, a + .1, z0, z0 + .11, .022, 'ceramic', .028); for (let i = 0; i < 8; i++) { const t = i * 2.4, r = .012 + i % 3 * .012; C(8.25 + Math.cos(t) * r, a + .1 + Math.sin(t) * r, z0 + .11, z0 + .17 + i % 4 * .016, .0025, 'leaf'); S(8.25 + Math.cos(t) * r * 1.4, a + .1 + Math.sin(t) * r * 1.4, z0 + .175 + i % 4 * .016, .015, .015, .013, 'butterA'); }
        C(8.25, b - .11, z0, z0 + .016, .045, 'ceramic', .06); [[0, 0], [.03, .02], [-.012, -.032]].forEach(k => S(8.25 + k[0], b - .11 + k[1], z0 + .036, .024, .024, .024, 'butterA')); S(8.25, b - .11, z0 + .066, .023, .023, .023, 'butterA'); [-.045, 0, .045].forEach(d => C(8.18, m + d, z0, z0 + .03, .013, 'ceramic', .016)); zone(q0, q1); });
      hi(() => { B(8.2, 5.29, 1.72, 8.52, Y1, 2.55, 'milk'); [[5.29, 5.91], [5.91, 6.405], [6.405, Y1]].forEach(q => B(8.182, q[0] + .002, 1.725, 8.2, q[1] - .002, 2.545, 'ash', .003)); B(8.06, 5.3, 1.6, 8.52, 5.9, 1.72, 'steel', .004); B(8.12, 5.35, 1.592, 8.14, 5.85, 1.6, 'led'); [[4.64, 5.28], [5.93, 6.88]].forEach(q => B(8.34, q[0], 1.712, 8.36, q[1], 1.72, 'led')); }); }
    // Bộ bàn ăn 4 ghế (toạ độ thật), đặt lệch khỏi cột và cách dầm 11 cm để ghế phía phòng khách kéo ra được mà không ngồi dưới dầm
    zone(0, 0);
    { const a = 6.155, b = 6.875, y0 = 4.52, y1 = 5.72, X = (a + b) / 2, Y = (y0 + y1) / 2; B(a, y0, .71, b, y1, .75, 'ash', .015); [a + .07, b - .07].forEach(x => [y0 + .07, y1 - .07].forEach(y => C(x, y, 0, .71, .025, 'ash'))); [y0 + .33, y1 - .33].forEach(y => { chairD(b + .08, y, Math.PI, 'milkF'); chairD(a - .08, y, 0, 'milkF'); });
      C(X, Y, .75, .79, .13, 'white', .17); [[-.04, -.03], [.05, .02], [-.01, .07]].forEach(q => S(X + q[0], Y + q[1], .82, .04, .04, .04, 'butterP')); [y0 + .3, y1 - .3].forEach(y => [a + .16, b - .16].forEach(x => C(x, y, .75, .762, .105, 'white')));
      hi(() => { B(X - .025, y0 + .1, 1.62, X + .025, y1 - .1, 1.68, 'ash', .01); B(X - .018, y0 + .15, 1.612, X + .018, y1 - .15, 1.62, 'lamp'); [y0 + .3, y1 - .3].forEach(y => C(X, y, 1.68, CEIL, .003, 'graph')); }); }
    zone([[6.35, 5.76], [7.92, 7.36]], .05);
    hi(() => tag('w', () => { B(6.35, 6.84, 2.25, 7.92, 6.92, 2.33, 'white', .01); B(6.38, 6.872, 1.8, 7.9, 6.877, 2.26, 'cream'); B(6.38, 6.862, 1.78, 7.9, 6.887, 1.802, 'white'); }));
    // ---- WC
    zone(0, 0); g = 'wet';
    const wt = Math.min(2.4, H);
    [[.075, .075, .085, 2.575], [1.415, .075, 1.425, 2.575], [.075, .075, 1.425, .085], [1.525, .075, 1.535, 2.575], [1.525, .075, 2.775, .085], [1.525, 2.565, 2.775, 2.575], [2.765, 1.09, 2.775, 2.575], [.075, 2.565, .64, 2.575], [.075, .075, .5, .625]].forEach(q => B(q[0], q[1], 0, q[2], q[3], wt - .002, 'wetwall'));
    const wc = (x, y) => { B(x, y - .19, .4, x + .18, y + .19, .78, 'ceramic', .03); B(x + .12, y - .13, 0, x + .55, y + .13, .36, 'ceramic', .05); add({ k: 's', p: [x + .42, y, .39, .26, .19, .045], m: 'ceramic' }); };
    const ba = (x, y) => { B(x, y - .32, .5, x + .42, y + .32, .78, 'ash', .006); B(x, y - .33, .78, x + .45, y + .33, .84, 'ceramic', .02); C(x + .08, y, .84, 1, .015, 'steel'); hi(() => { B(x, y - .3, 1.15, x + .03, y + .3, 1.95, 'mirror'); B(x, y - .3, 1.13, x + .02, y + .3, 1.14, 'led'); }); };
    ba(.09, 2.1); wc(.09, 1.48); B(.085, 1.02, 0, .9, 1.03, Math.min(2, H), 'glass'); hi(() => { C(.98, .12, .9, 1.95, .01, 'steel'); C(.98, .25, 1.93, 1.95, .1, 'steel'); });
    ba(1.54, .625); wc(1.54, 1.28); B(1.535, 1.67, 0, 2.3, 1.68, Math.min(2, H), 'glass'); hi(() => { C(1.64, 2.45, .9, 1.95, .01, 'steel'); C(1.76, 2.35, 1.93, 1.95, .1, 'steel'); });
    // ---- Ban công, lô gia
    g = 'out';
    zone([[3.17, 2.9], [5.73, 5.46]], [[5.78, 6.02], [6.94, 6.98]]); const rail = Math.min(1.1, H); for (let x = 3.2; x < 5.75; x += .11) C(x, 6.97, .1, rail, .011, 'alu'); B(3.17, 6.94, rail, 5.73, 7, rail + .04, 'alu'); B(3.17, 6.94, .06, 5.73, 7, .1, 'alu');
    B(4.95, 6.05, .05, 5.7, 6.35, .62, 'white', .02); add({ k: 'c', ax: 'y', p: [5.25, 6.36, .34, .02, .22, .22], m: 'graph' }); B(4.9, 6.0, .72, 5.72, 6.42, .75, 'oak');
    plant(5.2, 6.2, .75, .6);
    // Ba chậu cây sát tường nhà dưới cửa sổ, cách lan can hơn 50 cm, không kê ghế (an toàn cho bé)
    { const q = [zx, zy], n0 = P.length; zone(0, 0); [[3.975, 1.1], [4.262, .9], [4.512, .85]].forEach(k => plant(k[0], 6.2, 0, k[1])); P.slice(n0).forEach(o => { if (o.k === 'l') { o.p[3] = Math.min(4.6, Math.max(3.84, o.p[3])); o.p[4] = Math.max(6.1, o.p[4]); } }); zone(q[0], q[1]); }
    // Giàn phơi hai thanh 2 m gắn trần ban công (toạ độ thật), nằm ngoài dầm, hạ xuống bằng tay quay. Thanh và đồ phơi vẽ cả ở góc nhìn từ trên. Đồ phơi dồn về phía cục nóng cho thoáng cửa ra vào
    zone(0, 0); { const a = 3.38, b = 5.38, z = 2.3, Y = [6.35, 6.72]; Y.forEach(y => B(a, y - .014, z, b, y + .014, z + .028, 'steel', .012));
      hi(() => { [3.8, 4.95].forEach(x => { B(x - .025, 6.28, CEIL - .05, x + .025, 6.79, CEIL - .003, 'alu', .004); Y.forEach(y => C(x, y, z + .02, CEIL - .05, .004, 'steel')); }); B(3.8, 6.525, CEIL - .03, 5.44, 6.545, CEIL - .012, 'alu'); C(5.44, 6.535, 1.5, CEIL - .02, .004, 'steel'); B(5.415, 6.49, 1.42, 5.472, 6.58, 1.56, 'alu', .008); B(5.37, 6.53, 1.47, 5.415, 6.545, 1.485, 'graph'); C(5.375, 6.537, 1.4, 1.485, .009, 'graph'); });
      const ao = (x, y, m, L, w) => { C(x, y, z - .1, z + .02, .004, 'steel'); B(x - .006, y - w, z - .115, x + .006, y + w, z - .1, 'ash', .004); B(x - .018, y - w * .82, z - .11 - L, x + .018, y + w * .82, z - .105, m, .016); if (L < .75) [-1, 1].forEach(s => B(x - .016, y + s * w * .78, z - .33, x + .016, y + s * w * 1.12, z - .115, m, .014)); };
      [[4.08, 'skyP', .66], [4.24, 'blueF', .62], [4.42, 'butterF', .5], [4.58, 'sageF', .5], [4.76, 'linen', .68], [4.94, 'earthF2', .95], [5.1, 'blueF', .95], [5.24, 'milkF', .64]].forEach(q => ao(q[0], Y[1], q[1], q[2], .19)); [[4.9, 'sageF', .62], [5.05, 'linen', .62], [5.2, 'coralF', .48]].forEach(q => ao(q[0], Y[0], q[1], q[2], .18)); }
    zone([[8.675, 8.575], [9.3, 9.2], [9.725, 9.575]], [[4.675, 4.525], [6.2, 6.24], [6.95, 7.0]]); B(8.68, 6.95, 1.05, 9.72, 7.02, 1.09, 'alu'); B(8.7, 6.2, .03, 9.3, 6.82, .86, 'white', .02); add({ k: 'c', ax: 'y', p: [9, 6.195, .45, .02, .19, .19], m: 'graph' }); hi(() => { B(8.7, 6.24, .88, 9.3, 6.82, 1.71, 'white', .02); add({ k: 'c', ax: 'y', p: [9, 6.235, 1.3, .02, .19, .19], m: 'graph' }); [5.0, 5.25, 5.5].forEach(y => B(8.72, y, 2.35, 9.68, y + .015, 2.365, 'steel')); }); B(9.35, 6.25, 0, 9.7, 6.82, .85, 'offwhite', .006); B(9.34, 6.24, .85, 9.71, 6.83, .88, 'granite');
    zone(0, 0); return P;
  }

  // Danh mục nội thất: phòng, tên, kích thước D x R x C (cm), chất liệu
  const FURN = [
    ['living', 'Sofa 2 chỗ', '165 × 87 × 78', 'Vải xám sáng, tháo giặt được', ["sofa", "Tây Nam"]],
    ['living', 'Vách tivi kín kệ', '204 × 35 × 272', 'Trắng sữa, tần bì, TV 50 inch, hai cột kệ sách khoảng 40 cm, tủ kín trên và dưới', ["tv"]],
    ['living', 'Bàn trà tròn', 'Ø60 × 40', 'Tần bì', ["tea", "", "Mặt tròn, không có góc nhọn"]],
    ['living', 'Bàn làm việc', '160 × 60 × 75', 'Bàn có sẵn, áp tường dưới cửa sổ, ngồi nhìn Đông Nam', ["desk", "Đông Nam", "Phạm hướng, lưng quay về phía cửa chính. Giảm bằng ghế lưng cao, rèm lọc sáng, không ngồi quá lâu", 1]],
    ['living', 'Ghế làm việc lưng cao', '47 × 44 × 120', 'Nỉ xám ấm, xoay được, lưng cao quá vai', ["chair", "Đông Nam", "Lưng cao thay cho chỗ tựa phía sau", 1]],
    ['living', 'Tủ giày sau cột', '73 × 53 × 235', 'Trắng sữa, kệ tần bì: tầng dép, 6 tầng giày khoảng 18 đôi, hốc chìa khoá, hai tầng cho 4 mũ bảo hiểm, ngăn đồ linh tinh, khoang đứng 14 cm để máy hút bụi, chổi, dù. Mặt tủ quay ra ban công', ["shoe", "", "Cánh kín, khuất sau cột khi nhìn từ ngoài cửa. Cách bàn thờ hơn 4 m"]],
    ['living', 'Bàn thờ Thần Tài, Ông Địa', '48 × 41 × 61', 'Gỗ, cao 61 cm chưa tính đế 8 cm, đèn LED, đặt sát sàn giữa hai cửa phòng của bé, mặt quay Đông Bắc', ["altar", "Đông Bắc", "Lưng tựa tường đặc, nhìn chéo thấy cửa chính"]],
    ['living', 'Băng ghế mang giày', '120 × 28 × 48', 'Tần bì, nệm kem, hai ngăn mở bên dưới để dép khách và hộp đồ', ["bench", "", "Cạnh cửa chính, đối diện tủ giày. Không lấn cửa WC 2"]],
    ['living', 'Giàn phơi gắn trần ở ban công', 'Hai thanh dài 200, rộng 45', 'Nhôm và inox, hạ xuống bằng tay quay, tổng 4 m phơi', ["dry", "", "Nằm trong lan can, dồn đồ về phía cục nóng cho bớt che cửa sổ bàn làm việc"]],
    ['living', 'Tranh núi tông vàng đất', '60 × 2,5 × 80', 'Canvas, khung tần bì mảnh, không dùng kính bóng', ["art", "", "Núi và màu vàng đất thuộc Thổ, hợp góc Tây Bắc thuộc Kim"]],
    ['kitchen', 'Tủ dưới bồn rửa', '132 × 56 × 82', 'Giữ chậu rửa và 1,3 m mặt đá đen, cánh màu cát, chưa tính mặt đá dày 4 cm', ["sink", "", "Cách bếp từ hơn 1,5 m"]],
    ['kitchen', 'Tủ trên bồn rửa', '132 × 34 × 105', 'Trắng sữa, có giá úp chén', ["upper"]],
    ['kitchen', 'Tủ lạnh', '70 × 64 × 180', 'Trắng, nằm trong khung có sẵn rộng khoảng 75 cm, đã có ổ điện', ["fridge", "", "Cách bếp từ gần 2 m"]],
    ['kitchen', 'Quầy nấu dọc vách lô gia', '245 × 57 × 89', 'Mặt đá sáng, ngăn kéo sâu để nồi, khoang kéo gia vị 22 cm', ["stove", "Tây Nam", "Cách chậu rửa hơn 1,5 m"]],
    ['kitchen', 'Bàn ăn 4 ghế', '120 × 72 × 75', 'Tần bì, mua cả bộ cùng ghế', ["dine", "", "Không đối cửa chính và cửa WC. Ghế không nằm dưới dầm"]],
    ['kitchen', 'Ghế ăn (4)', '44 × 44 × 82', 'Tần bì, nệm kem', ["seat"]],
    ['master', 'Giường đôi', '160 × 200', 'Tần bì, đầu giường nỉ nâu đất, tấm phủ be đậm, đầu quay Tây Bắc', ["bed", "Tây Bắc", "Cửa phòng ở bên hông, không đối chân giường"]],
    ['master', 'Tủ áo cạnh đầu giường', '78 × 58 × 235', 'Trắng sữa, 2 cánh, cao tới đáy dầm', ["ward"]],
    ['master', 'Tủ áo cạnh cửa phòng', '94 × 58 × 255', 'Trắng sữa, 2 cánh, tựa vách phòng khách, mở về phía giường', ["ward"]],
    ['master', 'Bàn trang điểm trong hốc cửa sổ', '165 × 46 × 76', 'Tần bì, 6 ngăn kéo, ngồi nhìn Đông Bắc', ["desk", "Đông Bắc", "Cửa phòng ở phía sau, cách hơn 3 m, khép cửa khi ngồi"]],
    ['master', 'Gương trong nắp bàn trang điểm', '88 × 44', 'Có đèn viền, gập xuống khi ngủ để không soi giường', ["vmir", "", "Gập vào nắp bàn khi ngủ"]],
    ['master', 'Kệ kín tường phía bàn trang điểm', '229 × 28, cao sát trần', 'Tần bì và trắng sữa, phía trên bàn có hai tầng hở cách sàn 148 cm: tầng dưới để dưỡng da, son, sơn móng, cọ; tầng trên để túi và hộp mũ. Hàng tủ kín trên cùng, đèn gầm', ["over", "", "Nông hơn mặt bàn, không nằm ngay trên đầu người ngồi"]],
    ['master', 'Kệ kín tường bên trái', '107 × 22, cao sát trần', 'Nối góc với kệ trên bàn, sáu tầng hở từ sàn lên: hai tầng dưới để sách và hộp, bốn tầng trên để túi xách, hộp mũ, khăn. Tủ kín trên cùng', ["shelf"]],
    ['master', 'Tủ dưới ở góc, cạnh bàn', '76 × 45 × 76', 'Một cánh rộng 52 cm, mặt trên bằng mặt bàn', ["ward"]],
    ['master', 'Tab đầu giường', '35 × 38 × 24', 'Tần bì', ["tab"]],
    ['girl', 'Giường 1m4 có ngăn kéo', '141 × 199 × 48, tấm chân cao 90', 'Tần bì, khung sát nệm, nệm 140 × 190 màu xanh lá nhạt, đầu quay Tây Nam, tấm chân giường dày 2,8 cm, mép bo tròn', ["bed", "Tây Nam", "Chân giường đối một phần cửa phòng, đã có tấm chân cao 90 cm che, vẫn nên khép cửa khi ngủ. Cửa WC 1 nhìn về hông giường, cách khoảng 80 cm, bắt buộc có rèm và luôn đóng cửa", 1]],
    ['girl', 'Bàn học dọc tường WC 2', '134 × 40 × 74', 'Tần bì, hình chữ nhật, góc phía cửa WC 1 bo tròn, hộc 3 ngăn, ngồi nhìn Tây Bắc', ["desk", "Tây Bắc", "Cửa phòng ở bên phải, hơi chếch sau. Tựa vách WC nên phải lót chống ẩm"]],
    ['girl', 'Ghế học', '44 × 47 × 95', 'Nỉ xanh lá nhạt, chọn loại trẻ em chỉnh được độ cao', ["chair", "Tây Bắc"]],
    ['girl', 'Kệ sách hai tầng trên bàn', '134 × 22 × 34', 'Tần bì, có bảng ghim và đèn gầm', ["over", "", "Nông hơn mặt bàn, không nằm ngay trên đầu người ngồi"]],
    ['girl', 'Tủ áo ở góc sau cửa phòng', '120 × 55 × 210', 'Vân tần bì, 4 cánh, cao bằng vách ngang để không chắn sáng', ["ward"]],
    ['boy', 'Giường 1m4 có ngăn kéo', '146 × 195 × 48', 'Tần bì, nệm 140 × 190 màu xám ấm, đầu quay Tây Bắc, hai ngăn kéo lớn', ["bed", "Tây Bắc", "Cửa phòng ở bên hông, không đối chân giường. Dầm phía trên được che bằng trần hạ"]],
    ['boy', 'Bàn học áp vách phòng khách', '110 × 50 × 74', 'Tần bì, hộc 3 ngăn, ngồi nhìn Đông Bắc', ["desk", "Đông Bắc", "Cửa sổ ở bên phải, ghế không nằm dưới dầm"]],
    ['boy', 'Ghế học', '47 × 44 × 92', 'Nỉ xám ấm, chọn loại trẻ em chỉnh được độ cao', ["chair", "Đông Bắc"]],
    ['boy', 'Kệ sách hai tầng trên bàn', '110 × 22 × 34', 'Tần bì, có bảng ghim và đèn gầm', ["over", "", "Nông hơn mặt bàn, không nằm ngay trên đầu người ngồi"]],
    ['boy', 'Kệ hai tầng phía chân giường', '68 × 17', 'Tần bì, không nằm trên đầu bé', ["shelf", "", "Ở phía chân, không nằm trên đầu bé"]],
    ['kitchen', 'Tủ trên quầy nấu', '244 × 32 × 83', 'Tần bì, đáy cao 172 cm, hút mùi 60 cm ở giữa, chừa hốc thờ ông Táo bên trái, đèn gầm', ["upper"]],
    ['kitchen', 'Hốc thờ ông Táo', '48 × 30 × 57, đáy cao 174', 'Đá nung kết cả năm mặt, khay inox kéo ra khi thắp nhang, đèn LED. Không dùng gỗ', ["altar", "Tây Nam", "Cùng hướng bếp, sát bên trái máy hút mùi, không nằm trên chậu rửa, cách xa hai WC"]],
    ['kitchen', 'Kệ gia vị hai tầng', '60 × 12, hai tầng', 'Tần bì, thanh chắn inox, khoảng 20 hũ', ["spice"]],
    ['kitchen', 'Chỗ nồi chiên, nồi áp suất, nồi cơm', '100 × 57', 'Trên quầy nấu, ổ cắm riêng', ["heat", "", "Cùng quầy bếp, cách xa chậu rửa"]],
    ['kitchen', 'Góc cà phê, lò vi sóng', '58 × 60 × 255, mặt quầy cao 90', 'Mặt đá cắt ra dùng lại, máy lọc nước, kệ ly, ổ cắm, lò vi sóng và ngăn kéo bên dưới, tủ đồ khô phía trên', ["water", "", "Cách bếp từ hơn 1,5 m"]],
    ['kitchen', 'Tủ đồ khô, chổi ở cuối dãy', '34 × 60 × 255', 'Trắng sữa, một cánh, có ổ điện bên trong', ["broom"]]
  ];
  const CAM = {
    girl: { e: [3.2, 3.68, 1.68], t: [0.9, 4.02, 0.72], f: 86, hide: 'leaf' }, girlw: { e: [0.42, 2.98, 1.62], t: [2.6, 4.35, 1.15], f: 84, hide: 'leaf' }, gdesk: { e: [1.15, 4.45, 1.7], t: [2.2, 2.8, 0.95], f: 80, hide: 'leaf' },
    boy: { e: [2.2, 6.86, 1.72], t: [1.02, 5.25, 0.92], f: 98 }, bdesk: { e: [1.0, 5.75, 1.6], t: [2.7, 6.42, 1.0], f: 86 }, bceil: { e: [2.5, 5.64, 1.4], t: [1.0, 6.53, 1.68], f: 94, hide: 'leaf' },
    tao: { e: [7.05, 5.4, 1.66], t: [8.35, 5.12, 1.93], f: 72 },
    nook: { e: [6.85, 4.71, 1.5], t: [8.36, 5.85, 1.17], f: 84 },
    pantry: { e: [7.62, 5.35, 1.55], t: [8.02, 3.06, 1.2], f: 82 },
    tvw: { e: [5.56, 2.3, 1.42], t: [2.9, 2.18, 1.33], f: 92 },
    tv: { e: [4.14, 4.55, 1.6], t: [4.3, 1.9, 0.85], f: 88 },
    altar: { e: [5.0, 3.86, 1.35], t: [3.45, 4.55, 0.55], f: 66 },
    living: { e: [4.78, 0.35, 1.58], t: [4.09, 4.5, 0.75], f: 80 }, balcony: { e: [2.75, 8.75, 1.95], t: [4.32, 6.5, 1.4], f: 66 }, bench: { e: [4.72, 2.5, 1.45], t: [3.6, 0.1, 1.12], f: 72 }, entry: { e: [4.1, 2.75, 1.5], t: [5.95, 0.62, 1.16], f: 74 }, study: { e: [3.55, 3.45, 1.62], t: [4.72, 5.5, 0.85], f: 84 }, kitchen: { e: [5.92, 6.79, 1.48], t: [7.81, 3.49, 1], f: 88 }, dining: { e: [7.72, 3.56, 1.62], t: [6.1, 5.35, 0.72], f: 84 },
    master: { e: [6.66, 1.5, 1.62], t: [9.1, 1.36, 0.72], f: 98, hide: 'leaf' },  vanity: { e: [8.98, 2.3, 1.6], t: [10.7, 1.88, 1.27], f: 100 }, 
  };
  const CAPWEB = '#ecd9bd';
  // Đường bao cả căn: góc nhìn cả căn giữ tường phía xa cao đủ, hạ tường phía người xem
  const OUT = { p: [[0, 0], [9.65, 0], [9.65, .895], [10.87, .895], [10.87, 3.49], [9.65, 3.49], [9.65, 7.05], [0, 7.05]] };
  root.HOUSE = { OUT, CAPWEB, GLASS, CEIL, CUT, MAT, W, ROOMS, FURN, CAM, build };
  if (typeof module !== 'undefined') module.exports = root.HOUSE;
})(typeof window !== 'undefined' ? window : globalThis);
