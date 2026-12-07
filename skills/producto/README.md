# `/producto`: modo Product Manager

Sirve para definir **qué construir y por qué** antes de escribir código, siguiendo la trayectoria del curso de Product Manager de Coderhouse. Funciona en cualquier proyecto: con una funcionalidad de un producto que ya existe o con un producto nuevo.

Está formado por dos piezas:

| Pieza | Dónde está | Qué hace |
|---|---|---|
| La skill `producto` | `~/.claude/skills/producto/` | Guía las etapas, una por vez, y escribe los documentos |
| El agente `revisor-producto` | `~/.claude/agents/producto/` | Revisa una etapa contra lo que tiene que estar resuelto y hace de abogado del diablo. No reescribe |

## Cómo se arranca

Escribí `/producto` o pedilo con tus palabras. Por ejemplo:
- "veamos esto como PM",
- "definamos la funcionalidad",
- "¿qué necesita realmente el cliente?",
- "armemos el PRD",
- "pasemos a Jira".

También arranca sola cuando un cliente pide algo nuevo y el problema todavía no está claro.

**Si ya hay un trabajo empezado** (una carpeta `producto/<slug>/`), lo retoma: te dice en una línea dónde quedó y sigue desde ahí. Si no lo hay, crea la estructura y arranca por el outcome.

## Los dos modos

| | Funcionalidad de un producto existente | Producto nuevo |
|---|---|---|
| Profundidad | Rápida: una página por etapa | Completa: como las pre-entregas |
| Validación | Primero los datos que ya hay | Un experimento nuevo (entrevistas, prototipo, hacerlo a mano) |
| Estrategia | Liviana: North Star, inputs y un OKR | Visión, pilares, posicionamiento, North Star y OKRs |

## La trayectoria

```
Outcome → 1 Definición y actores → 2 Problema y oportunidad → 3 Validación
  → 4 Estrategia → 5 Priorización y roadmap → 6 PRD y user stories
  → Refinamiento del backlog → 7 Métricas → 8 Propuesta al cliente → Jira → construir
```

| Etapa | Módulo | Lo que queda escrito |
|---|---|---|
| Outcome | M3 y M4 | El cambio que buscamos, con un número, y sus guardias |
| 1. Definición y actores | M1 | El producto en una línea, los actores con su poder e interés, los riesgos |
| 2. Problema y oportunidad | M2 | Los 5 porqués, el JTBD, las alternativas, la guía de entrevista |
| 3. Validación | M3 | La hipótesis, el umbral fijado antes de mirar y el veredicto: seguir, pivotar o abandonar |
| 4. Estrategia | M4 | La North Star, los inputs, el OKR y lo que el producto no es |
| 5. Priorización y roadmap | M5 | MoSCoW (Must ≤ 60 %) y Now / Next / Later |
| 6. PRD y user stories | M6 | El PRD: historias con criterios Gherkin, requisitos no funcionales y el flujo |
| Refinamiento | M5 | La Definition of Ready, historias divididas, dependencias y tu estimación |
| 7. Métricas | M7 | El embudo AARRR, con el evento que mide cada paso |
| 8. Propuesta al cliente | M8 | Lo que se le presenta y lo que se le pide |

El outcome se define primero, pero su archivo vive en el M3 (`M3-Validacion/01-outcome.md`), que es el módulo del que sale: en el mapa aparece ahí.

Se puede volver atrás, y "no construir" es un resultado válido.

## Dónde vive cada producto

Al arrancar, la skill crea en la raíz del proyecto la carpeta `producto/`, con su propio repo git (para tener copia remota y portfolio), y adentro una carpeta por producto:

```
producto/
├── README.md                    ← el método y la lista de productos
└── mails-lista-vieja/
    ├── README.md                ← datos, próximo paso e índice (generado)
    ├── bitacora.md
    ├── M1-Actores/              01-producto-en-una-linea.md, 02-actores.md, …
    ├── M2-Problema/             01-pedido-solucion.md, 02-5-porques.md, 03-problema-raiz.md, …
    │   └── entrevistas/         guia.md, una nota por entrevista, sintesis.md
    ├── M3-Validacion/ … M8-Comunicacion/
    ├── jira/backlog.csv
    └── mapa.html                ← generado
```

**Cada concepto es un archivo** y siempre tiene la misma forma:
- arriba, el estado (definido, borrador, riesgo aceptado o falta) y un resumen de una línea;
- qué es el concepto, de qué concepto viene y a cuál alimenta, con links;
- Desarrollo, Decisión, Evidencia y Preguntas abiertas.

La skill recorre los conceptos en orden y los va completando con vos. Incluye el armado de las entrevistas (guía, notas y síntesis) y el descubrimiento del problema raíz (los 5 porqués como diálogo).

## El mapa del producto

