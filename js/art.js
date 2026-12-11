/* GLOW 3D — product drawings (SVG). Each returns an SVG string. */
(function () {
  let uid = 0;
  const shade = (hex, amt) => {
    let c = hex.replace('#', '');
    if (c.length === 3) c = c.split('').map(x => x + x).join('');
    const n = parseInt(c, 16);
    const f = v => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
    const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };
  const lum = hex => {
    const n = parseInt(hex.replace('#', ''), 16);
    return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  };

  function wrap(inner, o, id) {
    const on = o.on !== false;
    return `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" class="art-svg" role="img" aria-hidden="true">
      <defs>
        <radialGradient id="g${id}" cx="50%" cy="48%" r="50%">
          <stop offset="0" stop-color="${o.glow}" stop-opacity="${on ? .75 : 0}"/>
          <stop offset=".45" stop-color="${o.glow}" stop-opacity="${on ? .22 : 0}"/>
          <stop offset="1" stop-color="${o.glow}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${on ? shade(o.color, .12) : o.color}"/>
          <stop offset=".55" stop-color="${o.color}"/>
          <stop offset="1" stop-color="${shade(o.color, -.18)}"/>
        </linearGradient>
        <radialGradient id="l${id}" cx="50%" cy="50%" r="55%">
          <stop offset="0" stop-color="#fffaf0"/>
          <stop offset=".5" stop-color="${o.glow}"/>
          <stop offset="1" stop-color="${shade(o.glow, -.15)}"/>
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="${o.gy || 118}" rx="${o.gr || 100}" ry="${o.gr || 100}" fill="url(#g${id})" class="art-glow"/>
      ${inner}
    </svg>`;
  }

  const A = {
    twist(o, id) {
      const B = `url(#b${id})`, s = shade(o.color, -.25);
      let p = '';
      for (let i = 0; i < 18; i++) {
        const y = 30 + i * 9.5, w = 20 + 7 * Math.sin(i * .55), dx = 6 * Math.sin(i * .7);
        p += `<path d="M${100 - w + dx} ${y} Q100 ${y - 6} ${100 + w + dx} ${y} L${100 + w - 3 - dx * .3} ${y + 9} Q100 ${y + 3} ${100 - w + 3 - dx * .3} ${y + 9}Z" fill="${B}" stroke="${s}" stroke-width=".6"/>`;
        p += `<path d="M${100 - w + 4 + dx} ${y + 7} Q100 ${y + 2} ${100 + w - 4 + dx} ${y + 7}" stroke="${o.glow}" stroke-width="1.4" fill="none" opacity="${o.on !== false ? .9 : 0}"/>`;
      }
      return p + `<rect x="96" y="203" width="8" height="12" fill="${s}"/><ellipse cx="100" cy="218" rx="32" ry="6" fill="${shade(o.color, -.3)}"/>`;
    },
    tiered(o, id) {
      const B = `url(#b${id})`, s = shade(o.color, -.25);
      let p = `<line x1="100" y1="0" x2="100" y2="58" stroke="${s}" stroke-width="1.5"/>`;
      if (o.on !== false) p += `<rect x="60" y="66" width="80" height="140" rx="30" fill="url(#l${id})" opacity=".85"/>`;
      for (let i = 0; i < 5; i++) {
        const w = 22 + i * 14, y = 58 + i * 28;
        p += `<path d="M${100 - w} ${y + 20} L${100 - w + 10} ${y} H${100 + w - 10} L${100 + w} ${y + 20}Z" fill="${B}" stroke="${s}" stroke-width=".6"/>`;
      }
      return p;
    },
    dome(o, id) {
      const B = `url(#b${id})`, s = shade(o.color, -.25);
      let ribs = '';
      for (let i = -6; i <= 6; i++) ribs += `<path d="M${100 + i * 10} 182 Q${100 + i * 7.5} 110 100 92" stroke="${s}" stroke-width=".8" fill="none" opacity=".55"/>`;
      return `${o.on !== false ? `<ellipse cx="100" cy="182" rx="70" ry="10" fill="${o.glow}" opacity=".6"/>` : ''}
        <path d="M30 182 Q30 92 100 88 Q170 92 170 182Z" fill="${B}"/>${ribs}
        <path d="M30 182 Q30 92 100 88 Q170 92 170 182Z" fill="none" stroke="${s}" stroke-width=".8"/>
        <rect x="90" y="182" width="20" height="18" fill="${s}"/><ellipse cx="100" cy="204" rx="46" ry="8" fill="${shade(o.color, -.3)}"/>`;
    },
    lattice(o, id) {
      const s = o.color; let hex = '';
      for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
        const x = 40 + c * 16 + (r % 2) * 8, y = 50 + r * 14;
        hex += `<polygon points="${[0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 3 * k + Math.PI / 6; return (x + 7 * Math.cos(a)).toFixed(1) + ',' + (y + 7 * Math.sin(a)).toFixed(1); }).join(' ')}" fill="none" stroke="${s}" stroke-width="3.2"/>`;
      }
      return `<clipPath id="c${id}"><circle cx="100" cy="112" r="62"/></clipPath>
        <circle cx="100" cy="112" r="62" fill="${o.on !== false ? `url(#l${id})` : shade(o.color, -.35)}"/>
        <g clip-path="url(#c${id})">${hex}</g>
        <circle cx="100" cy="112" r="62" fill="none" stroke="${shade(s, -.2)}" stroke-width="2"/>
        <rect x="92" y="174" width="16" height="22" fill="${shade(s, -.3)}"/><ellipse cx="100" cy="200" rx="34" ry="7" fill="${shade(s, -.35)}"/>`;
    },
    ribbed(o, id) {
      const B = `url(#b${id})`, s = shade(o.color, -.25); let r = '';
      for (let i = 1; i < 8; i++) r += `<line x1="${72 + i * 7}" y1="34" x2="${72 + i * 7}" y2="196" stroke="${s}" stroke-width=".9" opacity=".6"/>`;
      return `<rect x="72" y="28" width="56" height="172" rx="28" fill="${B}"/>${r}
        ${o.on !== false ? `<rect x="80" y="40" width="40" height="150" rx="20" fill="${o.glow}" opacity=".35"/>` : ''}
        <rect x="72" y="28" width="56" height="172" rx="28" fill="none" stroke="${s}" stroke-width=".8"/>
        <ellipse cx="100" cy="212" rx="40" ry="7" fill="${shade(o.color, -.3)}"/><rect x="94" y="198" width="12" height="12" fill="${s}"/>`;
    },
    wave(o, id) {
      const B = `url(#b${id})`, s = shade(o.color, -.25); let w = '';
      for (let i = 0; i < 6; i++) w += `<path d="M48 ${78 + i * 18} q13 -9 26 0 t26 0 t26 0 t26 0" stroke="${s}" stroke-width="1.2" fill="none" opacity=".7"/>`;
      return `<rect x="96" y="20" width="8" height="200" fill="${shade(o.color, -.45)}" opacity=".25"/>
        ${o.on !== false ? `<ellipse cx="100" cy="40" rx="50" ry="26" fill="${o.glow}" opacity=".45"/><ellipse cx="100" cy="200" rx="50" ry="26" fill="${o.glow}" opacity=".45"/>` : ''}
        <path d="M44 60 Q100 44 156 60 V180 Q100 196 44 180Z" fill="${B}" stroke="${s}" stroke-width=".8"/>${w}`;
    },
    orb(o, id) {
      return `<circle cx="100" cy="118" r="52" fill="${o.on !== false ? `url(#l${id})` : `url(#b${id})`}"/>
        <ellipse cx="82" cy="96" rx="16" ry="10" fill="#fff" opacity=".35"/>
        <ellipse cx="100" cy="178" rx="40" ry="6" fill="${shade(o.color, -.35)}" opacity=".7"/>`;
    },
    cone(o, id) {
      return `<line x1="100" y1="0" x2="100" y2="70" stroke="${shade(o.color, -.3)}" stroke-width="1.5"/>
        <path d="M100 70 L160 170 H40Z" fill="url(#b${id})"/>${o.on !== false ? `<ellipse cx="100" cy="170" rx="60" ry="9" fill="url(#l${id})"/>` : ''}`;
    },
    moon(o, id) {
      return `<mask id="m${id}"><rect width="200" height="240" fill="#fff"/><circle cx="128" cy="96" r="58" fill="#000"/></mask>
        <circle cx="100" cy="118" r="68" fill="${o.on !== false ? `url(#l${id})` : `url(#b${id})`}" mask="url(#m${id})"/>
        <circle cx="62" cy="128" r="5" fill="${shade(o.glow, -.12)}" opacity=".6"/><circle cx="76" cy="160" r="3.5" fill="${shade(o.glow, -.12)}" opacity=".6"/>
        <path d="M60 104 q4 4 8 0" stroke="${shade(o.color, -.45)}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <rect x="70" y="196" width="60" height="10" rx="5" fill="${shade(o.color, -.35)}"/>`;
    },
    cloud(o, id) {
      const f = o.on !== false ? `url(#l${id})` : `url(#b${id})`;
      return `<g fill="${f}"><circle cx="70" cy="132" r="32"/><circle cx="104" cy="112" r="40"/><circle cx="138" cy="134" r="30"/><rect x="58" y="128" width="96" height="34" rx="17"/></g>
        <circle cx="90" cy="134" r="3" fill="#2b2824"/><circle cx="118" cy="134" r="3" fill="#2b2824"/>
        <path d="M98 144 q6 6 12 0" stroke="#2b2824" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="80" cy="144" r="5" fill="#f2a6a0" opacity=".5"/><circle cx="128" cy="144" r="5" fill="#f2a6a0" opacity=".5"/>`;
    },
    rocket(o, id) {
      const acc = o.accent || '#f08a5d';
      return `<path d="M100 30 C130 60 134 120 126 170 H74 C66 120 70 60 100 30Z" fill="url(#b${id})" stroke="${shade(o.color, -.3)}" stroke-width=".8"/>
        <circle cx="100" cy="92" r="15" fill="${o.on !== false ? `url(#l${id})` : shade(o.color, -.3)}" stroke="${acc}" stroke-width="4"/>
        <circle cx="100" cy="132" r="9" fill="${o.on !== false ? `url(#l${id})` : shade(o.color, -.3)}" stroke="${acc}" stroke-width="3"/>
        <path d="M74 140 L50 186 L76 172Z M126 140 L150 186 L124 172Z" fill="${acc}"/>
        <path d="M86 170 H114 L108 186 H92Z" fill="${acc}"/>
        ${o.on !== false ? `<path d="M92 188 Q100 222 108 188Z" fill="${o.glow}"/>` : ''}`;
    },
    star(o, id) {
      const pts = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 34 : 74; return (100 + r * Math.cos(a)).toFixed(1) + ',' + (124 + r * Math.sin(a)).toFixed(1); }).join(' ');
      return `<polygon points="${pts}" fill="${o.on !== false ? `url(#l${id})` : `url(#b${id})`}" stroke="${o.on !== false ? `url(#l${id})` : `url(#b${id})`}" stroke-width="14" stroke-linejoin="round"/>
        <circle cx="90" cy="124" r="3" fill="#2b2824"/><circle cx="110" cy="124" r="3" fill="#2b2824"/>
        <path d="M95 134 q5 5 10 0" stroke="#2b2824" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    },
    house(o, id) {
      const acc = o.accent || '#9fd3a8', L = o.on !== false ? `url(#l${id})` : shade(o.color, -.3);
      return `<path d="M50 112 L100 64 L150 112 V190 H50Z" fill="url(#b${id})" stroke="${shade(o.color, -.25)}" stroke-width=".8"/>
        <path d="M40 116 L100 58 L160 116" stroke="${acc}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="64" y="124" width="22" height="22" rx="3" fill="${L}"/><rect x="114" y="124" width="22" height="22" rx="3" fill="${L}"/>
        <path d="M88 190 V164 a12 12 0 0 1 24 0 V190Z" fill="${L}"/><circle cx="100" cy="96" r="8" fill="${L}"/>`;
    },
    whale(o, id) {
      const acc = o.accent || '#7fb7e6';
      return `<path d="M150 120 Q176 96 184 108 Q172 118 176 136 Q162 128 150 136Z" fill="${acc}"/>
        <ellipse cx="96" cy="132" rx="66" ry="48" fill="${acc}"/>
        <path d="M34 142 Q96 196 158 142 Q150 176 96 180 Q44 178 34 142Z" fill="${o.on !== false ? `url(#l${id})` : o.color}"/>
        <circle cx="64" cy="122" r="4" fill="#2b2824"/><circle cx="56" cy="134" r="5" fill="#f2a6a0" opacity=".5"/>
        <path d="M96 84 q-6 -18 -14 -22 M96 84 q2 -20 10 -24" stroke="${o.on !== false ? o.glow : acc}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    },
    planter(o, id) {
      const s = shade(o.color, -.2), leaf = o.accent || '#7d8f6a';
      return `<g fill="${leaf}"><path d="M100 120 C70 100 64 64 80 50 C92 70 100 92 100 120Z"/><path d="M100 120 C128 98 140 70 128 54 C112 72 104 94 100 120Z"/><path d="M100 120 C96 90 100 62 110 40 C118 70 110 96 100 120Z" opacity=".85"/></g>
        <rect x="52" y="118" width="96" height="22" rx="3" fill="url(#b${id})" stroke="${s}" stroke-width=".6"/>
        <rect x="60" y="140" width="80" height="22" rx="3" fill="url(#b${id})" stroke="${s}" stroke-width=".6"/>
        <rect x="68" y="162" width="64" height="22" rx="3" fill="url(#b${id})" stroke="${s}" stroke-width=".6"/>
        <ellipse cx="100" cy="190" rx="40" ry="5" fill="${shade(o.color, -.35)}" opacity=".6"/>`;
    },
    vase(o, id) {
      const s = shade(o.color, -.2);
      return `<path d="M84 40 H116 L122 70 L146 120 L130 200 H70 L54 120 L78 70Z" fill="url(#b${id})" stroke="${s}" stroke-width="1"/>
        <path d="M78 70 L100 120 L122 70 M54 120 H146 M100 120 L70 200 M100 120 L130 200" stroke="${s}" stroke-width="1" fill="none" opacity=".7"/>
        <path d="M100 40 C96 20 86 12 76 14 M100 40 C104 18 118 10 128 16" stroke="#7d8f6a" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="74" cy="14" r="8" fill="#f2b8a2"/><circle cx="130" cy="16" r="7" fill="#f7c873"/>`;
    },
    model(o, id) {
      const top = shade(o.color, .05), left = shade(o.color, -.08), right = shade(o.color, -.2);
      const win = o.on !== false ? (lum(o.glow) > .3 ? o.glow : '#ffcf7a') : right;
      const box = (x, y, w, h, d) => `<path d="M${x} ${y} l${w} ${-w / 2} l${d} ${d / 2} l${-w} ${w / 2}Z" fill="${top}"/>
        <path d="M${x} ${y} v${h} l${d} ${d / 2} v${-h}Z" fill="${left}"/>
        <path d="M${x + d} ${y + d / 2} v${h} l${w} ${-w / 2} v${-h}Z" fill="${right}"/>
        ${Array.from({ length: Math.floor(h / 16) }, (_, k) => `<path d="M${x + d + 6} ${y + d / 2 + 8 + k * 16} l${w - 12} ${-(w - 12) / 2} v6 l${-(w - 12)} ${(w - 12) / 2}Z" fill="${win}" opacity=".9"/>`).join('')}`;
      return `<path d="M20 180 L100 140 L180 180 L100 220Z" fill="none" stroke="rgba(201,164,92,.5)" stroke-dasharray="3 4"/>
        ${box(40, 150, 40, 40, 30)}${box(86, 120, 46, 92, 34)}${box(120, 168, 36, 28, 26)}`;
    }
  };

  window.drawArt = function (kind, opts) {
    const id = ++uid;
    const o = Object.assign({ color: '#f3e9d8', glow: '#ffcf7a', on: true }, opts || {});
    const fn = A[kind] || A.orb;
    const map = { tiered: { gy: 130 }, twist: { gy: 120 }, lattice: { gy: 112 }, moon: { gy: 118 }, model: { gy: 160, gr: 90 } };
    return wrap(fn(o, id), Object.assign({}, map[kind] || {}, o), id);
  };
})();
