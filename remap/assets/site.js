// O montador precisa de HTTPS (crypto.subtle): quem chegar por http é levado para https
if (location.protocol === 'http:' && location.hostname.endsWith('.github.io')) location.replace('https:' + location.href.slice(5));
{
const C = window.REMAP || {}, pt = document.documentElement.lang.startsWith('pt'), $ = i => document.getElementById(i), $$ = s => document.querySelectorAll(s), L = (en, p) => pt ? p : en;
const okRepo = /^[\w.-]+\/[\w.-]+$/.test(C.repo), okForm = /^\w+$/.test(C.tally), okGoat = /^[a-z0-9-]+$/i.test(C.goatcounter);
// Contagem: um aviso curto ao GoatCounter, sem script de terceiros e sem cookie. Vai só o que está aqui; se falhar ou for bloqueado, nada muda no site
const conta = (p, extra) => { try { if (!okGoat || C.previa || navigator.webdriver || location.protocol !== 'https:') return; navigator.sendBeacon(`https://${C.goatcounter}.goatcounter.com/count?` + new URLSearchParams({ p, ...extra, rnd: Math.random().toString(36).slice(2, 7) })); } catch { } };
const evento = (nome, titulo) => conta(nome, { e: 'true', t: titulo });
// Origem: só o site de onde a pessoa veio, sem a página. Nos aplicativos ela costuma sumir, por isso o link do post leva ?de=reddit
{ let r = ''; const RD = 'https://www.reddit.com';
  try { const o = new URL(document.referrer); if (o.host && o.host !== location.host) r = /^com\.reddit\./.test(o.host) ? RD : `${o.protocol}//${o.host}`; } catch { }
  if (new URLSearchParams(location.search).get('de') === 'reddit') { r = RD; try { history.replaceState(null, '', location.pathname + location.hash); } catch { } }
  conta(location.pathname.replace(/index\.html$/, ''), { t: document.title, ...(r && { r }) }); }
const show = (sel, v) => $$(sel).forEach(e => { e.hidden = !v; }), el = (t, txt) => { const e = document.createElement(t); if (txt) e.textContent = txt; return e; };
show('[data-with-repo]', okRepo); if (okRepo) $$('a[data-repo]').forEach(a => { a.href = `https://github.com/${C.repo}${a.dataset.repo}`; });
show('[data-with-goat]', okGoat); show('[data-without-goat]', !okGoat); show('[data-with-form]', okForm); if (okForm && $('join')) $('join').href = `https://tally.so/r/${C.tally}`;

// Cada versão pronta é montada aqui mesmo, na tela da pedaleira. O nome vem de config.js e as diferenças de assets/firmware/<nome>.js
const ED = { og: 'OG', machine: 'Machine' }, base = document.querySelector('script[src*="site.js"]').src.replace(/site\.js.*$/, '');
const pronta = k => { const m = /^Remap(OG|Machine)V(\d+)$/.exec(C.montar?.[k] || ''); return m && m[1] === ED[k] ? { arq: m[0], v: m[2] } : null; };
const mb = n => (n / 1048576).toLocaleString(pt ? 'pt-BR' : 'en-US', { maximumFractionDigits: 1 }) + ' MB';
const soEmu = n => (C.soEmulador || []).includes(n);
let abre;
const botoes = () => $$('[data-baixa]').forEach(p => {
  const k = p.dataset.baixa, a = pronta(k);
  let b = p.firstChild;
  if (!a) { const s = el('span', p.closest('.ed') ? L('Coming soon', 'Em breve') : L(`${ED[k]} coming soon`, `${ED[k]} em breve`)); s.className = 'breve'; p.replaceChildren(s); return; }
  if (!b) { b = el('button', L(`Download ${ED[k]} V${a.v}`, `Baixar ${ED[k]} V${a.v}`)); b.onclick = () => abre(k); p.append(b); }
  b.className = 'bt';
  if (soEmu(a.arq) && !p.querySelector('.semteste')) { const n = el('p', L(`${ED[k]} V${a.v} hasn’t been tested on a pedal yet.`, `A ${ED[k]} V${a.v} ainda não foi testada na pedaleira.`)); n.className = 'semteste'; p.append(n); }
});
if (okRepo && !C.previa && $('rel')) fetch(`https://api.github.com/repos/${C.repo}/releases?per_page=30`).then(r => r.ok ? r.json() : Promise.reject()).then(rs => {
  const li = [];
  for (const r of rs) for (const a of r.draft ? [] : r.assets) {
    const m = /^Remap(OG|Machine)V(\d+)-builder\.html$/.exec(a.name); if (!m || !a.browser_download_url.startsWith('https://github.com/')) continue;
    const k = m[1].toLowerCase(), v = +m[2];
    const i = el('li'), q = el('a', `Remap ${m[1]} V${v}`); q.href = a.browser_download_url;
    i.append(q, `, ${new Date(r.published_at).toLocaleDateString(pt ? 'pt-BR' : 'en-US', { dateStyle: 'medium' })}, ${a.download_count.toLocaleString(pt ? 'pt-BR' : 'en-US')} ${a.download_count === 1 ? 'download' : 'downloads'}`); li.push(i);
  }
  if (li.length) { $('rel').querySelector('ul').replaceChildren(...li); $('rel').hidden = false; }
}).catch(() => { });

// A cadeia no alto da tela de efeito da OG: cada bloco abre o ajuste dele
const NOMES = ['FX1', 'FX2', 'AMP', 'NR', 'CAB', 'EQ', 'FX3', 'DLY', 'RVB'], cadeia = NOMES.map((n, b) => [17 + b * 85, 84, 85, 52, n]);
if ($('viva')) {
  const v = $('viva'), im = v.querySelector('img'), bs = cadeia.map(([x, y, w, h, n], b) => { const q = el('button'); q.setAttribute('aria-label', n); q.setAttribute('aria-pressed', b === 1); q.style.cssText = `left:${x / 8}%;top:${y / 4.8}%;width:${w / 8}%;height:${h / 4.8}%`;
    q.onclick = () => { im.src = `${base}ef${b}.webp`; bs.forEach((o, i) => o.setAttribute('aria-pressed', i === b)); $('viva-diz').textContent = L(`${n} open. The chain is still there: tap another block.`, `${n} aberto. A cadeia continua ali: toque em outro bloco.`); }; return q; });
  v.append(...bs); $('viva-diz').textContent = L('Try it: tap AMP or DLY at the top of the screen. Machine has the chain in the same place.', 'Experimente: toque em AMP ou DLY no alto da tela. Na Machine, a cadeia fica no mesmo lugar.');
  new IntersectionObserver((e, o) => { if (e.some(i => i.isIntersecting)) { o.disconnect(); NOMES.forEach((_, b) => { new Image().src = `${base}ef${b}.webp`; }); } }, { rootMargin: '300px' }).observe(v);
}

// As duas pedaleiras do topo: cada footswitch liga e desliga o efeito dele, como na pedaleira de verdade. Nunca troca de versão
$$('.ped').forEach(p => {
  const k = p.dataset.ed, on = [1, 0], im = p.querySelector('img'), pinta = () => { im.src = `${base}ped-${k}-${on.join('')}.webp`; on.forEach((v, i) => bs[i].setAttribute('aria-pressed', !!v)); };
  const bs = ['DRIVE', 'DELAY'].map((n, i) => { const b = el('button'); b.className = 'fsb f' + (i + 1); b.setAttribute('aria-label', `Remap ${ED[k]}, footswitch ${i + 1}, ${n}`); b.onclick = () => { on[i] ^= 1; pinta(); }; return b; });
  p.append(...bs); pinta(); p.addEventListener('pointerenter', () => ['00', '01', '11'].forEach(e => { new Image().src = `${base}ped-${k}-${e}.webp`; }), { once: true });
});

// Aviso de novidade: a página levanta a ponta, como um tapete, e o aviso amarelo aparece embaixo. Sai com "Ok, já vi" ou arrastando para baixo, e só volta na próxima novidade
if ($('novo') && C.aviso) {
  const N = $('novo'), id = N.dataset.id, ps = N.querySelectorAll('path'), D = N.querySelector('.novo-d'), mais = N.querySelector('.novo-mais'), calmo = matchMedia('(prefers-reduced-motion:reduce)'), FOLGA = 16;
  let a = 0, c = 1, roda = 0; // a: quanto a ponta levantou, em px; c: curva da ponta
  const alto = () => N.offsetHeight - FOLGA, pinta = () => {
    const w = N.clientWidth, h = N.offsetHeight, ys = Array.from({ length: 33 }, (_, i) => { const x = i / 32; return [x * w, Math.max(0, h - a * (1 - c * (2 * x - 1) ** 2))]; });
    N.style.clipPath = `polygon(${ys.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join()},100% 100%,0 100%)`;
    D.style.opacity = Math.min(1, Math.max(0, (a - 56) / 50)); // o texto só aparece depois da espiada
    ps.forEach(p => p.setAttribute('d', 'M' + ys.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')));
  };
  const curva = () => Math.min(.5, 12 / Math.max(1, alto()));
  const vai = (passos, fim) => { cancelAnimationFrame(roda); if (calmo.matches) { [, a, c] = passos.at(-1); pinta(); fim?.(); return; }
    let i = 0, t0 = performance.now(), a0 = a, c0 = c; const q = t => { const [ms, a1, c1, mola] = passos[i], k = Math.min(1, Math.max(0, (t - t0) / ms)), e = mola ? 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2 : k < .5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2;
      a = a0 + (a1 - a0) * e; c = c0 + (c1 - c0) * Math.min(1, e); pinta(); if (k === 1) { if (++i === passos.length) { fim?.(); return; } t0 = t; a0 = a; c0 = c; } roda = requestAnimationFrame(q); }; roda = requestAnimationFrame(q); };
  const some = () => { try { if (!C.previa) localStorage.setItem('remap-aviso', id); } catch { } const f = N.contains(document.activeElement); vai([[90, a + 6, c], [300, 0, 1]], () => { N.hidden = true; if (f) document.querySelector('.logo').focus({ preventScroll: true }); }); };
  const abreMais = v => { const h = N.offsetHeight; $('novo-m').hidden = !v; mais.setAttribute('aria-expanded', v); mais.hidden = v; a = Math.min(a, h); pinta(); };
  const chama = () => { N.hidden = false; abreMais(false); a = 0; c = 1; pinta(); const p = Math.min(52, alto() * .4); vai([[300, p, 1], [170, p * .45, 1], [170, p, 1], [170, p * .45, 1], [300, p * .6, 1], [620, alto(), curva(), 1]]); };
  N.querySelector('.novo-ok').onclick = some; N.onkeydown = e => { if (e.key === 'Escape') some(); };
  mais.onclick = () => { abreMais(true); N.querySelector('.novo-ok').focus({ preventScroll: true }); vai([[420, alto(), curva(), 1]]); };
  let y0 = null, a0 = 0, tq = 0; N.onpointerdown = e => { if (e.button || e.target.closest('button')) return; cancelAnimationFrame(roda); y0 = e.clientY; a0 = a; tq = e.timeStamp; N.setPointerCapture(e.pointerId); };
  N.onpointermove = e => { if (y0 === null) return; const d = e.clientY - y0; a = Math.max(0, Math.min(N.offsetHeight, a0 - (d > 0 ? d : d * .2))); pinta(); };
  N.onpointerup = N.onpointercancel = e => { if (y0 === null) return; const d = e.clientY - y0; y0 = null; if (e.type === 'pointerup' && (d > alto() * .35 || d > 24 && d / (e.timeStamp - tq) > .5)) some(); else vai([[320, alto(), curva(), 1]]); };
  addEventListener('resize', () => { if (!N.hidden && y0 === null) { cancelAnimationFrame(roda); a = alto(); c = curva(); pinta(); } });
  let visto = false; try { visto = !C.previa && localStorage.getItem('remap-aviso') === id; } catch { }
  if (!visto) setTimeout(() => { if (!$('montador')?.open) chama(); }, 1100);
  if (C.previa) window.REMAP_AVISO = chama;
}

if ($('shas')) {
  const vs = Object.keys(ED).map(pronta).filter(a => a && C.sha?.[a.arq]);
  $('shas').append(...vs.flatMap(a => [el('dt', a.arq + '.bin'), el('dd', C.sha[a.arq])]));
  if (vs[0]) $('cmd').textContent = `shasum -a 256 ${vs[0].arq}.bin\ncertutil -hashfile ${vs[0].arq}.bin SHA256`;
}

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
    ANTIGA: L('That screen is on the pedal, but not in this demo. You can see it in the picture further down.', 'Essa tela existe na pedaleira, mas não nesta demonstração. Você pode ver como ela é na imagem mais abaixo.'),
    PLANA: L('Flat parts only inform. Raised parts respond.', 'O que é plano só informa. O que tem relevo responde.') };
  let P, fixo = null; const sync = () => { $('hint').textContent = H[fixo || P.s.tela]; fixo = null; };
  P = monta($('lcd'), m => { if (H[m] && m === m.toUpperCase()) fixo = m; setTimeout(sync, 0); });

  sync(); botoes();

  // Montar: uma janela busca o arquivo, monta e entrega o .bin
  const M = $('montador'), diz = (t, ruim) => { $('m-diz').textContent = t; $('m-diz').className = ruim ? 'ruim' : ''; }; let qual = null, url = null, vez = 0;
  const ERRO = {
    outro: L('That isn’t Hotone’s official V2.2. Download it again with the button in step 1.', 'Esse não é o V2.2 oficial da Hotone. Baixe de novo pelo botão do passo 1.'),
    pronto: L('That file is already this Remap. You can install it as it is.', 'Esse arquivo já é esta Remap. Pode instalar do jeito que está.'),
    zip: L('This .zip can’t be read. Unzip it and choose the .bin inside.', 'Não consegui ler esse .zip. Descompacte e escolha o .bin que está dentro.'),
    velho: L('This browser is too old for this. Update it or try another one.', 'Este navegador é antigo demais para isso. Atualize ou tente outro.'),
    soma: L('The result didn’t pass the check, so nothing was saved. Reload the page and try again.', 'O resultado não passou na conferência, então nada foi salvo. Recarregue a página e tente de novo.'),
    rede: L('Couldn’t load Remap’s part. Check your connection and choose the file again.', 'Não consegui carregar a parte da Remap. Veja a conexão e escolha o arquivo de novo.') };
  const FALHA = { outro: 'escolheram um arquivo que não é o V2.2', zip: 'o .zip não abriu', velho: 'navegador antigo demais', soma: 'o resultado não passou na conferência', rede: 'a parte da Remap não carregou' }; // nomes que aparecem no painel da contagem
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
      for (;;) { const { done, value } = await l.read(); if (done) break; viva(); ps.push(value); n += value.length; if (n > 5e7) throw new Error('grande'); if (tot) barra(Math.min(1, n / tot)); }
      return new Blob(ps);
    } finally { clearTimeout(tm); }
  };
  const traz = n => window.REMAP_DIF?.[n] ? Promise.resolve() : new Promise((ok, no) => { const s = el('script'); s.src = `${base}firmware/${n}.js`; s.onload = ok; s.onerror = () => { s.remove(); no(Object.assign(new Error('rede'), { k: 'rede' })); }; document.head.append(s); });
  const usa = async f => {
    if (!qual) return; limpa(); const v = vez, q = qual, B = $('m-barra'); etapa('anda'); B.removeAttribute('value');
    try {
      if (!f) {
        diz(L('Getting the official V2.2 from Hotone…', 'Buscando o V2.2 oficial na Hotone…'));
        try { f = await busca(x => { if (v === vez) B.value = x; }); } catch { if (v !== vez) return; evento('falhou-hotone-' + q.arq, `${q.arq}: a busca na Hotone falhou`); mao(C.previa ? 'O site busca este arquivo sozinho. Só na prévia isso é bloqueado, então faça estes dois passos para testar.' : L('Couldn’t get it from Hotone automatically. Do these two steps.', 'Não deu para buscar na Hotone automaticamente. Faça estes dois passos.')); return; }
        if (v !== vez) return; B.removeAttribute('value');
      }
      diz(L('Checking and building…', 'Conferindo e montando…')); await traz(q.arq); const { out, sha } = await montaBin(f, Uint8Array.from(atob(window.REMAP_DIF[q.arq]), c => c.charCodeAt(0))); if (v !== vez) return; if (sha !== C.sha?.[q.arq]) throw Object.assign(new Error('soma'), { k: 'soma' });
      $('m-sha').textContent = L(`SHA-256 ${sha.slice(0, 8)}…${sha.slice(-8)}, the same as published.`, `SHA-256 ${sha.slice(0, 8)}…${sha.slice(-8)}, igual ao publicado.`);
      const blob = new Blob([out], { type: 'application/octet-stream' }); url = URL.createObjectURL(blob); const s = $('m-salva'); s.href = url; s.download = q.arq + '.bin'; s.textContent = L(`Save ${q.arq}.bin`, `Salvar ${q.arq}.bin`);
      $('m-salva').className = 'bt'; $('m-segue').hidden = true; etapa('ok'); diz(L(`Ready and checked, ${mb(out.length)}.`, `Pronto e conferido, ${mb(out.length)}.`)); s.focus({ preventScroll: true }); evento('montou-' + q.arq, `${q.arq}: montado na página`);
    } catch (e) { if (v !== vez) return; if (e.k !== 'pronto') evento(`falhou-${ERRO[e.k] ? e.k : 'soma'}-${q.arq}`, `${q.arq}: ${FALHA[e.k] || FALHA.soma}`); mao(ERRO[e.k] || ERRO.soma, true); }
  };
  abre = k => { qual = pronta(k); if (!qual) return; $('mt').textContent = `Remap ${ED[k]} V${qual.v}`; $('m-teste').hidden = !soEmu(qual.arq); M.showModal(); if (C.oficial) usa(); else { limpa(); mao(); } };
  M.onclose = () => limpa(); M.onclick = e => { if (e.target === M) M.close(); };
  $('m-fecha').onclick = () => M.close(); $('m-meu').onclick = () => { limpa(); mao(); $('m-arq').focus(); };
  $('m-arq').onchange = e => { const f = e.target.files[0]; if (f) usa(f); };
  const salvo = () => { $('m-salva').className = 'bt vaz'; $('m-segue').hidden = false; $('m-segue').focus({ preventScroll: true }); };
  $('m-segue').onclick = () => { M.close(); $('copia').scrollIntoView({ block: 'center' }); $('copia').firstChild.focus({ preventScroll: true }); };
  $('m-salva').onclick = e => { salvo(); if (C.previa) { e.preventDefault(); diz('O arquivo ficou pronto. A prévia não deixa salvar, o site deixa.'); return; } diz(L('Saved. Your presets come next, before you install.', 'Salvo. Antes de instalar, copie os seus presets.')); evento('baixou-' + qual.arq, `${qual.arq}: .bin baixado`); };
  for (const t of ['dragover', 'dragleave', 'drop']) addEventListener(t, e => { if (!M.open) return; e.preventDefault(); M.classList.toggle('solta', t === 'dragover'); if (t === 'drop' && e.dataTransfer.files[0]) usa(e.dataTransfer.files[0]); });

  // Corte de som em escala: 120 ms de largura
  const onda = (ms, cor) => { let d = ''; for (let i = 0; i <= 600; i++) { const t = i / 5, z = Math.abs(t - 60) < ms / 2 ? 0 : 1, y = 50 - z * (26 * Math.sin(t * 1.25) + 13 * Math.sin(t * 2.9 + 1) + 6 * Math.sin(t * 6.1)); d += (i ? 'L' : 'M') + i * 2 + ' ' + y.toFixed(1); } return `<svg viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`; };
  $('ondas').innerHTML = `<div><b>${L('Before', 'Antes')}<span>29 ms</span></b>${onda(29)}</div><div><b>Remap<span>${L('7–9 ms', '7–9 ms')}</span></b>${onda(8)}</div>`;
}
}
