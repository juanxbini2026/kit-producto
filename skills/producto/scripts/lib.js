// Piezas comunes de los scripts de /producto: la estructura, el frontmatter de los archivos
// de concepto y la ubicación de cada concepto (de dónde viene, a qué alimenta).
const fs = require('fs');
const path = require('path');

const estructura = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'references', 'estructura.json'), 'utf8'));

// Lista plana de conceptos, en orden, con su módulo, carpeta y vecinos.
const conceptos = [];
for (const m of estructura.modulos) {
  m.niveles.forEach((nivel, ni) => nivel.forEach((c) => conceptos.push({ ...c, modulo: m, nivel: ni })));
}
for (const c of conceptos) {
  const m = c.modulo;
  const nivelArriba = c.nivel > 0 ? m.niveles[c.nivel - 1] : null;
  const nivelAbajo = c.nivel < m.niveles.length - 1 ? m.niveles[c.nivel + 1] : null;
  const mi = estructura.modulos.indexOf(m);
  const prevMod = estructura.modulos[mi - 1];
  const nextMod = estructura.modulos[mi + 1];
  c.vieneDe = nivelArriba
    ? nivelArriba.map((x) => ({ x, mod: m }))
    : prevMod ? prevMod.niveles[prevMod.niveles.length - 1].map((x) => ({ x, mod: prevMod })) : [];
  c.alimenta = nivelAbajo
    ? nivelAbajo.map((x) => ({ x, mod: m }))
    : nextMod ? nextMod.niveles[0].map((x) => ({ x, mod: nextMod })) : [];
}

function leerFrontmatter(texto) {
  const t = texto.replace(/\r\n/g, '\n');
  const m = t.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, cuerpo: t };
  const meta = {};
  for (const linea of m[1].split('\n')) {
    const i = linea.indexOf(':');
    if (i < 0) continue;
    let v = linea.slice(i + 1).trim();
    if (/^".*"$/.test(v)) v = JSON.parse(v);
    meta[linea.slice(0, i).trim()] = v;
  }
  return { meta, cuerpo: t.slice(m[0].length) };
}

function escribirFrontmatter(meta) {
  const lineas = Object.entries(meta).map(([k, v]) => `${k}: ${/[:#"]|^\s|\s$/.test(String(v)) || v === '' ? JSON.stringify(String(v)) : v}`);
  return `---\n${lineas.join('\n')}\n---\n`;
}

// Link relativo desde la carpeta de un módulo al archivo de otro concepto.
function link(desde, { x, mod }) {
  const ruta = mod.id === desde.id ? x.archivo : `../${mod.carpeta}/${x.archivo}`;
  return `[${x.nombre}](${ruta})`;
}

module.exports = { estructura, conceptos, leerFrontmatter, escribirFrontmatter, link };
