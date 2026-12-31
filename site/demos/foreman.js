export const meta = {
  id: 'foreman', slug: 'foreman', title: 'Foreman + Factory · for someone running coding agents',
  flyer: 'The agent finished an hour ago. It’s still waiting on you.',
  for: 'For someone running coding agents',
  what: 'It puts my agent sessions and Factory’s drafted goals on my phone.',
  caption: 'Sample PR and goal. Factory’s gate merges the PR; the tap-to-merge card is the retired generator’s. Foreman approves the next goal.',
  legend: '',
  prov: 'I built it',
  call: 'I read the goal on my phone and approve it or send it back.',
  receipt: { text: 'Foreman has no command that merges or releases code.', status: 'from the code' },
  exits: [{ label: 'Code', href: 'https://github.com/rippere/foreman', exit: 'github' }],
  poster: 'Left, in full ink: the release gate card for PR 57, CI green, +38 −6 within its 200-line cap, lane:goal licensed, Merge struck out of its slot and Merged into next. Right, a phone in grey: the goal Add dark mode, Test is red: ready to work, Reject, and the hand beside a pressed Approve.'
};
const I = '#e9e6df', I2 = '#8d8f96', L = '#2a2d35', R = '#ff4b3a', S = '#16181e';
let U = 0;
export default {
  id: 'foreman',
  mount(el, { phone } = {}) {
    const P = !!phone, W = P ? 320 : 480, H = P ? 180 : 240, u = ++U;
    const g = P ? { gc: [8, 22, 170, 100], hy: 34, gx: 14, lx: 28, rx: 172, gy: [41, 49], ry: [61, 73, 85], dv: 92, sl: [14, 96, 40, 14], z: 11, mz: 10, mw: 30,
        sc: [190, 36, 112, 90], pb: 'M184 126V40q0-14 14-14h96q14 0 14 14v86', sp: [234, 30, 24, 2.5], k: [193, 45, 106, 73], kt: 198, hd: 57,
        gl: [[63, 80], [68, 54], [80, 40], [86, 62]], ds: [72, 4], ms: [198, 97, 40, 14], kb: [193, 45, 106, 39], ty: [58, 70, 9],
        rj: [196, 88, 42, 12], ap: [242, 88, 48, 12], dy: 125, c: 144, cz: 20, m: 12, a: 158 }
      : { gc: [20, 24, 260, 140], hy: 38, gx: 30, lx: 46, rx: 270, gy: [46, 58], ry: [74, 94, 114], dv: 136, sl: [30, 140, 66, 18], z: 12, mz: 12, mw: 80,
        sc: [300, 44, 144, 122], pb: 'M292 166V48q0-18 18-18h124q18 0 18 18v118', sp: [356, 36, 32, 3], k: [304, 58, 136, 104], kt: 312, hd: 74,
        gl: [[84, 104], [91, 72], [114, 60], [124, 90]], ds: [100, 5], ms: [310, 140, 66, 18], kb: [304, 56, 136, 52], ty: [74, 91, 11],
        rj: [310, 113, 44, 16], ap: [358, 113, 52, 16], dy: 165, c: 196, cz: 24, m: 16, a: 214 };
    let css = '', n = 0;
    const A = (st, inner, e = '') => { const k = `fm${u}-${n++}`; css += `@keyframes ${k}{${st.map(([t, s]) => +(t / .14).toFixed(3) + `%{${s}}`).join('')}}.fm .${k}{animation:${k} 14s steps(1,end) -13s infinite paused}`; return `<g class="${k}"${e}>${inner}</g>`; };
    const V = (r, inner, e) => { const s = [[0, 'opacity:0']]; for (const [a, b] of r) { s.push([a, 'opacity:1']); if (b < 14) s.push([b, 'opacity:0']); } return A(s, inner, e); };
    const T = (x, y, s, z, c = '', e = '') => `<text x="${x}" y="${y}" style="font-size:${z}px"${c ? ` class="${c}"` : ''}${e}>${s}</text>`;
    const C = (x, y, s, z, c) => T(x, y + z * .36, s, z, c, ' text-anchor="middle"');
    const rect = (x, y, w, h, f, s = 'none', e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}"${e}/>`;
    const gb = (x, y, w, c = I2, h = P ? 2.5 : 3) => rect(x, y, w, h, c);
    const pa = (d, c = I, w = 1.5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
    const dot = (x, y, r, c = I2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    const ck = (x, y) => pa(`M${x} ${y - 4}l3 3.5 6-8`);
    const bt = ([x, y, w, h], s, c, k) => rect(x + .5, y + .5, w, h, 'none', c) + C(x + w / 2, y + h / 2, s, 10, k);
    const sm = ([x, y, w, h]) => { const c = x + w / 2, m = y + h / 2, z = g.mz; return rect(x + .5, y + .5, w, h, 'none', I, ' stroke-dasharray="3 2"') + C(c, m, 'Merge', z, 'k') + pa(`M${c - z * 1.6} ${m}h${z * 3.2}`, I, P ? 1.2 : 1.6); };
    const [qx, qy, qw] = g.gc, R0 = g.rx, Z = g.z, [r0, r1, r2] = g.ry, mw0 = g.mw;
    const gate = (() => {
      const [ly, by] = g.gy, X = f => qx + qw * f, [lx, ly0, lw, lh] = g.sl, my = ly0 + lh / 2;
      return rect(qx + .5, qy + .5, qw, g.gc[3], S, L) + T(g.gx, g.hy, 'PR #57', Z, 'k') + V([[5, 7.5]], T(R0, g.hy, '4 more merged', 10, '', ' text-anchor="end"'))
        + pa(`M${g.gx} ${ly}H${R0}`, L) + [.08, .24, .4, .56].map(f => dot(X(f), ly, 2)).join('')
        + pa(`M${X(.5)} ${by}H${X(.72)}q${qw * .08} 0 ${qw * .08} -${by - ly}`) + dot(X(.6), by, 1.6) + dot(X(.8), ly, 3, I)
        + ck(g.gx, r0) + ck(g.gx, r1) + ck(g.gx, r2) + [0, 1, 2, 3].map(i => rect(R0 - 37 + i * 10, r0 - 7, 6, 6, I2)).join('')
        + rect(R0 - mw0, r1 - 6, mw0, 4, L) + rect(R0 - mw0, r1 - 6, mw0 * .22, 4, I) + pa(`M${R0} ${r1 - 9}v10`, I2, 1)
        + rect(R0 - 17, r2 - 8, 7, 7, I2, I2) + rect(R0 - 7.5, r2 - 8, 7, 7, 'none', I2)
        + ['CI green', '+38 −6 (cap 200)', 'lane:goal licensed'].map((t, i) => T(g.lx, g.ry[i], t, Z, 'k')).join('')
        + pa(`M${g.gx} ${g.dv}H${R0}`, L, 1) + sm(g.sl) + pa(`M${lx + lw + (P ? 3 : 4)} ${my}h${P ? 6 : 10}m-4-3.5l4 3.5-4 3.5`)
        + T(lx + lw + (P ? 12 : 20), my + Z * .36, 'Merged into next', Z, 'k b');
    })();
    const card = (y, i) => { const h = P ? 22 : 30, b = P ? 38 : 44, bh = P ? 12 : 16, m = y + h / 2;
      return rect(qx + .5, y + .5, qw, h, S, L) + T(g.gx, m + Z * .36, `PR #${61 - i}<tspan dx="${P ? 6 : 10}" style="font-size:10px">${['40s', '12m', '25m', '48m'][i]}</tspan>`, Z)
        + [I, I, I2, L].map((c, j) => rect(R0 - (P ? 66 : 96) + j * (P ? 5 : 7), m - 2, P ? 4 : 5, P ? 4 : 5, c)).join('')
        + bt([R0 - b, m - bh / 2, b, bh], 'Merge', I2); };
    const ph4 = P ? 25 : 36, pile = V([[0, 3.5]], [1, 2, 3].map(i => card(qy + i * ph4, i)).join('')) + V([[1, 3.5]], card(qy, 0));
    const [sx, sy, sw] = g.sc;
    const phn = `<g data-hero>${rect(sx, sy, sw, g.sc[3], S) + pa(g.pb, I2, 1.2) + `<rect x="${g.sp[0]}" y="${g.sp[1]}" width="${g.sp[2]}" height="${g.sp[3]}" rx="1.5" fill="${I2}"/>`
      + gb(sx + 6, sy + 4, P ? 10 : 14, I2, 2) + rect(sx + sw - (P ? 13 : 16) + .5, sy + 3.5, P ? 8 : 10, P ? 3 : 4, 'none', I2)}</g>`;
    const [kx, ky, kw, kh] = g.k, kt = g.kt, [mx, my, mw, mh] = g.ms;
    const old = rect(kx + .5, ky + .5, kw, kh, 'none', L) + g.gl.map(([y, w], i) => gb(kt, y, w, i > 1 ? L : I2)).join('')
      + [I, I, I, I2, L].map((c, j) => rect(kt + j * (g.ds[1] + 2), g.ds[0], g.ds[1], g.ds[1], c)).join('') + gb(kt + (P ? 30 : 44), g.ds[0] + 1, P ? 30 : 40, L);
    const screen12 = V([[0, 7.5]], old + T(kt, g.hd, 'PR #57', Z, 'k'))
      + V([[0, 3.5]], T(kx + kw - 6, g.hd, '1h0m', Z, 'r', ' text-anchor="end"') + rect(mx + .5, my + .5, mw, mh, 'none', I) + C(mx + mw / 2, my + mh / 2, 'Merge', Z, 'k'))
      + V([[3.5, 7.5]], sm(g.ms));
    const [bx0, by0, bw0, bh0] = g.kb, [t0, t1, td] = g.ty, ap = g.ap;
    const goal = rect(bx0 + .5, by0 + .5, bw0, bh0, 'none', L) + T(kt, t0, 'Add dark mode', Z)
      + T(kt, t1, `Test is red:<tspan x="${kt}" dy="${td}">ready to work</tspan>`, 10) + bt(g.rj, 'Reject', I2) + V([[7.5, 8.5]], bt(ap, 'Approve', I2)) + V([[8.5, 14]], bt(ap, 'Approve', I, 'k'));
    const hx = ap[0] + ap[2] - 3, hy = ap[1] + ap[3] + 13;
    const hand = A([[0, `opacity:0;transform:translateY(${g.dy}px)`], [8.1, `opacity:1;transform:translateY(${g.dy}px);animation-timing-function:cubic-bezier(.2,.7,.3,1)`], [8.5, 'opacity:1;transform:none']],
      `<circle cx="${hx}" cy="${hy}" r="4.5" fill="${I}"/><circle cx="${hx}" cy="${hy}" r="8.5" fill="none" stroke="${I}"/>`, ' data-hand');
    const cap = s => T(g.m, g.c, s, g.cz, 'g');
    const caps = `<g data-cap>${V([[0, 3.5]], cap('Still waiting on you.')) + V([[3.5, 7.5]], cap('No tap. Code merged it.')) + V([[7.5, 14]], cap('My call.'))}</g>`;
    const aside = V([[11.5, 14]], T(g.m, g.a, 'Foreman has no merge or release command.', 10, 'q'));
    const mb = H - 4, bar = (i, on) => rect(g.m + i * 11, mb - 4, 8, 2, on ? I : L), kx2 = g.m + 41.1;
    const marker = `<g data-beat>${V([[0, 3.5]], bar(0, 1) + bar(1) + bar(2) + T(g.m + 36, mb, 'stuck', 10, 'q'))
      + V([[3.5, 7.5]], bar(0) + bar(1, 1) + bar(2) + T(g.m + 36, mb, 'unstuck', 10, 'q'))
      + V([[7.5, 14]], bar(0) + bar(1) + bar(2, 1))
      + V([[8.1, 14]], `<circle cx="${kx2}" cy="${mb - 3.5}" r="2.7" fill="${I}"/><circle cx="${kx2}" cy="${mb - 3.5}" r="5.1" fill="none" stroke="${I}"/>` + T(kx2 + 10.1, mb, 'a person decides', 10, 'q'))}</g>`;
    const body = pile + V([[3.5, 14]], gate) + phn + screen12 + V([[7.5, 14]], goal) + hand + caps + aside + marker;
    el.innerHTML = `<div class="fm"><style>
.fm{position:absolute;inset:0;background:#0e1015}.fm svg{display:block;width:100%;height:100%}
.fm text{font-family:"JetBrains Mono",monospace;fill:${I2}}.fm .k{fill:${I}}.fm .b{font-weight:700}.fm .g{font-family:Archivo,sans-serif;font-weight:800;font-stretch:72%;fill:${I}}
.fm .r{fill:${R}}.fm text.q{fill:${I2}}
.fm.fm-run *{animation-delay:0s!important;animation-play-state:running!important}.fm.fm-run.fm-stop *{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){.fm.fm-run.fm-run *{animation-delay:-13s!important;animation-play-state:paused!important}}
${css}</style>
<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${meta.poster}">
<rect width="${W}" height="16" fill="${S}"/>${T(g.m, 12, P ? 'Foreman · coding agents' : meta.title, 10, 'q')}
<rect y="${H - 16}" width="${W}" height="16" fill="${S}"/>${T(W - g.m, H - 4, 'sample data', 10, 'q', ' text-anchor="end"')}
${body}</svg></div>`;
    const root = el.firstElementChild;
    return {
      play() {
        root.classList.remove('fm-run', 'fm-stop'); void root.getBoundingClientRect(); root.classList.add('fm-run');
        try { root.getAnimations({ subtree: true }).forEach(a => { a.currentTime = 0; }); } catch {}
      },
      stop() { root.classList.add('fm-stop'); }, pause() { root.classList.add('fm-stop'); }, destroy() { el.innerHTML = ''; }
    };
  }
};
