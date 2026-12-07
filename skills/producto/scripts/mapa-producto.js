#!/usr/bin/env node
// Genera el mapa del producto leyendo sus archivos de concepto: los 8 módulos, cómo se encadenan
// sus conceptos y cuánto está completo cada uno. También actualiza el índice del README del producto.
// Uso: node mapa-producto.js <raíz del proyecto>/producto/<slug>
const fs = require('fs');
const path = require('path');
const { estructura, conceptos, leerFrontmatter } = require('./lib');

const [, , dir] = process.argv;
if (!dir || !fs.existsSync(path.join(dir, 'README.md'))) {
  console.error('Uso: node mapa-producto.js <carpeta del producto> (la que tiene el README.md)');
  process.exit(1);
}
const readmePath = path.join(dir, 'README.md');
const datos = leerFrontmatter(fs.readFileSync(readmePath, 'utf8')).meta;
const salida = path.join(dir, 'mapa.html');
const valores = {};
const faltantes = [];
for (const c of conceptos) {
  const ruta = path.join(dir, c.modulo.carpeta, c.archivo);
  if (!fs.existsSync(ruta)) { faltantes.push(`${c.modulo.carpeta}/${c.archivo}`); continue; }
  const { meta } = leerFrontmatter(fs.readFileSync(ruta, 'utf8'));
  valores[c.id] = { estado: meta.estado || 'falta', valor: meta.resumen || '' };
}
if (faltantes.length) console.warn('Faltan archivos (corré crear-producto.js para sumarlos):', faltantes.join(', '));

const ESTADOS = {
  ok: { txt: 'Definido', peso: 1, cls: 'ok' },
  borrador: { txt: 'Borrador', peso: 0.5, cls: 'bo' },
  riesgo: { txt: 'Riesgo aceptado', peso: 0.5, cls: 'ri' },
  falta: { txt: 'Falta', peso: 0, cls: 'fa' },
};
const est = (e) => ESTADOS[e] || ESTADOS.falta;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cursadoIdx = estructura.modulos.findIndex((m) => m.id === (datos.cursado_hasta || 'm8'));

const resumen = estructura.modulos.map((m, i) => {
  const cs = m.niveles.flat();
  const puntos = cs.reduce((a, c) => a + est((valores[c.id] || {}).estado).peso, 0);
  const pct = Math.round((puntos / cs.length) * 100);
  return { m, pct, leer: cursadoIdx >= 0 && i > cursadoIdx, actual: datos.modulo_actual === m.id };
});
const total = Math.round(resumen.reduce((a, r) => a + r.pct, 0) / resumen.length);

const tarjetaModulo = (r) => `
  <a class="mod ${r.actual ? 'actual' : ''}" href="#${r.m.id}">
    <div class="modtop"><b>${esc(r.m.nombre)}</b>${r.leer ? '<span class="leer">leer</span>' : ''}</div>
    <div class="q">${esc(r.m.pregunta)}</div>
    <div class="bar"><i style="width:${r.pct}%"></i></div>
    <div class="pct">${r.pct} %${r.actual ? ' · acá estamos' : ''}</div>
    <div class="q">Entrega: ${esc(r.m.entrega)}</div>
  </a>`;

const concepto = (c) => {
  const v = valores[c.id] || {};
  const e = est(v.estado);
  return `<div class="c ${e.cls}">
    <div class="ctop"><b>${esc(c.nombre)}</b><span class="st ${e.cls}">${e.txt}</span></div>
    <div class="def">${esc(c.def)}</div>
    ${v.valor ? `<div class="val">${esc(v.valor)}</div>` : ''}
  </div>`;
};

const seccion = (r) => `
  <section id="${r.m.id}" class="${r.actual ? 'actual' : ''}">
    <div class="shead">
      <h2>${esc(r.m.nombre)}${r.leer ? ' <span class="leer">leer</span>' : ''}</h2>
      <div class="pct">${r.pct} %</div>
    </div>
    <div class="q">${esc(r.m.pregunta)} → entrega: <b>${esc(r.m.entrega)}</b></div>
    ${r.m.niveles.map((nivel) => `<div class="nivel">${nivel.map(concepto).join('')}</div>`).join('<div class="flecha">↓</div>')}
  </section>`;

