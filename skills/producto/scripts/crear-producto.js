#!/usr/bin/env node
// Crea la carpeta producto/ de un proyecto (si no existe) y la estructura de un producto:
// README con sus datos, bitácora, una carpeta por módulo y un archivo por concepto, todo en "falta".
// No pisa archivos que ya existen: se puede correr de nuevo para sumar conceptos nuevos de la estructura.
// Uso: node crear-producto.js <raíz del proyecto> <slug> "<Nombre>" [funcionalidad|nuevo] ["Cliente"]
const fs = require('fs');
const path = require('path');
const { estructura, conceptos, escribirFrontmatter, link } = require('./lib');

const [, , raiz, slug, nombre, modo = 'funcionalidad', cliente = ''] = process.argv;
if (!raiz || !slug || !nombre) {
  console.error('Uso: node crear-producto.js <raíz del proyecto> <slug> "<Nombre>" [funcionalidad|nuevo] ["Cliente"]');
  process.exit(1);
}
const d = new Date();
const hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const base = path.join(raiz, 'producto');
const dir = path.join(base, slug);
const creados = [];
const escribir = (ruta, contenido) => {
  if (fs.existsSync(ruta)) return;
  fs.mkdirSync(path.dirname(ruta), { recursive: true });
  fs.writeFileSync(ruta, contenido);
  creados.push(path.relative(raiz, ruta));
};

escribir(path.join(base, 'README.md'), `# Productos

Trabajo de producto de este proyecto, con el método de la skill \`/producto\`: los 8 módulos del curso de Product Manager (Coderhouse), un archivo por concepto y un mapa que muestra cuánto está definido cada producto.

## Cómo se lee cada producto
- \`README.md\`: qué es, en qué módulo está, el índice de conceptos y el próximo paso.
- \`M1-Actores/\` … \`M8-Comunicacion/\`: un archivo por concepto, con su desarrollo, la decisión y la evidencia.
- \`mapa.html\`: el mapa del producto (se genera, no se edita a mano).
- \`bitacora.md\`: las decisiones, con fecha.

## Productos
`);
escribir(path.join(base, '.gitignore'), 'node_modules/\n*.tmp\n');
escribir(path.join(base, '.gitattributes'), '* text=auto eol=lf\n');
const esRepoNuevo = !fs.existsSync(path.join(base, '.git'));

const meta = { producto: nombre, una_linea: '', cliente, modo, cursado_hasta: 'm8', modulo_actual: 'm1', actualizado: hoy, artifact_slug: '', artifact_url: '' };
escribir(path.join(dir, 'README.md'), `${escribirFrontmatter(meta)}
# ${nombre}

<!-- indice:inicio -->
<!-- indice:fin -->
`);
escribir(path.join(dir, 'bitacora.md'), `# Bitácora · ${nombre}\n\n- **${hoy}:** se abre el trabajo de producto con la skill \`/producto\`. Próximo paso: el outcome.\n`);

for (const c of conceptos) {
  const m = c.modulo;
  const ruta = path.join(dir, m.carpeta, c.archivo);
  const vieneDe = c.vieneDe.map((v) => link(m, v)).join(' · ') || '— (es el comienzo)';
  const alimenta = c.alimenta.map((v) => link(m, v)).join(' · ') || '— (es el final)';
  escribir(ruta, `${escribirFrontmatter({ concepto: c.id, modulo: m.id.toUpperCase(), estado: 'falta', resumen: '', actualizado: hoy })}
# ${c.nombre}

> **Qué es:** ${c.def}
> **Módulo:** ${m.nombre} · ${m.pregunta}
> **Viene de:** ${vieneDe}
> **Alimenta:** ${alimenta}

## Desarrollo

## Decisión

## Evidencia

## Preguntas abiertas
`);
}
for (const m of estructura.modulos) for (const extra of m.extras || []) {
  escribir(path.join(dir, m.carpeta, extra, 'README.md'), `# ${extra[0].toUpperCase() + extra.slice(1)} · ${nombre}\n\n- \`guia.md\`: la guía de la entrevista.\n- \`AAAA-MM-DD-<quien>.md\`: las notas de cada entrevista.\n- \`sintesis.md\`: lo que se aprendió y qué conceptos cambia.\n`);
}

const idx = path.join(base, 'README.md');
const lineaProd = `- [${nombre}](${slug}/README.md)`;
if (!fs.readFileSync(idx, 'utf8').includes(`](${slug}/README.md)`)) fs.appendFileSync(idx, lineaProd + '\n');

if (esRepoNuevo) {
  require('child_process').execSync('git init -b main -q', { cwd: base });
  console.log('Repo git nuevo en producto/ (sin remoto: el remoto se configura con el OK de Juan).');
}
console.log(creados.length ?`Creados ${creados.length} archivos en ${path.relative(raiz, dir) || dir}` : 'Ya existía todo: no se creó nada.');
