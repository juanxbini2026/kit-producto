# Agentes de producto

Acá va el agente de la skill `/producto`, el modo Product Manager. La guía completa está en `~/.claude/skills/producto/README.md`.

## `revisor-producto`

**Qué hace:** le da una segunda mirada a una etapa de un trabajo de producto. Lee la carpeta de un producto (`producto/<slug>/`, un archivo por concepto), compara un módulo con lo que esa etapa tiene que tener resuelto (`~/.claude/skills/producto/references/etapas.md`) y hace de abogado del diablo.

**Cuándo se usa:**
- Lo llama la skill `/producto` antes de pedirte el "aprobado" de una etapa importante: validación, estrategia, priorización, PRD o refinamiento.
- Lo podés pedir vos: "hacé de abogado del diablo", "¿se nos escapa algo?", "revisá la etapa 5".

**Qué hay que pasarle:** la carpeta del producto y el módulo. Por ejemplo: "revisá `producto/mails-lista-vieja`, módulo M5". Si no le decís el módulo, toma el `modulo_actual` del README del producto.

**Qué devuelve,** en una página como máximo:
1. **Veredicto:** pasa, pasa con ajustes o no pasa todavía.
2. **Lo que la etapa tiene que tener resuelto,** punto por punto: ✅, ⚠️ o ❌, con la cita del documento.
3. **Abogado del diablo:** los sesgos que encuentre. Por ejemplo:
   - datos acomodados o umbral fijado después de mirar,
   - métricas que no miden valor,
   - el pedido del cliente tomado como problema,
   - decisiones tomadas por la opinión de quien tiene más poder, sin datos,
   - North Star igual a ingresos,
   - KRs que son tareas,
   - todo marcado como Must,
   - conclusiones sacadas de pocos casos,
   - supuestos que nadie verificó.
4. **Coherencia** con las etapas anteriores.
5. **Las 3 preguntas** que haría un stakeholder exigente.

**Qué no hace:** no escribe ni decide. Solo puede leer (Read, Glob, Grep).

**De dónde sale:** de `revisor-entregas`, el revisor de las pre-entregas del curso (`CoderHouse/Product Manager/.claude/agents/`).