Es la guía fija para estructurar cualquier producto. Muestra los 8 módulos del curso, cada uno con sus conceptos encadenados y su definición corta, y lo que se decidió en este producto. Arriba se ve **cómo se va completando el producto**: un porcentaje por módulo y uno total. **Se genera leyendo los archivos**, así que nunca queda desactualizado.

| Archivo | Qué es |
|---|---|
| `references/estructura.json` | La estructura que comparten todos los productos: módulos, conceptos, definiciones, carpetas y archivos |
| `scripts/crear-producto.js` | Crea `producto/` (y su repo) y la carpeta de un producto. Si se corre de nuevo, solo suma lo que falte |
| `scripts/mapa-producto.js` | Genera `mapa.html` y el índice del README: `node mapa-producto.js producto/<slug>` |
| `scripts/lib.js` | Piezas comunes de los dos scripts |

El mapa se publica como Artifact, siempre en la misma URL. Primer caso: [Mapa del producto · Tandas de mails](https://claude.ai/artifact/VHogwqBJedyhV9ZWUS7m9s).

## Cómo trabaja en cada etapa

1. **Concepto → aplicación → ejemplo.** Primero explica el concepto y de qué módulo sale. Después lo aplica a tu caso con los datos reales del proyecto.
2. **Datos antes que opiniones.** El umbral se fija antes de mirar los números, y los datos no se acomodan.
3. **Una decisión por mensaje.** Cierra con una sola pregunta y su recomendación. No pasa a la etapa siguiente sin tu "aprobado".
4. **Todo queda escrito** en el documento de producto: el estado de cada etapa y la bitácora con fechas.
5. **Lo que aparece en el camino** (un bug, una fricción) se anota, y vos decidís si se arregla ahora o se guarda.
6. **Los módulos que todavía no cursaste** (según `curso/cronograma.md`, si la carpeta del curso está en la máquina) los explica más y te sugiere qué leer. Sin la carpeta del curso, la skill funciona igual con `references/etapas.md`.
7. **Si le pedís un visual** ("mostrame cómo avanzamos", "un mapa de lo definido"), arma el mapa del producto o la tabla de avance por etapa.

## Commits y remoto

Cada decisión aprobada termina en un commit en `producto/` (en español). El push al remoto se consulta, como en cualquier repo.

## El revisor (`revisor-producto`)

La skill lo llama antes de pedirte el "aprobado" de una etapa importante (validación, estrategia, priorización, PRD, refinamiento). También lo podés pedir vos: "hacé de abogado del diablo" o "¿se nos escapa algo?".

Te devuelve:
1. **El veredicto:** pasa, pasa con ajustes o no pasa todavía.
2. **Lo que tiene que estar resuelto para aprobar la etapa,** punto por punto.
3. **Los sesgos que encontró.** Por ejemplo: datos acomodados, métricas que no miden valor, el pedido del cliente tomado como problema, todo marcado como Must, conclusiones sacadas de pocos casos.
4. **La coherencia** con las etapas anteriores.
5. **Las 3 preguntas** que haría un stakeholder exigente.

Solo lee: no toca los documentos.

## Del PRD a Jira y al código

1. **Refinamiento:** la skill propone cómo dividir las historias y qué depende de qué. **La estimación la ponés vos.**
2. **Roadmap** con hitos y lo que bloquea cada cosa.
3. **Etapas 7 y 8.**
4. **CSV para Jira.** Lo importás vos con el asistente de importación; los pasos están en `references/jira.md`.
5. **Construir** con las skills de desarrollo del proyecto, si las tiene (por ejemplo, en Turnos 2.0: `nueva-feature` y después `implementar-feature`).

## Lo que no hace

- **No implementa.** Si se pide construir antes de tiempo, te avisa qué etapa queda abierta y decidís vos.
- **No habla con el cliente.** Prepara lo que llevás, y para la reunión usa `/reunion` o `informe-reunion` si el proyecto los tiene.
- **No inventa datos.** Lo que no se sabe queda como pregunta abierta.

## Archivos de la skill

| Archivo | Para qué |
|---|---|
| `SKILL.md` | Las instrucciones que lee Claude |
| `references/etapas.md` | Por etapa: preguntas, framework, artefacto, qué tiene que estar resuelto para aprobarla y errores típicos |
| `references/plantilla-documento.md` | Cómo queda cada archivo: concepto, README, bitácora y entrevistas |
| `references/jira.md` | El formato del CSV y cómo se importa |

## Origen

Se creó el 6 dic 2026, después de probar la trayectoria con las tandas de mails de DEB Salón. Ese caso real está en `turnos2.0/producto/mails-lista-vieja/` (migrado desde `backend/docs/tandas-mails-producto.md` y `tandas-mails-prd.md`). El diseño del kit está en `CoderHouse/Product Manager/material/kit-producto/diseno.md`.

Si se usa en otros proyectos, la idea es pasarlo a plugin.
