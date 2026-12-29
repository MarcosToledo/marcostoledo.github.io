// Demonstração da tela da Remap Machine: ícones, desenho das telas e gestos.
const IC = {"fx": "<svg aria-hidden=\"true\" width=\"46\" height=\"46\" viewBox=\"0 0 64 64\" style=\"display:block;overflow:visible;flex:none;\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><rect x=\"14\" y=\"4\" width=\"36\" height=\"56\" rx=\"3\"/><circle cx=\"22\" cy=\"15\" r=\"4\"/><circle cx=\"32\" cy=\"15\" r=\"4\"/><circle cx=\"42\" cy=\"15\" r=\"4\"/><circle cx=\"22\" cy=\"27\" r=\"4\"/><circle cx=\"32\" cy=\"27\" r=\"4\"/><circle cx=\"42\" cy=\"27\" r=\"4\"/><circle cx=\"32\" cy=\"47\" r=\"6\"/></g></svg>", "amp": "<svg aria-hidden=\"true\" width=\"46\" height=\"46\" viewBox=\"0 0 64 64\" style=\"display:block;overflow:visible;flex:none;\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M18 14v-6h28v6\"/><rect x=\"3\" y=\"14\" width=\"58\" height=\"40\" rx=\"3\"/><rect x=\"10\" y=\"21\" width=\"44\" height=\"13\"/><circle cx=\"24\" cy=\"44\" r=\"3.5\"/><circle cx=\"37\" cy=\"44\" r=\"3.5\"/><circle cx=\"50\" cy=\"44\" r=\"3.5\"/><path d=\"M12 40v8\"/></g></svg>", "nr": "<svg aria-hidden=\"true\" width=\"46\" height=\"46\" viewBox=\"0 0 64 64\" style=\"display:block;overflow:visible;flex:none;\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M2 34h14l4-8 5 18 6-38 6 50 5-28 4 6h16\"/></g></svg>", "cab": "<svg aria-hidden=\"true\" width=\"46\" height=\"46\" viewBox=\"0 0 64 64\" style=\"display:block;overflow:visible;flex:none;\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M20 10v-5h24v5\"/><rect x=\"6\" y=\"10\" width=\"52\" height=\"48\" rx=\"3\"/><rect x=\"13\" y=\"17\" width=\"38\" height=\"34\"/><path d=\"M13 34l17-17M13 51l34-34M30 51l21-21M34 17l17 17M17 17l34 34M13 30l21 21\"/></g></svg>", "eq": "<svg aria-hidden=\"true\" width=\"46\" height=\"46\" viewBox=\"0 0 64 64\" style=\"display:block;overflow:visible;flex:none;\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M10 5v54M25 5v54M40 5v54M55 5v54\"/><circle cx=\"10\" cy=\"26\" r=\"5\" fill=\"currentColor\"/><circle cx=\"25\" cy=\"38\" r=\"5\" fill=\"currentColor\"/><circle cx=\"40\" cy=\"14\" r=\"5\" fill=\"currentColor\"/><circle cx=\"55\" cy=\"48\" r=\"5\" fill=\"currentColor\"/></g></svg>", "dly": "<svg aria-hidden=\"true\" width=\"46\" height=\"46\" viewBox=\"0 0 64 64\" style=\"display:block;overflow:visible;flex:none;\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><circle cx=\"23\" cy=\"32\" r=\"20\"/><circle cx=\"37\" cy=\"32\" r=\"15\"/><circle cx=\"48\" cy=\"32\" r=\"11\"/></g></svg>", "rvb": "<svg aria-hidden=\"true\" width=\"46\" height=\"46\" viewBox=\"0 0 64 64\" style=\"display:block;overflow:visible;flex:none;\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M3 14l34-7 24 7v38l-24 6-34-7zM3 14l36 6 22-6M39 20v38M37 7v36M3 51l34-8 24 9\"/></g></svg>"};

// Remap Machine, estudo dos gestos. Uma regra: o que tem relevo responde, o que é plano só informa.
// Cada peça que responde leva data-t (tocar), data-h (segurar) ou data-d (arrastar).
const INK = '#4A4438', LIT = '#F6EDD6', DIM = '#A8A08B', AMB = '#F7BE59';
const at = (x, y, w, h, st = '', inner = '', attr = '') => `<div ${attr} style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
const T = (x, y, w, s, size = 24, al = 'left', c = INK, wt = 600) => at(x, y, w, Math.round(size * 1.3), `font-size:${size}px;line-height:1.3;text-align:${al};color:${c};font-weight:${wt};white-space:nowrap`, s);
const sm = (s, z, c = 'inherit', w = 600) => `<span style="font-size:${z}px;color:${c};font-weight:${w}">${s}</span>`;
const chev = (d, s = 26) => `<svg width="${s * .62}" height="${s}" viewBox="0 0 12 20" style="flex:none;display:block"><path d="${d === 'l' ? 'M10 2 2 10l8 8' : 'M2 2l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// ranhuras: o sinal de "pegue aqui e mova"
const ribs = (n, h, c = '#7C745F', l = '#FBF7EC') => `<svg width="${n * 6}" height="${h}" style="display:block;flex:none">${Array.from({ length: n }, (_, i) => `<path d="M${i * 6 + 2} 1V${h - 1}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><path d="M${i * 6 + 4.2} 1V${h - 1}" stroke="${l}" stroke-width="1.4"/>`).join('')}</svg>`;
// barra vazada do "hold for looper": o sinal de "segure"
const bar = (w, h = 10, c = INK) => `<span class="hold" style="display:block;width:${w}px;height:${h}px;border:2px solid ${c};border-radius:9px;overflow:hidden;flex:none"><i style="background:${c}"></i></span>`;
const cap = (x, y, w, h, s, { v = 'k', size = 25, r = 13, a = '', cls = '' } = {}) => at(x, y, w, h, `font-size:${size}px;border-radius:${r}px;`, s, `class="cap ${v} ${cls}" ${a}`);
const vidro = (x, y, w, h, s, r = 22) => at(x, y, w, h, `border-radius:${r}px`, s, 'class="vidro"');
const PW = '<svg width="30" height="30" viewBox="0 0 32 32" style="display:block"><path d="M16 4v11M9.5 8a10.5 10.5 0 1 0 13 0" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>';
const col = (...s) => `<span class="col">${s.join('')}</span>`;
const ico = (k, s) => IC[k].replace(/width="46" height="46"/, `width="${s}" height="${s}"`);

const novo = () => ({
  g: GL0(),
  tela: 'tocar', p: 8, sel: 'DLY', pega: null, mudou: false, level: 62, bpm: 150, pag: 1,
  nomes: ['CLEAN', 'WARM CLEAN', 'CRUNCH', 'EDGE', 'RHYTHM', 'LEAD', 'BLUES', 'AMBIENT', 'STOMP', 'FUNK', 'SLAPBACK', 'FUZZ', 'ACOUSTIC', 'BASS'],
  bl: [['FX1', 'fx', 0, 'Comprosso', 0], ['FX2', 'fx', 1, 'Super Drive', 1], ['AMP', 'amp', 1, 'Messe IV Lead 1', 0], ['NR', 'nr', 1, 'Smart Gate', 0], ['CAB', 'cab', 1, 'aIR_SweetChildC', 0], ['EQ', 'eq', 0, 'Guitar EQ 2', 0], ['FX3', 'fx', 0, 'Grand Choruium', 0], ['DLY', 'dly', 0, 'Backmask', 2], ['RVB', 'rvb', 0, 'Spring', 2]].map(([n, i, on, m, f]) => ({ n, i, on, m, f })),
  q: { 'FX2 GAIN': 64, 'AMP VOLUME': 72, 'AMP TONE': 45 }, val: { MIX: 28, FEEDBACK: 35, TIME: 450 },
});
const APEL = { FX1: 'COMP', FX2: 'DRIVE', FX3: 'CHORUS', DLY: 'DELAY', RVB: 'REVERB' };
const grupo = (s, f) => s.bl.filter(b => b.f === f), fsOn = (s, f) => grupo(s, f).some(b => b.on);
const fsNome = (s, f) => { const g = grupo(s, f); return g.length ? (APEL[g[0].n] || g[0].n) + (g.length > 1 ? ' +' + (g.length - 1) : '') : 'EMPTY'; };
const X = i => 24 + i * 85.5, GX = i => 24 + i % 5 * 153, GY = i => 84 + (i / 5 | 0) * 130;
const FSNOME = f => `<span style="display:inline-block;font-size:20px;line-height:20px;padding:0 6px;vertical-align:top;border:2px solid currentColor;border-radius:7px">FS${f}</span>`;

