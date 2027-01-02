// Dữ liệu căn hộ (đơn vị: mét), kích thước vỏ nhà theo bản vẽ kiến trúc. x = sang phải (đông), y = ra mặt tiền (nam), z = lên cao.
// Dùng chung cho mô hình 3D trên web, bản vẽ mặt bằng và bản render.
(function (root) {
  const CEIL = 2.75, CUT = 1.35, LEN = .3; // LEN: chiều cao len gạch chân tường
  const MAT = {
    wall: { c: '#f5f2ec', r: .9 }, cap: { c: '#4a4842', r: .8 }, ceil: { c: '#fbfaf7', r: .95 },
    tile: { c: '#a3a6a6', r: .38, tex: 'tile' }, tileWet: { c: '#c9c8c2', r: .5, tex: 'tile30' }, wetwall: { c: '#84878a', r: .3, tex: 'stone' },
    deck: { c: '#b9a07c', r: .7, tex: 'oak' }, oak: { c: '#c9af8c', r: .5, tex: 'oak' }, oakDark: { c: '#a87c50', r: .5, tex: 'oak' },
    white: { c: '#f6f5f2', r: .45 }, offwhite: { c: '#e9e4da', r: .6 }, graph: { c: '#3a3f42', r: .5 }, black: { c: '#17191a', r: .35 },
    granite: { c: '#111314', r: .12 }, steel: { c: '#b9bdc0', r: .28, k: .9 }, brass: { c: '#c39a55', r: .3, k: .9 }, ceramic: { c: '#ffffff', r: .12 },
    glass: { c: '#dcecee', r: .03, a: .16 }, frost: { c: '#c8d8d6', r: .5, a: .55 }, mirror: { c: '#e6ecee', r: .02, k: 1 }, splash: { c: '#ddd5c7', r: .12 },
    screen: { c: '#0b0d0f', r: .12 }, skirt: { c: '#d9d0c2', r: .3, tex: 'stone' }, skirtJ: { c: '#bfb3a1', r: .8 }, ochreA: { c: '#d8b56a', r: .5 }, butterA: { c: '#e8b93a', r: .55 }, bevel: { c: '#f4f8f8', r: .05, k: 1 }, alu: { c: '#fafafa', r: .35 },
    linen: { c: '#f4f0e8', r: .95, tex: 'fab' }, sheer: { c: '#ffffff', r: .9, a: .55 }, rug: { c: '#ddd5c6', r: 1, tex: 'fab' }, sofa: { c: '#c9c3b7', r: .95, tex: 'fab' },
    petrol: { c: '#34625c', r: .85, tex: 'fab' }, petrolP: { c: '#3f6f68', r: .6 }, coral: { c: '#e5694a', r: .85, tex: 'fab' },
    pink: { c: '#e3aaa2', r: .9, tex: 'fab' }, pinkP: { c: '#ecc6bd', r: .7 }, pinkDeep: { c: '#d08f84', r: .85, tex: 'fab' },
    blue: { c: '#2f6695', r: .85, tex: 'fab' }, blueP: { c: '#a9c8dc', r: .7 }, yellow: { c: '#f0b429', r: .7 }, 
    leaf: { c: '#4c7f43', r: .7 }, leaf2: { c: '#6b9a4f', r: .7 }, pot: { c: '#d9d4ca', r: .8 }, soil: { c: '#4a3a2c', r: 1 },
    led: { c: '#ffe3b8', r: 1, e: 5 }, lamp: { c: '#fff1da', r: 1, e: 3 }, red: { c: '#c4342b', r: .4 },
    ash: { c: '#c9af8c', r: .5, tex: 'oak' }, milk: { c: '#f3eee4', r: .5 }, milkF: { c: '#f0e9dc', r: .9, tex: 'fab' }, blueWall: { c: '#ded4c4', r: .85 }, blueF: { c: '#cbbda7', r: .9, tex: 'fab' }, blueP2: { c: '#e5ddce', r: .55 }, skyP: { c: '#e4dccd', r: .7 },
    butterF: { c: '#806d5e', r: .9, tex: 'fab' }, butterP: { c: '#c9b596', r: .6 }, coralF: { c: '#cfc1ab', r: .9, tex: 'fab' }, coralP: { c: '#eee6d9', r: .7 }, sofaB: { c: '#e3dbcd', r: .95, tex: 'fab' }, fluted: { c: '#e6e1d8', r: .35, a: .45 },
    walnut: { c: '#7b553b', r: .45, tex: 'oak' }, ashwood: { c: '#856d59', r: .5, tex: 'oak' }, floorW: { c: '#d3c5ae', r: .45, tex: 'plank' }, trav: { c: '#d8c9b3', r: .5, tex: 'stone' }, greige: { c: '#d6cbbd', r: .55 }, taupeP: { c: '#b9ab9b', r: .55 },
    taupe: { c: '#a89a8b', r: .95, tex: 'fab' }, cream: { c: '#eee6d8', r: .95, tex: 'fab' }, boucle: { c: '#ece3d5', r: 1, tex: 'fab' }, cognac: { c: '#94603f', r: .55, tex: 'fab' }, cognacP: { c: '#94603f', r: .5 }, rugD: { c: '#8d8378', r: 1, tex: 'fab' },
    sage: { c: '#c6b79f', r: .7 }, phuG: { c: '#c2cdb4', r: .9, tex: 'fab' }, sageF: { c: '#9aa98c', r: .9, tex: 'fab' }, ochre: { c: '#d3a04a', r: .9, tex: 'fab' }, ochreP: { c: '#d3a04a', r: .7 }, olive: { c: '#6d6f4e', r: .85 }, olive2: { c: '#6d6f4e', r: .85, tex: 'fab' }, oliveF: { c: '#77785a', r: .95, tex: 'fab' },
    smoke: { c: '#4a3a30', r: .06, a: .5 }, clear: { c: '#e8efee', r: .03, a: .1 }, art1: { c: '#e8d9c0', r: .8 },
    fridge: { c: '#1d1f21', r: .22 }, locB: { c: '#4f86a6', r: .4 }, locW: { c: '#f4f5f4', r: .35 },
    // Bàn có sẵn và đồ trên bàn
    deskT: { c: '#85705f', r: .55, tex: 'oak' }, deskB: { c: '#24272a', r: .5 }, rong: { c: '#ffffff', r: .32, img: 'anh/rong.jpg' }, mac: { c: '#ffffff', r: .35, img: 'anh/macbook.jpg' }, deRong: { c: '#ffffff', r: .25, img: 'anh/de-rong.jpg' }, cauX: { c: '#4f9d4c', r: .06 }, ochreP: { c: '#c99a4a', r: .8 },
    // Lưỡi hổ viền vàng (lh) và cây hạnh phúc (hp)
    lhA: { c: '#3d6a45', r: .55 }, lhB: { c: '#557d4d', r: .55 }, lhV: { c: '#d9cb77', r: .55 }, hpA: { c: '#3f7c3b', r: .42 }, hpB: { c: '#5f9a4a', r: .42 }, hpT: { c: '#8b7558', r: .8 },
    // Ba tranh động lực trên bàn làm việc: img = ảnh phủ trọn mặt tranh
    // Ảnh cưới, ảnh của con chỉ vẽ hình minh hoạ vì trang công khai
    brassK: { c: '#e9dcc0', r: .45 }, anhCuoi: { c: '#ffffff', r: .8, img: 'anh/anh-cuoi-minh-hoa.jpg' }, anhTrai: { c: '#ffffff', r: .8, img: 'anh/anh-con-trai-minh-hoa.jpg' }, anhGai: { c: '#ffffff', r: .8, img: 'anh/anh-con-gai-minh-hoa.jpg' },
    // Bộ bàn tròn gia chủ chọn: mặt vân đá, gỗ nâu đậm, nệm be
    tham: { c: '#ffffff', r: 1, img: 'anh/tham.jpg' }, thamV: { c: '#6b5040', r: 1, tex: 'fab' },
    brassT: { c: '#b8904f', r: .32, k: 1 },
    daBan: { c: '#ffffff', r: .14, img: 'anh/mat-ban-da.jpg' }, ocCho: { c: '#4b3527', r: .42 }, daBe: { c: '#d9d0c1', r: .6 },
    tranh1: { c: '#ffffff', r: .9, img: 'anh/tranh-1.jpg' }, tranh2: { c: '#ffffff', r: .9, img: 'anh/tranh-2.jpg' }, tranh3: { c: '#ffffff', r: .9, img: 'anh/tranh-3.jpg' },
    // Phòng vợ chồng: be và nâu đất
    earthF: { c: '#d3c5af', r: .95, tex: 'fab' }, earthF2: { c: '#c9b9a1', r: .95, tex: 'fab' }, earthWall: { c: '#e7dece', r: .85 }, ochreF: { c: '#bba88d', r: .95, tex: 'fab' }, clay: { c: '#bda283', r: .7 },
    // Túi xách và mỹ phẩm trên kệ trang điểm
    leaC: { c: '#eadfcd', r: .5 }, leaT: { c: '#b99e7c', r: .5 }, leaB: { c: '#5f4636', r: .45 }, perfA: { c: '#dfb473', r: .08 }, perfB: { c: '#e6c5b8', r: .08 }, lip1: { c: '#a5493f', r: .4 }, lip2: { c: '#c97c6c', r: .4 }, nude: { c: '#dcb9a2', r: .5 },
    book1: { c: '#8b745e', r: .8 }, book2: { c: '#b8ab99', r: .8 }, book3: { c: '#d2c0a7', r: .8 }, book4: { c: '#eee8dc', r: .8 }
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
    { a: [6.04, 2.875], b: [9.65, 2.875], t: .1 },
    // Khối tường có sẵn cạnh quầy rửa (chỗ có công tắc), đo từ ảnh thực tế
    { a: [6.04, 2.875], b: [6.04, 3.54], t: .1 },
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
    // Vách phòng vợ chồng kéo thẳng từ khối tường có sẵn tới tường cửa chính, lùi sau cột 25 cm (gia chủ ước, chưa đo)
    { a: [6.04, 0], b: [6.04, 2.875], t: .1, n: 1, o: [{ s: 1.08, e: 1.83, z0: 0, z1: 2.1, k: 'door' }] }
  ];
  // Bếp mở thông ra phòng khách, không có vách kính
  const GLASS = [];
  // Phòng: p = đa giác theo tim tường, i = lọt lòng theo bản vẽ (dùng để tính diện tích)
  const ROOMS = [
    { id: 'girl', n: 'Phòng con gái', f: [[0, 2.625, 2.825, 4.94], [2.825, 3.235, 3.325, 4.94]], p: [[0, 2.625], [2.825, 2.625], [2.825, 3.235], [3.325, 3.235], [3.325, 4.94], [0, 4.94]], i: [[.075, 2.675], [2.775, 2.675], [2.775, 3.285], [3.275, 3.285], [3.275, 4.9], [.075, 4.9]], at: [1.75, 3.58] },
    { id: 'boy', n: 'Phòng con trai', p: [[0, 4.94], [2.825, 4.94], [2.825, 7.05], [0, 7.05]], i: [[.075, 4.98], [2.775, 4.98], [2.775, 6.975], [.075, 6.975]], at: [1.75, 5.95] },
    { id: 'master', n: 'Phòng vợ chồng', p: [[6.04, 0], [9.65, 0], [9.65, .895], [10.9, .895], [10.9, 3.495], [9.65, 3.495], [9.65, 2.875], [6.04, 2.875]], i: [[6.09, .075], [9.575, .075], [9.575, .97], [10.825, .97], [10.825, 3.42], [9.725, 3.42], [9.725, 2.825], [6.09, 2.825]], at: [8.55, 1.3] },
    { id: 'living', n: 'Khách và ăn', f: [[2.825, 0, 6.04, 3.235], [3.325, 3.235, 6.04, 3.59], [3.325, 3.59, 5.675, 4.94], [2.825, 4.94, 5.675, 5.97]], p: [[2.825, 0], [6.04, 0], [6.04, 3.59], [5.675, 3.59], [5.675, 5.97], [2.825, 5.97], [2.825, 4.94], [3.325, 4.94], [3.325, 3.235], [2.825, 3.235]], i: [[2.875, .075], [5.99, .075], [5.99, 3.59], [5.675, 3.59], [5.675, 5.92], [2.875, 5.92], [2.875, 4.98], [3.375, 4.98], [3.375, 3.185], [2.875, 3.185]], at: [4.3, 3.2] },
    { id: 'kitchen', n: 'Bếp và góc làm việc', f: [[6.04, 2.875, 9.65, 3.59], [5.675, 3.59, 9.65, 4.475], [5.675, 4.475, 8.525, 7.05]], p: [[6.04, 2.875], [9.65, 2.875], [9.65, 4.475], [8.525, 4.475], [8.525, 7.05], [5.675, 7.05], [5.675, 3.59], [6.04, 3.59]], i: [[6.09, 2.925], [9.575, 2.925], [9.575, 4.425], [8.475, 4.425], [8.475, 6.975], [5.725, 6.975], [5.725, 5.92], [5.675, 5.92], [5.675, 3.59], [6.09, 3.59]], at: [7.4, 4.2] },
    { id: 'wc1', n: 'WC 1', p: [[0, 0], [1.475, 0], [1.475, 2.625], [0, 2.625]], i: [[0.075, 0.075], [1.425, 0.075], [1.425, 2.575], [0.075, 2.575]], at: [.95, 1.5] },
    { id: 'wc2', n: 'WC 2', p: [[1.475, 0], [2.825, 0], [2.825, 2.625], [1.475, 2.625]], i: [[1.525, 0.075], [2.775, 0.075], [2.775, 2.575], [1.525, 2.575]], at: [2.35, 1.4] },
    { id: 'balcony', n: 'Ban công', p: [[2.825, 5.97], [5.675, 5.97], [5.675, 7.05], [2.825, 7.05]], i: [[2.875, 6.02], [5.475, 6.02], [5.475, 6.975], [2.875, 6.975]], at: [4.1, 6.55] },
    { id: 'loggia', n: 'Lô gia giặt', p: [[8.525, 4.475], [9.65, 4.475], [9.65, 7.05], [8.525, 7.05]], i: [[8.575, 4.525], [9.575, 4.525], [9.575, 6.975], [8.575, 6.975]], at: [9.07, 5.3] }
  ];
  ROOMS.forEach(r => { let s = 0; r.i.forEach((q, k) => { const n = r.i[(k + 1) % r.i.length]; s += q[0] * n[1] - n[0] * q[1]; }); r.area = Math.abs(s) / 2; });

  const inRoom = q => ROOMS.some(r => { let c = false; r.p.forEach((a, i) => { const b = r.p[(i + 1) % r.p.length]; if (a[1] > q[1] !== b[1] > q[1] && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }); return c; });

  // Tượng rồng đỏ vàng theo ảnh thật: một khối lưới dựng từ các ống uốn. Toạ độ theo điểm ảnh (u sang phải, h xuống dưới, d cm về phía người ngồi), 29,7 điểm = 1 cm
  let RONG; const rong = () => { if (RONG) return RONG; const v = [], uv = [], f = [], K = 29.7, U = p => (p - 625) / K, Hh = p => (690 - p) / K, sub = (a, b) => a.map((q, i) => q - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = a => { const l = Math.hypot(...a) || 1; return a.map(q => q / l); };
    const put = (c, t) => { v.push(+(c[2] / 100).toFixed(5), +(-c[0] / 100).toFixed(5), +(c[1] / 100).toFixed(5)); uv.push(+t[0].toFixed(4), +t[1].toFixed(4)); return v.length / 3 - 1; };
    const sw = i => [(i + .5) / 8, .0625], HEAD = 0, YEL = 1, GOLD = 2, CLAW = 3, WHITE = 4, BLACK = 5, STONE = 6, DARK = 7, flame = t => [.01 + .48 * t, .1875], mane = t => [.51 + .48 * t, .1875];
    const cr = (A, t) => { const n = A.length - 1, k = Math.min(n - 1, Math.floor(t * n)), e = t * n - k, q = o => A[Math.max(0, Math.min(n, k + o))]; return A[0].map((_, i) => .5 * (2 * q(0)[i] + (q(1)[i] - q(-1)[i]) * e + (2 * q(-1)[i] - 5 * q(0)[i] + 4 * q(1)[i] - q(2)[i]) * e * e + (3 * q(0)[i] - q(-1)[i] - 3 * q(1)[i] + q(2)[i]) * e * e * e)); };
    // ống: điểm [u, h, d, bán kính trong mặt phẳng, bán kính theo bề dày], n vòng, s cạnh, m = ảnh phủ
    const tube = (pts, n, s, m, ref = [0, 0, 1]) => { const A = pts.map(p => [U(p[0]), Hh(p[1]), p[2], p[3] / K, (p[4] === undefined ? p[3] : p[4]) / K]), fr = []; for (let i = 0; i <= n; i++) { const t = i / n, c = cr(A, t), T = nrm(sub(cr(A, Math.min(1, t + .01)).slice(0, 3), cr(A, Math.max(0, t - .01)).slice(0, 3))), B = nrm(sub(ref, T.map(q => q * dot(ref, T)))), N = crs(B, T); fr.push({ c: c.slice(0, 3), T, B, N, r: Math.max(.004, c[3]), t }); const o = []; for (let j = 0; j <= s; j++) { const a = j / s * Math.PI * 2, x = Math.cos(a) * Math.max(.004, c[3]), y = Math.sin(a) * Math.max(.004, c[4]); o.push(put([0, 1, 2].map(k => c[k] + N[k] * x + B[k] * y), m(t, 1 - Math.abs(1 - j / s * 2)))); } fr[i].o = o; if (i) for (let j = 0; j < s; j++) { const a = fr[i - 1].o, b = o; f.push(a[j], a[j + 1], b[j], a[j + 1], b[j + 1], b[j]); } }
      [[0, 1], [n, 0]].forEach(([i, r]) => { const c = put(fr[i].c, m(i / n, 0)), o = fr[i].o; for (let j = 0; j < s; j++) r ? f.push(c, o[j + 1], o[j]) : f.push(c, o[j], o[j + 1]); }); return fr; };
    const ball = (u, h, d, a, b, c, i) => { const q = [-.98, -.9, -.7, -.38, 0, .38, .7, .9, .98].map(t => [u + a * t, h, d, b * Math.sqrt(1 - t * t), c * Math.sqrt(1 - t * t)]); tube(q, 12, 12, () => sw(i)); };
    const lock = (pts, r, fl, m, n = 9) => { const L = pts.length - 1; return tube(pts.map((p, i) => { const w = r * (i === 0 ? .8 : Math.pow(1 - i / L, .7)); return [p[0], p[1], p[2], w, w * fl]; }), n, 7, m); };
    // Thân: cổ cong chữ S, lưng vồng, đuôi vểnh
    const body = [[525, 312, 0, 42], [482, 372, .15, 47], [412, 408, .3, 54], [356, 468, .3, 60], [376, 542, .2, 63], [452, 560, 0, 61], [540, 508, -.15, 63], [622, 446, -.1, 65], [712, 420, .1, 64], [812, 440, .2, 63], [900, 500, .15, 61], [980, 548, 0, 54], [1050, 545, -.15, 44], [1086, 482, -.2, 34], [1062, 420, -.1, 28], [1034, 366, 0, 23], [1040, 312, .05, 21], [1068, 282, .05, 24]].map(p => [...p, p[3] * .86]);
    const F = tube(body, 96, 20, (t, a) => [.004 + .992 * t, 1 - .75 * (.004 + .99 * a)]);
    // Vây lưng
    for (let i = 3; i < 90; i += 1.75) { const k = Math.floor(i), a = F[k], b = F[Math.min(96, k + 3)], w = i < 14 ? .75 : i > 74 ? .6 : 1, h = (1.05 + .25 * Math.sin(i * 1.7)) * w, P = (o, n, d) => [0, 1, 2].map(q => o.c[q] + o.N[q] * (o.r + n) + o.B[q] * d), tip = P(b, h, 0).map((q, j) => q + b.T[j] * .25), m = mane(.55), q = [P(a, -.35, 0), P(a, -.3, .2), P(b, -.35, 0), P(a, -.3, -.2)], e = (x, y, z) => f.push(put(x, m), put(y, m), put(z, flame(.45))); q[1] = q[1].map((c, j) => c + b.T[j] * .35); q[3] = q[3].map((c, j) => c + b.T[j] * .35); e(q[0], q[1], tip); e(q[1], q[2], tip); e(q[2], q[3], tip); e(q[3], q[0], tip); }
    // Chân và vuốt: g = hướng mũi chân (-1 sang trái)
    const skin = (t, a) => [.4 + .24 * t, .255 + .22 * (1 - a)], toe = (u, h, d, x, y, z, r) => { tube([[u, h, d, r], [u + x * .45, h - 9, d + z * .5, r * 1.05], [u + x * .85, h + y * .6, d + z * .9, r * .85]], 6, 8, () => sw(YEL)); tube([[u + x * .8, h + y * .4 - 1, d + z * .85, r * .62], [u + x * 1.08, h + y * .7, d + z, r * .45], [u + x * 1.22, h + y + 3, d + z * 1.05, 1]], 6, 7, () => sw(CLAW)); };
    const paw = (u, h, d, L) => { tube([[u + 46, h - 14, d, 10], [u + 26, h - 12, d, 20, 20], [u - 4, h - 8, d, 23, 30], [u - 30, h - 4, d, 17, 32], [u - 40, h - 2, d, 8, 22]], 12, 12, () => sw(YEL)); [-1, -.35, .35, 1].forEach(q => toe(u - 22, h - 4, d + q * .75, -44 + Math.abs(q) * 9, 10, q * .35, 11)); if (L) lock([[u + 34, h - 20, d, 0], [u + 62, h - 48, d, 0], [u + 72, h - 72, d, 0]], 11, 1, () => sw(YEL)), tube([[u + 70, h - 64, d, 7], [u + 74, h - 82, d, 5], [u + 68, h - 96, d, 1]], 5, 7, () => sw(CLAW)); };
    tube([[505, 520, 1.1, 40, 26], [540, 545, 1.9, 33, 26], [568, 590, 2.5, 22], [592, 628, 2.6, 18], [590, 660, 2.6, 19], [565, 684, 2.6, 17]], 16, 12, skin); paw(540, 690, 2.6, 1);
    tube([[905, 500, 1.1, 44, 28], [960, 528, 1.9, 38, 28], [1006, 566, 2.5, 25], [1014, 612, 2.6, 18], [1006, 650, 2.6, 19], [985, 684, 2.6, 17]], 16, 12, skin); paw(958, 690, 2.6, 1);
    tube([[835, 500, -1, 42, 28], [806, 545, -2, 33, 24], [772, 590, -2.5, 20], [752, 628, -2.6, 17], [748, 668, -2.6, 18]], 14, 12, skin); paw(725, 690, -2.6, 0); lock([[752, 672, -2.6], [800, 668, -2.6], [838, 660, -2.6]], 17, 1, () => sw(YEL));
    tube([[385, 575, -1, 36, 26], [330, 590, -1.9, 26, 22], [275, 578, -2.3, 19], [236, 574, -2.4, 17], [214, 546, -2.4, 18], [202, 520, -2.4, 15]], 14, 12, skin); [-1, -.3, .4, 1].forEach(q => { tube([[206, 528, -2.4 + q * .4, 11], [188, 502, -2.4 + q * .75, 11], [172, 500, -2.4 + q * .9, 8]], 6, 8, () => sw(YEL)); tube([[176, 499, -2.4 + q * .88, 7], [160, 503, -2.4 + q * .95, 5], [152, 514, -2.4 + q, 1]], 5, 7, () => sw(CLAW)); }); lock([[250, 580, -2.4], [258, 610, -2.4], [254, 642, -2.4]], 13, 1, () => sw(YEL));
    ball(190, 592, -2.4, 36, 34, 36, DARK); tube([[190, 618, -2.4, 26], [190, 655, -2.4, 22], [190, 694, -2.4, 34]], 6, 12, () => sw(DARK), [1, 0, 0]);
    // Lông vàng ở vai, hông; mây đá đỡ thân
    [[392, 552], [862, 478]].forEach(q => [0, 1, 2, 3].forEach(i => lock([[q[0] + i * 17, q[1] + i * 9, 1.72], [q[0] - 10 + i * 17, q[1] + 24 + i * 7, 2.05], [q[0] + 8 + i * 17, q[1] + 46 + i * 5, 1.95]], 8, .8, () => sw(GOLD), 6)));
    [[372, 668, 20, .5], [398, 648, 26, .2], [428, 662, 27, .7], [456, 646, 26, .1], [484, 668, 20, .4], [428, 640, 28, -.4], [922, 668, 20, -1.2], [948, 646, 26, -1], [974, 668, 20, -1.1]].forEach(q => ball(q[0], q[1], q[3], q[2] * 1.15, q[2], q[2] * 1.3, STONE));
    // Đầu: sọ, mõm, hàm dưới, lưỡi
    tube([[548, 282, 0, 30, 30], [515, 252, 0, 50, 44], [470, 222, 0, 58, 50], [425, 203, 0, 46, 46], [388, 196, 0, 31, 36], [350, 191, 0, 24, 31], [322, 184, 0, 25, 29], [305, 186, 0, 17, 22], [298, 190, 0, 5, 8]], 26, 18, () => sw(HEAD));
    tube([[462, 268, 0, 26, 40], [420, 276, 0, 17, 33], [378, 284, 0, 12, 26], [346, 282, 0, 11, 20], [328, 268, 0, 9, 14], [322, 256, 0, 3, 5]], 16, 12, () => sw(HEAD)); tube([[430, 256, 0, 12, 22], [385, 262, 0, 7, 16], [352, 262, 0, 5, 11], [338, 250, 0, 2, 4]], 10, 10, () => flame(.3));
    [-1, 1].forEach(e => { const z = q => e * q; ball(316, 168, z(.48), 15, 13, 13, HEAD); ball(304, 178, z(.5), 5, 5, 5, BLACK); tube([[362, 176, z(.95), 7], [392, 164, z(1.25), 13], [428, 160, z(1.45), 12], [460, 172, z(1.5), 5]], 10, 9, () => mane(.7)); ball(392, 186, z(1.02), 12, 9, 9, GOLD); ball(390, 186, z(1.16), 7, 6.5, 6.5, WHITE); ball(387, 186, z(1.3), 4, 4.5, 4, BLACK);
      // viền môi vàng, râu, răng
      tube([[304, 204, z(.5), 3], [335, 214, z(.95), 3.6], [375, 222, z(1.1), 3.6], [412, 236, z(1.35), 3.6], [445, 228, z(1.58), 3.4], [478, 214, z(1.72), 2]], 16, 6, () => sw(GOLD)); tube([[330, 262, z(.42), 3], [355, 270, z(.75), 3.4], [392, 266, z(1.05), 3.4], [425, 256, z(1.3), 2]], 10, 6, () => sw(GOLD));
      [[314, 206, 14, .6], [330, 211, 9, .82], [350, 215, 9, .95], [372, 219, 9, 1.02]].forEach(q => tube([[q[0], q[1], z(q[3]), 4], [q[0] + 1, q[1] + q[2], z(q[3] - .05), .8]], 3, 6, () => sw(WHITE), [1, 0, 0])); [[336, 262, 11, .5], [356, 268, 8, .7], [378, 268, 8, .85]].forEach(q => tube([[q[0], q[1], z(q[3]), 3.6], [q[0] - 1, q[1] - q[2], z(q[3]), .8]], 3, 6, () => sw(WHITE), [1, 0, 0]));
      [[300, 176], [352, 292], [385, 296]].forEach((q, i) => i && lock([[q[0], q[1] - 8, z(.5)], [q[0] + 6, q[1] + 8, z(.55)], [q[0] + 20, q[1] + 22, z(.5)]], 6, 1, () => mane(.5), 6));
      // sừng vàng chẻ nhánh
      const hx = e > 0 ? [[428, 170, 1.05], [475, 166, 1.5], [530, 152, 1.9], [588, 138, 2.3]] : [[432, 160, -.95], [470, 146, -1.2], [508, 126, -1.45], [540, 97, -1.7]]; tube(hx.map((p, i) => [...p, [9, 9, 7, 1.5][i]]), 12, 8, () => sw(GOLD)); const br = e > 0 ? [[[505, 158, 1.72], [520, 138, 1.95], [526, 124, 2.1]], [[545, 149, 2], [566, 158, 2.2], [582, 160, 2.3]]] : [[[474, 144, -1.22], [472, 124, -1.35], [480, 108, -1.45]], [[512, 122, -1.48], [518, 104, -1.55], [518, 94, -1.6]]]; br.forEach(b => lock(b, 8, 1, () => sw(GOLD), 6));
      // bờm
      [[[470, 190, 1.3], [535, 186, 1.55], [590, 205, 1.6], [638, 224, 1.4]], [[480, 210, 1.5], [550, 218, 1.8], [620, 252, 1.75], [690, 261, 1.5]], [[480, 232, 1.55], [545, 250, 1.85], [605, 285, 1.8], [655, 282, 1.6]], [[470, 250, 1.5], [525, 278, 1.75], [575, 312, 1.7], [618, 306, 1.5]], [[455, 262, 1.4], [500, 300, 1.55], [535, 338, 1.5], [572, 352, 1.3]], [[440, 268, 1.25], [472, 306, 1.35], [492, 338, 1.3], [500, 362, 1.1]], [[490, 180, .8], [548, 168, .95], [596, 182, .9], [628, 200, .8]], [[520, 200, .5], [580, 214, .6], [630, 240, .6], [668, 244, .5]]].forEach((b, i) => lock(b.map(p => [p[0] + (e < 0 ? i % 2 * 9 - 4 : 0), p[1] + (e < 0 ? 6 : 0), z(p[2])]), i < 5 ? 25 : 18, .55, t => mane(t), 12)); });
    lock([[520, 185, 0], [585, 190, 0], [640, 215, 0], [665, 225, 0]], 24, .7, t => mane(t), 12);
    // Đuôi lửa
    [[[1052, 300, 0], [1110, 258, .1], [1172, 214, .1], [1215, 190, 0], [1258, 152, 0]], [[1048, 292, .3], [1085, 240, .45], [1108, 212, .4], [1124, 186, .3]], [[1054, 292, -.3], [1110, 232, -.4], [1150, 205, -.4], [1180, 168, -.3]], [[1058, 302, .4], [1125, 282, .6], [1180, 262, .5], [1226, 276, .3]], [[1058, 312, -.3], [1120, 308, -.4], [1172, 300, -.4], [1206, 312, -.2]], [[1056, 318, .2], [1100, 340, .3], [1140, 352, .3], [1180, 336, .1]], [[1054, 298, .5], [1105, 262, .75], [1150, 240, .6], [1196, 222, .3]], [[1056, 310, .5], [1110, 300, .7], [1150, 318, .5], [1172, 322, .3]]].forEach((b, i) => lock(b, i ? 24 : 32, .6, t => flame(Math.min(1, t * 1.05)), 12));
    return RONG = { v, f, uv }; };
  // MacBook Pro 16 inch: thân nghiêng 17 độ, nắp mở 112 độ. Gốc ở mép trước, bản lề về phía tường
  let MAC; const mac = () => { if (MAC) return MAC; const v = [], uv = [], f = [], W = .3557, D = .2481, R = .011, al = 17 * Math.PI / 180, put = (q, t) => { v.push(...q.map(n => +n.toFixed(5))); uv.push(...t); return v.length / 3 - 1; };
    // tấm bo góc: o = gốc, e = hướng sâu, n = hướng mặt trên, t = dày, h = chiều sâu tấm, tx = vùng ảnh [u0, v0, u1, v1]
    const slab = (o, e, n, t, h, tx) => { const c = []; [[W / 2 - R, h - R, 0], [-W / 2 + R, h - R, 1], [-W / 2 + R, R, 2], [W / 2 - R, R, 3]].forEach(q => { for (let i = 0; i <= 5; i++) { const a = (q[2] + i / 5) * Math.PI / 2; c.push([q[0] + R * Math.cos(a), q[1] + R * Math.sin(a)]); } }); const at = (y, d, k) => [o[0] + e[0] * d + n[0] * k, y, o[1] + e[1] * d + n[1] * k], al2 = [.5, .1], N = c.length, top = c.map(q => put(at(q[0], q[1], t), [tx[0] + (tx[2] - tx[0]) * (.5 - q[0] / W), tx[1] + (tx[3] - tx[1]) * q[1] / h])), bot = c.map(q => put(at(q[0], q[1], 0), al2)), s0 = c.map(q => put(at(q[0], q[1], t), al2)), s1 = c.map(q => put(at(q[0], q[1], 0), al2)); for (let i = 1; i < N - 1; i++) { f.push(top[0], top[i + 1], top[i]); f.push(bot[0], bot[i], bot[i + 1]); } for (let i = 0; i < N; i++) { const j = (i + 1) % N; f.push(s0[i], s1[j], s1[i], s0[i], s0[j], s1[j]); } };
    slab([0, 0], [-Math.cos(al), Math.sin(al)], [Math.sin(al), Math.cos(al)], .0115, D, [.5, 1 - 714 / 1024, 1, 1]);
    const B = [-Math.cos(al) * (D - .003) + Math.sin(al) * .012, Math.sin(al) * (D - .003) + Math.cos(al) * .012], L = [Math.cos(-al + 112 * Math.PI / 180), Math.sin(-al + 112 * Math.PI / 180)]; slab([B[0] - L[1] * .0045, B[1] + L[0] * .0045], L, [L[1], -L[0]], .0045, D - .004, [0, 1 - 704 / 1024, .5, 1]);
    return MAC = { v, f, uv }; };
  function build(mode, mo) { // mo: mở cánh tủ giày và ngăn máy lọc nước để chụp bên trong; mo = 2 mở thêm ngăn kéo gầm giường
    // mode: 'cut' (nhìn từ trên) | 'full' (nhìn trong phòng)
    const H = mode === 'cut' ? CUT : CEIL, P = [], cut = mode === 'cut';
    let g = 'shell';
    // Dời đồ theo tường thật: món nào bám tường nào thì đi theo tường đó, khoảng trống ở giữa co giãn. zone(trục x, trục y): số = dời đều, bảng [[cũ, mới]] = nội suy, 0 = toạ độ thật
    let zx = null, zy = null;
    const lin = (K, v) => { if (!K) return v; if (typeof K === 'number') return v + K; const n = K.length; if (v <= K[0][0]) return v - K[0][0] + K[0][1]; for (let i = 1; i < n; i++) if (v <= K[i][0]) return K[i - 1][1] + (v - K[i - 1][0]) * (K[i][1] - K[i - 1][1]) / (K[i][0] - K[i - 1][0]); return v - K[n - 1][0] + K[n - 1][1]; };
    const zone = (x, y) => { zx = x; zy = y; }, X_ = v => lin(zx, v), Y_ = v => lin(zy, v);
    const fit = o => { const p = o.p; if (o.k === 'b' || o.k === 't') { p[0] = X_(p[0]); p[1] = Y_(p[1]); p[3] = X_(p[3]); p[4] = Y_(p[4]); } else if (o.k === 'm') { for (let i = 0; i < p.length; i += 3) { p[i] = X_(p[i]); p[i + 1] = Y_(p[i + 1]); } } else { const a = X_(p[0]), b = Y_(p[1]); if (o.k === 'l') { p[3] += a - p[0]; p[4] += b - p[1]; } p[0] = a; p[1] = b; } return o; };
    // Gỗ trong khu bếp cùng màu nâu xám với bàn làm việc có sẵn
    const add = o => { o.g = g; if (g === 'kitchen' && o.m === 'ash') o.m = 'deskT'; if (tg) o.t = tg; P.push(zx || zy ? fit(o) : o); return o; };
    const B = (x0, y0, z0, x1, y1, z1, m, r) => add({ k: 'b', p: [Math.min(x0, x1), Math.min(y0, y1), z0, Math.max(x0, x1), Math.max(y0, y1), z1], m, r: r || 0 });
    const C = (x, y, z0, z1, r, m, r2) => add({ k: 'c', p: [x, y, z0, z1, r, r2 === undefined ? r : r2], m });
    const S = (x, y, z, rx, ry, rz, m) => add({ k: 's', p: [x, y, z, rx, ry === undefined ? rx : ry, rz === undefined ? rx : rz], m });
    const hi = f => { if (!cut) f(); };
    // t: 'w' rèm cửa sổ mặt ngoài, 'p' đèn thả; góc cả căn dùng để ẩn rèm cùng tường phía người xem và bỏ bóng đèn in xuống sàn
    let tg = ''; const tag = (t, f) => { tg = t; f(); tg = ''; };

    // ---- Vỏ nhà
    ROOMS.forEach(r => {
      const m = /wc|loggia/.test(r.id) ? 'tileWet' : r.id === 'balcony' ? 'deck' : 'floorW', h = ['master', 'girl', 'boy'].includes(r.id) ? .012 : 0;
      (r.f ? r.f : r.i.length < 5 ? [[r.p[0][0], r.p[0][1], r.p[2][0], r.p[2][1]]] : r.id === 'kitchen' ? [[5.675, 2.875, 9.65, 4.475], [5.675, 4.475, 8.525, 7.05]] : r.p[1][0] < 3 ? (r.id === 'girl' ? [[0, 3.56, 1.46, 6.135], [0, 6.135, 1.6, 7.05]] : [[1.46, 3.56, 2.825, 6.135], [1.6, 6.135, 2.825, 7.05]]) : [[6.04, 0, 9.65, 2.875], [9.65, .895, 10.9, 3.495]]).forEach(q => B(q[0], q[1], -.12, q[2], q[3], h, m));
    });
    W.forEach(w => {
      const ver = w.a[0] === w.b[0], L = ver ? w.b[1] - w.a[1] : w.b[0] - w.a[0], h = w.t / 2, top = Math.min(H, w.h || H);
      const seg = (s, e, z0, z1, m, t) => { t = t || h; if (z1 - z0 < .001) return; ver ? B(w.a[0] - t, w.a[1] + s, z0, w.a[0] + t, w.a[1] + e, z1, m) : B(w.a[0] + s, w.a[1] - t, z0, w.a[0] + e, w.a[1] + t, z1, m); };
      const ws = (s, e, z0, z1) => { seg(s, e, z0, z1, 'wall'); if (cut && z1 >= top - .001) seg(s, e, top, top + .012, 'cap'); if (z0 === 0 && (!w.h || w.n)) [-1, 1].forEach(v => { const at = k => ver ? [w.a[0] + v * (h + .1), w.a[1] + k] : [w.a[0] + k, w.a[1] + v * (h + .1)]; if (![s + .1, (s + e) / 2, e - .1].some(k => inRoom(at(k)))) return; const sd = (a, b, m, t) => ver ? B(w.a[0], w.a[1] + a, 0, w.a[0] + v * t, w.a[1] + b, LEN, m) : B(w.a[0] + a, w.a[1], 0, w.a[0] + b, w.a[1] + v * t, LEN, m); sd(s, e, 'skirt', h + .0125); for (let k = s + .6; k < e - .1; k += .6) sd(k, k + .003, 'skirtJ', h + .0132); }); };
      let c = -h; const os = w.o || [];
      os.forEach(o => {
        ws(c, o.s, 0, top); c = o.e;
        if (o.z0 > 0) ws(o.s, o.e, 0, Math.min(o.z0, top));
        if (o.z1 < top) { if (o.tr) { ws(o.s, o.e, o.z1, 2.16); seg(o.s, o.e, 2.16, 2.62, 'fluted', .006); [[o.s, o.s + .03], [o.e - .03, o.e]].forEach(q => seg(q[0], q[1], 2.16, 2.62, 'milk', .025)); ws(o.s, o.e, 2.62, top); } else ws(o.s, o.e, o.z1, top); }
        if (o.k === 'band') { if (!cut) { seg(o.s, o.e, o.z0, o.z1, 'fluted', .006); seg(o.s, o.e, o.z0, o.z0 + .03, 'ash', .042); seg(o.s, o.e, o.z1 - .03, o.z1, 'ash', .042); [0, 1, 2, 3].forEach(i => { const p = o.s + (o.e - o.s - .03) * i / 3; seg(p, p + .03, o.z0, o.z1, 'ash', .042); }); } return; }
        const t1 = Math.min(o.z1, top), fm = o.k === 'main' ? 'oak' : o.k === 'door' ? 'milk' : 'alu', q = o.k === 'main' || o.k === 'door' ? h + .015 : .035;
        if (o.k !== 'win' && o.k !== 'tall') { seg(o.s, o.s + .045, 0, t1, fm, q); seg(o.e - .045, o.e, 0, t1, fm, q); if (o.z1 < top) seg(o.s, o.e, o.z1 - .045, o.z1, fm, q); }
        if (o.k === 'win' || o.k === 'tall') {
          const f = .05, m0 = (o.s + o.e) / 2;
          seg(o.s, o.e, o.z0, o.z0 + f, 'alu', .035); if (o.z1 <= top) seg(o.s, o.e, o.z1 - f, o.z1, 'alu', .035);
          seg(o.s, o.s + f, o.z0, t1, 'alu', .035); seg(o.e - f, o.e, o.z0, t1, 'alu', .035);
          if (o.k === 'win') { seg(m0 - .03, m0 + .03, o.z0, t1, 'alu', .035); for (let z = o.z0 + .2; z < t1 - .1; z += .2) seg(o.s, o.e, z, z + .014, 'alu', .008); }
          else if (!cut) seg(o.s, o.e, 1.1, 1.16, 'alu', .035);
          seg(o.s, o.e, o.z0, t1, 'glass', .004);
        }
        if (o.k === 'main') { seg(o.s + .045, o.e - .045, .01, t1 - (cut ? 0 : .045), 'oak', .02);
          // Tay nắm gạt inox mờ như cửa thật, bản lề ở phía cột
          if (!cut) { B(4.598, .019, .93, 4.634, .029, 1.16, 'steel', .003); B(4.606, .029, 1.055, 4.626, .066, 1.075, 'steel', .003); B(4.606, .056, 1.055, 4.73, .07, 1.075, 'steel', .004); C(4.616, .024, .975, .985, .006, 'graph'); } }
        if (o.k === 'gdoor' || o.k === 'wc') { const m = o.k === 'wc' ? 'frost' : 'glass'; seg(o.s + .045, o.e - .045, .08, t1 - .05, m, .006); seg(o.s + .045, o.e - .045, .01, .12, 'alu', .02); seg(o.s + .045, o.s + .12, .01, t1, 'alu', .02); seg(o.e - .12, o.e - .045, .01, t1, 'alu', .02); if (!cut) seg(o.s + .045, o.e - .045, o.z1 - .12, o.z1 - .045, 'alu', .02); }
      });
      ws(c, L + h, 0, top);
    });
    // Cánh cửa phòng đang mở 90 độ
    const dh = Math.min(2.05, H); g = 'leaf';
    B(6.11, 1.127, .015, 6.77, 1.163, dh, 'milk'); B(6.61, 1.095, 1, 6.73, 1.195, 1.02, 'black');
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
    g = 'drop'; hi(() => { B(5.468, .61, 2.43, 5.742, 5.63, CEIL - .002, 'wall'); B(5.742, .2, 2.43, 5.99, 3.59, CEIL - .002, 'wall'); B(5.742, .076, 2.4, 5.99, .2, CEIL - .002, 'wall'); B(6.09, .076, 2.4, 9.52, .2, CEIL - .002, 'wall'); }); g = 'shell';

    // ---- Hàm nội thất
    const drape = (x0, x1, y, z0, z1, m) => { const n = Math.max(2, Math.round((x1 - x0) / .07)); for (let i = 0; i <= n; i++) C(x0 + (x1 - x0) * i / n, y + (i % 2 ? .012 : -.012), z0, z1, .042, m); };
    // Rèm kéo chạy ray dọc trục ax ('x' hoặc 'y'), v là toạ độ trục kia: nep = một khổ vải có nếp, r là nửa bề dày nếp
    const nep = (ax, a0, a1, v, z0, z1, m, r) => { const n = Math.max(2, Math.round((a1 - a0) / (r * 1.66))); for (let i = 0; i <= n; i++) { const a = a0 + r + (a1 - a0 - 2 * r) * i / n, w = v + (i % 2 ? .28 : -.28) * r; ax === 'x' ? C(a, w, z0, z1, r, m) : C(w, a, z0, z1, r, m); } };
    const inB = (x, y, v) => y > 5.8 && x > 3.2 && x < 5.72 && zy ? Math.min(5.66, Math.max(3.22, v)) : v; // lá cây ban công không xuyên tường
    // Lưỡi hổ viền vàng: lá đứng hình gươm, h = cao cả chậu, n = số lá
    const luoiho = (x, y, z, h, r, n, m) => { const ch = Math.min(.3, r * 2); C(x, y, z, z + ch, r * .78, m, r); C(x, y, z + ch - .015, z + ch + .004, r * .9, 'soil');
      for (let i = 0; i < n; i++) { const a = i * 2.4, q = r * .62 * Math.sqrt((i + .4) / n), L = (h - ch) * (1 - .5 * i / n), w = r * (.3 + .06 * (i % 3)), f = a + 1.1, lean = .1 + .1 * (i % 3), tw = (i % 2 ? .5 : -.5);
        const pt = (t, u, d) => { const k = f + tw * t, W = w * (t < .55 ? .62 + .38 * t / .55 : Math.sqrt(Math.max(0, 1 - Math.pow((t - .55) / .45, 2))) + .02), o = q + lean * L * t * t, c = u * W; return [x + Math.cos(a) * o + Math.cos(k) * c - Math.sin(k) * d, y + Math.sin(a) * o + Math.sin(k) * c + Math.cos(k) * d, z + ch - .01 + L * t]; };
        [[-1, -.68, 'lhV'], [-.68, .68, i % 3 ? 'lhA' : 'lhB'], [.68, 1, 'lhV']].forEach(e => { const p = []; [.002, -.002].forEach(d => { for (let j = 0; j <= 8; j++) [e[0], e[1]].forEach(u => p.push(...pt(j / 8, u, d))); }); add({ k: 'm', n: [1, 8], p, m: e[2] }); }); } };
    // Cây hạnh phúc: ba thân mảnh, tán lá kép nhỏ xanh bóng từ gần chậu lên ngọn, R = bán kính tán
    const hanhphuc = (x, y, z, h, R, m) => { const ch = .32; C(x, y, z, z + ch, .125, m, .16); C(x, y, z + ch - .02, z + ch + .004, .145, 'soil');
      const T = [[.02, .01, 1], [-.035, .03, .86], [.01, -.045, .74]].map(t => [x + t[0], y + t[1], z + ch, x + t[0] * 2.2, y + t[1] * 2.2, z + ch + (h - ch - .12) * t[2], .009]); T.forEach(p => add({ k: 't', p, m: 'hpT' }));
      for (let i = 0; i < 46; i++) { const v = i / 45, a = i * 2.4, tr = T[v > .82 ? 0 : i % 3], zt = z + ch + .1 + (h - ch - .24) * v, u = Math.min(1, (zt - tr[2]) / (tr[5] - tr[2])), bx = tr[0] + (tr[3] - tr[0]) * u, by = tr[1] + (tr[4] - tr[1]) * u, bz = tr[2] + (tr[5] - tr[2]) * u, l = R * (.62 + .38 * Math.sin(Math.PI * Math.min(1, .18 + v * .8))) * (.86 + .07 * (i % 3)) - .03, ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l, ez = bz + .1 * (1 - v * .3);
        add({ k: 't', p: [bx, by, bz, ex, ey, ez, .003], m: 'hpT' });
        for (let j = 0; j < 7; j++) { const t = j === 6 ? 1 : .42 + .25 * Math.floor(j / 2), s = j === 6 ? 0 : j % 2 ? 1 : -1, px = bx + (ex - bx) * t, py = by + (ey - by) * t, pz = bz + (ez - bz) * t, k = a + s * 1.05, ll = j === 6 ? .06 : .075; const lx = px + Math.cos(k) * ll, ly = py + Math.sin(k) * ll, d = Math.hypot(lx - x, ly - y), c = d > R ? R / d : 1; add({ k: 'l', p: [px, py, pz, x + (lx - x) * c, y + (ly - y) * c, pz - .022 - .012 * (j % 3), .046], m: (i + j) % 3 ? 'hpA' : 'hpB' }); } } };
    const plant = (x, y, z, s, m) => { C(x, y, z, z + .28 * s, .1 * s, m || 'pot', .14 * s); C(x, y, z + .26 * s, z + .285 * s, .125 * s, 'soil'); for (let i = 0; i < 15; i++) { const a = i * 2.4, q = .07 + .022 * i % .24, zz = .42 + (i * 37 % 60) / 100; add({ k: 'l', p: [x, y, z + .27 * s, inB(x, y, x + Math.cos(a) * q * 1.5 * s), Math.max(.1, y + Math.sin(a) * q * 1.5 * s), z + zz * s, .1 * s], m: i % 3 ? 'leaf' : 'leaf2' }); } };
    const books = (x, y, z, n, ver, d) => { const ms = ['book1', 'book4', 'book2', 'book3', 'book4']; let p = 0; for (let i = 0; i < n; i++) { const w = .022 + (i * 7 % 4) * .006, h = .19 + (i * 5 % 4) * .018; ver ? B(x, y + p, z, x + (d || .15), y + p + w, z + h, ms[(i * 3 + n) % 5]) : B(x + p, y, z, x + p + w, y + (d || .15), z + h, ms[(i * 3 + n) % 5]); p += w + .002; } };
    // Khung ảnh treo tường: mặt tường ở f trên trục ax, quay về phía n, rộng a đến b, cao z0 đến z1, viền w, dày d
    const khung = (ax, f, n, a, b, z0, z1, m, v, w, d) => { const lo = Math.min(f, f + n * d), hi_ = Math.max(f, f + n * d), e = f + n * (d + .0015), y = ax === 'y'; y ? B(a, lo, z0, b, hi_, z1, v, .004) : B(lo, a, z0, hi_, b, z1, v, .004);
      const r = y ? n > 0 : n < 0, l = r ? a + w : b - w, q = r ? b - w : a + w, P = (u, z) => y ? [u, e, z] : [e, u, z]; add({ k: 'g', p: [...P(l, z0 + w), ...P(q, z0 + w), ...P(q, z1 - w), ...P(l, z1 - w)], f: [0, 1, 2, 0, 2, 3], uv: [0, 0, 1, 0, 1, 1, 0, 1], m }); };
    // Ngăn kéo gầm giường đang kéo ra: mặt ngăn ở f trên trục ax, kéo về phía s một đoạn L, rộng từ a đến b
    const keo = (ax, f, s, a, b, L, m, c) => { const Q = (d0, u0, z0, d1, u1, z1, k, r) => { const p = f + s * d0, q = f + s * d1, lo = Math.min(p, q), hi_ = Math.max(p, q); ax === 'x' ? B(lo, u0, z0, hi_, u1, z1, k, r) : B(u0, lo, z0, u1, hi_, z1, k, r); };
      Q(L, a, .08, L + .018, b, .28, m, .004); Q(0, a + .02, .09, L, b - .02, .1, 'milk'); [[a + .02, a + .032], [b - .032, b - .02]].forEach(q => Q(0, q[0], .1, L, q[1], .24, 'milk'));
      const n = 3, w = (b - a - .08) / n; for (let i = 0; i < n; i++) { const u = a + .04 + i * w; [0, 1, 2].forEach(k => Q(.03 + k * .004, u + .012 + k * .003, .1 + k * .038, L - .03 - k * .004, u + w - .012 - k * .003, .136 + k * .038, c[(i + k) % c.length], .014)); } };
    const ward = (x0, y0, x1, y1, n, face, m, h) => { const H0 = h || 2.45; B(x0, y0, 0, x1, y1, .08, 'graph'); B(x0, y0, .08, x1, y1, H0, m); const w = (x1 - x0) / n, fy = face > 0 ? y1 : y0, d = .018 * face; for (let i = 0; i < n; i++) { B(x0 + i * w + .003, fy, .085, x0 + (i + 1) * w - .003, fy + d, H0 - .003, m, .003); const hx = i % 2 ? x0 + i * w + .05 : x0 + (i + 1) * w - .05; B(hx - .008, fy + d, .95, hx + .008, fy + d * 2, 1.35, 'steel'); } };
    const chairD = (x, y, dir, m) => { const c = Math.cos(dir), s = Math.sin(dir); [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]].forEach(q => C(x + q[0], y + q[1], 0, .43, .014, 'oakDark')); B(x - .22, y - .22, .42, x + .22, y + .22, .48, m, .025); const bx = x - c * .2, by = y - s * .2; Math.abs(c) > .5 ? B(bx - .02, by - .21, .56, bx + .02, by + .21, .82, m, .02) : B(bx - .21, by - .02, .56, bx + .21, by + .02, .82, m, .02); [-.18, .18].forEach(q => Math.abs(c) > .5 ? C(bx, by + q, .42, .8, .012, 'oakDark') : C(bx + q, by, .42, .8, .012, 'oakDark')); };
    const chairO = (x, y, f, m) => { C(x, y, .05, .42, .025, 'graph'); C(x, y, .02, .06, .2, 'graph'); B(x - .22, y - .22, .42, x + .22, y + .22, .5, m, .03); B(x - .2, y - f * .22 - .025, .55, x + .2, y - f * .22 + .025, .95, m, .025); B(x - .025, y - f * .22 - .02, .4, x + .025, y - f * .22 + .02, .6, 'graph'); };

    // Nồi chiên không dầu, nồi áp suất, nồi cơm (x, y là tâm, mặt trước quay về phía f)
    const fryer = (x, y, z, f) => { B(x - .145, y - .15, z, x + .145, y + .15, z + .33, 'graph', .05); B(x - .11, y + f * .15 - .006, z + .03, x + .11, y + f * .15 + .006, z + .19, 'black', .005); B(x - .025, y + f * .15, z + .1, x + .025, y + f * .22, z + .135, 'steel', .01); B(x - .08, y + f * .15 - .004, z + .23, x + .08, y + f * .15 + .004, z + .29, 'screen', .003); };
    const cooker = (x, y, z, f) => { C(x, y, z, z + .2, .15, 'steel'); C(x, y, z + .2, z + .225, .158, 'black'); C(x, y, z + .225, z + .27, .15, 'graph', .1); B(x - .05, y - .015, z + .27, x + .05, y + .015, z + .3, 'black', .01); C(x + .06, y, z + .26, z + .3, .012, 'steel'); B(x - .06, y + f * .148 - .006, z + .04, x + .06, y + f * .148 + .012, z + .15, 'black', .006); };
    const rice = (x, y, z) => { C(x, y, z, z + .2, .12, 'white'); C(x, y, z + .2, z + .235, .12, 'white', .09); };
    // Sofa phủ hết mảng tường (toạ độ thật): y0, y1 hai đầu, s0, s1 hai mép lòng ngồi. Tay phía bếp rộng, mặt gỗ để ly
    const sofaL = (y0, y1, s0, s1, m, a, b) => { const w = (s1 - s0) / 2; B(5.17, y0 + .03, .06, 5.95, y1 - .03, .3, m, .06); B(5.67, y0, .14, 5.98, y1, .78, m, .12); B(5.11, y0, .06, 5.9, s0, .58, m, .035); B(5.11, s1, .06, 5.74, y1, .56, m, .05); B(5.145, s1 + .03, .555, 5.655, y1 - .03, .575, 'ash', .006); C(5.3, (s1 + y1) / 2 + .06, .575, .665, .036, 'white', .03); B(5.42, s1 + .06, .575, 5.6, s1 + .19, .595, 'book2', .002);
      [0, 1].forEach(i => B(5.11, s0 + i * w - .005, .26, 5.75, s0 + (i + 1) * w + .005, .47, m, .08)); B(5.49, s0 + .04, .46, 5.7, s0 + .4, .82, a, .08); B(5.49, s1 - .4, .46, 5.7, s1 - .04, .8, b, .08); };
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
    hi(() => khung('x', .077, 1, 2.9, 3.25, 1.3, 1.8, 'anhGai', 'milk', .018, .022));
    B(.1, 3.482, .05, 2.04, 4.885, .32, 'ash', .008); [.66, 1.35].forEach(x => { if (mo === 2) return keo('y', 3.482, -1, x, x + .68, .36, 'white', ['coralF', 'milkF', 'butterF']); B(x, 3.477, .08, x + .68, 3.49, .3, 'white', .004); B(x + .25, 3.475, .28, x + .43, 3.479, .3, 'coralP'); }); B(.077, 3.477, .05, .1, 4.885, .95, 'coralP', .01); B(.105, 3.482, .32, 2.03, 4.88, .48, 'linen', .045); B(.72, 3.477, .36, 2.035, 4.883, .53, 'phuG', .04); B(2.04, 3.472, .03, 2.068, 4.888, .9, 'ash', .012); B(2.0365, 3.53, .57, 2.041, 4.83, .86, 'coralP', .002); /* tấm chân giường cao 90 cm che phía cửa phòng, dày 2,8 cm, kẹp giữa giường và tủ áo */ [3.53, 4.2].forEach(y => B(.15, y, .47, .56, y + .62, .61, 'white', .06)); B(.52, 3.97, .48, .72, 4.39, .64, 'sageF', .06);
    ward(2.07, 4.36, 3.268, 4.888, 4, -1, 'milk', 2.1); cut && B(2.07, 4.342, 2.1, 3.268, 4.888, 2.104, 'milk');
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
    { const q = [zx, zy]; zone(0, 0); hi(() => khung('x', .181, 1, 5.755, 6.105, 1.25, 1.75, 'anhTrai', 'milk', .018, .022)); zone(q[0], q[1]); }
    B(.2, 5.01, .05, 1.66, 6.955, .32, 'ash', .008); [5.53, 6.24].forEach(y => { if (mo === 2) return keo('x', 1.66, 1, y, y + .7, .42, 'white', ['blueF', 'milkF', 'greige']); B(1.658, y, .08, 1.678, y + .7, .3, 'white', .004); B(1.678, y + .28, .18, 1.69, y + .42, .2, 'skyP'); }); B(.2, 4.983, .05, 1.66, 5.01, .95, 'skyP', .01); B(.21, 5.015, .32, 1.65, 6.945, .48, 'linen', .045); B(.205, 5.63, .36, 1.655, 6.95, .53, 'blueF', .04); [.27, .96].forEach(x => B(x, 5.06, .47, x + .63, 5.45, .61, 'white', .06)); B(.72, 5.41, .48, 1.14, 5.61, .64, 'butterF', .06);
    B(.077, 4.983, 0, .197, 5.6, .6, 'milk'); B(.077, 4.983, .6, .197, 5.6, .62, 'ash'); C(.137, 5.2, .62, .74, .035, 'butterP');
    desk3(2.773, 1, 5.86, 6.965, 0, 'blueF', 'skyP', 'butterP');
    hi(() => { [1.25, 1.58].forEach(z => B(.077, 6.26, z, .25, 6.94, z + .022, 'ash')); books(.09, 6.29, 1.272, 11, true, .14); B(.09, 6.68, 1.272, .24, 6.9, 1.42, 'skyP', .02); plant(.165, 6.42, 1.602, .32); books(.09, 6.6, 1.602, 9, true, .14);
      tag('w', () => { B(.98, 6.84, 2.27, 2.54, 6.972, 2.345, 'white', .004); nep('x', 1.2, 2.34, 6.945, .9, 2.27, 'sheer', .022); nep('x', .99, 1.25, 6.883, .9, 2.27, 'cream', .036); nep('x', 2.28, 2.54, 6.883, .9, 2.27, 'cream', .036); }); });
    // Trần hạ che dầm (dầm ở y 5,92 đến 6,23, đáy ước lượng 2,4 m), đèn hắt ở mép. Nhóm riêng để ẩn khi xem trọn phòng từ trên
    g = 'drop'; hi(() => { B(.076, 5.85, 2.36, 2.774, 6.974, CEIL - .002, 'ceil'); B(.076, 5.79, 2.36, 2.774, 5.85, 2.4, 'ceil'); B(.09, 5.81, 2.4, 2.76, 5.83, 2.41, 'led'); [6.2, 6.68].forEach(y => { C(1.6, y, 2.348, 2.358, .055, 'white'); C(1.6, y, 2.344, 2.349, .04, 'lamp'); }); });
    // Che chỗ hai đoạn tường chồng nhau
    g = 'shell'; B(2.7715, 5.9, 0, 2.776, 6.04, H, 'wall'); B(2.7605, 5.9, 0, 2.7715, 6.04, LEN, 'skirt');
    // Hai cánh cửa đang mở vào trong phòng
    g = 'leaf'; [[2.615, 3.955, 1], [2.115, 5.15, -1]].forEach(q => { B(q[0], q[1], .015, q[0] + .615, q[1] + .036, Math.min(2.05, H), 'milk'); B(q[0] + .035, q[1] - .03, 1, q[0] + .155, q[1] + .066, 1.02, 'black'); });
    // ---- Phòng vợ chồng: lối thay đồ giữa hai dãy tủ, giường quay đầu Tây Bắc, bàn trang điểm trong hốc cửa sổ
    g = 'master';
    g = 'master'; zone(-.13, [[1.5, 1.5], [2.0, 2.175], [2.645, 2.82]]);
    zone(0, 0);
    // Tủ cạnh cửa, hông phía giường có hốc làm tab cho người nằm ngoài
    { const a = 6.1, b = 6.74, c = 6.53, y = .085, e = .642, T = 2.35, w = (b - a) / 2; B(a, y, 0, b, e, .08, 'graph'); B(a, y, .08, c, e, T, 'milk'); B(c, y, .08, b, e, .52, 'milk'); B(c, .52, .52, b, e, .88, 'milk'); B(c, y, .88, b, e, T, 'milk'); B(c, y, .52, b + .004, .52, .538, 'ash', .002);
      [0, 1].forEach(i => { B(a + i * w + .003, e, .085, a + (i + 1) * w - .003, e + .018, T - .003, 'milk', .003); const x = a + w + (i ? .05 : -.05); B(x - .008, e + .018, .95, x + .008, e + .036, 1.35, 'steel'); });
      B(6.6, .2, .538, 6.675, .345, .546, 'screen', .003); B(6.57, .38, .538, 6.71, .48, .56, 'earthF2', .003); }
    // Hốc cạnh đầu giường (toạ độ thật, chỗ tủ cũ): tủ thấp hai ngăn kéo sâu 34, bốn tầng kệ hở sâu 24 nằm lọt giữa tường và lưng tủ áo nên không có cạnh nhô ra
    { const a = .09, b = .972, X1 = 9.515, X0 = 9.175, XS = 9.275; B(X0 + .03, a, 0, X1, b, .06, 'graph'); B(X0, a, .06, X1, b, .48, 'milk'); B(X0 - .004, a, .48, X1, b, .505, 'ash', .004);
      [.068, .274].forEach(z => { B(X0 - .018, a + .004, z, X0, b - .004, z + .202, 'milk', .003); B(X0 - .03, (a + b) / 2 - .12, z + .16, X0 - .018, (a + b) / 2 + .12, z + .172, 'steel', .003); });
      B(X1 - .012, a, .505, X1, b, Math.min(2.34, H), 'earthWall'); [.93, 1.28, 1.63, 1.98].forEach(z => { if (z > H - .03) return; B(XS, a, z, X1 - .012, b, z + .026, 'ash', .004); hi(() => B(X1 - .034, a + .03, z - .008, X1 - .02, b - .03, z, 'led')); });
      hi(() => B(XS, a, 2.314, X1, b, 2.34, 'ash', .004));
      // mặt bàn đầu giường gắn tường và đèn ngủ
      B(8.5, .09, .47, 8.86, .37, .5, 'ash', .012); C(8.68, .22, .5, .61, .032, 'clay', .024); C(8.68, .22, .61, .72, .06, 'lamp', .044); B(8.755, .17, .5, 8.84, .29, .518, 'earthF2', .003); }
    hi(() => khung('y', 2.824, -1, 7.12, 8.12, 1.25, 1.95, 'anhCuoi', 'brassK', .05, .035));
    zone(-1.13, 0); B(7.91, .08, .1, 9.585, .2, 1.12, 'earthF', .045); B(7.95, .2, .05, 9.55, 2.2, .3, 'ash', .012); { const q = zx; zone(0, 0); [[.68, 1.42], [1.43, 2.17]].forEach(([a, b], i) => [[6.82, -1, .42], [8.42, 1, .36]].forEach(([f, d, L]) => { if (mo === 2) return keo('x', f, d, a, b, L, 'ash', i ? ['milkF', 'earthF2', 'sage'] : ['earthF2', 'milkF', 'butterF']); B(Math.min(f, f + d * .014), a, .07, Math.max(f, f + d * .014), b, .285, 'ash', .003); B(Math.min(f + d * .013, f + d * .02), (a + b) / 2 - .09, .255, Math.max(f + d * .013, f + d * .02), (a + b) / 2 + .09, .267, 'steel'); })); zone(q, 0); } B(7.98, .2, .3, 9.52, 2.19, .5, 'linen', .05); B(7.93, .8, .33, 9.57, 2.22, .56, 'white', .05); B(7.91, 1.42, .4, 9.59, 1.95, .58, 'earthF2', .04);
    [[8.02, 8.7], [8.8, 9.48]].forEach(q => { B(q[0], .22, .5, q[1], .6, .72, 'white', .07); B(q[0] + .04, .42, .52, q[1] - .04, .76, .7, 'cream', .07); }); B(8.5, .64, .54, 9.0, .82, .75, 'butterF', .07);
    hi(() => { B(7.875, .076, .08, 9.585, .083, 1.35, 'earthWall'); B(7.875, .076, 1.35, 9.585, .1, 1.375, 'ash'); tag('p', () => { C(8.6, 1.5, 2.35, CEIL, .004, 'ash'); C(8.6, 1.5, 2.2, 2.35, .25, 'cream', .2); C(8.6, 1.5, 2.195, 2.2, .22, 'lamp'); }); B(9.3, 2.6, 2.3, 10.2, 2.82, 2.58, 'white', .04); });
    B(7.75, 1.0, .013, 9.98, 2.5, .026, 'cream');
    zone([[9.6, 9.75], [9.9, 10.1], [10.62, 10.82]], [[1.2, 1.84], [2.61, 3.4]]);
    B(10.16, 1.2, .72, 10.62, 2.61, .755, 'ash', .006); [1.21, 2.13].forEach(y => { B(10.18, y, .06, 10.61, y + .47, .72, 'milk'); [.07, .29, .51].forEach(z => B(10.162, y + .003, z, 10.18, y + .467, z + .205, 'white', .003)); }); B(10.18, 1.68, .6, 10.61, 2.13, .72, 'milk');
    B(10.575, 1.5, .755, 10.6, 2.3, 1.25, 'ash', .004); B(10.569, 1.525, .785, 10.576, 2.275, 1.225, 'mirror'); [[1.525, 1.54], [2.26, 2.275]].forEach(q => B(10.564, q[0], .785, 10.57, q[1], 1.225, 'led')); B(10.25, 2.35, .755, 10.45, 2.55, .765, 'white', .004); C(9.93, 1.9, 0, .42, .19, 'ochreF'); C(9.93, 1.9, .42, .46, .195, 'ochreF', .18);
    zone([[9.86, 9.76], [9.98, 9.88], [10.52, 10.7], [10.61, 10.79]], .8); { const q = [zx, zy]; zone(0, 0); hi(() => { B(9.73, 3.285, CEIL - .1, 10.82, 3.418, CEIL - .001, 'white', .004); nep('x', 9.9, 10.68, 3.396, .8, CEIL - .1, 'sheer', .02); nep('x', 9.735, 9.96, 3.331, .8, CEIL - .1, 'cream', .036); nep('x', 10.6, 10.815, 3.331, .8, CEIL - .1, 'cream', .036); }); zone(q[0], q[1]); }

    // Tủ áo một dãy x 8.97-10.815 (toạ độ thật), sáu cánh, đầu phía giường bo tròn hai góc bán kính 6 cm; rồi kệ trên bàn trang điểm y 1.84-3.28
    { zone(0, 0); const b = 1.84, U = 10.53, E = 10.81, T = 2.7, hz = [1.13, 1.48, 1.83], z4 = 2.18, m = 2.56, e = 3.28, K0 = 8.97, r = .06, K1 = K0 + r, W0 = .975, W1 = 1.5, ks = [.505, .956, 1.306, 1.656, 2.006];
      ward(K1, W0, 10.815, W1, 6, 1, 'milk', T); B(K0, W0 + r, .003, K1, W1 - r, Math.min(T, H), 'milk'); [W0 + r, W1 - r].forEach(y => C(K0 + r, y, .002, Math.min(T, H) - .001, r - .0004, 'milk'));
      hi(() => { B(K1, W0, T, 10.815, W1, CEIL, 'milk'); B(K0, W0 + r, T, K1, W1 - r, CEIL, 'milk'); [W0 + r, W1 - r].forEach(y => C(K0 + r, y, T - .001, CEIL - .001, r - .0004, 'milk')); });
      // tường bàn: khung đứng, hai tầng hở và hàng tủ kín sát trần
      B(U, b, .755, E, b + .022, Math.min(T, H), 'ash', .002);
      hi(() => { [m - .011, e - .022].forEach(y => B(U, y, hz[1], E, y + .022, T, 'ash', .002)); B(E - .012, b + .022, hz[1], E, e, z4, 'milk');
        [hz[1], hz[2]].forEach(z => B(U, b + .022, z, E - .012, e - .022, z + .022, 'ash'));
        [hz[1], hz[2], z4].forEach(z => [[b + .03, m - .03], [m + .03, e - .04]].forEach(q => B(U + .02, q[0], z - .008, U + .035, q[1], z, 'led')));
        B(U + .02, b, z4, E, e, T, 'milk'); [[b + .022, (b + m) / 2], [(b + m) / 2, m - .011], [m + .011, (m + e) / 2], [(m + e) / 2, e - .022]].forEach(q => B(U, q[0] + .003, z4 + .003, U + .02, q[1] - .003, T - .003, 'white', .003));
        B(U, b, T, E, e, CEIL, 'milk');
      });
        // Đồ bày: t = 0 là kệ tường bàn, t = 1 là kệ hốc cạnh giường (u theo y); v tính từ mép trước kệ vào trong
        const pt = (t, u, v, z) => [(t ? 9.275 : U) + v, u, z], bx = (t, u0, v0, z0, u1, v1, z1, m, r) => { const a = pt(t, u0, v0), b = pt(t, u1, v1); B(a[0], a[1], z0, b[0], b[1], z1, m, r); }, cy = (t, u, v, z0, z1, r, m, r2) => { const a = pt(t, u, v); C(a[0], a[1], z0, z1, r, m, r2); };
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
        const z0 = .755, z2 = hz[1] + .022, z3 = hz[2] + .022;
        // mặt bàn: hộp trang sức, cọ, son ở đầu trái; chừa trống phần gương gập xuống (y 2.17-3.05)
        bx(0, 1.875, .05, z0, 2.075, .22, z0 + .15, 'ash', .006); [0, 1, 2].forEach(i => { bx(0, 1.883, .044, z0 + .01 + i * .046, 2.067, .052, z0 + .052 + i * .046, 'leaC', .003); cy(0, 1.975, .04, z0 + .026 + i * .046, z0 + .036 + i * .046, .005, 'brass'); }); shades(0, 1.975, .08, z0 + .15);
        brush(0, 2.118, .12, z0); cy(0, 1.91, -.07, z0, z0 + .018, .034, 'leaC'); cy(0, 1.91, -.07, z0 + .018, z0 + .02, .026, 'brass'); [1.98, 2.01, 2.04].forEach((u, i) => lip(0, u, -.05, z0, ['lip1', 'nude', 'lip2'][i], 'graph')); cream(0, 2.1, -.03, z0, .11, 'perfB');
        pump(0, 3.14, .06, .765, .13, 'coralP'); jar(0, 3.2, .05, .765, .028, 'leaC', 'brass'); scent(0, 3.15, -.03, .765, .05, .07, 'perfA', 'graph'); cy(0, 3.22, -.03, .765, .825, .03, 'ceramic');
        // kệ hốc cạnh giường: bình hoa khô, sách, khung ảnh ở dưới; túi, nước hoa, hộp mũ ở trên
        { const z = ks[0]; C(9.36, .25, z, z + .2, .055, 'clay', .036); [[-.02, -.03, .34], [.02, .02, .4], [0, .05, .3], [-.03, .03, .37]].forEach(([d, e, h]) => { add({ k: 't', p: [9.36, .25, z + .17, 9.36 + d * 1.4, .25 + e * 1.4, z + h, .0025], m: 'leaT' }); S(9.36 + d * 1.6, .25 + e * 1.6, z + h + .03, .012, .012, .045, 'butterP'); });
          [['book4', .034], ['butterP', .028], ['book3', .024]].reduce((h, [m, d], i) => { B(9.27 + i * .008, .47 + i * .012, h, 9.44, .69 - i * .01, h + d - .002, m, .003); return h + d; }, z); C(9.35, .58, z + .086, z + .15, .034, 'ceramic', .028); B(9.44, .76, z, 9.455, .92, z + .21, 'ash', .003); B(9.437, .775, z + .015, 9.44, .905, z + .195, 'cream'); }
        hi(() => {
        tote(1, .3, ks[1], .26, .19, 'cognacP', 'leaB'); pouch(1, .55, ks[1], .06, .15, 'leaT', 'leaB'); flap(1, .79, ks[1], .24, .16, 'leaC', 'leaT');
        tray(1, .2, .5, .03, .17, ks[2], 'leaC'); [[.245, .08, .046, .075, 'perfA', 'graph'], [.315, .12, .036, .1, 'perfB', 'brass'], [.385, .08, .05, .055, 'coralP', 'white'], [.455, .12, .04, .09, 'perfA', 'white']].forEach(q => scent(1, q[0], q[1], ks[2] + .008, q[2], q[3], q[4], q[5])); cy(1, .64, .12, ks[2], ks[2] + .16, .045, 'ceramic', .03); cy(1, .75, .12, ks[2], ks[2] + .09, .04, 'clay', .034);
        hat(1, .28, ks[3], .1, .15, 'cream', 'leaT'); B(9.29, .48, ks[3], 9.495, .9, ks[3] + .19, 'milkF', .012); B(9.287, .655, ks[3] + .12, 9.291, .725, ks[3] + .145, 'ash');
        [[.14, .46], [.55, .9]].forEach(([p, q]) => { B(9.29, p, ks[4], 9.495, q, ks[4] + .2, 'coralF', .012); B(9.287, (p + q) / 2 - .035, ks[4] + .13, 9.291, (p + q) / 2 + .035, ks[4] + .155, 'ash'); });
        // trên bàn, tầng dưới: dưỡng da bên trái; son, sơn móng, phấn, cọ bên phải
        tray(0, 1.89, 2.31, .025, .2, z2, 'milk'); pump(0, 1.925, .13, z2 + .008, .13, 'leaC'); pump(0, 1.98, .145, z2 + .008, .11, 'coralP'); pump(0, 2.035, .135, z2 + .008, .14, 'white'); [[2.09, 'cognacP'], [2.135, 'perfA'], [2.18, 'cognacP']].forEach(q => drop(0, q[0], .13, z2 + .008, q[1])); cream(0, 2.23, .14, z2 + .008, .12, 'nude'); cream(0, 2.275, .135, z2 + .008, .105, 'coralP'); [[1.94, .028, 'leaC', 'brass'], [2.01, .024, 'perfB', 'white'], [2.075, .027, 'white', 'brass'], [2.145, .023, 'nude', 'leaB'], [2.21, .027, 'coralP', 'white']].forEach(q => jar(0, q[0], .065, z2 + .008, q[1], q[2], q[3])); plant(U + .14, 2.43, z2, .3);
        [0, 1, 2].forEach(k => { bx(0, 2.6, .04 + k * .035, z2, 2.8, .075 + k * .035, z2 + .012 + k * .022, 'leaC', .002); for (let i = 0; i < 7; i++) lip(0, 2.616 + i * .028, .057 + k * .035, z2 + .012 + k * .022, ['lip1', 'nude', 'lip2', 'perfB', 'lip1', 'lip2', 'nude'][(i + k * 2) % 7], k === 1 ? 'leaB' : 'graph'); });
        [0, 1].forEach(k => { bx(0, 2.83, .05 + k * .04, z2, 2.985, .09 + k * .04, z2 + .01 + k * .03, 'ash', .002); for (let i = 0; i < 5; i++) { const u = 2.846 + i * .031, z = z2 + .01 + k * .03; cy(0, u, .07 + k * .04, z, z + .032, .0115, ['nude', 'perfB', 'lip2', 'coralP', 'butterP'][(i + k * 2) % 5]); cy(0, u, .07 + k * .04, z + .032, z + .064, .0065, 'white', .0055); } }); pal(0, 3.075, .07, z2); brush(0, 3.2, .11, z2);
        // trên bàn, tầng trên: túi dùng thưa và hộp mũ
        tote(0, 2.0, z3, .26, .175, 'leaC', 'leaB'); flap(0, 2.27, z3, .22, .15, 'coralP', 'sage'); wallet(0, 2.465, z3, .13, .1, 'leaB'); hat(0, 2.685, z3, .1, .15, 'leaT', 'leaC'); tote(0, 2.905, z3, .22, .16, 'cognacP', 'leaB'); flap(0, 3.14, z3, .2, .14, 'butterP', 'ochreP');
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
    zone(0, 0); tvwall(1.14, 2, 3.18, 3.18, { n: 4, nl: 2, m: 'milk', d: 'milk', t: 'ash', back: 'milk', bx: 'skyP', w: 1.11, h: .64, sl: [0, 2, 3, 0, 5, 4, 0, 1], st: [0, 1], pan: (x, s, e, z0, z1) => B(x, s, z0, x + .012, e, z1, 'blueWall') });
    zone([[3.15, 2.875], [3.9, 3.625], [4.86, 4.735], [5.75, 5.625]], [[0, 0], [.5, .5], [.93, 1.13], [5.15, 5.35], [5.19, 5.46], [5.7, 5.97]]); { const q = [zx, zy]; zone(0, 0); sofaL(1.845, 3.585, 1.925, 3.245, 'sofaB', 'butterF', 'blueF'); { const x0 = 3.66, x1 = 5.26, y0 = 1.435, y1 = 3.735; B(x0, y0, .001, x1, y1, .011, 'thamV', .004); add({ k: 'g', p: [x0 + .004, y0 + .004, .0118, x1 - .004, y0 + .004, .0118, x1 - .004, y1 - .004, .0118, x0 + .004, y1 - .004, .0118], f: [0, 2, 1, 0, 3, 2], uv: [0, 0, 1, 0, 1, 1, 0, 1], m: 'tham' }); } zone(q[0], q[1]); }
    // Một bàn sofa mặt vân đá, thân nan gỗ bo tròn, tâm trùng tâm tivi và sofa
    { const q = [zx, zy]; zone(0, 0); const x = 4.41, y = 2.585, R = .35, V = [x, y, .382], uv = [.5, .5], F = [], n = 64;
      C(x, y, .0125, .035, .262, 'graph'); C(x, y, .035, .335, .25, 'ocCho'); for (let i = 0; i < 46; i++) { const t = i / 46 * 2 * Math.PI; C(x + Math.cos(t) * .256, y + Math.sin(t) * .256, .036, .334, .0165, 'ocCho'); }
      C(x, y, .334, .346, .285, 'brassT'); C(x, y, .346, .381, R, 'daBe', .012); for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, c = Math.cos(t), e = Math.sin(t); V.push(x + c * (R - .012), y + e * (R - .012), .382); uv.push(.5 + c * .36, .5 + e * .36); F.push(0, (i + 1) % n + 1, i + 1); } add({ k: 'g', p: V, f: F, uv, m: 'daBan' });
      // chậu cây nhỏ, sách
      plant(x + .09, y - .09, .382, .3); B(x - .2, y + .03, .382, x - .04, y + .25, .4, 'book3', .002); B(x - .19, y + .045, .4, x - .06, y + .235, .414, 'book2', .002);
      hi(() => tag('p', () => { C(x, y, 2.4, CEIL, .004, 'ash'); C(x, y, 2.24, 2.4, .3, 'cream', .22); C(x, y, 2.235, 2.24, .27, 'lamp'); })); zone(q[0], q[1]); }
    // Một ray dài từ cửa ban công qua cửa sổ tới cột: voan phía kính, vải cản sáng phía trong, dồn về mảng tường trống sau bàn ăn
    zone(0, 0); hi(() => tag('w', () => { B(2.92, 5.75, CEIL - .1, 5.455, 5.915, CEIL - .001, 'white', .004); nep('x', 3.78, 4.86, 5.875, .025, CEIL - .1, 'sheer', .024); nep('x', 4.86, 5.44, 5.8, .02, CEIL - .1, 'cream', .042); })); zone([[3.15, 2.875], [3.9, 3.625], [4.86, 4.735], [5.75, 5.625]], [[0, 0], [.5, .5], [.93, 1.13], [5.15, 5.35], [5.19, 5.46], [5.7, 5.97]]);
    // Góc làm việc mở ở khoang cửa sổ bếp (toạ độ thật): không vách. Phân khu bằng thảm và hai chậu cây. Ba tranh động lực treo thẳng lên tường sơn; cột nhô hơn tường 1,7 cm ở y = 6,23 nên không bức nào vắt qua chỗ đó. Bàn 1m6 dọc tường, ngồi nhìn Tây Nam
    { const q = [zx, zy]; zone(0, 0); g = 'kitchen'; B(6.05, 5.42, .001, 7.0, 6.9, .012, 'cream'); hanhphuc(6.02, 5.1, 0, 1.5, .25, 'pot'); luoiho(6.28, 5.16, 0, .5, .09, 9, 'butterP');
      // Bàn 1m6 có sẵn của gia đình: mặt gỗ nâu xám, chân sắt đen bên trái, tủ đen bốn ngăn kéo và kệ nhỏ bên phải người ngồi
      const a = 5.765, b = 6.365, y0 = 5.35, y1 = 6.95, c = 6.3; B(a, y0, .722, b, y1, .75, 'deskT', .003); [a + .04, b - .09].forEach(x => B(x, y1 - .1, .05, x + .05, y1 - .05, .722, 'deskB')); [0, .672].forEach(z => B(a + .04, y1 - .1, z, b - .04, y1 - .05, z + .05, 'deskB')); [a + .04, b - .09].forEach(x => B(x, 5.84, .68, x + .05, y1 - .1, .722, 'deskB'));
      B(a + .02, 5.38, .02, b - .035, 5.84, .722, 'deskB'); [.025, .2, .375, .55].forEach(z => { B(b - .035, 5.383, z, b - .019, 5.837, z + .17, 'deskB', .002); B(b - .0195, 5.54, z + .142, b - .018, 5.68, z + .17, 'graph'); });
      B(a + .01, 5.362, .75, 6.16, 5.376, 1.07, 'deskT'); B(a + .01, 5.376, .75, a + .024, 5.61, 1.07, 'deskT'); B(6.12, 5.376, .75, 6.134, 5.61, .905, 'deskT'); B(a + .01, 5.362, .905, 6.2, 5.61, .92, 'deskT'); B(5.97, 5.376, .92, 5.984, 5.61, 1.07, 'deskT'); B(a + .01, 5.362, 1.07, 6.22, 5.61, 1.085, 'deskT');
      [['book1', .03], ['butterP', .026], ['white', .022], ['book3', .028]].reduce((z, k, n) => { B(5.8, 5.4 + n * .006, z, 5.95, 5.595, z + k[1] - .001, k[0], .002); return z + k[1]; }, .92);
      // Quả cầu xanh để trong kệ cho khuất nắng
      B(6.055, 5.465, .92, 6.115, 5.525, .945, 'glass', .003); S(6.085, 5.495, .985, .042, .042, .042, 'cauX');
      // Bình đỏ cắm lúa mì, mô hình phi hành gia
      S(5.88, 5.49, 1.155, .066, .066, .07, 'red'); C(5.88, 5.49, 1.2, 1.25, .034, 'red', .05); C(5.88, 5.49, 1.205, 1.213, .041, 'brass'); for (let i = 0; i < 16; i++) { const t = i * 2.4, r = .03 + i % 4 * .02, h = 1.43 + i % 5 * .025, x = 5.88 + Math.cos(t) * r, y = 5.49 + Math.sin(t) * r; add({ k: 't', p: [5.88 + Math.cos(t) * .015, 5.49 + Math.sin(t) * .015, 1.23, x, y, h, .002], m: 'ochreP' }); S(x, y, h + .025, .008, .008, .036, 'ochreP'); }
      S(6.09, 5.49, 1.12, .03, .028, .036, 'graph'); S(6.09, 5.49, 1.185, .042, .04, .038, 'graph'); S(6.118, 5.5, 1.187, .022, .03, .026, 'black');
      // Đèn tay gập đen
      { const L = [[5.86, 5.72, .77], [5.83, 5.7, 1.06], [5.96, 5.84, 1.26], [6.03, 5.9, 1.19]]; C(5.86, 5.72, .75, .775, .05, 'black'); [0, 1, 2].forEach(k => add({ k: 't', p: [...L[k], ...L[k + 1], .008], m: 'black' })); L.slice(1, 3).forEach(p => S(...p, .015, .015, .015, 'black')); C(6.04, 5.91, 1.09, 1.19, .07, 'black', .035); S(6.04, 5.91, 1.1, .03, .03, .025, 'lamp'); }
      // Tượng rồng đỏ vàng bên tay trái người ngồi, đầu quay ra cửa sổ
      { const X = 5.85, Y = 6.74, Z = .79, R = rong(), p = []; for (let k = 0; k < R.v.length; k += 3) p.push(X + R.v[k], Y + R.v[k + 1], Z + R.v[k + 2]); add({ k: 'g', p, f: R.f, uv: R.uv, m: 'rong' });
        B(X - .053, Y - .165, .75, X + .053, Y + .165, Z, 'black', .003); B(X + .0531, Y - .163, .7515, X + .0535, Y + .163, .7885, 'deRong'); }
      { const x = 6.58, m = 'blueF'; C(x, c, .05, .42, .025, 'graph'); C(x, c, .02, .06, .2, 'graph'); B(x - .22, c - .22, .42, x + .22, c + .22, .5, m, .03); B(x + .195, c - .2, .55, x + .245, c + .2, 1.2, m, .025); B(x + .2, c - .025, .4, x + .24, c + .025, .6, 'graph'); }
      // MacBook Pro 16 inch (35,6 x 24,8 cm) nghiêng trên đế nhôm gập, sổ
      { const M = mac(), p = []; for (let k = 0; k < M.v.length; k += 3) p.push(6.2 + M.v[k], c + M.v[k + 1], .786 + M.v[k + 2]); add({ k: 'g', p, f: M.f, uv: M.uv, m: 'mac' });
        [-.11, .11].forEach(d => [[6.215, d, .775, 5.955, d, .854, .006], [6.212, d, .775, 6.216, d, .8, .005], [6.19, d, .782, 6.19, d, .754, .005], [5.97, d, .849, 5.99, d, .754, .005], [6.17, d, .788, 6.0, -d, .84, .004], [6.14, d, .756, 5.95, d, .756, .005]].forEach(q => add({ k: 't', p: [q[0], c + q[1], q[2], q[3], c + q[4], q[5], q[6]], m: 'steel' }))); }
      B(6.0, 5.86, .75, 6.19, 6.02, .76, 'book4'); S(6.24, 6.06, .765, .03, .019, .016, 'black');
      hi(() => { [[6.61, 1.2, 'tranh1', 5.7255], [6.24, 1.3, 'tranh2', 5.7255], [5.87, 1.4, 'tranh3', 5.7425]].forEach(t => { const x = t[3]; B(x, t[0], t[1], x + .0235, t[0] + .3, t[1] + .4, 'milk', .002); B(x + .0238, t[0] + .001, t[1] + .001, x + .025, t[0] + .299, t[1] + .399, t[2]); });
        g = 'drop'; C(6.6, 6.15, CEIL - .05, CEIL - .004, .17, 'white'); C(6.6, 6.15, CEIL - .056, CEIL - .05, .15, 'lamp'); g = 'kitchen';
        tag('w', () => { B(5.755, 6.885, 2.27, 7.42, 6.972, 2.345, 'white', .004); nep('x', 7.06, 7.41, 6.931, .93, 2.27, 'cream', .034); B(9.48, 3.57, 2.4, 9.572, 4.43, 2.47, 'white', .004); nep('y', 3.58, 3.9, 9.525, .05, 2.4, 'cream', .034); }); });
      g = 'living'; zone(q[0], q[1]); }
    // Bộ bàn tròn 1m và 4 ghế lưng tròn (toạ độ thật). Ghế đẩy sát bàn, lưng nhô ra khỏi mép bàn 18 cm, cả bốn ghế kéo ra ngồi được
    { const q = [zx, zy]; zone(0, 0); const X = 5, Y = 4.8, R = .5, rad = d => d * Math.PI / 180;
      // Xoay chiều từng tam giác để mặt ngoài hướng theo n (trình xem đổi trục nên chiều ngược lại)
      const tri = (V, F, i, j, k, n) => { const a = V[i], u = V[j].map((v, t) => v - a[t]), w = V[k].map((v, t) => v - a[t]); (u[1] * w[2] - u[2] * w[1]) * n[0] + (u[2] * w[0] - u[0] * w[2]) * n[1] + (u[0] * w[1] - u[1] * w[0]) * n[2] > 0 ? F.push(i, k, j) : F.push(i, j, k); };
      const mesh = (V, F, m, uv) => add({ k: 'g', p: V.flat(), f: F, uv: uv || V.flatMap(() => [0, 0]), m });
      { const V = [[X, Y, .765]], uv = [.5, .5], F = [], n = 72; for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, c = Math.cos(t), e = Math.sin(t); V.push([X + c * (R - .012), Y + e * (R - .012), .765]); uv.push(.5 + c * .48, .5 + e * .48); } for (let i = 0; i < n; i++) tri(V, F, 0, i + 1, (i + 1) % n + 1, [0, 0, 1]); C(X, Y, .735, .763, R, 'ocCho'); mesh(V, F, 'daBan', uv); }
      C(X, Y, .67, .735, .42, 'ocCho'); [0, 90, 180, 270].forEach(d => { const c = Math.cos(rad(d)), e = Math.sin(rad(d)); let a = [.4, .7]; [[.445, .56], [.435, .36], [.42, .16], [.435, 0]].forEach(b => { add({ k: 't', p: [X + c * a[0], Y + e * a[0], a[1], X + c * b[0], Y + e * b[0], b[1], .03], m: 'ocCho' }); if (b[1]) S(X + c * b[0], Y + e * b[0], b[1], .03, .03, .03, 'ocCho'); a = b; }); });
      C(X, Y, .765, .8, .11, 'white', .14); [[-.04, -.03], [.05, .02], [-.01, .07]].forEach(k => S(X + k[0], Y + k[1], .83, .04, .04, .04, 'butterP')); [48, 132, 228, 312].forEach(d => C(X + Math.cos(rad(d)) * .34, Y + Math.sin(rad(d)) * .34, .765, .777, .105, 'white'));
      [48, 132, 228, 312].forEach(d => { const c = Math.cos(rad(d)), e = Math.sin(rad(d)), r = R + .18 - .25, P = (u, v, z) => [X + c * (r + u) - e * v, Y + e * (r + u) + c * v, z];
        // Lưng ghế bầu dục, khoét vòm ở dưới: hai nửa trái phải, mặt trước, mặt sau và viền
        const lung = (f0, f1, zs, W, N, m) => { const V = [], F = [], K = 6, L = zs.length, w = K + 1; [-1, 1].forEach(sd => [f0, f1].forEach(f => zs.forEach(z => { const a = N(z), b = Math.max(W(z), a); for (let k = 0; k <= K; k++) { const v = sd * (a + (b - a) * k / K); V.push(P(f(z) - .6 * v * v, v, z)); } })));
          for (let b = 0; b < 2; b++) { const o = b * 2 * L * w, g2 = L * w; for (let i = 0; i < L - 1; i++) { for (let h = 0; h < 2; h++) for (let k = 0; k < K; k++) { const a = o + h * g2 + i * w + k, n = h ? [c, e, 0] : [-c, -e, 0]; tri(V, F, a, a + 1, a + w + 1, n); tri(V, F, a, a + w + 1, a + w, n); }
            (N(zs[i]) > 0 ? [0, K] : [K]).forEach(k => { const a = o + i * w + k, q4 = [a, a + w, a + w + g2, a + g2].map(t => V.push(V[t]) - 1), O = P(.21, 0, k ? .69 : .44), n = V[a].map((v, t) => (v - O[t]) * (k ? 1 : -1)); tri(V, F, q4[0], q4[1], q4[2], n); tri(V, F, q4[0], q4[2], q4[3], n); }); } } mesh(V, F, m); };
        const zs = (a, b) => [...Array(23)].map((_, i) => (a + b) / 2 - (b - a) / 2 * Math.cos(i / 22 * Math.PI)), W = k => z => { const y = Math.min(1, Math.abs(z - .69) / (.24 - k)); return (.235 - k) * Math.pow(1 - Math.pow(y, 2.5), .4); }, N = k => z => z < .6 + k ? (.1 + k) * Math.sqrt(Math.max(0, 1 - Math.pow((z - .44) / (.16 + k), 2))) : 0, f = d2 => z => .2 + (z - .45) * .12 + d2;
        lung(f(0), f(.024), zs(.452, .93), W(0), N(0), 'ocCho'); lung(f(-.022), f(.002), zs(.475, .908), W(.022), N(.014), 'daBe');
        const mam = (z0, z1, k, m) => { const V = [], F = [], n = 36, o = n + 1, h = x => Math.sign(x) * Math.pow(Math.abs(x), .55); [z0, z1].forEach(z => { V.push(P(0, 0, z)); for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; V.push(P(h(Math.cos(a)) * (.23 - k), h(Math.sin(a)) * (.225 - k), z)); } }); for (let i = 0; i < n; i++) { const a = i + 1, b = (i + 1) % n + 1; const side = [a, b, o + b, o + a].map(t => V.push(V[t]) - 1), O = V[0], n3 = [V[a][0] - O[0], V[a][1] - O[1], 0]; tri(V, F, 0, b, a, [0, 0, -1]); tri(V, F, o, o + a, o + b, [0, 0, 1]); tri(V, F, side[0], side[1], side[2], n3); tri(V, F, side[0], side[2], side[3], n3); } mesh(V, F, m); };
        mam(.395, .425, 0, 'ocCho'); mam(.425, .47, .008, 'daBe'); [[-.19, -.19, -.2, -.2], [-.19, .19, -.2, .2], [.19, -.18, .25, -.2], [.19, .18, .25, .2]].forEach(l => add({ k: 't', p: [...P(l[0], l[1], .4), ...P(l[2], l[3], 0), .017], m: 'ocCho' })); });
      hi(() => tag('p', () => { C(X, Y, 1.6, 1.78, .2, 'milkF', .1); C(X, Y, 1.596, 1.602, .17, 'lamp'); C(X, Y, 1.78, CEIL, .003, 'graph'); })); zone(q[0], q[1]); }
    { const q = [zx, zy]; zone(0, 0); altar(1.05, 0.48, 'ashwood', [3.39, 4.48, 1]); zone(q[0], q[1]); }
    // Lối vào
    // Tủ trong khoảng dư sau cột (toạ độ thật): lưng áp tường cửa chính, mặt quay ra ban công. d = sâu từ mặt tủ, v = ngang từ cột
    zone(0, 0);
    { const K = .53, W1 = .24, v0 = .018, v1 = W1 - .018, T = 2.35, m = 'milk', px = v => 5.747 + v, py = d => .61 - d;
      const Q = (d0, a, z0, d1, b, z1, m, r) => B(px(a), py(d0), z0, px(b), py(d1), z1, m, r), QC = (d, v, ...k) => C(px(v), py(d), ...k);
      [[0, v0], [v1, W1]].forEach(q => Q(0, q[0], 0, K, q[1], T, m)); Q(K - .01, v0, 0, K, v1, T, m); Q(0, v0, T - .018, K, v1, T, m); Q(0, v0, 0, K - .01, v1, .03, 'ash');
      [.222, 1.242, 1.482].forEach(z => Q(0, v0, z, K - .01, v1, z + .018, 'ash')); [1, 2, 3, 4, 5].forEach(k => Q(.014, v0 + .004, .24 + k * .167, K - .01, v1 - .004, .258 + k * .167, 'ash')); [1.782, 2.072].forEach(z => Q(.02, v0, z, K - .01, v1, z + .018, 'ash'));
      // mỗi tầng: một đôi người lớn phía trước, một đôi nhỏ phía sau, kệ kiểu khay kéo
      const shoe = (d, v, w, L, z, c, lo) => [0, w + .006].forEach(e => { Q(d, v + e, z, d + L, v + e + w, z + .018, c, .006); Q(d + (lo ? L * .05 : L * .42), v + e + .002, z + .018, d + (lo ? L * .5 : L), v + e + w - .002, z + (lo ? .045 : .095), c, .014); if (!lo) Q(d + .005, v + e + .004, z + .018, d + L * .5, v + e + w - .004, z + .055, c, .014); });
      const row = (z, c, lo) => { shoe(.03, v0 + .019, .08, .27, z, c[0], lo); shoe(.31, v0 + .037, .062, .195, z, c[1], lo); };
      row(.03, ['blueF', 'sage'], 1); [['graph', 'butterP'], ['cognacP', 'white'], ['white', 'skyP'], ['book1', 'sage'], ['graph', 'coralP'], ['cognacP', 'blueP2']].forEach((c, k) => row(.258 + k * .167, c));
      QC(.13, W1 / 2, 1.26, 1.295, .055, 'butterP', .07); Q(.24, v0 + .03, 1.26, .42, v1 - .03, 1.285, 'cognacP', .004); hi(() => Q(.03, v0 + .02, 1.474, .05, v1 - .02, 1.482, 'led'));
      [0, 1, 2].forEach(i => QC(.1 + i * .14, W1 / 2, 1.5, 1.74, .045, ['skyP', 'white', 'butterP'][i])); Q(.05, v0 + .015, 1.8, K - .06, v1 - .015, 2.02, 'milkF', .01); Q(.05, v0 + .015, 2.09, K - .06, v1 - .015, 2.28, 'ochreF', .01);
      [[.242, 1.24], [1.502, T]].forEach(([z0, z1]) => mo ? Q(-.236, v1, z0, 0, W1, z1, m, .003) : (Q(-.018, .002, z0, 0, W1 - .002, z1, m, .003), Q(-.022, .014, z0 < 1 ? 1.0 : 1.53, -.017, .026, (z0 < 1 ? 1.0 : 1.53) + .18, 'ash')));
      hi(() => Q(.02, -.002, T, .41, W1, 2.43, m)); }
    // Đồng hồ treo tường Ø25 ở mặt cột quay vào phòng khách, ngoài trục cửa chính
    hi(() => { zone(0, 0); const x = 5.605, z = 1.92, y = 5.6175, T = (a, r0, r1, w, m, d) => add({ k: 't', p: [x + Math.sin(a) * r0, d, z + Math.cos(a) * r0, x + Math.sin(a) * r1, d, z + Math.cos(a) * r1, w], m }); add({ k: 'c', ax: 'y', p: [x, y - .014, z, .028, .125, .125], m: 'ash' }); add({ k: 'c', ax: 'y', p: [x, y - .0285, z, .003, .112, .112], m: 'white' });
      for (let i = 0; i < 12; i++) T(i * Math.PI / 6, i % 3 ? .096 : .086, .104, i % 3 ? .0016 : .0028, 'graph', y - .0305); T(305 * Math.PI / 180, -.012, .056, .0036, 'graph', y - .033); T(60 * Math.PI / 180, -.014, .086, .0026, 'graph', y - .035); add({ k: 'c', ax: 'y', p: [x, y - .036, z, .004, .006, .006], m: 'brass' }); });
    // Cánh mỏng che tủ điện trên tường bên trái cửa chính
    zone([[3.265, 2.96], [3.815, 3.51], [3.93, 3.6], [4.66, 4.46], [4.88, 4.75]], 0);
    {
      // Gương soi cả người 48 x 160 ở góc cạnh cửa WC 2; tủ kịch trần 104 x 30 (toạ độ thật) ba phần: giày ở dưới, hốc hở quanh tủ điện và công tắc để mũ bảo hiểm, quần áo mặc nhà ở trên.
      // Hốc không có lưng và không có vách giữa để tủ điện luôn mở được
      { const q0 = zx; zone(0, 0); const a = 3.46, b = 4.5, y = .36, m = 3.98, w = .018, HD = 1.05, HT = 1.72, top = CEIL - .03, N = [.158, .336, .514, .692, .87], K = [HT + w, 2.07, 2.4], op = mo === 3;
        [[a, a + w], [b - w, b]].forEach(q => B(q[0], .08, 0, q[1], y, top, 'milk')); B(a, .08, top, b, y - .01, CEIL - .002, 'milk');
        [[N[0] - w, HD - w], [HT + w, top]].forEach(z => B(m - w / 2, .085, z[0], m + w / 2, y - .004, z[1], 'milk'));
        B(a + w, .08, HD - w, b - w, y + .018, HD, 'ash', .003); B(a + w, .08, HT, b - w, y + .018, HT + w, 'ash', .003); [[a + w, a + w + .006], [b - w - .006, b - w]].forEach(q => B(q[0], .08, HD, q[1], y, HT, 'ash')); B(a + w, .08, top - w, b - w, y - .002, top, 'milk');
        hi(() => B(a + .04, .3, HT - .008, b - .04, .318, HT, 'led'));
        const khoang = [[a + w, m - w / 2], [m + w / 2, b - w]]; N.concat(K.slice(1)).forEach(z => khoang.forEach(q => B(q[0], .085, z - w, q[1], y - .006, z, 'ash')));
        // Bốn cánh, hai cánh dưới có khe thoáng
        [[.142, HD - .003, HD - .24], [HT + .003, top, HT + .06]].forEach(([z0, z1, zh], i) => [[a, m - .002, 0], [m + .002, b, 1]].forEach(([p, q, r]) => {
          if (op) { const x = r ? b - .018 : a; B(x, y + .002, z0, x + .018, y + .52, z1, 'milk', .003); return; }
          B(p, y + .002, z0, q, y + .02, z1, 'milk', .003); B(r ? p + .014 : q - .026, y + .02, zh, r ? p + .026 : q - .014, y + .034, zh + .18, 'ash', .003);
          if (!i) [0, 1, 2].forEach(k => B((p + q) / 2 - .09, y + .018, .2 + k * .018, (p + q) / 2 + .09, y + .0225, .207 + k * .018, 'graph')); }));
        // Quần áo mặc nhà: mỗi người một giỏ ở tầng thấp nhất, tầng giữa quần áo xếp chồng, tầng trên khăn tắm và đồ ít dùng
        const gap = (c, z, W, h, ms) => ms.forEach((k, i) => B(c - W / 2 + (i % 2) * .004, .1, z + i * h, c + W / 2 - (i % 3) * .004, y - .03, z + (i + 1) * h - .003, k, .011));
        khoang.forEach((q, s) => { const L = q[1] - q[0], c = [q[0] + L * .26, q[0] + L * .74];
          c.forEach((x, i) => { const z = K[0], o = (d, e, g2, h2, z0, z1, k) => B(x + d, e, z0, x + g2, h2, z1, k || 'butterP', .005); o(-.108, .1, .108, y - .016, z, z + .012); o(-.108, .1, -.1, y - .016, z, z + .17); o(.1, .1, .108, y - .016, z, z + .17); o(-.108, .1, .108, .108, z, z + .17); o(-.108, y - .024, .108, y - .016, z, z + .17); B(x - .035, y - .0165, z + .115, x + .035, y - .0145, z + .14, 'ash'); gap(x, z + .07, .185, .034, [['blueF', 'white', 'skyP', 'graph'], ['clay', 'milkF', 'butterP', 'coralP'], ['sageF', 'white', 'coralP', 'sageF'], ['skyP', 'graph', 'white', 'clay']][s * 2 + i]); });
          c.forEach((x, i) => gap(x, K[1], .2, .036, [['white', 'blueF', 'clay', 'skyP', 'white', 'butterP'], ['coralP', 'white', 'ochreF', 'milkF', 'clay'], ['white', 'sageF', 'coralP', 'white', 'skyP'], ['graph', 'skyP', 'white', 'blueF', 'butterP', 'white']][s * 2 + i]));
          if (s) { B(q[0] + .03, .1, K[2], q[1] - .03, y - .02, K[2] + .2, 'milkF', .01); B(q[0] + L / 2 - .05, y - .0205, K[2] + .13, q[0] + L / 2 + .05, y - .0185, K[2] + .16, 'ash'); } else c.forEach(x => [0, 1, 2].forEach(i => add({ k: 'c', ax: 'y', p: [x + (i - 1) * .07 * (i < 2 ? 1 : 0) + (i === 2 ? 0 : i ? .035 : .035), .22, K[2] + (i === 2 ? .165 : .055), .22, .052, .052], m: ['white', 'butterP', 'skyP'][i] }))); });
        // Một đôi giày quay mũi ra ngoài: đế, mũi thấp, gót cao; dép chỉ có đế và quai
        const doi = (c, z, L, m1, dep) => [-.052, .052].forEach(d => { const u = c + d, k = .043, Y = .35 - .006, y0 = Y - L; B(u - k, y0, z, u + k, Y, z + .022, dep ? m1 : 'white', .01); if (dep) { B(u - k, y0 + L * .5, z + .02, u + k, y0 + L * .8, z + .055, m1, .016); return; }
          B(u - k + .003, y0 + .004, z + .02, u + k - .003, Y - .005, z + .066, m1, .022); B(u - k + .004, y0 + .006, z + .05, u + k - .004, y0 + L * .55, z + .108, m1, .02); });
        const X = khoang.flatMap(q => [.27, .73].map(t => q[0] + (q[1] - q[0]) * t));
        [['graph', .25], ['blueF', .24], ['clay', .21], ['sage', .19]].forEach(([c, L], i) => doi(X[i], .002, L, c, 1));
        [[['butterP', .17], ['blueF', .18], ['clay', .17], ['sage', .18]], [['milkF', .2], ['clay', .21], ['graph', .19], ['butterP', .2]], [['clay', .23], ['milkF', .22], ['sage', .23], ['clay', .22]], [['graph', .255], ['clay', .25], ['blueF', .255], ['graph', .25]], [['white', .23], ['graph', .24], ['clay', .25], ['milkF', .24]]].forEach((r, t) => r.forEach(([c, L], i) => doi(X[i], N[t], L, c)));
        [[3.605, 'graph'], [3.85, 'white'], [4.112, 'butterP'], [4.355, 'sage']].forEach(([x, c]) => { const z = HD; S(x, .225, z + .109, .112, .125, .105, c); S(x, .3, z + .119, .085, .062, .045, 'screen'); C(x, .225, z, z + .047, .088, 'graph'); });
        B(2.9, .094, .32, 3.38, .118, 1.92, 'ash', .004); B(2.915, .1175, .335, 3.365, .1195, 1.905, 'mirror');
        // Tủ điện có sẵn, khoảng 33 x 20, nắp trắng
        hi(() => { B(3.905, .076, 1.4, 4.235, .09, 1.6, 'white', .004); B(3.935, .09, 1.435, 4.205, .0925, 1.565, 'offwhite', .002); }); zone(q0, 0); }
      hi(() => { B(4.6, .076, 1.42, 4.67, .088, 1.54, 'white'); const q_ = zx; zone(0, 0); B(2.873, .4, 2.2, 2.879, 1.03, 2.34, 'graph'); [2.235, 2.27, 2.305].forEach(z => B(2.878, .41, z, 2.882, 1.02, z + .012, 'alu')); zone(q_, 0); });
    } hi(() => { B(4.88, .076, 2.22, 5.15, .13, 2.36, 'white'); });

    // ---- Bếp mở và bàn ăn
    g = 'kitchen';
    // Tủ lạnh trong khung có sẵn giữa khối tường và quầy rửa, rộng khoảng 75 cm (đo từ video)
    zone(0, 0); B(6.115, 2.95, .03, 6.815, 3.57, 1.8, 'fridge', .012); B(6.116, 3.566, .698, 6.814, 3.5705, .706, 'black'); B(6.765, 3.57, .8, 6.785, 3.6, 1.5, 'steel'); hi(() => { B(6.093, 2.93, 1.86, 6.837, 3.53, 2.55, 'milk'); [6.095, 6.467].forEach(x => B(x, 3.53, 1.865, x + .368, 3.548, 2.545, 'milk', .003)); });
    // Quầy rửa: giữ chậu và 1,8 m mặt đá đen, phần còn lại cắt ra
    zone(.45, .175); B(6.41, 2.8, 0, 8.2, 3.28, .1, 'graph'); B(6.39, 2.76, .1, 7.76, 3.32, .82, 'milk'); B(6.39, 2.755, .82, 8.2, 3.37, .86, 'granite', .003);
    // Ngăn phải dưới bồn rửa: máy lọc nước âm tủ gồm bốn lõi lọc, bình chứa, ổ điện; vòi nước uống riêng trên mặt đá
    [[7.76, 2.76, .1, 7.774, 3.32, .82], [7.76, 2.76, .1, 8.2, 3.32, .118], [7.76, 2.76, .1, 8.2, 2.775, .82], [8.184, 2.76, .1, 8.2, 3.32, .82]].forEach(q => B(...q, 'milk'));
    C(7.9, 2.92, .13, .5, .11, 'locW'); C(7.9, 2.92, .5, .54, .03, 'locB'); B(8.03, 2.79, .2, 8.17, 2.98, .62, 'locW', .015); B(8.06, 2.98, .5, 8.14, 2.983, .55, 'screen');
    B(7.8, 3.09, .55, 8.17, 3.2, .62, 'locW', .012); [7.85, 7.94, 8.03, 8.12].forEach((x, i) => { C(x, 3.15, .22, .5, .036, i === 1 ? 'locB' : 'locW'); C(x, 3.15, .5, .55, .04, 'locB'); });
    add({ k: 't', p: [7.9, 2.92, .54, 7.95, 2.84, .82, .004], m: 'locB' }); add({ k: 't', p: [8.15, 3.15, .6, 8.17, 2.82, .78, .004], m: 'locB' }); B(8.176, 2.82, .66, 8.184, 2.9, .74, 'white', .002);
    C(7.95, 2.84, .86, .885, .02, 'steel'); C(7.95, 2.84, .885, 1.16, .008, 'steel'); add({ k: 't', p: [7.95, 2.84, 1.16, 7.95, 2.9, 1.2, .008], m: 'steel' }); add({ k: 't', p: [7.95, 2.9, 1.2, 7.95, 2.97, 1.17, .008], m: 'steel' }); C(7.95, 2.97, 1.13, 1.172, .008, 'steel'); B(7.965, 2.832, .9, 8.0, 2.848, .912, 'locB', .003);
    B(7.895, 2.92, .8605, 8.005, 3.07, .868, 'steel', .002); C(7.95, 3.0, .869, .99, .028, 'glass', .034);
    if (mo) { B(8.182, 3.32, .11, 8.2, 3.74, .8, 'blueP2', .003); B(8.167, 3.37, .72, 8.182, 3.69, .735, 'ash'); }
    [[6.4, .48], [6.89, .43], [7.33, .43], [7.77, .42]].slice(0, mo ? 3 : 4).forEach(q => { B(q[0], 3.32, .11, q[0] + q[1], 3.34, .8, 'blueP2', .003); B(q[0] + .05, 3.34, .72, q[0] + q[1] - .05, 3.355, .735, 'ash'); });
    B(7.05, 2.86, .861, 7.85, 3.28, .868, 'steel', .002); [[7.09, 7.43], [7.47, 7.81]].forEach(q => B(q[0], 2.92, .864, q[1], 3.25, .872, 'graph')); C(7.45, 2.83, .86, 1.16, .014, 'steel'); B(7.44, 2.83, 1.15, 7.46, 3.02, 1.17, 'steel'); C(7.45, 3.02, 1.08, 1.17, .013, 'steel');
    B(6.39, 2.752, .86, 8.2, 2.76, 1.5, 'splash'); B(8.15, 2.8, .86, 8.18, 3.02, 1.16, 'ash', .01);
    hi(() => { B(6.39, 2.76, 1.5, 8.2, 3.1, 2.55, 'milk'); B(6.41, 3.02, 1.492, 8.18, 3.04, 1.5, 'led'); [[6.393, .484], [6.883, .434], [7.323, .434], [7.763, .434]].forEach(([x, w]) => B(x, 3.1, 1.505, x + w, 3.118, 2.545, 'ash', .003)); });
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
    // Ba chậu lưỡi hổ cao dần về phía cục nóng, sát tường nhà dưới cửa sổ, cách lan can hơn 50 cm, không kê ghế (an toàn cho bé)
    { const q = [zx, zy]; zone(0, 0); luoiho(3.96, 6.19, 0, .62, .1, 9, 'pot'); luoiho(4.2, 6.19, 0, .8, .11, 11, 'butterP'); luoiho(4.46, 6.19, 0, 1, .12, 13, 'pot'); zone(q[0], q[1]); }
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
    ['living', 'Sofa phủ hết mảng tường', '174 × 87 × 78', 'Vải kem, tháo giặt được, lòng ngồi 132 cm, tay vịn phía cửa dày 8 cm, tay vịn phía bếp rộng 34 cm có mặt gỗ để ly', ["sofa", "Tây Nam"]],
    ['living', 'Vách tivi kín kệ', '204 × 35 × 272', 'Gỗ công nghiệp trắng sữa và vân gỗ sồi be, TV 50 inch ngay trước giữa chỗ ngồi sofa, hai cột kệ sách khoảng 40 cm liền nhau, tủ kín trên và dưới', ["tv"]],
    ['living', 'Thảm phòng khách', '160 × 230', 'Kiểu thảm dệt cổ điển, nền kem be, hoa văn nâu đất, sợi ngắn dễ hút bụi', ["rug", "", "Màu nâu đất thuộc Thổ, hợp chung cả nhà"]],
    ['living', 'Bàn sofa tròn', 'Ø70 × 38', 'Mặt vân đá sáng, thân nan gỗ nâu đậm bo tròn, viền vàng đồng, cùng kiểu với bàn ăn', ["tea", "", "Mặt tròn, không có góc nhọn, cách sofa khoảng 35 cm"]],
    ['living', 'Bàn ăn tròn', 'Ø100 × 76', 'Mặt vân đá sáng, khung gỗ nâu đậm, đủ chỗ cho bốn người, đặt cạnh cửa sổ phòng khách', ["dine", "", "Mặt tròn, không có góc nhọn. Nằm trên trục cửa chính nhưng cách hơn 4 m, không đối cửa WC", 1]],
    ['living', 'Ghế ăn (4)', '46 × 50 × 93', 'Lưng tròn gỗ nâu đậm, nệm be. Ăn xong đẩy sát bàn cho rộng lối đi', ["seat", "", "Một ghế nằm trước bàn thờ, cách khoảng 56 cm, đẩy gọn khi thắp nhang. Đầu người ngồi ở ngoài mép dầm"]],
    ['living', 'Tủ giày sau cột', '24 × 53 × 235', 'Gỗ công nghiệp trắng sữa, khay kéo vân gỗ sồi be: tầng dép, 6 tầng giày khoảng 12 đôi, một nửa là cỡ nhỏ, hốc chìa khoá, ngăn dù, hai ngăn đồ linh tinh. Mặt tủ quay ra ban công', ["shoe", "", "Cánh kín, khuất sau cột khi nhìn từ ngoài cửa. Cách bàn thờ hơn 4 m"]],
    ['living', 'Bàn thờ Thần Tài, Ông Địa', '48 × 41 × 61', 'Gỗ, cao 61 cm chưa tính đế 8 cm, đèn LED, đặt sát sàn giữa hai cửa phòng của bé, mặt quay Đông Bắc', ["altar", "Đông Bắc", "Lưng tựa tường đặc, nhìn chéo thấy cửa chính"]],
    ['living', 'Tủ kịch trần cạnh gương', '104 × 30 × 275', 'Gỗ công nghiệp trắng sữa, tầng và hốc vân gỗ sồi be cùng màu cửa chính, bắt chắc vào tường. Dưới: dép sát sàn và 5 tầng giày kín khoảng 20 đôi. Giữa: hốc hở có đèn quanh tủ điện, để bốn mũ bảo hiểm. Trên: bốn giỏ và hai tầng quần áo mặc nhà, khăn', ["shoe", "", "Giày ở dưới, mũ ở giữa, quần áo sạch ở trên. Cùng tường với cửa chính nên không đối cửa, tủ điện và công tắc luôn để hở"]],
    ['living', 'Gương soi cả người', '48 × 2,5 × 160', 'Gắn tường ở góc cạnh cửa WC 2, đáy cách sàn 32 cm, khung sồi be mảnh, kính an toàn dán phim chống vỡ', ["mirror", "", "Cùng tường với cửa chính nên không đối cửa. Từ gương chỉ thấy mặt hông tủ thờ cách hơn 4 m, không thấy tượng"]],
    ['living', 'Đồng hồ treo tường', 'Ø25', 'Viền sồi be, mặt trắng, máy chạy êm, treo ở mặt cột cạnh bàn ăn, tâm cách sàn 1,92 m', ["clock", "", "Nằm ngoài trục cửa chính, không ở trên đầu người ngồi, không ở trên bàn thờ"]],
    ['living', 'Giàn phơi gắn trần ở ban công', 'Hai thanh dài 200, rộng 45', 'Nhôm và inox, hạ xuống bằng tay quay, tổng 4 m phơi', ["dry", "", "Nằm trong lan can, dồn đồ về phía cục nóng cho bớt che cửa sổ phòng khách"]],
    ['living', 'Ba chậu lưỡi hổ ở ban công', 'Cao 62, 80, 100, chậu Ø20 đến 24', 'Loại viền vàng, chậu trắng kem và vàng đất, xếp cao dần về phía cục nóng, sát tường nhà', ["tree", "", "Ban công ở góc Đông Nam thuộc Mộc nên rất hợp cây. Lá đứng, không vướng đồ phơi"]],
    ['living', 'Rèm kéo cửa ban công và cửa sổ', 'Ray 253, cao 263, chạm sàn', 'Hai lớp chạy chung hộp ray trần: voan trắng phía kính, vải cản sáng màu kem phía trong', ["curtain", "", "Kéo voan trước cửa sổ khi mở cửa chính lâu"]],
    ['kitchen', 'Bàn làm việc', '160 × 60 × 75', 'Bàn có sẵn, mặt gỗ nâu, chân sắt đen, tủ đen bốn ngăn kéo và kệ nhỏ bên phải. Kê dọc tường cạnh cửa sổ, ngồi nhìn Tây Nam', ["desk", "Tây Nam", "Quay sang phải là thấy phần lớn cửa chính, cửa sổ ở bên trái"]],
    ['kitchen', 'Ghế làm việc lưng cao', '47 × 44 × 120', 'Nỉ nâu be, xoay được, lưng cao quá vai', ["chair", "Tây Nam", "Sau lưng là bếp từ, cách khoảng 1,4 m, không có vách che. Lưng ghế cao thay cho chỗ tựa", 1]],
    ['kitchen', 'Tượng rồng, quả cầu xanh', 'Rồng 33 × 10 × 25, ước lượng', 'Đồ có sẵn. Rồng ở đầu bàn phía cửa sổ, quả cầu để trong kệ nhỏ cho khuất nắng', ["deco", "", "Rồng ở bên tay trái người ngồi, đầu quay ra cửa sổ"]],
    ['kitchen', 'Ba tranh động lực trên bàn', '30 × 40 mỗi bức, ước lượng', 'Tranh canvas có sẵn, treo thẳng lên tường sơn có sẵn, bậc thang đi lên về phía cửa chính', ["art", "", "Nội dung tích cực, treo trước mặt người ngồi. Mảng đỏ nhỏ nên không đáng ngại"]],
    ['kitchen', 'Cây hạnh phúc', 'Cao khoảng 150, chậu Ø32', 'Chậu trắng kem, đặt ở đầu bàn làm việc, cách cửa sổ gần 2 m, sáng vừa, không nắng gắt', ["tree", "", "Góc Đông thuộc Mộc nên hợp đặt cây. Lá nhỏ, mềm, che bớt đường nhìn từ bàn thờ sang bếp"]],
    ['kitchen', 'Lưỡi hổ thấp ở đầu bàn', 'Cao khoảng 50, chậu Ø18', 'Loại viền vàng, chậu vàng đất, đặt cạnh cây hạnh phúc', ["tree", "", "Giữ thấp hơn mặt bàn để lá nhọn không chĩa vào người ngồi"]],
    ['kitchen', 'Tủ dưới bồn rửa', '181 × 56 × 82', 'Giữ chậu rửa và 1,8 m mặt đá đen, cánh màu kem, chưa tính mặt đá dày 4 cm', ["sink", "", "Cách bếp từ hơn 1,5 m"]],
    ['kitchen', 'Máy lọc nước âm tủ', 'Ngăn lọt lòng 42 × 54 × 70', 'Ngăn bên phải dưới bồn rửa, có ổ điện, bốn lõi lọc và bình chứa. Vòi nước uống riêng trên mặt đá, cạnh góc cà phê', ["water", "", "Nước đặt cùng chỗ với nước, cách bếp từ hơn 1,5 m"]],
    ['kitchen', 'Tủ trên bồn rửa', '181 × 34 × 105', 'Gỗ công nghiệp vân gỗ nâu đất đồng màu với tủ trên quầy nấu, có giá úp chén', ["upper"]],
    ['kitchen', 'Tủ lạnh', '70 × 64 × 180', 'Màu đen, đang có sẵn, nằm trong khung có sẵn rộng khoảng 75 cm, đã có ổ điện', ["fridge", "", "Cách bếp từ gần 2 m"]],
    ['kitchen', 'Quầy nấu dọc vách lô gia', '245 × 57 × 89', 'Mặt đá sáng, ngăn kéo sâu để nồi, khoang kéo gia vị 22 cm', ["stove", "Tây Nam", "Cách chậu rửa hơn 1,5 m"]],
    ['master', 'Giường đôi có ngăn kéo', '160 × 200', 'Gỗ công nghiệp vân gỗ sồi be, bốn ngăn kéo gầm giường rộng 74 cm, mỗi bên hai ngăn, đầu giường nỉ be, tấm phủ be, đầu quay Tây Bắc', ["bed", "Tây Bắc", "Cửa phòng ở bên hông, không đối chân giường"]],
    ['master', 'Tủ áo cạnh cửa phòng', '64 × 58 × 235', 'Gỗ công nghiệp trắng sữa, 2 cánh, cao tới đáy dầm. Hông phía giường có hốc sâu 21 cm để sách và điện thoại', ["ward"]],
    ['master', 'Tủ áo một dãy trong hốc cửa sổ', '185 × 53, cao kịch trần', 'Gỗ công nghiệp trắng sữa, 6 cánh mỗi cánh 30 cm, tay nắm inox mờ, đầu tủ phía giường bo tròn bán kính 6 cm. Cách giường khoảng 50 cm', ["ward"]],
    ['master', 'Ảnh cưới', 'Khoảng 100 × 70, chưa đo', 'Ảnh có sẵn, khung trắng viền vàng, treo ở tường đối diện chân giường, đáy cách sàn 1,25 m. Hình trong mẫu là minh hoạ', ["art", "", "Không treo trên đầu giường. Nên dùng kính mờ để không phản chiếu giường"]],
    ['master', 'Bàn trang điểm trong hốc cửa sổ', '156 × 46 × 76', 'Gỗ công nghiệp vân gỗ sồi be, 6 ngăn kéo, ngồi nhìn Đông Bắc', ["desk", "Đông Bắc", "Cửa phòng ở phía sau, cách hơn 3 m, khép cửa khi ngồi"]],
    ['master', 'Gương trong nắp bàn trang điểm', '88 × 44', 'Có đèn viền, gập xuống khi ngủ để không soi giường', ["vmir", "", "Gập vào nắp bàn khi ngủ"]],
    ['master', 'Kệ trên bàn trang điểm', '144 × 28, cao sát trần', 'Gỗ công nghiệp vân gỗ sồi be và trắng sữa, hai tầng hở cách sàn 148 cm: tầng dưới để dưỡng da, son, sơn móng, cọ; tầng trên để túi và hộp mũ. Hàng tủ kín trên cùng, đèn gầm', ["over", "", "Nông hơn mặt bàn, không nằm ngay trên đầu người ngồi"]],
    ['master', 'Kệ trang trí cạnh giường', '88 × 24, bốn tầng', 'Gỗ công nghiệp vân gỗ sồi be, lọt lòng giữa tường và lưng tủ áo, tầng thấp nhất cách sàn 93 cm, đèn hắt phía sau, để túi xách, nước hoa, hộp đồ', ["shelf", "", "Cách giường hơn 80 cm, không nằm trên đầu người ngủ, không có cạnh nhô ra. Không đặt gương hay cây thật"]],
    ['master', 'Tủ thấp cạnh giường', '88 × 34 × 50', 'Gỗ công nghiệp trắng sữa, mặt vân gỗ sồi be, hai ngăn kéo lớn, nằm dưới kệ trang trí', ["ward", "", "Thấp, không áp vào người nằm"]],
    ['master', 'Mặt bàn đầu giường', '36 × 28, cao 50', 'Vân gỗ sồi be, gắn tường, không chân, để đèn ngủ và điện thoại', ["shelf", "", "Ngang mặt nệm, bo cạnh"]],
    ['master', 'Rèm kéo cửa sổ', 'Ray 109, cao 185', 'Voan trắng và vải cản sáng màu kem, rèm lửng trên mặt bàn trang điểm', ["curtain", ""]],
    ['girl', 'Ảnh của bé', 'Khoảng 35 × 50, chưa đo', 'Khung trắng nhẹ, treo ở mảng tường trống cạnh đầu giường, đáy cách sàn 1,3 m. Hình trong mẫu là minh hoạ', ["art", "", "Không ở trên đầu giường, không đối cửa WC 1, mở cửa phòng là thấy"]],
    ['girl', 'Giường 1m4 có ngăn kéo', '141 × 199 × 48, tấm chân cao 90', 'Gỗ công nghiệp vân gỗ sồi be, khung sát nệm, nệm 140 × 190, tấm phủ xanh lá nhạt, một gối xanh lá, đầu quay Tây Nam, tấm chân giường dày 2,8 cm, mép bo tròn', ["bed", "Tây Nam", "Chân giường đối một phần cửa phòng, đã có tấm chân cao 90 cm che, vẫn nên khép cửa khi ngủ. Cửa WC 1 nhìn về hông giường, cách khoảng 80 cm, bắt buộc có rèm và luôn đóng cửa", 1]],
    ['girl', 'Bàn học dọc tường WC 2', '134 × 40 × 74', 'Gỗ công nghiệp vân gỗ sồi be, hình chữ nhật, góc phía cửa WC 1 bo tròn, hộc 3 ngăn, ngồi nhìn Tây Bắc', ["desk", "Tây Bắc", "Cửa phòng ở bên phải, hơi chếch sau. Tựa vách WC nên phải lót chống ẩm"]],
    ['girl', 'Ghế học', '44 × 47 × 95', 'Nỉ be, chọn loại trẻ em chỉnh được độ cao', ["chair", "Tây Bắc"]],
    ['girl', 'Kệ sách hai tầng trên bàn', '134 × 22 × 34', 'Gỗ công nghiệp vân gỗ sồi be, có bảng ghim và đèn gầm', ["over", "", "Nông hơn mặt bàn, không nằm ngay trên đầu người ngồi"]],
    ['girl', 'Tủ áo ở góc sau cửa phòng', '120 × 55 × 210', 'Gỗ công nghiệp trắng sữa, 4 cánh, cao bằng vách ngang để không chắn sáng', ["ward"]],
    ['boy', 'Ảnh của bé', 'Khoảng 35 × 50, chưa đo', 'Khung trắng nhẹ, treo ở mặt cột bên hông giường, cạnh kệ sách, đáy cách sàn 1,25 m. Hình trong mẫu là minh hoạ', ["art", "", "Không ở trên đầu giường, vào phòng là thấy"]],
    ['boy', 'Giường 1m4 có ngăn kéo', '146 × 195 × 48', 'Gỗ công nghiệp vân gỗ sồi be, nệm 140 × 190 màu be, đầu quay Tây Bắc, hai ngăn kéo lớn', ["bed", "Tây Bắc", "Cửa phòng ở bên hông, không đối chân giường. Dầm phía trên được che bằng trần hạ"]],
    ['boy', 'Bàn học áp vách phòng khách', '110 × 50 × 74', 'Gỗ công nghiệp vân gỗ sồi be, hộc 3 ngăn, ngồi nhìn Đông Bắc', ["desk", "Đông Bắc", "Cửa sổ ở bên phải, ghế không nằm dưới dầm"]],
    ['boy', 'Ghế học', '47 × 44 × 92', 'Nỉ be, chọn loại trẻ em chỉnh được độ cao', ["chair", "Đông Bắc"]],
    ['boy', 'Kệ sách hai tầng trên bàn', '110 × 22 × 34', 'Gỗ công nghiệp vân gỗ sồi be, có bảng ghim và đèn gầm', ["over", "", "Nông hơn mặt bàn, không nằm ngay trên đầu người ngồi"]],
    ['boy', 'Kệ hai tầng phía chân giường', '68 × 17', 'Gỗ công nghiệp vân gỗ sồi be, không nằm trên đầu bé', ["shelf", "", "Ở phía chân, không nằm trên đầu bé"]],
    ['boy', 'Rèm kéo cửa sổ', 'Ray 156, cao 137', 'Voan trắng và vải cản sáng màu kem, rèm lửng qua mép dưới cửa sổ 10 cm', ["curtain", ""]],
    ['kitchen', 'Tủ trên quầy nấu', '244 × 32 × 83', 'Gỗ công nghiệp vân gỗ nâu đất cùng màu bàn làm việc, đáy cao 172 cm, hút mùi 60 cm ở giữa, chừa hốc thờ ông Táo bên trái, đèn gầm', ["upper"]],
    ['kitchen', 'Hốc thờ ông Táo', '48 × 30 × 57, đáy cao 174', 'Đá nung kết cả năm mặt, khay inox kéo ra khi thắp nhang, đèn LED. Không dùng gỗ', ["altar", "Tây Nam", "Cùng hướng bếp, sát bên trái máy hút mùi, không nằm trên chậu rửa, cách xa hai WC"]],
    ['kitchen', 'Kệ gia vị hai tầng', '60 × 12, hai tầng', 'Gỗ công nghiệp vân gỗ nâu đất cùng màu bàn làm việc, thanh chắn inox, khoảng 20 hũ', ["spice"]],
    ['kitchen', 'Chỗ nồi chiên, nồi áp suất, nồi cơm', '100 × 57', 'Trên quầy nấu, ổ cắm riêng', ["heat", "", "Cùng quầy bếp, cách xa chậu rửa"]],
    ['kitchen', 'Góc cà phê, lò vi sóng', '58 × 60 × 255, mặt quầy cao 90', 'Mặt đá cắt ra dùng lại, máy pha cà phê, bình nước nóng, kệ ly, ổ cắm, lò vi sóng và ngăn kéo bên dưới, tủ đồ khô phía trên', ["water", "", "Cách bếp từ hơn 1,5 m"]],
    ['kitchen', 'Tủ đồ khô, chổi ở cuối dãy', '34 × 60 × 255', 'Gỗ công nghiệp trắng sữa, một cánh, có ổ điện bên trong', ["broom"]],
    ['kitchen', 'Rèm kéo cửa sổ cạnh bàn làm việc', 'Ray 166, cao 134', 'Một lớp vải chống cháy màu kem, tháo giặt được, rèm lửng', ["curtain", ""]],
    ['kitchen', 'Rèm kéo cửa sổ hẹp cạnh lô gia', 'Ray 86, cao 235', 'Một lớp vải chống cháy màu kem, tháo giặt được', ["curtain", ""]],
  ];
  const CAM = {
    girl: { e: [3.2, 3.68, 1.68], t: [0.9, 4.02, 0.72], f: 86, hide: 'leaf' }, girlw: { e: [0.42, 2.98, 1.62], t: [2.6, 4.35, 1.15], f: 84, hide: 'leaf' }, gdesk: { e: [1.15, 4.45, 1.7], t: [2.2, 2.8, 0.95], f: 80, hide: 'leaf' },
    boy: { e: [2.2, 6.86, 1.72], t: [1.02, 5.25, 0.92], f: 98 }, bdesk: { e: [1.0, 5.75, 1.6], t: [2.7, 6.42, 1.0], f: 86 }, bceil: { e: [2.5, 5.64, 1.4], t: [1.0, 6.53, 1.68], f: 94, hide: 'leaf' },
    curtm: { e: [9.95, 1.62, 1.55], t: [10.24, 3.4, 1.4], f: 88 }, curtk: { e: [7.7, 4.1, 1.55], t: [9.6, 3.85, 1.25], f: 78 },
    tao: { e: [7.3, 4.7, 1.66], t: [8.35, 5.12, 1.93], f: 72 },
    nook: { e: [7.3, 5.0, 1.5], t: [8.36, 5.85, 1.15], f: 98 },
    pantry: { e: [7.62, 5.35, 1.55], t: [8.02, 3.06, 1.2], f: 82 },
    tvw: { e: [5.5, 2.3, 1.42], t: [2.9, 2.18, 1.33], f: 92 },
    tv: { e: [4.14, 4.55, 1.6], t: [4.3, 1.9, 0.85], f: 88 },
    altar: { e: [5.0, 3.86, 1.35], t: [3.45, 4.55, 0.55], f: 66 },
    living: { e: [4.78, 0.35, 1.58], t: [4.09, 4.5, 0.75], f: 80 }, balcony: { e: [2.75, 8.75, 1.95], t: [4.32, 6.5, 1.4], f: 66 }, bench: { e: [4.22, 3.05, 1.42], t: [3.78, 0.1, 1.36], f: 84 }, clock: { e: [5.3, 2.9, 1.6], t: [5.2, 5.6, 1.5], f: 72 }, wed: { e: [7.45, 0.72, 1.3], t: [7.62, 2.8, 1.42], f: 90 }, entry: { e: [4.3, 2.6, 1.5], t: [5.72, 0.62, 1.16], f: 74 }, study: { e: [6.16, 3.76, 1.66], t: [6.68, 5.6, 0.86], f: 88 }, studyo: { e: [7.55, 5.15, 1.62], t: [5.85, 6.12, 1.1], f: 76 }, kitchen: { e: [6.75, 4.68, 1.6], t: [8.25, 4.3, 1.0], f: 104 }, dining: { e: [3.75, 3.4, 1.6], t: [5.1, 5.1, 0.8], f: 86 },
    niche: { e: [6.95, 2.45, 1.5], t: [9.35, .5, 1.12], f: 66 }, master: { e: [6.2, 2.7, 1.68], t: [8.45, 1.08, 0.86], f: 92, hide: 'leaf' },  mward: { e: [7.55, 2.72, 1.6], t: [9.2, 1.05, 1.15], f: 84 }, vanity: { e: [8.98, 2.3, 1.6], t: [10.7, 1.88, 1.27], f: 100 }, 
  };
  const CAPWEB = '#ecd9bd';
  // Đường bao cả căn: góc nhìn cả căn giữ tường phía xa cao đủ, hạ tường phía người xem
  const OUT = { p: [[0, 0], [9.65, 0], [9.65, .895], [10.87, .895], [10.87, 3.49], [9.65, 3.49], [9.65, 7.05], [0, 7.05]] };
  root.HOUSE = { OUT, CAPWEB, GLASS, CEIL, CUT, MAT, W, ROOMS, FURN, CAM, build };
  if (typeof module !== 'undefined') module.exports = root.HOUSE;
})(typeof window !== 'undefined' ? window : globalThis);
