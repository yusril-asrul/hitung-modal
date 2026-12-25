// Ilustrasi SVG. Semua digambar di sini supaya ringan dan tidak butuh internet.
(function () {
  const piring = '<ellipse cx="60" cy="69" rx="55" ry="17" fill="#17245e" opacity=".18"/><ellipse cx="60" cy="64" rx="55" ry="18" fill="#fff"/><ellipse cx="60" cy="62" rx="44" ry="13" fill="#dfe5f5"/>';
  const telur = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-21 2c-3-8 5-13 12-12 5-5 17-4 20 2 8 0 13 7 8 12-3 6-12 4-16 7-8 3-22 1-24-9z" fill="#fff"/><ellipse cx="0" cy="-1" rx="9" ry="7.5" fill="#ffb400"/><path d="M-5-3q2-3 5-3" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></g>`;
  const timun = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="10" ry="7.5" fill="#2f8f3e"/><ellipse rx="7.6" ry="5.4" fill="#d5f0b5"/><path d="M-3 0h.1M3 0h.1M0-2.4h.1M0 2.4h.1" stroke="#8cc46a" stroke-width="2" stroke-linecap="round"/></g>`;
  const cabai = (x, y, r, w) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-12 0q10-7 23 2-12 5-23-2z" fill="${w}"/><path d="M-12 0l-5-3" stroke="#2f6b2a" stroke-width="2.5" stroke-linecap="round"/></g>`;

  const garis = (d, w, t) => `<path d="${d}" fill="none" stroke="${w}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // Mangkuk ayam jago: isi digambar di atas kuah.
  const mangkuk = (kuah, isi) => `<ellipse cx="60" cy="82" rx="38" ry="6" fill="#17245e" opacity=".18"/><path d="M42 74h36l3 8H39z" fill="#d5dcee"/>
    <path d="M10 42c2 25 18 36 50 36s48-11 50-36z" fill="#fff"/><ellipse cx="60" cy="42" rx="50" ry="17" fill="#fff"/><ellipse cx="60" cy="42" rx="45" ry="13.500" fill="${kuah}"/>${isi}
    <path d="M52 70c-6-1-8-6-6-10 2 3 5 3 8 2 1-4 4-5 7-4l-2 3c2 5-1 9-7 9z" fill="#d9261c"/>${garis('M66 70c4-1 7-3 9-7M70 67l6 1', '#3f9a45', 2.5)}`;
  const gelas = (warna, isi, sedotan = '#d9261c') => `<ellipse cx="61" cy="82" rx="28" ry="6" fill="#17245e" opacity=".18"/>${garis('M66 30L79 6h9', sedotan, 5)}
    <path d="M36 18h48l-6 64H42z" fill="#fff" opacity=".85"/><path d="M39 28h42l-4.600 50H43.600z" fill="${warna}"/>${isi}${garis('M45 26l4 46', '#fff', 3)}`;
  const es = (x, y, r) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" rx="3" transform="rotate(${r} ${x} ${y})" fill="#fff" opacity=".62"/>`;
  const bola = (x, y, r, w, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${w}"/>${garis(`M${x - r * .5} ${y - r * .3}q${r * .2}-${r * .4} ${r * .6}-${r * .4}`, k, 2.5)}`;
  const telurBelah = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="11" ry="8" fill="#fff" stroke="#dfe5f5"/><ellipse rx="5.500" ry="4.500" fill="#ffb400"/></g>`;
  const kerupuk = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-8 14c-6-14-2-26 8-27 9 2 11 16 4 28z" fill="#ffe3a3"/>${garis('M-1 7c-1-6 0-11 3-14', '#f0bd5a', 2.5)}</g>`;
  const nasi = (x, w) => `<path d="M${x - 26} 61c0-20 11-31 26-31s26 11 26 31c-14 8-38 8-52 0z" fill="${w}"/>${garis(`M${x - 14} 48l3-2M${x - 3} 40l4 1M${x + 9} 48l3 2M${x - 9} 57l4-1M${x + 6} 58l3-1M${x - 18} 57l2-2`, '#c9d2e8', 3)}`;

  const menu = {
    'Nasi goreng': `${piring}
      <path d="M99 50c-3-14 4-27 13-26 7 6 4 22-3 32z" fill="#ffe3a3"/><path d="M104 46c0-7 2-12 5-15" stroke="#f0bd5a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M20 60C21 34 38 22 60 22s39 12 40 38c-20 12-60 12-80 0z" fill="#cf6f1f"/>
      <path d="M29 52l5-3M40 60l6 1M52 54l5-3M66 62l6-2M79 54l5 3M88 47l3 5M35 41l5-2M71 47l6 1M58 64l4 1M46 47l4 3M83 62l5-2" stroke="#f3a344" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M33 57l4 2M62 56l4 1M76 40l5 2M92 58l2-3" stroke="#3f9a45" stroke-width="3.4" stroke-linecap="round"/>
      ${telur(59, 30)}${timun(24, 63)}${timun(36, 68)}${cabai(86, 67, -12, '#d9261c')}`,
    'Mie goreng': `${piring}
      <path d="M20 60C22 36 38 25 60 25s38 11 40 35c-20 12-60 12-80 0z" fill="#e39a1c"/>
      <g fill="none" stroke="#ffcf52" stroke-width="3.6" stroke-linecap="round"><path d="M26 57c4-20 24-26 36-18s6 22-6 20-10-16 6-19 28 5 31 16"/><path d="M34 63c10-8 20 4 32 0s16-8 26-4"/><path d="M36 38c10-9 34-10 46 0"/></g>
      <path d="M30 48c5 3 8 2 11-2M78 60c4 2 9 1 11-3M66 35c3 3 7 3 10 0" stroke="#3f9a45" stroke-width="5" stroke-linecap="round" fill="none"/>
      ${telur(56, 34)}${cabai(82, 47, 24, '#d9261c')}${timun(27, 65)}`,
    'Ayam geprek': `${piring}
      <path d="M12 61c0-19 10-29 24-29s23 10 23 29c-13 8-34 8-47 0z" fill="#fff"/><path d="M22 47l3-2M33 41l4 1M44 49l3 2M28 57l4-1M41 60l3-1M18 56l2-2" stroke="#cbd4ea" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 58c-5-9 1-14 5-17-1-8 9-14 16-10 6-7 18-4 20 3 10 1 15 10 10 17 2 8-6 14-14 12-9 6-31 6-37-5z" fill="#d98a1f"/>
      <path d="M57 53l5 3M88 41l5 3M92 55l-5 3M61 41l3-3" stroke="#f7bd52" stroke-width="4" stroke-linecap="round"/>
      <path d="M58 44c4-9 14-10 20-7 9-2 14 6 10 11-3 6-9 2-12 6-5 4-9-1-13 0-5-1-7-6-5-10z" fill="#d9261c"/>
      <path d="M66 43h.1M75 47h.1M82 42h.1M71 51h.1" stroke="#ffd98a" stroke-width="3.6" stroke-linecap="round"/>
      ${timun(50, 68)}${timun(62, 70)}<path d="M96 66c4-9 13-9 17-5-3 8-10 9-17 5z" fill="#3f9a45"/>`,
    'Gorengan': `<ellipse cx="60" cy="72" rx="52" ry="12" fill="#17245e" opacity=".18"/><path d="M6 60l20-14 72-2 17 15-14 18-78 2z" fill="#b98a55"/><path d="M6 60l20-14 72-2 17 15-26-5-58 1z" fill="#d6aa73"/>
      <path d="M18 62l8-20 30-2 4 22-20 6z" fill="#e09a25"/><path d="M26 42l30-2 4 22" fill="none" stroke="#ffd06a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M58 66l4-24 32-2 9 19-19 9z" fill="#cc7d18"/><path d="M62 42l32-2 9 19" fill="none" stroke="#f7b849" stroke-width="3" stroke-linejoin="round"/>
      <path d="M36 44c-6-9 2-14 7-14 1-9 13-11 18-6 9-4 18 2 16 10 7 4 5 14-4 14-9 6-32 6-37-4z" fill="#eda92e"/>
      <path d="M46 36l6 3M62 30l5 4M68 41l-6 2" stroke="#e8641b" stroke-width="3.4" stroke-linecap="round"/><path d="M54 30l-4-2M58 41l4-3M71 34l-3-2" stroke="#3f9a45" stroke-width="3.4" stroke-linecap="round"/>
      ${cabai(38, 70, 10, '#3f9a45')}${cabai(78, 71, -14, '#3f9a45')}`,
    'Es teh': `<ellipse cx="61" cy="80" rx="30" ry="7" fill="#17245e" opacity=".18"/>
      <path d="M66 30L80 3l9 0" stroke="#d9261c" stroke-width="5" fill="none" stroke-linejoin="round"/>
      <path d="M36 16h48l-6 64H42z" fill="#fff" opacity=".85"/><path d="M39 27h42l-4.600 49H43.600z" fill="#b4500f"/><path d="M39 27h42l-1 9H40z" fill="#d9781f"/>
      <g fill="#fff" opacity=".62"><rect x="44" y="30" width="15" height="15" rx="3" transform="rotate(-10 51 37)"/><rect x="62" y="33" width="14" height="14" rx="3" transform="rotate(14 69 40)"/><rect x="51" y="48" width="14" height="14" rx="3" transform="rotate(8 58 55)"/></g>
      <path d="M45 24l4 48" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,
    'Nasi uduk': `${piring}<path d="M8 62c16-17 86-19 104-2-14 17-86 19-104 2z" fill="#3f9a45"/>${garis('M14 62q46-6 92-1', '#7cc46f', 2.5)}
      ${nasi(46, '#fff')}${garis('M36 34l5 3M50 32l5-2M43 42l5 1', '#c4720c', 3.5)}
      <path d="M68 60l5-14 14 2 3 12-10 5z" fill="#b8691c"/><path d="M80 63l6-13 14 5-3 10z" fill="#d98a1f"/>${telurBelah(76, 44, -14)}${cabai(60, 67, 6, '#d9261c')}${timun(30, 68)}`,
    'Pecel lele': `${piring}<path d="M16 58c10-17 34-24 58-15 7 2 12 4 17 4l15-10-3 15 5 11-18-6c-18 14-58 14-74 1z" fill="#8a4a1c"/><path d="M20 57c12-12 34-17 54-9-12 12-36 16-54 9z" fill="#b8691c"/>
      ${garis('M40 48l4 11M51 45l4 12M62 45l4 10', '#6b3411', 3)}${garis('M17 57l-11-5M17 60l-11 3', '#6b3411', 2.5)}<circle cx="27" cy="54" r="2.500" fill="#17245e"/>
      <ellipse cx="82" cy="70" rx="15" ry="7" fill="#505b88"/><ellipse cx="82" cy="68" rx="12" ry="5" fill="#d9261c"/>${timun(42, 72)}${timun(54, 73)}<path d="M22 70c2-9 11-9 14-4-3 7-10 8-14 4z" fill="#3f9a45"/>`,
    'Sate ayam': `${piring}${[[0, 0], [2, 13], [4, 26]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(-7 60 40)">${garis('M8 38h104', '#e8c98c', 3)}${[22, 40, 58, 76].map((i) => `<rect x="${i}" y="31" width="16" height="13" rx="5" fill="#a85a1a"/>${garis(`M${i + 5} 34l2 7M${i + 10} 34l2 7`, '#5e2c0c', 2)}`).join('')}</g>`).join('')}
      <path d="M36 42c6-8 14-3 20-6s14-2 14 5-5 7-5 14-8 8-10 1-8 0-13-2-10-6-6-12z" fill="#d6913c"/>${garis('M43 42h.1M52 45h.1M60 41h.1M58 51h.1', '#ffe0a0', 3)}`,
    'Gado-gado': `${piring}<path d="M17 60c-2-12 8-14 12-20 8-10 18-8 26-12 12-3 20 4 28 6 10 4 22 14 18 26-22 13-62 13-84 0z" fill="#4fa54b"/>${garis('M26 54c4-6 8-8 14-9M84 40c6 4 9 8 11 14M48 34c5-3 9-3 13-2', '#93d07c', 4)}
      <rect x="28" y="48" width="17" height="14" rx="3" fill="#eeb04a" transform="rotate(-10 36 55)"/><rect x="74" y="50" width="17" height="14" rx="3" fill="#eeb04a" transform="rotate(9 82 57)"/>
      <path d="M40 44c4-10 16-11 24-9 10 0 18 6 16 13-3 5-7 3-9 9s-8 5-10 0-7 0-11-2-12-4-10-11z" fill="#a8621f"/>${garis('M50 43h.1M59 41h.1M68 46h.1M58 49h.1', '#f0c070', 3.4)}${telurBelah(58, 65, 5)}${kerupuk(98, 36, 20)}`,
    'Mie ayam': mangkuk('#e8b65a', `<path d="M20 42c4-17 20-23 40-23s36 6 40 23c-16 12-64 12-80 0z" fill="#e9a62a"/>${garis('M26 42c4-13 18-19 32-17s18 14 6 17-20-9-6-14 32 1 36 14M36 48c12-6 26 3 44-2', '#ffd766', 3.4)}
      <path d="M44 32c3-8 13-8 17-6 8-2 15 4 12 10-6 6-28 6-29-4z" fill="#8f4a18"/>${garis('M50 31l5 1M60 29l5 2M56 36l5-1', '#c9803a', 3)}<path d="M76 40c0-12 9-17 18-14 3 9-5 17-18 14z" fill="#3f9a45"/>${garis('M79 38l11-9', '#a7e09f', 2.5)}<path d="M21 40l4-20 17 11z" fill="#f2c063"/>`),
    'Bakso': mangkuk('#d99a4e', `${garis('M22 44c8-7 16 3 24-3M72 50c8-5 14 1 24-6', '#ffd766', 3.4)}${bola(42, 34, 13, '#a87556', '#d8ab8d')}${bola(74, 32, 15, '#9c6a4c', '#d8ab8d')}${bola(56, 45, 11, '#b58162', '#e3bca2')}<path d="M84 46c2-9 11-10 16-6-2 8-10 10-16 6z" fill="#3f9a45"/>${garis('M34 49h.1M46 25h.1M68 49h.1M60 30h.1', '#3f9a45', 4)}`),
    'Soto ayam': mangkuk('#f0b429', `${garis('M26 42c8-8 16 4 26-3s10 9 20 4', '#fff6d8', 3)}${garis('M44 32l14 4M50 28l12 6M42 38l12 1M58 40l12-5', '#f6e0b8', 5)}${telurBelah(80, 38, 12)}<path d="M26 34a10 9 0 0 1 18-6z" fill="#8cc63f"/><path d="M29 33a7 6 0 0 1 12-4z" fill="#e4f5b0"/>${garis('M62 47h.1M70 28h.1M54 46h.1M88 48h.1M36 44h.1', '#2f8f3e', 4.5)}`),
    'Seblak': mangkuk('#dd3b1a', `<path d="M24 40c2-11 13-14 19-7 5 6-3 13-9 9 7 1 10-7 3-9z" fill="#ffe0c2"/><path d="M50 32c4-10 17-9 19-1 1 8-10 10-13 4 5 3 9-3 5-6z" fill="#fff0d9"/><path d="M74 42c1-10 13-13 19-6 4 7-5 12-10 8z" fill="#ffe0c2"/>
      ${[[46, 44], [70, 47]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.500" fill="#a51a12"/><ellipse cx="${x}" cy="${y - 1.5}" rx="6" ry="3.500" fill="#f0796a"/>`).join('')}${garis('M58 48l6 2M34 48l5 1M72 32l4-4', '#3f9a45', 4.5)}${garis('M60 42h.1M84 50h.1M42 38h.1', '#ffd429', 3)}`),
    'Bubur ayam': mangkuk('#fdf3dc', `${garis('M34 44c10 5 18-3 28 2s16 0 24-3', '#7a3d12', 3)}${garis('M42 34l12 3M46 40l13-3M54 32l11 4', '#d99a4e', 5)}${[[74, 34], [84, 39], [78, 43]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.500" fill="#d98a1f"/><ellipse cx="${x}" cy="${y - 1}" rx="4" ry="2.200" fill="#ffd89a"/>`).join('')}${garis('M32 38h.1M62 42h.1M48 47h.1M68 30h.1', '#2f8f3e', 4.5)}${kerupuk(28, 26, -24)}`),
    'Pisang goreng': `${piring}${[[-34, '#d98a1f'], [-10, '#e89f2c'], [14, '#d98a1f']].map(([r, w], i) => `<g transform="translate(${34 + i * 25} 47) rotate(${r})"><path d="M-10 20c-6-16-5-34 4-40 8-2 14 6 14 16 1 10 0 18-3 25-5 4-11 4-15-1z" fill="${w}"/>${garis('M-4 13c-3-10-2-19 1-26M3 14c0-9 1-16 0-23', '#ffd06a', 3)}</g>`).join('')}<path d="M17 66q42 14 86 0-10 13-43 13T17 66z" fill="#fff"/>`,
    'Martabak': `${piring}${[[0, 0], [30, -2], [14, -19]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M18 52l28-7 18 9-28 9z" fill="#e89f2c"/><path d="M18 52l18 11v11L18 62z" fill="#ffd88a"/><path d="M36 63l28-9v11l-28 9z" fill="#ffe3a3"/><path d="M18 56l18 11 28-9v3l-28 9-18-11z" fill="#5e2c0c"/>${garis('M34 52h.1M44 50h.1M42 57h.1M52 54h.1', '#fff3cf', 3.6)}</g>`).join('')}`,
    'Cilok': `<ellipse cx="60" cy="82" rx="30" ry="6" fill="#17245e" opacity=".18"/>${garis('M70 42L92 6', '#d9b06c', 4)}<path d="M36 22l48-2 6 54q-30 14-60 0z" fill="#fff" opacity=".75"/><path d="M33 50q27-8 54 0l3 24q-30 14-60 0z" fill="#b5551d"/>
      ${[[45, 42], [63, 38], [76, 48], [54, 56], [70, 64], [42, 66]].map(([x, y]) => bola(x, y, 9.5, '#f3e7d3', '#fff')).join('')}${garis('M50 50c6-4 14 4 20 0M46 72c5-3 8 1 12-2', '#d9261c', 4)}<path d="M34 24l52-3" stroke="#d9261c" stroke-width="4" stroke-linecap="round"/>`,
    'Siomay': `${piring}${[[34, 50], [58, 42], [82, 50]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-14 12c-4-12 0-20 5-23h18c5 3 9 11 5 23-8 5-20 5-28 0z" fill="#ffe3a3"/>${garis('M-9 10v-14M0 12v-15M9 10v-14', '#e8bd6a', 2.5)}<ellipse cy="-11" rx="10" ry="4.500" fill="#d9a184"/><circle cy="-13" r="3" fill="#f08a24"/></g>`).join('')}
      <path d="M22 60c8-8 18-2 26-6s18-6 26 0 18-4 24 3c-4 9-22 6-30 11s-14-3-22 0-24 0-24-8z" fill="#a8621f"/>${garis('M34 61h.1M50 62h.1M66 60h.1M84 62h.1', '#f0c070', 3.4)}`,
    'Roti bakar': `${piring}${[[0, 0], [26, 8]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M20 26c-7-9 4-17 12-14 7-5 20-5 27 0 10-2 17 7 9 15v28l-46 5z" fill="#a8621f"/><path d="M25 27c-6-8 3-12 9-9 6-4 16-4 22 0 8-2 13 4 7 10v23l-37 4z" fill="#ffcf7d"/>${garis('M32 28l24 18M32 40l16 11M44 25l14 10', '#5e2c0c', 4)}</g>`).join('')}${garis('M62 66h.1M74 32h.1M84 62h.1', '#fff3cf', 4)}`,
    'Es jeruk': gelas('#ff9d1f', `${es(52, 40, -10)}${es(67, 47, 14)}${es(56, 60, 8)}<circle cx="35" cy="24" r="15" fill="#f07c0a"/><circle cx="35" cy="24" r="12" fill="#ffd08a"/>${[0, 60, 120].map((r) => `<path d="M24 24h22" stroke="#f07c0a" stroke-width="2" transform="rotate(${r} 35 24)"/>`).join('')}`, '#3f9a45'),
    'Jus buah': gelas('#ef5a6f', `<path d="M39 28h42l-1 9q-10 5-20 0t-20 0z" fill="#ffc0c8"/>${garis('M54 54h.1M68 50h.1M60 66h.1M70 66h.1', '#a81f3a', 3)}<path d="M20 74c-2-12 8-18 16-15 8 1 13 9 8 16-6 9-20 9-24-1z" fill="#d9261c"/>${garis('M32 60l3-8', '#6b3411', 3)}<path d="M35 54c4-7 10-6 13-3-3 6-8 7-13 3z" fill="#3f9a45"/>`, '#17245e'),
    'Es cendol': gelas('#fff4de', `<path d="M42 60h36l-2 18H43.600z" fill="#8a4a1c"/><path d="M42 60q9-7 18 0t18 0v5H42z" fill="#c98a4a"/>${garis('M48 42c4 5 1 8 4 12M58 38c-3 5 3 8 0 13M66 44c4 4 0 8 4 12M73 38c-3 4 1 7-1 10M54 60c4 3 1 7 4 11M68 62c-2 4 1 6-1 10', '#3f9a45', 4.5)}${es(60, 31, 10)}`, '#d9261c'),
    'Es campur': mangkuk('#ffd3da', `<path d="M30 40c0-18 14-30 30-30s30 12 30 30c-14 9-46 9-60 0z" fill="#fff"/><path d="M42 20c8-13 28-13 36 0 2 6-3 6-5 12s-7 4-8-2-6-3-8 4-8 2-8-3-9-4-7-11z" fill="#ef4a63"/>${garis('M36 40l7 2M78 38l6 4M58 46l7-1', '#3f9a45', 6)}${garis('M48 42l3 3M72 45l3-2', '#17245e', 6)}${garis('M88 44h.1M30 46h.1', '#ffb400', 7)}${garis('M54 14h.1M64 12h.1M60 20h.1', '#fff', 3)}`),
    'Kopi': `<ellipse cx="56" cy="78" rx="46" ry="9" fill="#17245e" opacity=".18"/><ellipse cx="56" cy="73" rx="46" ry="9" fill="#fff"/><ellipse cx="56" cy="72" rx="30" ry="5" fill="#d5dcee"/><path d="M82 44c20-5 21 20-4 19" fill="none" stroke="#fff" stroke-width="6"/>
      <path d="M24 38h64c0 22-9 35-21 35H45c-12 0-21-13-21-35z" fill="#fff"/><path d="M25 48h62l-2 7H27z" fill="#d9261c"/><ellipse cx="56" cy="38" rx="32" ry="9" fill="#fff"/><ellipse cx="56" cy="39" rx="28" ry="6.500" fill="#4a230c"/>${garis('M38 39c6-3 14-3 20-2', '#8a4a1c', 2.5)}${garis('M46 26c-5-6 5-9 0-16M62 26c-5-6 5-9 0-16', '#fff', 4)}`,
    lain: `<ellipse cx="60" cy="76" rx="48" ry="9" fill="#17245e" opacity=".18"/><path d="M14 72l28-46h36l28 46q-46 10-92 0z" fill="#c4935a"/><path d="M42 26h36l-12 50q-9 1-18 0z" fill="#dcb27c"/><path d="M42 26l10-12h18l8 12q-18 6-36 0z" fill="#b07f47"/>
      <path d="M27 51q33 9 66 0" fill="none" stroke="#d9261c" stroke-width="3.5"/><path d="M58 26q3 24-1 51" fill="none" stroke="#d9261c" stroke-width="3.5"/>`,
  };

  const biaya = {
    gas: '<path d="M17 13v-6h14v6" fill="none" stroke="#1c6b34" stroke-width="3.500"/><rect x="21" y="9" width="6" height="7" fill="#e0a51a"/><path d="M9 25c0-8 6-11 15-11s15 3 15 11v8c0 5-3 8-7 8H16c-4 0-7-3-7-8z" fill="#46a852"/><path d="M12 25c0-4 2-6 5-7" stroke="#a7e09f" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="14" y="41" width="20" height="4" fill="#1c6b34"/>',
    kemasan: '<path d="M4 39l12-23h16l12 23q-20 5-40 0z" fill="#c4935a"/><path d="M16 16h16l-5 25h-6z" fill="#dcb27c"/><path d="M16 16l5-7h7l4 7z" fill="#a87840"/><path d="M10 28q14 4 28 0" stroke="#d9261c" stroke-width="2.500" fill="none"/>',
    sewa: '<path d="M9 21v23M39 21v23" stroke="#17245e" stroke-width="3"/><rect x="6" y="31" width="36" height="9" fill="#e0a51a"/><path d="M9 7h30l5 13H4z" fill="#d9261c"/><path d="M19 7h10l2 13H17z" fill="#fff"/><path d="M4 20h13a6.500 6 0 0 1-13 0zM31 20h13a6.500 6 0 0 1-13 0z" fill="#d9261c"/><path d="M17 20h14a7 6 0 0 1-14 0z" fill="#fff"/>',
    upah: '<path d="M7 45c0-12 7-17 17-17s17 5 17 17z" fill="#2c55b8"/><path d="M16 31h16v14H16z" fill="#fff"/><circle cx="24" cy="19" r="9" fill="#c98552"/><path d="M13 16c0-9 5-12 11-12s11 3 11 12z" fill="#d9261c"/><path d="M12 16h24" stroke="#a51616" stroke-width="3" stroke-linecap="round"/>',
    lain: '<ellipse cx="19" cy="37" rx="14" ry="6" fill="#c98a0c"/><ellipse cx="19" cy="33" rx="14" ry="6" fill="#ffcf33"/><ellipse cx="19" cy="28" rx="14" ry="6" fill="#c98a0c"/><ellipse cx="19" cy="24" rx="14" ry="6" fill="#ffcf33"/><circle cx="34" cy="16" r="11" fill="#c98a0c"/><circle cx="34" cy="15" r="10" fill="#ffcf33"/><path d="M34 10v10" stroke="#c98a0c" stroke-width="3" stroke-linecap="round"/>',
  };

  const svg = (kotak, dalam, kelas) => `<svg class="${kelas}" viewBox="${kotak}" aria-hidden="true">${dalam}</svg>`;

  // Kemajuan berupa sate: setiap langkah menambah satu potong.
  function sate(n, baru) {
    let potong = '';
    for (let i = 1; i <= 5; i++) {
      const x = 12 + (i - 1) * 25;
      potong += i <= n
        ? `<g class="${i === n && baru ? 'potong-baru' : ''}"><rect x="${x}" y="3" width="21" height="20" rx="7" fill="#ffd429"/><path d="M${x + 6} 8l4 10M${x + 12} 8l4 10" stroke="#c4720c" stroke-width="2.500" stroke-linecap="round"/></g>`
        : `<rect x="${x + 1}" y="4" width="19" height="18" rx="6" fill="#a11414" stroke="#f3a9a0" stroke-width="1.500"/>`;
    }
    return svg('0 0 160 26', `<path d="M2 13h156" stroke="#f6deb0" stroke-width="3" stroke-linecap="round"/>${potong}`, 'sate');
  }

  window.Gambar = {
    menu: (nama) => svg('0 0 120 90', menu[nama] || menu.lain, 'hidangan'),
    biaya: (id) => svg('0 0 48 48', biaya[id], 'ikon'),
    sate,
  };
})();