const estado = b => b.on ? (b.f ? 'luz' : 'on') : 'off';
function cadeia(s, y, h, modo) { // fileira unica: tocar e ajuste
  let o = at(6, y + h / 2 - 2, 788, 4, 'background:' + INK);
  s.bl.forEach((b, i) => {
    if (modo === 'ajuste' && b.n === s.sel) o += at(X(i) - 6, y - 6, 80, h + 16, `border:3px solid ${INK};border-radius:18px;background:#F8F4E9;box-sizing:border-box`);
    o += cap(X(i), y, 68, h, modo === 'tocar' ? col(ico(b.i, 42), `<span style="font-size:21px;line-height:23px">${b.n}</span>`) : ico(b.i, 42), { v: estado(b), r: 11, a: `data-t="bloco:${b.n}"` });
  });
  return o;
}
// edicao: cada bloco traz icone, nome, modelo, footswitch e estado na propria peca, como na Remap OG
function grade(s) {
  let o = `<svg width="800" height="480" style="position:absolute;left:0;top:0;pointer-events:none"><path d="M6 141H788V${204}H12V271H794" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>`;
  s.bl.forEach((b, i) => {
    const x = GX(i), y = GY(i), c = b.on && !b.f ? ['#A79F8B', '#201D16'] : b.on ? ['#7A5513', '#FFE3A8'] : ['#857C66', '#FFFDF6'], z = Math.max(17, Math.min(23, Math.floor(126 / (b.m.length * .52))));
    if (b.n === s.sel) o += at(x - 7, y - 7, 154, 132, `border:3px solid ${INK};border-radius:20px;background:#F8F4E9;box-sizing:border-box`, '', 'class="moldura"');
    const q = at(12, 6, 48, 48, '', ico(b.i, 48)) + at(66, 5, 68, 26, 'font-size:24px;line-height:26px', b.n) + (b.f ? at(66, 31, 60, 26, 'line-height:20px', FSNOME(b.f)) : '') + at(0, 60, 136, 28, `font-size:${z}px;line-height:28px;text-align:center;letter-spacing:${z < 18 ? -.4 : 0}px`, b.m) + at(32, 93, 76, 14, '', ribs(12, 13, ...c));
    o += cap(x, y, 140, 114, q, { v: estado(b), r: 14, cls: 'bloco', a: `data-t="bloco:${b.n}" data-d="bloco:${b.n}"` });
  });
  return o + cap(GX(9), GY(9), 140, 114, at(10, 8, 100, 40, 'font-size:21px;line-height:40px', `VOL <span style="font-size:32px">${s.level}</span>`) + at(10, 56, 122, 40, 'font-size:32px;line-height:40px', `${s.bpm} ${sm('BPM', 21)}`) + at(115, 15, 18, 28, '', chev('r', 26)), { r: 14, a: 'data-t="nivel"' });
}
function liga(s, y, alvo) {
  let d = '';
  for (const f of [1, 2]) {
    const xs = s.bl.map((b, i) => b.f === f ? X(i) + 34 : 0).filter(Boolean), e = f === 1 ? 88 : 716; if (!xs.length) continue;
    const yb = y + 11; xs.forEach(x => d += `M${x} ${y}V${yb}`); d += `M${Math.min(e, ...xs)} ${yb}H${Math.max(e, ...xs)}M${e} ${yb}V${alvo}`;
  }
  return `<svg width="800" height="480" style="position:absolute;left:0;top:0;pointer-events:none"><path d="${d}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></svg>`;
}
const facetas = (w, h, cx) => `<svg width="${w}" height="${h}" style="position:absolute;left:0;top:0">${Array.from({ length: 8 }, (_, i) => { const p = a => { const r = (-180 + 22.5 * a) * Math.PI / 180; return `${cx + 900 * Math.cos(r)} ${h + 34 + 900 * Math.sin(r)}`; }; return `<path d="M${cx} ${h + 34}L${p(i)}L${p(i + 1)}z" fill="#fff" opacity="${[.05, 0, .12, 0, .08, .16, 0, .06][i]}"/>`; }).join('')}</svg>`;
const topo = (tit, dir = '') => cap(24, 14, 128, 54, chev('l', 24) + 'BACK', { a: 'data-t="volta"' }) + T(160, 20, 480, tit, 32, 'center') + dir;
const EDITIT = s => `EDIT &nbsp;${sm('P03-3', 32, INK, 500)}&nbsp; ${s.nomes[s.p]}`;
const SAVE = cap(648, 14, 128, 54, 'SAVE', { a: 'data-t="salva"' });

