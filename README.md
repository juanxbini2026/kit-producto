# Kit de producto

Un método estándar para hacer **Product Management** con Claude Code: definir qué construir y por qué antes de escribir código, en cualquier proyecto y para cualquier producto, ya sea una funcionalidad de un producto existente o un producto nuevo.

El método sale del curso de Product Manager de Coderhouse: 8 módulos, del descubrimiento del problema a la propuesta al cliente. Se convirtió en herramientas que Claude usa para guiar cada etapa, una decisión por vez, con la aprobación de quien hace de PM.

## Qué hay adentro

| Pieza | Tipo | Qué hace |
|---|---|---|
| [`producto`](skills/producto/README.md) | Skill (`/producto`) | Conduce la trayectoria: outcome → actores → problema → validación → estrategia → priorización → PRD → refinamiento → métricas → propuesta → Jira |
| [`revisor-producto`](agents/producto/README.md) | Agente | Revisa un módulo contra su gate y hace de abogado del diablo. No reescribe |

Las skills y los agentes nuevos del kit se suman en `skills/` y `agents/`, y se listan en esta tabla.

## Cómo queda un producto

Cada proyecto tiene una carpeta `producto/` (con su propio repo git) y, adentro, una carpeta por producto:

```
producto/
└── <slug>/
    ├── README.md          ← datos, próximo paso e índice (generado)
    ├── bitacora.md
    ├── M1-Actores/        un archivo por concepto: producto en una línea, actores, poder × interés, riesgos
    ├── M2-Problema/       pedido = solución, 5 porqués, problema raíz, JTBD, … y entrevistas/
    ├── M3-Validacion/     outcome, hipótesis, supuesto más riesgoso, umbral, experimento, veredicto
    ├── M4-Estrategia/     visión, pilares, boundaries, North Star, inputs, objetivo, KR, KPI
    ├── M5-Priorizacion/   piezas, MoSCoW, Must, roadmap, backlog, dependencias, estimación
    ├── M6-Definicion/     contexto del PRD, alcance, user stories, Gherkin, NFR, blueprint, preguntas abiertas
    ├── M7-Metricas/       AARRR, funnel, eventos, cuello de botella, loops
    ├── M8-Comunicacion/   storytelling, propuesta, pedido al cliente, negociación
    ├── jira/backlog.csv
    └── mapa.html          ← el mapa del producto (generado)
```

Cada archivo de concepto tiene la misma forma:
- su estado (definido, borrador, riesgo aceptado o falta) y un resumen de una línea;
- qué es el concepto, de cuál viene y a cuál alimenta;
- Desarrollo, Decisión, Evidencia y Preguntas abiertas.

El **mapa del producto** se genera leyendo esos archivos. Muestra los 8 módulos con sus conceptos encadenados y cuánto está definido cada uno, así que se ve el producto completándose.

La estructura (módulos, conceptos, definiciones y archivos) vive en [`skills/producto/references/estructura.json`](skills/producto/references/estructura.json) y es la misma para todos los productos.

## Instalar

1. Cloná el repo donde quieras.
2. Corré `instalar.ps1`. Crea en `~/.claude/skills/` y `~/.claude/agents/` un enlace (junction) a cada carpeta del repo, sin pedir permisos de administrador. El repo queda como la única fuente: lo que se edita en `~/.claude` se edita en el repo.
3. Abrí Claude Code en cualquier proyecto y escribí `/producto`.

```powershell
powershell -ExecutionPolicy Bypass -File instalar.ps1
```

## Scripts

Están en Node, sin dependencias:

| Script | Qué hace |
|---|---|
| `skills/producto/scripts/crear-producto.js <raíz> <slug> "<Nombre>" [funcionalidad\|nuevo] ["Cliente"]` | Crea `producto/`, con su repo, y la estructura de un producto. Si se corre de nuevo, solo suma lo que falte |
| `skills/producto/scripts/mapa-producto.js <raíz>/producto/<slug>` | Genera `mapa.html` y el índice del README del producto |

## Documentación

- [Guía de uso de la skill](skills/producto/README.md)
- [El agente revisor](agents/producto/README.md)
- [Etapas: preguntas, frameworks, gates y errores típicos](skills/producto/references/etapas.md)
- [Diseño del kit y decisiones](docs/diseno.md)

## Historia

Empezó el 6 dic 2026, aplicando el curso a un caso real: una herramienta de campañas de mails para un salón de belleza. Ese primer caso definió la forma de trabajar: concepto, aplicación y ejemplo; datos antes que opiniones; una decisión por vez.
