// Monta o .bin no navegador: V2.2 oficial da Hotone + as diferenças da Remap. Nada é enviado.
// Formato RMP1 (tools/delta.py): "RMP1", sha256 do oficial (32), sha256 do resultado (32), insere_em u32, insere u32, diferenças em zlib.
// Desempacotar e aplicar vêm do builder_template.html do repositório remap, adaptado do HSM Studio.
window.montaBin = (() => {
  const erro = k => Object.assign(new Error(k), { k });
  const sha = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(v => v.toString(16).padStart(2, '0')).join('');
  const infla = async (b, f) => { if (typeof DecompressionStream === 'undefined') throw erro('velho'); return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream(f))).arrayBuffer()); };
  const hex = b => [...b].map(v => v.toString(16).padStart(2, '0')).join('');
  async function unzip(b) {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let fim = b.length - 22;
    while (fim >= 0 && v.getUint32(fim, true) !== 0x06054b50) fim--; if (fim < 0) throw erro('zip');
    let at = v.getUint32(fim + 16, true); const n = v.getUint16(fim + 10, true), ach = [];
    for (let i = 0; i < n; i++) {
      const nl = v.getUint16(at + 28, true), nome = new TextDecoder().decode(b.subarray(at + 46, at + 46 + nl));
      if (/\.bin$/i.test(nome) && !nome.startsWith('__MACOSX/')) ach.push([v.getUint16(at + 10, true), v.getUint32(at + 20, true), v.getUint32(at + 42, true)]);
      at += 46 + nl + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
    }
    if (ach.length !== 1) throw erro('zip');
    const [met, tam, loc] = ach[0], ini = loc + 30 + v.getUint16(loc + 26, true) + v.getUint16(loc + 28, true), d = b.subarray(ini, ini + tam);
    if (met === 0) return d.slice(); if (met !== 8) throw erro('zip'); return infla(d, 'deflate-raw');
  }
  return async (arquivo, remap) => {
    let b = new Uint8Array(await arquivo.arrayBuffer());
    if (b[0] === 0x50 && b[1] === 0x4b) try { b = await unzip(b); } catch (e) { throw e.k ? e : erro('zip'); }
    const v = new DataView(remap.buffer, remap.byteOffset), h = await sha(b), quer = hex(remap.subarray(36, 68));
    if (h === quer) throw erro('pronto'); if (h !== hex(remap.subarray(4, 36))) throw erro('outro');
    const em = v.getUint32(68, true), mais = v.getUint32(72, true), out = new Uint8Array(b.length + mais); out.set(b.subarray(0, em)); out.set(b.subarray(em), em + mais);
    const d = await infla(remap.subarray(76), 'deflate'); let i = 0, p = 0;
    const num = () => { let n = 0, s = 0, c; do { c = d[i++]; n += (c & 127) * 2 ** s; s += 7; } while (c & 128); return n; };
    while (i < d.length) { p += num(); const n = num(); out.set(d.subarray(i, i + n), p); i += n; p += n; }
    if (await sha(out) !== quer) throw erro('soma');
    return { out, sha: quer };
  };
})();