const TELAS = {
  tocar(s) {
    let o = T(26, 21, 120, `${s.p + 1} ${sm('/ ' + s.nomes.length, 28, INK, 500)}`, 34) + T(150, 24, 50, 'VOL', 24, 'left', INK, 500) + T(200, 17, 56, s.level, 36);
    o += `<svg width="180" height="34" style="position:absolute;left:262px;top:25px">${Array.from({ length: 26 }, (_, i) => `<path d="M${i * 7 + 2} ${i * 4 <= s.level ? 2 : 14}V30" stroke="${INK}" stroke-width="${i * 4 <= s.level ? 3.4 : 1.6}"/>`).join('')}</svg>`;
    o += cap(468, 14, 172, 54, 'PRESETS' + chev('r', 22), { a: 'data-t="presets"' }) + cap(650, 14, 126, 54, 'MENU' + chev('r', 22), { a: 'data-t="menu"' });
    o += cap(24, 84, 92, 130, chev('l', 50), { a: 'data-t="preset:-1"', r: 18 }) + cap(684, 84, 92, 130, chev('r', 50), { a: 'data-t="preset:1"', r: 18 });
    const n = s.nomes[s.p], z = Math.min(80, Math.floor(500 / (n.length * .62)));
    o += vidro(132, 84, 536, 134, T(24, 10, 320, `${sm(s.bpm, 28)} ${sm('BPM', 22, DIM, 500)}${s.mudou ? ` &nbsp; ${sm('UNSAVED', 22, DIM, 500)}` : ''}`, 28, 'left', LIT) + cap(420, 10, 102, 40, 'EDIT' + chev('r', 20), { v: 'esc', size: 24, r: 10, a: 'data-t="edit"' }) + at(238, 118, 60, 9, '', bar(60, 9, DIM)) + at(0, 0, 150, 52, 'cursor:pointer', '', 'data-t="tap"') + at(12, 35, 512, 88, `font-size:${z}px;line-height:88px;text-align:center;color:${LIT};font-weight:600;white-space:nowrap`, n), 24).replace('class="vidro"', 'class="vidro" data-t="edit" data-h="rapidos"');
    o += cadeia(s, 238, 74, 'tocar') + liga(s, 317, 341);
    for (const [x, f, e] of [[24, 1, 64], [408, 2, 308]]) {
      const on = fsOn(s, f);
      o += cap(x, 340, 368, 174, (on ? facetas(368, 174, e) : '') + at(22, 88, 324, 34, `font-size:25px;line-height:34px;text-align:${f === 1 ? 'left' : 'right'}`, on ? 'ON' : 'OFF') + at(22, 24, 324, 64, `font-size:52px;line-height:64px;text-align:${f === 1 ? 'left' : 'right'}`, fsNome(s, f)), { v: on ? 'luz fs' : 'fsoff fs', r: 24, a: `data-t="fs:${f}"` });
    }
    return o;
  },
  // V7: segurar o nome do preset abre os tres controles rapidos
  rapidos(s) {
    const o = TELAS.tocar(s), n = s.nomes[s.p], z = Math.min(72, Math.floor(500 / (n.length * .62)));
    return o.slice(0, o.indexOf('<div class="vidro"')) + vidro(132, 84, 536, 134, T(24, 10, 220, `${sm(s.bpm, 28)} ${sm('BPM', 22, DIM, 500)}`, 28, 'left', LIT) + at(0, 0, 150, 52, 'cursor:pointer', '', 'data-t="tap"') + cap(268, 10, 134, 40, 'CHOOSE' + chev('r', 18), { v: 'esc', size: 22, r: 10, a: 'data-t="ir:exp1"' }) + cap(412, 10, 110, 40, 'CLOSE', { v: 'esc', size: 24, r: 10, a: 'data-t="ir:tocar"' }) + at(12, 48, 512, 88, `font-size:${z}px;line-height:88px;text-align:center;color:${LIT};font-weight:600;white-space:nowrap`, n), 24) + Object.entries(s.q).map(([k, v], i) => regua(24 + i * 254, 240, 244, 224, k, v, 100)).join('');
  },
  edit(s) {
    const b = s.bl.find(q => q.n === s.sel); let o = topo(EDITIT(s), SAVE) + grade(s);
    for (const [x, f] of [[24, 1], [648, 2]]) { const meu = b.f === f, c = meu ? LIT : INK; o += cap(x, 348, 128, 118, at(0, 0, 124, 114, '', at(0, 5, 124, 30, 'font-size:24px;text-align:center;line-height:30px', fsNome(s, f)) + at(0, 33, 124, 28, 'font-size:22px;font-weight:500;text-align:center;line-height:28px', 'ONLY ' + s.sel) + at(19, 67, 86, 12, '', bar(86, 11, c)) + at(0, 80, 124, 28, 'font-size:21px;font-weight:500;text-align:center;line-height:28px', 'HOLD ADD')), { v: meu ? 'on' : 'k', r: 14, a: `data-t="so:${f}" data-h="soma:${f}"` }); }
    o += cap(164, 348, 108, 118, col(PW, `<span style="font-size:22px;line-height:24px;margin-top:4px">${b.n}</span>`, `<span style="font-size:27px;line-height:28px">${b.on ? 'ON' : 'OFF'}</span>`), { v: b.on ? 'on' : 'off', a: 'data-t="liga"' });
    return o + cap(284, 348, 352, 118, `<span style="display:flex;align-items:center;gap:20px">${Object.entries(s.val).map(([k, v]) => `<span style="display:flex;flex-direction:column;align-items:center;line-height:1.1">${sm(k, 21, INK, 500)}<span style="font-size:42px">${v}</span></span>`).join('')}</span><span style="margin-left:8px">${chev('r', 28)}</span>`, { a: 'data-t="ajuste"' });
  },
  ajuste(s) {
    const b = s.bl.find(q => q.n === s.sel); let o = topo(EDITIT(s), SAVE) + cadeia(s, 84, 54, 'ajuste');
    o += cap(24, 160, 126, 70, PW + `<span style="line-height:25px;text-align:left"><span style="font-size:22px">${b.n}</span><br>${b.on ? 'ON' : 'OFF'}</span>`, { v: b.on ? 'on' : 'off', size: 26, a: 'data-t="liga"' });
    o += cap(162, 160, 78, 70, chev('l', 36), { a: 'data-t="modelo:-1"' }) + cap(698, 160, 78, 70, chev('r', 36), { a: 'data-t="modelo:1"' });
    o += cap(252, 160, 434, 70, at(16, 0, 290, 66, 'font-size:42px;line-height:64px', b.m) + at(306, 0, 108, 66, 'display:flex;align-items:center;justify-content:flex-end;gap:8px;font-size:22px;font-weight:500', 'ALL' + chev('r', 24)), { a: 'data-t="lista"' });
    Object.entries(s.val).forEach(([k, v], i) => { o += regua(24 + i * 224, 248, 214, 218, k, v, k === 'TIME' ? 1000 : 100); });
    return o + cap(698, 248, 78, 218, col(chev('r', 36), `<span style="margin-top:10px">${s.pag} / 2</span>`), { a: 'data-t="pagina"' });
  },
  presets(s) {
    let o = s.pega === null ? topo('PRESETS') + at(560, 28, 216, 28, `display:flex;align-items:center;justify-content:flex-end;gap:10px;font-size:22px;font-weight:500`, bar(40, 13) + 'HOLD TO MOVE') : cap(24, 14, 128, 54, 'CANCEL', { a: 'data-t="solta"' }) + T(160, 22, 460, 'TOUCH THE NEW PLACE', 28, 'center') + cap(632, 14, 144, 54, 'REMOVE', { a: 'data-t="remove"' });
    for (let i = 0; i < 15; i++) {
      const x = 24 + i % 3 * 254, y = 88 + (i / 3 | 0) * 76, n = s.nomes[i], eu = i === s.pega;
      if (!n) { o += at(x, y, 244, 62, 'border:2px dashed #A79F8A;border-radius:14px;box-sizing:border-box'); continue; }
      const q = `<span style="display:flex;align-items:center;width:100%;padding:0 8px;box-sizing:border-box;gap:8px;margin-top:-9px"><span style="width:32px;text-align:center;font-weight:500">${i + 1}</span>${sm(n, i === s.p ? 30 : 24)}</span>` + at(50, 45, 70, 12, '', s.pega === null ? bar(54, 9, i === s.p ? LIT : '#7C745F') : '');
      if (eu) o += at(x, y, 244, 62, 'border-radius:14px;background:#C9C0AB;box-shadow:inset 0 3px 5px #9a917b');
      o += cap(x, y, 244, 62, q, { v: i === s.p ? 'on' : 'k', r: 14, size: 26, cls: eu ? 'pego' : '', a: s.pega === null ? `data-t="carrega:${i}" data-h="pega:${i}"` : `data-t="${eu ? 'solta' : 'poe:' + i}"` });
    }
    return o;
  },
  nivel(s) {
    let o = topo('VOLUME AND TEMPO');
    [['PRESET LEVEL', 'level', s.level, 0, 100, ''], ['TEMPO', 'bpm', s.bpm, 40, 300, ' BPM']].forEach(([n, k, v, a, z, u], i) => {
      const y = 90 + i * 194, tap = k === 'bpm';
      o += vidro(24, y, tap ? 560 : 752, 76, T(22, 21, 260, n, 26, 'left', DIM, 500) + T(tap ? 238 : 430, 5, 300, v + sm(u, 26, DIM, 500), 50, 'right', LIT), 20);
      if (tap) o += cap(600, y - 2, 176, 72, 'TAP', { size: 32, a: 'data-t="tap"' });
      o += cap(24, y + 98, 84, 72, '&minus;', { size: 42, a: `data-t="passo:${k}:-1"` }) + cap(692, y + 98, 84, 72, '+', { size: 42, a: `data-t="passo:${k}:1"` });
      const p = (v - a) / (z - a);
      o += at(122, y + 90, 556, 92, '', `<svg width="556" height="92" style="position:absolute;left:0;top:0">${Array.from({ length: 21 }, (_, j) => `<path d="M${38 + j * 24} ${j % 5 ? 12 : 4}V24" stroke="${INK}" stroke-width="2.5"/>`).join('')}</svg>` + at(10, 46, 536, 16, `border-radius:9px;background:#2B2820;box-shadow:0 2px 0 #F6F1E3`, at(4, 4, 20 + p * 480, 8, `background:${LIT};border-radius:4px`)) + cap(4 + p * 480, 28, 68, 52, ribs(7, 28), { r: 12, cls: 'punho' }), `data-d="regua:${k}"`);
    });
    return o;
  },
};
// regua grande: valor, posicao e punho na mesma peca. Mesma acao da OG: arrastar leva ao valor, tocar em cada metade muda 1
const RX = 30; // o punho corre de RX ate w - RX
function regua(x, y, w, h, k, v, max) {
  const W = w - 4, p = RX + (W - 2 * RX) * v / max;
  let t = ''; for (let i = 0; i <= 10; i++) t += `<path d="M${RX + (W - 2 * RX) * i / 10} ${i % 5 ? 8 : 0}V18" stroke="${INK}" stroke-width="2.5"/>`;
  return cap(x, y, w, h, at(9, 9, W - 18, 96, 'border-radius:12px;background:#12110E;box-shadow:inset 0 5px 7px #000,0 2px 0 #FFFDF6', T(0, 3, W - 18, k, 23, 'center', DIM, 500) + T(0, 22, W - 18, v + (k === 'TIME' ? sm(' ms', 23, DIM, 500) : ''), 54, 'center', LIT))
    + `<svg width="${W}" height="20" style="position:absolute;left:0;top:113px">${t}</svg>` + at(14, 154, W - 28, 16, 'border-radius:9px;background:#2B2820;box-shadow:0 2px 0 #FFFDF6', at(4, 4, Math.max(0, p - 18), 8, `background:${LIT};border-radius:4px`)) + cap(p - 27, 136, 54, 50, ribs(6, 28), { r: 11, cls: 'punho' })
    + at(10, 183, 30, 30, 'font-size:32px;line-height:26px;text-align:center', '&minus;') + at(W - 40, 183, 30, 30, 'font-size:32px;line-height:26px;text-align:center', '+'), { r: 16, a: `data-t="valor:${k}" data-d="valor:${k}"` });
}
const desenha = s => TELAS[s.tela](s);

