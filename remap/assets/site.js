{
const C = window.REMAP || {}, pt = document.documentElement.lang.startsWith('pt'), $ = i => document.getElementById(i), L = (en, p) => pt ? p : en;
const okRepo = /^[\w.-]+\/[\w.-]+$/.test(C.repo), okForm = /^\w+$/.test(C.tally), okGoat = /^[\w-]+$/.test(C.goatcounter);
const show = (sel, v) => document.querySelectorAll(sel).forEach(e => { e.hidden = !v; });
// links do código
show('[data-with-repo]', okRepo); show('[data-no-repo]', !okRepo);
if (okRepo) document.querySelectorAll('a[data-repo]').forEach(a => { a.href = `https://github.com/${C.repo}${a.dataset.repo}`; });
// cadastro
show('[data-with-form]', okForm); show('[data-no-form]', !okForm);
if (okForm && $('join')) $('join').href = `https://tally.so/r/${C.tally}`;
// downloads: lê as versões publicadas no GitHub
if (okRepo && $('rel')) fetch(`https://api.github.com/repos/${C.repo}/releases?per_page=10`).then(r => r.ok ? r.json() : Promise.reject()).then(rs => {
  if (!rs.length) return;
  $('rel').replaceChildren(...rs.map(r => {
    const d = document.createElement('div'), h = document.createElement('h3'); h.textContent = r.name || r.tag_name; d.append(h);
    const p = document.createElement('p'); p.textContent = new Date(r.published_at).toLocaleDateString(pt ? 'pt-BR' : 'en-US', { dateStyle: 'long' }); d.append(p);
    [...r.assets].sort((a, b) => /\.html$/.test(b.name) - /\.html$/.test(a.name)).forEach(a => { const q = document.createElement('p'), k = document.createElement('a'); k.href = a.browser_download_url; k.textContent = a.name; k.dataset.goatcounterClick = 'download-' + a.name; q.append(k, ` · ${(a.size / 1048576).toLocaleString(pt ? 'pt-BR' : 'en-US', { maximumFractionDigits: 1 })} MB · ${a.download_count.toLocaleString(pt ? 'pt-BR' : 'en-US')} ${a.download_count === 1 ? 'download' : 'downloads'}`); d.append(q); });
    return d;
  }));
  window.goatcounter?.bind_events?.();
}).catch(() => { });
// visitas, sem cookies
if (okGoat) { const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = `https://${C.goatcounter}.goatcounter.com/count`; document.head.append(s); }
// a pedaleira da primeira tela
if ($('lcd')) {
  const H = {
    tocar: L('Tap a footswitch on the pedal, or hold the preset name on the screen.', 'Toque num footswitch da pedaleira ou segure o nome do preset na tela.'),
    rapidos: L('Three controls you choose, without leaving the play screen. Drag one, or tap CLOSE.', 'Três controles à sua escolha, sem sair da tela de tocar. Arraste um deles ou toque em CLOSE.'),
    edit: L('Drag a block to change the order. Hold a card at the bottom corners to add the block to that footswitch.', 'Arraste um bloco para mudar a ordem. Segure um cartão dos cantos de baixo para somar o bloco àquele footswitch.'),
    ajuste: L('Drag a fader, or tap ALL to see the models.', 'Arraste um fader ou toque em ALL para ver os modelos.'),
    modelos: L('Pick a model.', 'Escolha um modelo.'),
    nivel: L('Set the preset level, or tap the tempo.', 'Ajuste o volume do preset ou bata o tempo no TAP.'),
    presets: L('Tap to load a preset. Hold one to move it.', 'Toque para carregar um preset. Segure para mudar de lugar.'),
    menu: L('Tap EDIT SOUND, or TAP TEMPO in time with the music.', 'Toque em EDIT SOUND, ou em TAP TEMPO no ritmo da música.'),
    ANTIGA: L('That screen works on the pedal but still has the older dark look, so this demo leaves it out.', 'Essa tela funciona na pedaleira, mas ainda tem o visual escuro antigo, então ficou fora desta demonstração.'),
    PLANA: L('Flat parts only inform. Raised parts respond.', 'O que é plano só informa. O que tem relevo responde.') };
  let P, fixo = null; const sync = () => { const s = P.s; $('hint').textContent = H[fixo || s.tela]; fixo = null; [1, 2].forEach(f => { const on = fsOn(s, f), b = $('fs' + f); b.classList.toggle('off', !on); b.setAttribute('aria-pressed', on); }); };
  P = monta($('lcd'), m => { if (H[m] && m === m.toUpperCase()) fixo = m; setTimeout(sync, 0); });
  [1, 2].forEach(f => { $('fs' + f).onclick = () => P.faz('fs:' + f); });
  sync();
}
}