const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mapa del producto · ${esc(datos.producto)}</title>
<style>
:root{--t:#1f2328;--s:#57606a;--m:#8c959f;--b:#d8dee4;--bg:#fff;--soft:#f6f8fa;--ac:#6639ba;
--ok:#1a7f37;--okb:#dafbe1;--bo:#9a6700;--bob:#fff8c5;--ri:#bc4c00;--rib:#fff1e5;--fa:#8c959f;--fab:#f6f8fa}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--t);background:var(--bg);line-height:1.5}
main{max-width:1060px;margin:0 auto;padding:24px 16px 48px}
h1{font-size:24px;font-weight:600;margin:0}h2{font-size:18px;font-weight:600;margin:0}
.sub{color:var(--s);margin:4px 0 16px}
.total{display:flex;align-items:center;gap:12px;margin:8px 0 20px}.total .bar{flex:1;height:10px}
.mods{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
@media(max-width:760px){.mods{grid-template-columns:repeat(2,1fr)}}
.mod{display:block;border:1px solid var(--b);border-radius:12px;padding:10px 12px;color:inherit;text-decoration:none;background:var(--bg)}
.mod:hover{border-color:var(--m)}.mod.actual,section.actual{border-color:var(--ac);box-shadow:0 0 0 1px var(--ac)}
.modtop{display:flex;justify-content:space-between;align-items:center;gap:6px}
.q{color:var(--s);font-size:13px}.pct{font-size:13px;color:var(--s);margin-top:2px}
.bar{height:6px;background:var(--soft);border-radius:6px;overflow:hidden;margin-top:6px;border:1px solid var(--b)}
.bar i{display:block;height:100%;background:var(--ac)}
.leer{font-size:11px;background:#fff8c5;color:#7d4e00;border-radius:6px;padding:1px 6px;font-weight:500}
.cadena{color:var(--s);font-size:13px;margin:14px 0 6px}
.leyenda{display:flex;flex-wrap:wrap;gap:10px;font-size:12px;margin:0 0 24px}
section{border:1px solid var(--b);border-radius:12px;padding:16px;margin:16px 0;scroll-margin-top:12px}
.shead{display:flex;justify-content:space-between;align-items:baseline}
.nivel{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:12px}
.flecha{text-align:center;color:var(--m);margin-top:6px}
.c{flex:1 1 220px;max-width:330px;border:1px solid var(--b);border-radius:10px;padding:8px 10px;background:var(--bg)}
.c.ok{border-color:#4ac26b;background:var(--okb)}.c.bo{border-color:#d4a72c;background:var(--bob)}
.c.ri{border-color:#fb8f44;background:var(--rib)}.c.fa{border-style:dashed}
.ctop{display:flex;justify-content:space-between;gap:6px;align-items:baseline}
.st{font-size:11px;border-radius:6px;padding:1px 6px;white-space:nowrap}
.st.ok{color:var(--ok);background:#fff}.st.bo{color:var(--bo);background:#fff}.st.ri{color:var(--ri);background:#fff}.st.fa{color:var(--fa);background:#fff;border:1px solid var(--b)}
.def{font-size:12px;color:var(--s);margin-top:2px}
.val{font-size:13px;margin-top:6px;padding-top:6px;border-top:1px solid rgba(0,0,0,.08)}
footer{color:var(--m);font-size:12px;margin-top:24px}
</style></head><body><main>
<h1>Mapa del producto · ${esc(datos.producto)}</h1>
<div class="sub">${esc(datos.una_linea || '')}${datos.cliente ? ` · ${esc(datos.cliente)}` : ''} · modo ${esc(datos.modo || 'funcionalidad')} · actualizado ${esc(datos.actualizado || '')}</div>
<div class="total"><b>El producto, ${total} % definido</b><div class="bar"><i style="width:${total}%"></i></div></div>
<div class="mods">${resumen.map(tarjetaModulo).join('')}</div>
<div class="cadena">Cada módulo responde una pregunta y le entrega algo al siguiente. Si uno falla, se vuelve al anterior.</div>
<div class="leyenda">
<span class="st ok" style="border:1px solid #4ac26b">Definido</span><span class="st bo" style="border:1px solid #d4a72c">Borrador</span>
<span class="st ri" style="border:1px solid #fb8f44">Riesgo aceptado</span><span class="st fa">Falta</span><span class="leer">leer</span> = módulo todavía no cursado
</div>
${resumen.map(seccion).join('')}
<footer>Generado con la skill /producto (scripts/mapa-producto.js) desde los archivos de ${esc(path.basename(path.resolve(dir)))}/.</footer>
</main></body></html>`;

fs.writeFileSync(salida, html);

// Índice del README del producto: por módulo, cada concepto con link a su archivo, estado y resumen.
const MARCA_I = '<!-- indice:inicio -->';
const MARCA_F = '<!-- indice:fin -->';
const ICONO = { ok: '✅ definido', borrador: '✏️ borrador', riesgo: '⚠️ riesgo aceptado', falta: '⬜ falta' };
const lineas = [MARCA_I, `**${total} % definido** · mapa: ${datos.artifact_url || '`mapa.html`'}`];
for (const r of resumen) {
  lineas.push('', `### ${r.m.nombre} · ${r.pct} %${r.leer ? ' · leer' : ''}${r.actual ? ' · **acá estamos**' : ''}`);
  lineas.push(`${r.m.pregunta} → entrega: ${r.m.entrega}`, '', '| Concepto | Estado | Resumen |', '|---|---|---|');
  for (const c of r.m.niveles.flat()) {
    const v = valores[c.id] || {};
    lineas.push(`| [${c.nombre}](${r.m.carpeta}/${c.archivo}) | ${ICONO[v.estado] || ICONO.falta} | ${String(v.valor || '').replace(/\|/g, '/')} |`);
  }
}
lineas.push(MARCA_F);
let readme = fs.readFileSync(readmePath, 'utf8').replace(/\r\n/g, '\n');
const i = readme.indexOf(MARCA_I);
const f = readme.indexOf(MARCA_F);
if (i >= 0 && f > i) {
  readme = readme.slice(0, i) + lineas.join('\n') + readme.slice(f + MARCA_F.length);
  fs.writeFileSync(readmePath, readme);
}
console.log(`Mapa generado: ${salida} · ${total} % definido`);
console.log(resumen.map((r) => `${r.m.id} ${r.pct}%`).join(' · '));