// As telas que completam a Machine, com as mesmas peças. Conteúdo: as 25 telas aprovadas em 28/12.
const GN = { // valores que correm: rótulo, mínimo, máximo, valor inicial, texto
  min: ['MIN', 0, 100, 20, v => v], max: ['MAX', 0, 100, 85, v => v],
  rec: ['REC', 0, 100, 70, v => v], loop: ['LOOP', 0, 100, 55, v => v],
  dt: ['TEMPO', 40, 300, 120, v => v + sm(' BPM', 23, DIM, 500)], dv: ['VOLUME', 0, 100, 60, v => v],
  inp: ['INPUT LEVEL', -12, 12, 0, db], usbr: ['REC LEVEL', -12, 12, 0, db], usbm: ['MONITOR LEVEL', -12, 12, 0, db],
  low: ['LOW', -12, 12, 3, db], mid: ['MID', -12, 12, -2, db], high: ['HIGH', -12, 12, 1, db], eqv: ['VOL', 0, 100, 50, v => v],
};
function db(v) { return (v > 0 ? '+' : v < 0 ? '&minus;' : '') + Math.abs(v) + sm(' dB', 23, DIM, 500); }
const GL0 = () => ({ ...Object.fromEntries(Object.entries(GN).map(([k, v]) => [k, v[3]])), vol: 1, eq: 1, drum: 0, sync: 1, half: 0, rev: 0, ldrum: 1, lsync: 1, pre: 1, modo: 2, alvo: 0, ref: 440, pat: 0, mp: 0, ctrl: ['FX2', 'DLY RVB', ''], txt: null });
const CX4 = ['CURRENT', 'QUICK PARA', 'CTRL', 'EXP'], EXPT = ['exp0', 'exp1', 'exp2', 'exp3'];
const GLT = ['I/O', 'USB', 'EXP/FS', 'DISPLAY', 'ABOUT', 'RESET'], GLK = ['gio', 'gusb', 'gfs', 'gtela', 'gsobre', 'reset'];
const abas = (n, k, sel, size = 24) => { const w = (752 - 10 * (n.length - 1)) / n.length; return n.map((t, i) => cap(24 + i * (w + 10), 84, w, 46, t, { v: i === sel ? 'on' : 'k', size, r: 12, a: `data-t="ir:${k[i]}"` })).join(''); };
const dir = (s, a, w = 128) => cap(776 - w, 14, w, 54, s, { a });
// tocar troca o valor: tecla com as duas setas
const troca = (x, y, w, h, r, v, z = 30) => cap(x, y, w, h, at(0, h > 110 ? h * .16 : 7, w - 4, 28, 'font-size:22px;line-height:28px;font-weight:500;text-align:center', r) + at(10, h > 110 ? h * .42 : 38, w - 24, 48, `display:flex;align-items:center;justify-content:space-between;font-size:${z}px`, chev('l', 24) + `<span>${v}</span>` + chev('r', 24)), { a: `data-t="troca:${r.replace(/[^A-Za-z0-9 ]/g, '')}"` });
const liga2 = (x, y, w, h, t, on, a, size = 26) => cap(x, y, w, h, t, { v: on ? 'on' : 'off', size, a: `data-t="${a}"` });
// regua pequena: rótulo e valor em cima, punho embaixo. Mesmo gesto da régua do ajuste
function curso(s, x, y, w, h, k) {
  const [r, a, z, , f] = GN[k], v = s.g[k], W = w - 4, p = RX + (W - 2 * RX) * (v - a) / (z - a), m = h < 110, vh = m ? 0 : Math.min(h - 88, 96), alto = !m && vh > 80;
  const cab = m ? T(14, 1, 130, r, 22, 'left', INK, 500) + T(W - 134, 1, 120, f(v), 26, 'right') : at(9, 9, W - 18, vh, 'border-radius:12px;background:#12110E;box-shadow:inset 0 5px 7px #000,0 2px 0 #FFFDF6', alto ? T(0, 3, W - 18, r, 23, 'center', DIM, 500) + T(0, 24, W - 18, f(v), 50, 'center', LIT) : T(12, vh / 2 - 15, 170, r, 22, 'left', DIM, 500) + T(W - 160, vh / 2 - 21, 130, f(v), 32, 'right', LIT));
  const c = m ? h - 26 : 9 + vh + (h - vh - 9) * .5 - 4; let t = ''; if (alto) for (let i = 0; i <= 10; i++) t += `<path d="M${RX + (W - 2 * RX) * i / 10} ${i % 5 ? 8 : 0}V18" stroke="${INK}" stroke-width="2.5"/>`;
  return cap(x, y, w, h, cab + (alto ? `<svg width="${W}" height="20" style="position:absolute;left:0;top:${vh + 18}px">${t}</svg>` : '') + at(14, c - 8, W - 28, 16, 'border-radius:9px;background:#2B2820;box-shadow:0 2px 0 #FFFDF6', at(4, 4, Math.max(0, p - 18), 8, `background:${LIT};border-radius:4px`)) + cap(p - 25, c - (m ? 19 : 23), 50, m ? 34 : 42, ribs(6, m ? 18 : 24), { r: 10, cls: 'punho' }) + (alto ? at(10, h - 44, 30, 30, 'font-size:32px;line-height:26px;text-align:center', '&minus;') + at(W - 40, h - 44, 30, 30, 'font-size:32px;line-height:26px;text-align:center', '+') : ''), { r: 16, a: `data-t="ger:${k}" data-d="ger:${k}"` });
}
function curva(s, x, y, w, h, k) { // em pé, para o equalizador
  const [r, a, z, , f] = GN[k], v = s.g[k], W = w - 4, y0 = 108, alt = h - y0 - 34, p = y0 + alt * (1 - (v - a) / (z - a)), c = W / 2; let t = '';
  for (let i = 0; i <= 10; i++) { const q = y0 + alt * i / 10, l = i % 5 ? 10 : 18; t += `<path d="M${c - 24 - l} ${q}H${c - 24}M${c + 24} ${q}H${c + 24 + l}" stroke="${INK}" stroke-width="2.5"/>`; }
  return cap(x, y, w, h, at(9, 9, W - 18, 72, 'border-radius:12px;background:#12110E;box-shadow:inset 0 5px 7px #000,0 2px 0 #FFFDF6', T(0, 1, W - 18, r, 22, 'center', DIM, 500) + T(0, 23, W - 18, f(v), 34, 'center', LIT)) + `<svg width="${W}" height="${h}" style="position:absolute;left:0;top:0">${t}</svg>` + at(c - 8, y0 - 12, 16, alt + 24, 'border-radius:9px;background:#2B2820;box-shadow:0 2px 0 #FFFDF6') + cap(c - 32, p - 20, 64, 38, `<span style="transform:rotate(90deg)">${ribs(4, 42)}</span>`, { r: 10, cls: 'punho' }), { r: 16, a: `data-t="gev:${k}" data-d="gev:${k}"` });
}
const TEXP = s => `EXP PEDAL &nbsp;${sm('P03-3', 30, INK, 500)}&nbsp; ${s.nomes[s.p]}`;
const G3 = (i, w = 244) => [24 + i % 3 * 254, 148 + (i / 3 | 0) * 164, w, 152];
const glob = (sel, c, d = '') => topo('GLOBAL', d) + abas(GLT, GLK, sel, 22) + c;
const LISTA = s => s.sel.startsWith('FX') ? ['Comprosso', 'Squeezer', 'Affinity Boost', 'FET Boost', 'Enhancer', 'Smart Gate', 'Fast Gate', 'AC Sim', 'Toucher', 'Crier'] : ['Sweetie', 'Recaller', 'Pure Eko', 'Analog Eko', 'Mag Eko', 'Tube Eko', 'Backmask'];
Object.assign(TELAS, {
  menu(s) {
    return topo('MENU') + [['EDIT SOUND', 'edit'], ['EXP PEDAL', 'ir:exp0'], ['TAP TEMPO', 'tap'], ['DRUM', 'ir:bateria'], ['GLOBAL', 'ir:gio'], ['LOCK SCREEN', 'ir:trava']].map(([n, a], i) => cap(24 + i % 2 * 382, 88 + (i / 2 | 0) * 128, 370, 114, n + (a === 'tap' ? ` &nbsp;<span style="font-size:44px">${s.bpm}</span>` : chev('r', 30)), { size: 34, r: 16, a: `data-t="${a}"` })).join('');
  },
  modelos(s) {
    const b = s.bl.find(q => q.n === s.sel); let o = topo(`${s.sel}: MODELS`);
    LISTA(s).forEach((n, i) => { const on = b.m === n; o += cap(24 + i % 2 * 344, 86 + (i / 2 | 0) * 77, 334, 64, `<span style="display:flex;align-items:center;width:100%;padding:0 14px;gap:14px"><span style="width:34px;font-size:24px;font-weight:500;text-align:right">${String(i + 1).padStart(2, '0')}</span>${sm(n, on ? 31 : 27)}</span>`, { v: on ? 'on' : 'k', r: 14, a: `data-t="usa:${n}"` }); });
    return o + cap(712, 86, 64, 150, `<span style="transform:rotate(90deg)">${chev('l', 34)}</span>`, { a: 'data-t="lauda"' }) + T(712, 252, 64, s.sel.startsWith('FX') ? '1 / 6' : '1 / 1', 24, 'center') + cap(712, 302, 64, 154, `<span style="transform:rotate(90deg)">${chev('r', 34)}</span>`, { a: 'data-t="lauda"' });
  },
  salvar(s) {
    const n = s.g.txt ?? s.nomes[s.p], K = (x, y, w, h, t, a, z = 32) => cap(x, y, w, h, t, { size: z, r: 11, a: `data-t="${a}"` });
    let o = cap(24, 14, 128, 54, chev('l', 24) + 'BACK', { a: 'data-t="volta"' }) + dir('SAVE', 'data-t="grava"') + K(164, 14, 62, 54, '&laquo;', 'troca:lugar') + K(236, 14, 62, 54, chev('l', 26), 'troca:lugar') + T(300, 13, 200, 'P03-3', 42, 'center') + K(502, 14, 62, 54, chev('r', 26), 'troca:lugar') + K(574, 14, 62, 54, '&raquo;', 'troca:lugar');
    o += vidro(24, 88, 752, 80, T(22, 6, 700, `${n}<span style="display:inline-block;width:4px;height:44px;background:${LIT};margin-left:6px;vertical-align:-6px"></span>`, 52, 'left', LIT), 18);
    [...'QWERTYUIOP'].forEach((c, i) => o += K(24 + i * 75.8, 186, 69, 82, c, 'tecla:' + c)); [...'ASDFGHJKL'].forEach((c, i) => o += K(99.8 + i * 75.8, 283, 69, 82, c, 'tecla:' + c)); [...'ZXCVBNM'].forEach((c, i) => o += K(175.6 + i * 75.8, 380, 69, 82, c, 'tecla:' + c));
    const e = (x, y, w, t, a, z) => cap(x, y, w, 82, t, { v: 'off', size: z || 26, r: 11, a: `data-t="${a}"` });
    return o + e(24, 283, 69, 'abc', 'troca:letra') + e(24, 380, 69, '123', 'troca:letra') + e(99.8, 380, 69, '<svg width="36" height="20" viewBox="0 0 34 20"><path d="M4 5v9h26V5" fill="none" stroke="currentColor" stroke-width="3.5"/></svg>', 'tecla: ') + e(706.2, 380, 69, '<svg width="40" height="28" viewBox="0 0 38 28"><path d="M12 4h22v20H12L3 14zM17 9l10 10M27 9L17 19" fill="none" stroke="currentColor" stroke-width="3"/></svg>', 'apaga');
  },
  exp0(s) {
    let q = ''; [['CTRL 1', 'FX2'], ['CTRL 2', 'DLY &nbsp;RVB'], ['CTRL 3', '&ndash;'], ['PARA 1', 'FX2 Gain'], ['PARA 2', 'AMP Volume'], ['PARA 3', 'AMP Tone']].forEach(([a, v], i) => { const x = 24 + (i / 3 | 0) * 372, y = 14 + i % 3 * 48; q += T(x, y + 3, 96, a, 23, 'left', DIM, 500) + T(x + 104, y, 250, v, 28, 'left', LIT); });
    q += at(24, 168, 704, 2, 'background:#4B463C') + T(24, 188, 70, 'EXP', 23, 'left', DIM, 500) + T(610, 188, 118, 'VOL ON', 23, 'right', LIT, 500);
    ['AMP Gain', 'DLY Mix', '&ndash;', '&ndash;'].forEach((v, i) => q += T(128 + i % 2 * 240, 185 + (i / 2 | 0) * 50, 230, `${sm(i + 1, 24, DIM, 500)} &nbsp;${v}`, 28, 'left', LIT));
    return topo(TEXP(s), dir('SAVE', 'data-t="salva"')) + abas(CX4, EXPT, 0) + vidro(24, 152, 752, 306, q);
  },
  exp1: s => topo(TEXP(s), dir('SAVE', 'data-t="salva"')) + abas(CX4, EXPT, 1) + [['FX 2', 'Super Drive', 'Gain'], ['AMP', 'Messe IV Lead 1', 'Volume'], ['AMP', 'Messe IV Lead 1', 'Tone']].map(([m, f, p], i) => T(24 + i * 254, 145, 244, `PARA ${i + 1}`, 28, 'center') + troca(24 + i * 254, 186, 244, 110, 'MODULE', m, 34) + T(24 + i * 254, 308, 244, f, 23, 'center', INK, 500) + troca(24 + i * 254, 350, 244, 110, 'PARAMETER', p, 34)).join(''),
  exp2(s) {
    let o = topo(TEXP(s), dir('SAVE', 'data-t="salva"')) + abas(CX4, EXPT, 2);
    for (let r = 0; r < 3; r++) { o += T(24, 176 + r * 108, 92, 'CTRL ' + (r + 1), 25); s.bl.forEach((b, i) => { const on = s.g.ctrl[r].includes(b.n); o += cap(122 + i * 73.4, 150 + r * 108, 66, 88, col(ico(b.i, 38), `<span style="font-size:21px;line-height:23px">${b.n}</span>`), { v: on ? 'on' : 'off', r: 11, a: `data-t="ctrl:${r}:${b.n}"` }); }); }
    return o;
  },
  exp3(s) {
    let o = topo(TEXP(s), dir('SAVE', 'data-t="salva"')) + abas(CX4, EXPT, 3) + T(24, 158, 90, 'TARGET', 23, 'left', INK, 500);
    for (let i = 0; i < 4; i++) o += cap(116 + i * 66, 146, 56, 54, i + 1, { v: s.g.alvo === i ? 'on' : 'k', size: 29, a: `data-t="poe1:alvo:${i}"` });
    o += liga2(392, 146, 190, 54, `VOLUME ${s.g.vol ? 'ON' : 'OFF'}`, s.g.vol, 'tog:vol', 25) + cap(594, 146, 182, 54, 'CALIBRATE' + chev('r', 22), { a: 'data-t="ir:calibrar"' });
    o += troca(24, 216, 184, 118, 'MODULE', 'AMP') + troca(24, 346, 184, 118, 'PARAMETER', 'Gain') + curso(s, 220, 216, 182, 248, 'min') + curso(s, 414, 216, 182, 248, 'max');
    return o + vidro(612, 220, 160, 116, '<svg width="160" height="116"><path d="M18 100H142M18 100V16" stroke="#6F6856" stroke-width="2.5"/><path d="M18 100L140 20" stroke="#F6EDD6" stroke-width="5" stroke-linecap="round"/></svg>', 16) + troca(608, 354, 168, 110, 'CURVE', 'Line');
  },
  calibrar: () => topo('CALIBRATE', dir('NEXT' + chev('r', 22), 'data-t="passo2"')) + vidro(24, 90, 752, 368, `<svg width="752" height="250" viewBox="0 0 420 220" style="position:absolute;left:0;top:20px"><rect x="70" y="148" width="280" height="56" rx="8" fill="#37332B" stroke="#C2BAA5" stroke-width="3"/><g transform="rotate(-24 150 140)"><rect x="66" y="112" width="288" height="26" rx="8" fill="#DED7C5" stroke="#F6EDD6" stroke-width="3"/></g><circle cx="150" cy="142" r="15" fill="#12110E" stroke="#F6EDD6" stroke-width="4"/><path d="M112 18v44M98 48l14 18 14-18" stroke="#F6EDD6" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>` + T(0, 296, 752, 'Lift the pedal fully up towards heel', 33, 'center', LIT)),
  afinador(s) {
    let q = T(0, -4, 548, 'E', 190, 'center', LIT) + at(262, 208, 24, 48, '', `<svg width="24" height="48" viewBox="0 0 20 40"><path d="M4 2v11q0 7 6 7t6-7V2M10 20v12" fill="none" stroke="${LIT}" stroke-width="2.6" stroke-linecap="round"/><circle cx="10" cy="35" r="3.6" fill="${LIT}"/></svg>`);
    q += at(34, 272, 480, 42, `border:3px solid ${LIT};border-radius:21px`, at(164, 5, 48, 26, `background:${AMB};border-radius:13px`)) + at(271, 318, 6, 14, 'background:' + LIT) + T(36, 312, 60, '&#9837;', 42, 'left', DIM, 500) + T(452, 312, 60, '&#9839;', 42, 'right', DIM, 500);
    let o = topo('TUNER') + vidro(24, 88, 548, 370, q) + T(592, 82, 184, 'REF PITCH', 22, 'center', INK, 500) + T(592, 104, 184, s.g.ref + sm(' Hz', 24, INK, 500), 48, 'center') + cap(592, 170, 87, 62, '&minus;', { size: 40, a: 'data-t="ref:-1"' }) + cap(689, 170, 87, 62, '+', { size: 40, a: 'data-t="ref:1"' });
    return o + ['THRU', 'BYPASS', 'MUTE'].map((m, i) => cap(592, 254 + i * 70, 184, 58, m, { v: s.g.modo === i ? 'on' : 'k', size: 26, a: `data-t="poe1:modo:${i}"` })).join('');
  },
  looper(s) {
    let o = cap(24, 14, 128, 54, chev('l', 24) + 'BACK', { a: 'data-t="volta"' }) + cap(164, 14, 70, 54, chev('l', 28), { a: 'data-t="preset:-1"' }) + T(238, 18, 324, `${sm('P03-3', 25, INK, 500)} &nbsp;${s.nomes[s.p]}`, 32, 'center') + cap(566, 14, 70, 54, chev('r', 28), { a: 'data-t="preset:1"' }) + dir('CLEAR', 'data-t="limpa"');
    o += vidro(24, 88, 452, 150, T(24, 14, 200, 'PLAY', 54, 'left', LIT) + T(228, 4, 200, '6.4' + sm(' s', 28, DIM, 500), 68, 'right', LIT) + at(24, 98, 404, 38, `border:3px solid ${LIT};border-radius:19px`, at(4, 4, 212, 24, `background:${AMB};border-radius:12px`)));
    o += curso(s, 492, 84, 284, 72, 'rec') + curso(s, 492, 168, 284, 72, 'loop');
    o += cap(24, 256, 72, 60, `<svg width="32" height="32"><circle cx="16" cy="16" r="12" fill="${INK}"/></svg>`, { a: 'data-t="grv"' }) + cap(106, 256, 72, 60, `<svg width="32" height="32"><path d="M8 4v24l19-12z" fill="${INK}"/></svg>`, { a: 'data-t="grv"' });
    o += liga2(190, 256, 112, 60, '1/2 SPD', s.g.half, 'tog:half', 24) + liga2(312, 256, 78, 60, 'REV', s.g.rev, 'tog:rev', 24) + liga2(400, 256, 92, 60, 'DRUM', s.g.ldrum, 'tog:ldrum', 24) + liga2(502, 256, 88, 60, 'SYNC', s.g.lsync, 'tog:lsync', 24) + cap(602, 256, 82, 60, 'PRE', { v: s.g.pre ? 'on' : 'k', size: 24, a: 'data-t="poe1:pre:1"' }) + cap(694, 256, 82, 60, 'POST', { v: s.g.pre ? 'k' : 'on', size: 24, a: 'data-t="poe1:pre:0"' });
    for (const [x, n, on, al, e] of [[24, 'REC / PLAY', 1, 'left', 64], [408, 'STOP', 0, 'right', 308]]) o += cap(x, 334, 368, 180, (on ? facetas(368, 180, e) : '') + at(22, 22, 324, 56, `font-size:46px;line-height:56px;text-align:${al}`, n) + at(22, 84, 324, 32, `font-size:23px;font-weight:500;line-height:32px;text-align:${al}`, 'TAP TO CHANGE'), { v: on ? 'luz fs' : 'fsoff fs', r: 24, a: 'data-t="troca:footswitch"' });
    return o;
  },
  bateria(s) {
    let o = topo('DRUM'); ['8Beat_1', '8Beat_2', '8Beat_3', '8Beat_4'].forEach((n, i) => o += cap(24, 84 + i * 56, 416, 47, `<span style="display:flex;align-items:center;width:100%;padding:0 14px;gap:14px"><span style="width:32px;font-weight:500;font-size:23px">0${i + 1}</span>${sm(n, 27)}</span>`, { v: s.g.pat === i ? 'on' : 'k', r: 12, a: `data-t="poe1:pat:${i}"` }));
    o += at(456, 88, 40, 212, 'border-radius:12px;background:#2B2820;box-shadow:0 2px 0 #F6F1E3') + cap(452, 88, 48, 66, `<span style="transform:rotate(90deg)">${ribs(5, 28)}</span>`, { r: 11, a: 'data-t="lauda"', cls: 'rola' });
    o += cap(516, 84, 260, 216, col(s.g.drum ? `<svg width="66" height="66"><rect x="9" y="9" width="48" height="48" rx="5" fill="currentColor"/></svg>` : `<svg width="66" height="66"><path d="M14 6v54l44-27z" fill="currentColor"/></svg>`, `<span style="font-size:42px;line-height:50px">${s.g.drum ? 'STOP' : 'PLAY'}</span>`), { v: s.g.drum ? 'on' : 'k', r: 18, a: 'data-t="tog:drum"' });
    return o + curso(s, 24, 318, 290, 148, 'dt') + curso(s, 326, 318, 290, 148, 'dv') + liga2(628, 318, 148, 148, col('<span style="font-size:23px;font-weight:500">BPM SYNC</span>', `<span style="font-size:38px">${s.g.sync ? 'ON' : 'OFF'}</span>`), s.g.sync, 'tog:sync');
  },
  gio: s => glob(0, curso(s, ...G3(0), 'inp') + troca(...G3(1), 'NO CAB MODE (L)', 'OFF', 34) + troca(...G3(2), 'NO CAB MODE (R)', 'OFF', 34) + liga2(...G3(3), col('<span style="font-size:23px;font-weight:500">GLOBAL EQ</span>', `<span style="font-size:38px">${s.g.eq ? 'ON' : 'OFF'}</span>`), s.g.eq, 'tog:eq') + cap(278, 312, 498, 152, 'OPEN GLOBAL EQ' + chev('r', 32), { size: 32, r: 16, a: 'data-t="ir:geq"' })),
  geq: s => topo('GLOBAL EQ', liga2(648, 14, 128, 54, `EQ ${s.g.eq ? 'ON' : 'OFF'}`, s.g.eq, 'tog:eq')) + curva(s, 24, 84, 178, 272, 'low') + curva(s, 212, 84, 258, 272, 'mid') + curva(s, 480, 84, 178, 272, 'high') + curva(s, 668, 84, 108, 272, 'eqv') + troca(24, 370, 178, 96, 'LOW FREQ', '100 Hz', 25) + troca(212, 370, 150, 96, 'MID FREQ', '1.0 kHz', 23) + troca(370, 370, 100, 96, 'MID Q', '0.7', 25) + troca(480, 370, 178, 96, 'HIGH FREQ', '5.0 kHz', 25),
  gusb: s => glob(1, troca(24, 148, 370, 152, 'REC MODE (L)', 'Dry', 36) + troca(406, 148, 370, 152, 'REC MODE (R)', 'Dry', 36) + curso(s, 24, 312, 370, 152, 'usbr') + curso(s, 406, 312, 370, 152, 'usbm')),
  gfs: s => glob(2, [['MODE', 'LATCH'], ['LATCH AS', 'FS3'], ['FS3 TAP', 'CTRL 1'], ['FS4 TAP', 'None'], ['SCENE SWITCH', 'OFF'], ['FS2 HOLD', 'CTRL 2']].map(([a, b], i) => troca(...G3(i), a, b, 34)).join(''), dir('LEDS' + chev('r', 22), 'data-t="ir:gled"')),
  gled: s => glob(2, [['FS1 LED', 'RED', '#F2422B'], ['FS2 LED', 'BLUE', '#3D7DFF'], ['GLOBAL LED', 'WHITE', '#fff'], ['ACTIVE LED', 'PULSE 1'], ['TAP LED', 'BLINK']].map(([a, b, c], i) => troca(...G3(i), a, (c ? `<i style="display:inline-block;width:24px;height:24px;border-radius:50%;border:2.5px solid ${INK};background:${c};vertical-align:-2px;margin-right:10px"></i>` : '') + b, 32)).join(''), dir(chev('l', 22) + 'FS', 'data-t="ir:gfs"')),
  gtela: s => glob(3, [['DISPLAY MODE', 'MODE 1'], ['LANGUAGE', 'ENGLISH'], ['COLOR', 'Gold'], ['DISPLAY TIME', 'Always On'], ['TAP TEMPO', 'PRESET']].map(([a, b], i) => troca(...G3(i), a, b, 32)).join('')),
  gsobre: () => glob(4, vidro(24, 152, 752, 306, T(0, 54, 752, 'RemapMachineV6', 66, 'center', LIT) + T(0, 150, 752, 'HSM 1.1', 32, 'center', DIM) + T(0, 236, 752, '&copy;Hotone Audio Co., Ltd. All rights reserved.', 25, 'center', DIM, 500))),
  reset: () => topo('FACTORY RESET') + vidro(24, 90, 752, 220, `<svg width="70" height="62" style="position:absolute;left:341px;top:18px"><path d="M35 4L67 58H3z" fill="none" stroke="${LIT}" stroke-width="5" stroke-linejoin="round"/><path d="M35 23v18" stroke="${LIT}" stroke-width="6" stroke-linecap="round"/><circle cx="35" cy="49" r="3.5" fill="${LIT}"/></svg>` + T(0, 90, 752, 'ALL USER DATA WILL BE LOST', 41, 'center', LIT) + T(0, 154, 752, 'ARE YOU SURE TO CONTINUE?', 28, 'center', DIM, 500)) + cap(24, 334, 370, 126, 'NO', { size: 46, r: 18, a: 'data-t="volta"' }) + cap(406, 334, 370, 126, 'YES', { size: 46, r: 18, a: 'data-t="apagaria"' }),
  trava: s => vidro(24, 24, 752, 312, `<svg width="34" height="40" style="position:absolute;left:300px;top:20px"><path d="M8 18v-6a9 9 0 0 1 18 0v6" fill="none" stroke="${LIT}" stroke-width="5"/><rect x="2" y="17" width="30" height="21" rx="4" fill="${LIT}"/></svg>` + T(346, 20, 200, 'LOCKED', 32, 'left', LIT) + T(0, 42, 752, 'P03-3', 150, 'center', LIT) + T(0, 230, 752, s.nomes[s.p], 50, 'center', DIM)) + cap(24, 356, 752, 108, col('HOLD TO UNLOCK', `<span style="margin-top:8px">${bar(260, 14)}</span>`), { size: 38, r: 18, a: 'data-t="espera" data-h="abre"' }),
});
const TITULOS = { tocar: 'Tocar', presets: 'Presets', mover: 'Presets: mover ou remover', menu: 'Menu', edit: 'Edição', ajuste: 'Ajuste do efeito', modelos: 'Modelos do bloco', nivel: 'Volume e tempo', salvar: 'Salvar', exp0: 'Pedal EXP: resumo', exp1: 'Pedal EXP: controles rápidos', exp2: 'Pedal EXP: o que cada CTRL liga', exp3: 'Pedal EXP: alvo e faixa', calibrar: 'Pedal EXP: calibrar', afinador: 'Afinador', looper: 'Looper', bateria: 'Bateria', gio: 'Global: entrada e saída', geq: 'Global: equalizador', gusb: 'Global: USB', gfs: 'Global: footswitches externos', gled: 'Global: LEDs', gtela: 'Global: tela', gsobre: 'Global: sobre', reset: 'Voltar ao padrão de fábrica', trava: 'Tela travada' };

