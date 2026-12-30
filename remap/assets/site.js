{
const C = window.REMAP || {}, pt = document.documentElement.lang.startsWith('pt'), $ = i => document.getElementById(i), $$ = s => document.querySelectorAll(s), L = (en, p) => pt ? p : en;
const okRepo = /^[\w.-]+\/[\w.-]+$/.test(C.repo), okForm = /^\w+$/.test(C.tally), okGoat = /^[\w-]+$/.test(C.goatcounter);
const show = (sel, v) => $$(sel).forEach(e => { e.hidden = !v; }), el = (t, txt) => { const e = document.createElement(t); if (txt) e.textContent = txt; return e; };
show('[data-with-repo]', okRepo); if (okRepo) $$('a[data-repo]').forEach(a => { a.href = `https://github.com/${C.repo}${a.dataset.repo}`; });
show('[data-with-form]', okForm); if (okForm && $('join')) $('join').href = `https://tally.so/r/${C.tally}`;

// Cada versão pronta é montada aqui mesmo, na tela da pedaleira. O nome vem de config.js e as diferenças de assets/firmware/<nome>.js
const ED = { og: 'OG', machine: 'Machine' }, base = document.querySelector('script[src$="site.js"]').src.replace(/site\.js.*$/, '');
const pronta = k => { const m = /^Remap(OG|Machine)V(\d+)$/.exec(C.montar?.[k] || ''); return m && m[1] === ED[k] ? { arq: m[0], v: m[2] } : null; };
const mb = n => (n / 1048576).toLocaleString(pt ? 'pt-BR' : 'en-US', { maximumFractionDigits: 1 }) + ' MB';
let abre, fecha = () => { };
const botoes = () => $$('[data-baixa]').forEach(p => {
  const k = p.dataset.baixa, a = pronta(k);
  let b = p.firstChild;
  if (!a) { const s = el('span', L(`${ED[k]} coming soon`, `${ED[k]} em breve`)); s.className = 'breve'; p.replaceChildren(s); return; }
  if (!b) { b = el('button', L(`Build ${ED[k]} V${a.v}`, `Montar ${ED[k]} V${a.v}`)); b.onclick = () => abre(k); p.append(b); }
  b.className = 'bt' + (document.body.dataset.ed !== k ? ' vaz' : '');
});
if (okRepo && !C.previa && $('rel')) fetch(`https://api.github.com/repos/${C.repo}/releases?per_page=30`).then(r => r.ok ? r.json() : Promise.reject()).then(rs => {
  const li = [];
  for (const r of rs) for (const a of r.draft ? [] : r.assets) {
    const m = /^Remap(OG|Machine)V(\d+)-builder\.html$/.exec(a.name); if (!m || !a.browser_download_url.startsWith('https://github.com/')) continue;
    const k = m[1].toLowerCase(), v = +m[2];
    const i = el('li'), q = el('a', `Remap ${m[1]} V${v}`); q.href = a.browser_download_url; q.dataset.goatcounterClick = `download-${k}-v${v}`;
    i.append(q, `, ${new Date(r.published_at).toLocaleDateString(pt ? 'pt-BR' : 'en-US', { dateStyle: 'medium' })}, ${a.download_count.toLocaleString(pt ? 'pt-BR' : 'en-US')} ${a.download_count === 1 ? 'download' : 'downloads'}`); li.push(i);
  }
  if (li.length) { $('rel').querySelector('ul').replaceChildren(...li); $('rel').hidden = false; }
  window.goatcounter?.bind_events?.();
}).catch(() => { });
if (okGoat) { const s = el('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = `https://${C.goatcounter}.goatcounter.com/count`; document.head.append(s); }

// A cadeia no alto da tela de efeito da OG: cada bloco abre o ajuste dele
const NOMES = ['FX1', 'FX2', 'AMP', 'NR', 'CAB', 'EQ', 'FX3', 'DLY', 'RVB'], cadeia = (fora, pre) => NOMES.flatMap((n, b) => b === fora ? [] : [[17 + b * 85, 84, 85, 52, n, pre + b]]);
if ($('viva')) {
  const v = $('viva'), im = v.querySelector('img'), bs = cadeia(-1, '').map(([x, y, w, h, n], b) => { const q = el('button'); q.setAttribute('aria-label', n); q.setAttribute('aria-pressed', b === 1); q.style.cssText = `left:${x / 8}%;top:${y / 4.8}%;width:${w / 8}%;height:${h / 4.8}%`;
    q.onclick = () => { im.src = `${base}ef${b}.webp`; bs.forEach((o, i) => o.setAttribute('aria-pressed', i === b)); $('viva-diz').textContent = L(`${n} open. The chain is still there: tap another block.`, `${n} aberto. A cadeia continua ali: toque em outro bloco.`); }; return q; });
  v.append(...bs); $('viva-diz').textContent = L('Try it: tap AMP or DLY at the top of the screen. Machine has the chain in the same place.', 'Experimente: toque em AMP ou DLY no alto da tela. Na Machine, a cadeia fica no mesmo lugar.');
  new IntersectionObserver((e, o) => { if (e.some(i => i.isIntersecting)) { o.disconnect(); NOMES.forEach((_, b) => { new Image().src = `${base}ef${b}.webp`; }); } }, { rootMargin: '300px' }).observe(v);
}

// Primeira tela: cada footswitch liga um visual
if ($('lcd')) {
  const H = {
    tocar: L('Try it: tap DRIVE, open EDIT or hold the preset name.', 'Experimente: toque em DRIVE, abra o EDIT ou segure o nome do preset.'),
    rapidos: L('Three controls you choose, without leaving the play screen. Drag one, or tap CLOSE.', 'Três controles à sua escolha, sem sair da tela de tocar. Arraste um deles ou toque em CLOSE.'),
    edit: L('Drag a block to change the order. Hold a card at the bottom corners to add the block to that footswitch.', 'Arraste um bloco para mudar a ordem. Segure um cartão dos cantos de baixo para somar o bloco àquele footswitch.'),
    ajuste: L('Drag a fader, or tap ALL to see the models.', 'Arraste um fader ou toque em ALL para ver os modelos.'),
    modelos: L('Pick a model.', 'Escolha um modelo.'),
    nivel: L('Set the preset level, or tap the tempo.', 'Ajuste o volume do preset ou bata o tempo no TAP.'),
    presets: L('Tap to load a preset. Hold one to move it.', 'Toque para carregar um preset. Segure para mudar de lugar.'),
    menu: L('Tap EDIT SOUND, or TAP TEMPO in time with the music.', 'Toque em EDIT SOUND, ou em TAP TEMPO no ritmo da música.'),
    ANTIGA: L('That screen works on the pedal but still has the older dark look, so this demo leaves it out.', 'Essa tela funciona na pedaleira, mas ainda tem o visual escuro antigo, então ficou fora desta demonstração.'),
    PLANA: L('Flat parts only inform. Raised parts respond.', 'O que é plano só informa. O que tem relevo responde.') };
  let P, fixo = null; const sync = () => { $('hint').textContent = H[fixo || P.s.tela]; fixo = null; };
  P = monta($('lcd'), m => { if (H[m] && m === m.toUpperCase()) fixo = m; setTimeout(sync, 0); });

  // Remap OG: telas do emulador com áreas de toque [x, y, largura, altura, nome, vai para, segurar vai para]
  const go = $('lcd-og'), volta = d => [8, 8, 165, 70, L('Back', 'Voltar'), d];
  const OG = {
    play: ['og-play', L('Try it: tap DELAY +1, tap the preset name or hold it.', 'Experimente: toque em DELAY +1, toque no nome do preset ou segure.'), [[210, 112, 380, 112, L('Preset name. Tap to edit, hold for quick controls', 'Nome do preset. Toque para editar, segure para os controles rápidos'), 'edit', 'quick'], [405, 370, 385, 105, L('Footswitch 2, delay and reverb', 'Footswitch 2, delay e reverb'), 'fs2']]],
    quick: ['og-quick', L('Three controls you choose, without leaving the play screen. Tap CLOSE to go back.', 'Três controles à sua escolha, sem sair da tela de tocar. Toque em CLOSE para voltar.'), [[10, 415, 260, 62, L('Close', 'Fechar'), 'play']]],
    edit: ['og-edit', L('The whole chain, from IN to OUT. Tap the DLY block or VOL.', 'A cadeia inteira, de IN a OUT. Toque no bloco DLY ou no VOL.'), [volta('play'), [326, 230, 150, 130, L('Delay block', 'Bloco de delay'), 'effect'], [640, 230, 152, 130, 'VOL', 'level']]],
    effect: ['og-effect', L('Tap another block at the top to change pedals, or the model name to see all of them.', 'Toque em outro bloco lá em cima para trocar de pedal, ou no nome do modelo para ver todos.'), [volta('edit'), ...cadeia(7, 'e'), [300, 145, 420, 115, L('All models', 'Todos os modelos'), 'models']]],
    models: ['og-models', L('Pick a model.', 'Escolha um modelo.'), [volta('effect'), [20, 95, 710, 380, L('Choose the model Sweetie', 'Escolher o modelo Sweetie'), 'effect']]],
    level: ['og-level', L('Preset level and exact tempo, on one screen.', 'Volume do preset e tempo exato, numa tela só.'), [volta('edit')]] };
  NOMES.forEach((n, b) => { if (b !== 7) OG['e' + b] = [`ef${b}`, L(`${n}. The chain stays at the top: tap another block.`, `${n}. A cadeia continua lá em cima: toque em outro bloco.`), [volta('edit'), ...cadeia(b, 'e')]]; });
  let tela = 'play', fs2 = false; Object.values(OG).forEach(([i]) => { if (!i.startsWith('ef')) new Image().src = `${base}${i}.webp`; });
  const og = (t, foco) => {
    if (t === 'fs2') fs2 = !fs2; else tela = t; const [img, dica, areas] = OG[tela];
    go.style.backgroundImage = `url("${base}${img}${tela === 'play' && !fs2 ? '-off' : ''}.webp")`; if (document.body.dataset.ed === 'og') $('hint').textContent = dica;
    if (t === 'fs2') { go.lastChild.setAttribute('aria-pressed', fs2); return; }
    go.replaceChildren(...areas.map(([x, y, w, h, nome, vai, segura]) => {
      const b = el('button'); b.setAttribute('aria-label', nome); if (vai === 'fs2') b.setAttribute('aria-pressed', fs2); b.style.cssText = `left:${x / 8}%;top:${y / 4.8}%;width:${w / 8}%;height:${h / 4.8}%`; let tm, feito;
      if (segura) { b.onpointerdown = () => { feito = false; tm = setTimeout(() => { feito = true; og(segura); }, 600); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => clearTimeout(tm); b.oncontextmenu = e => e.preventDefault(); }
      b.onclick = e => { if (!feito) og(vai === 'e7' ? 'effect' : vai, e.detail === 0); feito = false; }; return b;
    })); if (foco) go.firstChild.focus();
  };
  // Ao entrar, um dedo aperta os dois footswitches, um de cada vez, para mostrar que eles trocam o visual
  const aperta = k => { const b = $('sel-' + k); b.classList.remove('aperta'); void b.offsetWidth; b.classList.add('aperta'); };
  let fila = [], tocou = false; const para = () => { tocou = true; fila.forEach(clearTimeout); fila = []; for (const j in ED) $('sel-' + j).classList.remove('chama'); };
  const mostra = () => { if (tocou || matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!tocou) $('sel-og').classList.add('chama'); return; } const em = (t, f) => fila.push(setTimeout(f, t)); em(900, () => aperta('og')); em(1230, () => liga('og')); em(3300, () => aperta('machine')); em(3630, () => liga('machine')); em(4400, () => $('sel-og').classList.add('chama')); };
  const liga = k => { document.body.dataset.ed = k; for (const j in ED) $('sel-' + j).setAttribute('aria-pressed', j === k); document.querySelector('meta[name=theme-color]').content = '#ffffff'; botoes(); k === 'og' ? og(tela) : sync(); };
  for (const k in ED) $('sel-' + k).onclick = () => { para(); aperta(k); fecha(); liga(k); };
  $$('[data-liga]').forEach(b => { b.onclick = () => $('sel-' + b.dataset.liga).click(); });
  for (const e of ['pointerdown', 'keydown']) $('ped').addEventListener(e, para, { capture: true });
  og('play'); liga('machine'); document.visibilityState === 'visible' ? mostra() : document.addEventListener('visibilitychange', mostra, { once: true });

  // Montar: a tela da pedaleira vira o lugar de soltar o arquivo
  const M = $('montador'), diz = (t, ruim) => { $('m-diz').textContent = t; $('m-diz').className = ruim ? 'ruim' : ''; }; let qual = null, url = null, vez = 0;
  const ERRO = {
    outro: L('That isn’t Hotone’s official V2.2. Download it again with the button in step 1.', 'Esse não é o V2.2 oficial da Hotone. Baixe de novo pelo botão do passo 1.'),
    pronto: L('That file is already this Remap. You can install it as it is.', 'Esse arquivo já é esta Remap. Pode instalar do jeito que está.'),
    zip: L('This .zip can’t be read. Unzip it and choose the .bin inside.', 'Não consegui ler esse .zip. Descompacte e escolha o .bin que está dentro.'),
    velho: L('This browser is too old for this. Update it or try another one.', 'Este navegador é antigo demais para isso. Atualize ou tente outro.'),
    soma: L('The result didn’t pass the check, so nothing was saved. Reload the page and try again.', 'O resultado não passou na conferência, então nada foi salvo. Recarregue a página e tente de novo.'),
    rede: L('Couldn’t load Remap’s part. Check your connection and choose the file again.', 'Não consegui carregar a parte da Remap. Veja a conexão e escolha o arquivo de novo.') };
  const HOT = C.oficial || 'https://www.hotone.com/support/12?expand=2'; $('m-oficial').href = $('m-volta').href = HOT;
  // etapas: anda (buscando e montando), mao (a pessoa escolhe o arquivo), ok (pronto para salvar)
  const etapa = e => { M.className = e; }; let corta = null;
  const limpa = () => { vez++; corta?.abort(); corta = null; $('m-arq').value = ''; if (url) URL.revokeObjectURL(url); url = null; };
  const mao = (t, ruim) => { etapa('mao'); diz(t || L('The file stays on your computer.', 'O arquivo não sai do seu computador.'), ruim); };
  const busca = async barra => {
    const c = corta = new AbortController(); let tm; const viva = () => { clearTimeout(tm); tm = setTimeout(() => c.abort(), 20000); }; viva();
    try {
      const r = await fetch(C.oficial, { signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer' }); if (!r.ok) throw new Error('http');
      const tot = +r.headers.get('content-length') || 0, ps = [], l = r.body.getReader(); let n = 0;
      for (;;) { const { done, value } = await l.read(); if (done) break; viva(); ps.push(value); n += value.length; if (tot) barra(Math.min(1, n / tot)); }
      return new Blob(ps);
    } finally { clearTimeout(tm); }
  };
  const traz = n => window.REMAP_DIF?.[n] ? Promise.resolve() : new Promise((ok, no) => { const s = el('script'); s.src = `${base}firmware/${n}.js`; s.onload = ok; s.onerror = () => { s.remove(); no(Object.assign(new Error('rede'), { k: 'rede' })); }; document.head.append(s); });
  const usa = async f => {
    if (!qual) return; limpa(); const v = vez, q = qual, B = $('m-barra'); etapa('anda'); B.removeAttribute('value');
    try {
      if (!f) {
        diz(L('Getting the official V2.2 from Hotone…', 'Buscando o V2.2 oficial na Hotone…'));
        try { f = await busca(x => { if (v === vez) B.value = x; }); } catch { if (v === vez) mao(C.previa ? 'O site busca este arquivo sozinho. Só na prévia isso é bloqueado, então faça estes dois passos para testar.' : L('Couldn’t get it from Hotone automatically. Do these two steps.', 'Não deu para buscar na Hotone automaticamente. Faça estes dois passos.')); return; }
        if (v !== vez) return; B.removeAttribute('value');
      }
      diz(L('Checking and building…', 'Conferindo e montando…')); await traz(q.arq); const out = await montaBin(f, Uint8Array.from(atob(window.REMAP_DIF[q.arq]), c => c.charCodeAt(0))); if (v !== vez) return;
      const blob = new Blob([out], { type: 'application/octet-stream' }); url = URL.createObjectURL(blob); const s = $('m-salva'); s.href = url; s.download = q.arq + '.bin'; s.textContent = L(`Save ${q.arq}.bin`, `Salvar ${q.arq}.bin`);
      etapa('ok'); diz(L(`Ready and checked, ${mb(out.length)}.`, `Pronto e conferido, ${mb(out.length)}.`)); s.focus({ preventScroll: true }); window.goatcounter?.count?.({ path: 'montou-' + q.arq, event: true });
    } catch (e) { if (v === vez) mao(ERRO[e.k] || ERRO.soma, true); }
  };
  abre = k => { para(); qual = pronta(k); if (!qual) return; if (document.body.dataset.ed !== k) liga(k); $('mt').textContent = `Remap ${ED[k]} V${qual.v}`; M.hidden = false; document.body.classList.add('montando'); $('hint').textContent = L('Installing erases your presets. Back them up before you install.', 'Instalar apaga os seus presets. Faça a cópia antes de instalar.'); $('mt').focus({ preventScroll: true }); const r = M.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) M.scrollIntoView({ block: 'center' }); if (C.oficial) usa(); else { limpa(); mao(); } };
  fecha = foco => { if (M.hidden) return; limpa(); M.hidden = true; document.body.classList.remove('montando'); if (foco) document.querySelector(`.ed [data-baixa=${document.body.dataset.ed}] button`)?.focus(); document.body.dataset.ed === 'og' ? og(tela) : sync(); };
  $('m-fecha').onclick = () => fecha(true); M.onkeydown = e => { if (e.key === 'Escape') fecha(true); }; $('m-meu').onclick = () => { limpa(); mao(); $('m-arq').focus(); };
  $('m-arq').onchange = e => { const f = e.target.files[0]; if (f) usa(f); };
  $('m-salva').onclick = e => { if (C.previa) { e.preventDefault(); diz('O arquivo ficou pronto. A prévia não deixa salvar, o site deixa.'); return; } diz(L('Saved. Next, back up the pedal: see the install steps below.', 'Salvo. Agora faça a cópia da pedaleira: veja os passos abaixo.')); window.goatcounter?.count?.({ path: 'salvou-' + qual.arq, event: true }); };
  for (const t of ['dragover', 'dragleave', 'drop']) addEventListener(t, e => { if (M.hidden) return; e.preventDefault(); M.classList.toggle('solta', t === 'dragover'); if (t === 'drop' && e.dataTransfer.files[0]) usa(e.dataTransfer.files[0]); });

  // Comparar: o fader revela um visual ou o outro
  const f = $('fader'), r = f.querySelector('input'); r.oninput = () => f.style.setProperty('--x', r.value + '%');
  $$('.abas button').forEach(b => { b.onclick = () => { $$('.abas button').forEach(c => c.setAttribute('aria-pressed', c === b)); $$('.par').forEach(p => { p.hidden = p.dataset.v !== b.dataset.v; }); }; });

  // Corte de som em escala: 120 ms de largura
  const onda = (ms, cor) => { let d = ''; for (let i = 0; i <= 600; i++) { const t = i / 5, z = Math.abs(t - 60) < ms / 2 ? 0 : 1, y = 50 - z * (26 * Math.sin(t * 1.25) + 13 * Math.sin(t * 2.9 + 1) + 6 * Math.sin(t * 6.1)); d += (i ? 'L' : 'M') + i * 2 + ' ' + y.toFixed(1); } return `<svg viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`; };
  $('ondas').innerHTML = `<div><b>${L('Before', 'Antes')}<span>29 ms</span></b>${onda(29)}</div><div><b>Remap<span>${L('7–9 ms', '7–9 ms')}</span></b>${onda(8)}</div>`;
}
}
