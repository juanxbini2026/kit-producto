# Plantillas

Los archivos de un producto **no se escriben a mano desde cero**: los crea `scripts/crear-producto.js` a partir de `estructura.json`. Este archivo muestra cómo queda cada uno, para saber qué completar.

## Archivo de concepto (`producto/<slug>/M2-Problema/03-problema-raiz.md`)

```markdown
---
concepto: raiz
modulo: M2
estado: falta          # ok · borrador · riesgo · falta
resumen: ""            # una línea: lo que muestra el mapa y el índice
actualizado: 2026-12-06
---

# Problema raíz

> **Qué es:** El problema de fondo. Lo confirma el cliente, no el equipo.
> **Módulo:** M2 · Problema · ¿Qué problema vale resolver?
> **Viene de:** [5 porqués](02-5-porques.md)
> **Alimenta:** [JTBD](04-jtbd.md) · [Criterio de éxito](05-criterio-exito.md)

## Desarrollo
<!-- el trabajo: preguntas, framework aplicado, tablas, opciones consideradas -->

## Decisión
<!-- lo que se decidió y quién lo aprobó, con fecha -->

## Evidencia
<!-- datos, consultas, citas de entrevistas, links -->

## Preguntas abiertas
<!-- qué falta, quién lo responde, si bloquea -->
```

## README del producto

Frontmatter con `producto`, `una_linea`, `cliente`, `modo`, `cursado_hasta`, `modulo_actual`, `actualizado`, `artifact_slug` y `artifact_url`. Debajo, la intro y el **próximo paso** (a mano), y el índice entre `<!-- indice:inicio -->` y `<!-- indice:fin -->` (lo regenera `mapa-producto.js`).

## Bitácora

Una línea por decisión: `- **6 dic 2026:** qué se hizo y qué se decidió. Próximo paso: …`

## Entrevistas (`M2-Problema/entrevistas/`)

- `guia.md`: objetivo, a quién, preguntas de a una (sin mostrar soluciones), qué número buscamos.
- `AAAA-MM-DD-<quien>.md`: notas textuales de Juan, sin interpretar.
- `sintesis.md`: lo aprendido, citas que lo sostienen y qué conceptos cambia (con link a cada uno).