// Liga os gestos a uma tela. Gestos iguais aos medidos na V5: tocar, segurar 0,6 s, arrastar.
function monta(raiz, diz, fez = () => { }) {
  let s = novo(), g = null, taps = []; const el = document.createElement('div'); el.className = 'tela'; raiz.append(el);
  const pinta = () => { el.innerHTML = desenha(s); };
  const esc = () => { el.style.transform = `scale(${raiz.clientWidth / 800},${raiz.clientHeight / 480})`; };
  new ResizeObserver(esc).observe(raiz); esc(); pinta();
  const bl = n => s.bl.find(b => b.n === n), lim = (v, a, z) => Math.max(a, Math.min(z, Math.round(v)));
  // telas que na V7 ainda têm o visual antigo ficam fora da demonstração
  const vai = (t, m) => { if (/^(exp|g|bateria|trava|salvar|afinador|looper|calibrar|reset)/.test(t)) { diz('ANTIGA'); return; } s.tela = t; diz(m); };
  const poe = (k, v, m) => { const z = k === 'TIME' ? 1000 : 100; (k in s.q ? s.q : s.val)[k] = lim(v, 0, z); s.mudou = true; diz(m || k); fez('valor'); };
  const nivel = (k, v) => { s[k] = k === 'bpm' ? lim(v, 40, 300) : lim(v, 0, 100); s.mudou = true; diz(k === 'bpm' ? `Tempo em ${s.bpm} BPM.` : `Volume do preset em ${s.level}.`); fez('nivel'); };
  const G = () => s.g;
  const F = {
    rapidos() { vai('rapidos', ''); },
    volta() { const de = s.tela; vai({ ajuste: 'edit', nivel: 'edit', modelos: 'ajuste', salvar: 'edit', calibrar: 'exp3', geq: 'gio', reset: 'gsobre', bateria: 'menu' }[de] || (/^(exp|g)/.test(de) ? 'menu' : 'tocar'), 'Voltou.'); s.g.txt = null; },
    salva() { s.g.txt = null; vai('salvar', 'Escolha o lugar e o nome.'); },
    presets() { vai('presets', 'Lista de presets.'); }, menu() { vai('menu', 'Menu.'); },
    lista() { vai('modelos', `Modelos do ${s.sel}.`); },
    edit() { vai('edit', 'Edição do preset.'); fez('edit'); }, ajuste() { vai('ajuste', `Ajuste do ${s.sel}.`); }, nivel() { vai('nivel', 'Volume e tempo do preset.'); },
    preset(d) { s.p = (s.p + +d + s.nomes.length) % s.nomes.length; s.mudou = false; diz(`Preset ${s.p + 1}: ${s.nomes[s.p]}.`); },
    fs(f) { const G = grupo(s, +f), on = !G.some(b => b.on); G.forEach(b => { b.on = +on; }); diz(`${fsNome(s, +f)} ${on ? 'ligado' : 'desligado'}, igual a pisar no footswitch.`); },
    bloco(n) { const ja = s.sel === n; s.sel = n; if (s.tela === 'tocar') vai('edit', `Edição, já com o ${n} escolhido.`), fez('edit'); else if (s.tela === 'edit' && ja) F.ajuste(); else diz(`${n} escolhido.`); },
    so(f) { s.bl.forEach(b => { if (b.f === +f) b.f = 0; }); bl(s.sel).f = +f; s.mudou = true; diz(`Este footswitch agora controla só o ${s.sel}.`); },
    soma(f) { bl(s.sel).f = +f; s.mudou = true; diz(`${s.sel} entrou no grupo deste footswitch.`); fez('soma'); },
    liga() { const b = bl(s.sel); b.on = +!b.on; s.mudou = true; diz(`${b.n} ${b.on ? 'ligado' : 'desligado'}.`); },
    modelo(d) { const b = bl(s.sel), M = LISTA(s); b.m = M[(M.indexOf(b.m) + +d + M.length) % M.length] || M[0]; s.mudou = true; diz(`Modelo ${b.m}.`); },
    pagina() { s.pag = 3 - s.pag; diz(`Página ${s.pag} de 2.`); },
    carrega(i) { s.p = +i; s.mudou = false; diz(`Preset ${+i + 1} carregado: ${s.nomes[i]}.`); },
    pega(i) { s.pega = +i; diz(`${s.nomes[i]} na mão. Toque no lugar novo.`); }, solta() { s.pega = null; diz('Nada mudou de lugar.'); },
    poe(i) { const at = s.nomes[s.p], n = s.nomes.map((q, j) => [q, j === s.p]), [m] = n.splice(s.pega, 1); n.splice(+i, 0, m); s.nomes = n.map(q => q[0]); s.p = n.findIndex(q => q[1]); s.pega = null; diz(`${m[0]} agora é o preset ${+i + 1}.`); fez('mover'); },
    remove() { const n = s.nomes[s.pega]; if (s.pega === s.p) { diz('Este é o preset em uso. Carregue outro antes de remover.'); return; } s.nomes.splice(s.pega, 1); if (s.p > s.pega) s.p--; s.pega = null; diz(`${n} removido deste protótipo.`); },
    ir(t) { vai(t, TITULOS[t] + '.'); }, usa(n) { bl(s.sel).m = n; s.mudou = true; vai('ajuste', `Modelo ${n}.`); },
    troca(n) { diz(`${n.toUpperCase()}: na pedaleira, tocar aqui passa para o próximo valor.`); }, lauda() { diz('Corre a lista.'); },
    tog(k) { s.g[k] = +!s.g[k]; diz(s.g[k] ? 'Ligado.' : 'Desligado.'); }, poe1(k, v) { s.g[k] = +v; diz('Escolhido.'); },
    ctrl(r, n) { const a = s.g.ctrl[r].split(' ').filter(Boolean), i = a.indexOf(n); i < 0 ? a.push(n) : a.splice(i, 1); s.g.ctrl[r] = a.join(' '); diz(`CTRL ${+r + 1} liga: ${a.join(', ') || 'nada'}.`); },
    ref(d) { s.g.ref = lim(s.g.ref + +d, 430, 450); diz(`Referência em ${s.g.ref} Hz.`); },
    tecla(c) { s.g.txt = ((s.g.txt ?? s.nomes[s.p]) + c).slice(0, 15); diz('Nome: ' + s.g.txt); }, apaga() { s.g.txt = (s.g.txt ?? s.nomes[s.p]).slice(0, -1); diz('Nome: ' + s.g.txt); },
    grava() { if (s.g.txt) s.nomes[s.p] = s.g.txt; s.g.txt = null; s.mudou = false; vai('edit', 'Preset salvo neste protótipo.'); },
    passo2() { diz('Vai para o próximo passo da calibração.'); }, limpa() { diz('Apaga a gravação do looper.'); }, grv() { diz('Controle do looper.'); }, apagaria() { diz('Na pedaleira isto apaga tudo. Aqui nada acontece.'); },
    espera() { diz('Segure até a barra encher.'); }, abre() { vai('tocar', 'Tela destravada.'); },
    passo(k, d) { nivel(k, s[k] + +d); },
    tap() { const t = performance.now(); if (t - taps.at(-1) > 2000) taps = []; taps.push(t); taps = taps.slice(-4); taps.length > 1 ? nivel('bpm', 60000 / ((t - taps[0]) / (taps.length - 1))) : diz('Continue batendo no ritmo.'); },
  };
  const faz = a => { const [n, ...r] = a.split(':'); F[n](...r); pinta(); };
  const loc = e => { const r = el.getBoundingClientRect(), k = 800 / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
  const move = (x, y) => {
    const [t, k] = g.d.split(':');
    if (t === 'bloco') {
      const dx = lim(g.x0 + x - g.x, 0, 660) - g.x0, dy = lim(g.y0 + y - g.y, 70, 226) - g.y0;
      const para = Math.min(8, lim((g.y0 + dy - 84) / 130, 0, 1) * 5 + lim((g.x0 + dx - 24) / 153, 0, 4)); g.para = para;
      g.el.style.transform = `translate(${dx}px,${dy - 12}px) scale(1.05)`; g.vaga.style.left = GX(para) + 'px'; g.vaga.style.top = GY(para) + 'px';
      [...el.querySelectorAll('.bloco')].forEach((c, i) => { if (c !== g.el) { const n = i + (i > g.de && i <= para ? -1 : i < g.de && i >= para ? 1 : 0); c.style.transform = `translate(${GX(n) - GX(i)}px,${GY(n) - GY(i)}px)`; } });
    } else if (t === 'ger' || t === 'gev') { const [, a, z] = GN[k], p = t === 'ger' ? (x - g.b0 - RX) / g.bw : 1 - (y - g.b0 - 108) / g.bw; s.g[k] = lim(a + p * (z - a), a, z); diz(`${GN[k][0]} em ${s.g[k]}.`); pinta(); }
    else if (t === 'valor') { const z = k === 'TIME' ? 1000 : 100; poe(k, (x - g.b0 - RX) / g.bw * z); pinta(); }
    else { const [a, z] = k === 'bpm' ? [40, 300] : [0, 100]; nivel(k, a + (x - 160) / 480 * (z - a)); pinta(); }
  };
  const comeca = x => {
    g.drag = true; clearTimeout(g.h); const [t, k] = g.d.split(':');
    if (t === 'bloco') { g.de = s.bl.findIndex(b => b.n === k); g.x0 = GX(g.de); g.y0 = GY(g.de); el.classList.add('arrastando'); el.querySelector('.moldura')?.remove(); g.el.classList.remove('dn'); g.el.classList.add('arr'); g.vaga = document.createElement('div'); g.vaga.className = 'vaga'; g.vaga.style.cssText += `left:${g.x0}px;top:${g.y0}px;width:140px;height:116px`; g.el.before(g.vaga); }
    if (t === 'gev') { g.b0 = g.el.offsetTop; g.bw = g.el.offsetHeight - 142; }
    if (t === 'valor' || t === 'ger') { g.b0 = g.el.offsetLeft; g.bw = g.el.offsetWidth - 4 - 2 * RX; }
  };
  el.addEventListener('pointerdown', e => {
    if (g || e.button) return; e.preventDefault(); const a = e.target.closest('[data-t],[data-d]'), [x, y] = loc(e);
    if (!a) { diz('PLANA'); return; }
    el.setPointerCapture(e.pointerId); g = { el: a, x, y, id: e.pointerId, t: a.dataset.t, d: a.dataset.d };
    if (a.classList.contains('cap')) a.classList.add('dn');
    if (a.dataset.h) { a.classList.add('enchendo'); g.h = setTimeout(() => { const h = a.dataset.h; g.feito = true; faz(h); }, 600); }
    if (g.d && !g.t) { comeca(x); move(x, y); }
  });
  el.addEventListener('pointermove', e => { if (!g || g.id !== e.pointerId || g.feito) return; const [x, y] = loc(e); if (!g.drag && g.d && Math.abs(x - g.x) + (/^(bloco|gev)/.test(g.d) ? Math.abs(y - g.y) : 0) > 9) comeca(x); if (g.drag) move(x, y); });
  const fim = (e, ok) => {
    if (!g || g.id !== e.pointerId) return; const q = g, [x] = loc(e); g = null; clearTimeout(q.h); el.classList.remove('arrastando');
    if (q.feito) return; if (!ok) { pinta(); return; }
    if (q.drag) { if (q.d.startsWith('bloco') && q.para !== undefined) { const [b] = s.bl.splice(q.de, 1); s.bl.splice(q.para, 0, b); s.sel = b.n; if (q.para !== q.de) { s.mudou = true; diz(`${b.n} foi para a posição ${q.para + 1} da cadeia.`); fez('ordem'); } else diz(`${b.n} voltou para o mesmo lugar.`); } pinta(); return; }
    if (/^ge[rv]/.test(q.t)) { const [t, k] = q.t.split(':'), [n, a, z] = GN[k], mais = t === 'ger' ? x > q.el.offsetLeft + q.el.offsetWidth / 2 : q.y < q.el.offsetTop + q.el.offsetHeight / 2; s.g[k] = lim(s.g[k] + (mais ? 1 : -1), a, z); diz(`${n} em ${s.g[k]}.`); pinta(); return; }
    if (q.t.startsWith('valor')) { const k = q.t.split(':')[1], r = q.el.offsetLeft + q.el.offsetWidth / 2; poe(k, (k in s.q ? s.q : s.val)[k] + (x < r ? -1 : 1)); pinta(); return; }
    const r = q.el.getBoundingClientRect(); if (e.clientX < r.left - 8 || e.clientX > r.right + 8 || e.clientY < r.top - 8 || e.clientY > r.bottom + 8) { pinta(); return; } faz(q.t);
  };
  el.addEventListener('pointerup', e => fim(e, true)); el.addEventListener('pointercancel', e => fim(e, false)); el.addEventListener('contextmenu', e => e.preventDefault());
  return { faz, zera() { s = novo(); pinta(); }, ir(t) { s.pega = t === 'mover' ? 4 : null; s.tela = t === 'mover' ? 'presets' : t; pinta(); }, get s() { return s; }, el };
}
