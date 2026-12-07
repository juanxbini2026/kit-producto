# Kit de trayectoria de producto — diseño (borrador)

_Charlado el 2026-11-21. Todavía no se creó nada: este es el diseño para retomarlo._

**Idea**: convertir la trayectoria de las pre-entregas del curso en un proceso reusable para trabajar **cualquier producto** (propio o de un cliente), con Claude guiando cada etapa.

## 1. Las piezas y qué hace cada una

| Pieza | Qué es | Rol en el kit |
|---|---|---|
| **Skill** | Instrucciones y archivos de referencia que se cargan cuando hacen falta | Guiar a Juan paso a paso. **El conocimiento va acá.** |
| **Agente** | Claude aparte, con contexto propio, que devuelve un informe | Juicio independiente (revisar, cuestionar). **El juicio va acá.** |
| **Archivos del producto** | Ficha, decisiones, bitácora | Memoria de cada producto: en qué etapa está y qué se decidió |
| **Hook** | Corre solo (por ejemplo, al abrir sesión) | Saludar con "estás en Estrategia, falta la NSM" |
| **Plugin** | Paquete de skills, agentes y hooks | Usarlo en cualquier carpeta. Vive en el monorepo `juanxbini-automations` |

Por qué no un único agente: tendría que cargar todo el conocimiento en cada llamada y no recordaría en qué etapa está cada producto.

## 2. Arquitectura propuesta (plugin)

1. **Skill orquestadora** (`/producto`): arranca o retoma un producto, dice en qué estación está, guía con preguntas y arma el artefacto con Juan.
2. **Base de conocimiento destilada**: una ficha por framework (JTBD, 5 porqués, RICE, MoSCoW, NSM, OKRs, Gherkin, AARRR, funnels…) con qué es, cuándo usarlo, cómo se hace y errores comunes. Sale de `curso/plataforma/`, **reescrita con palabras propias** (el material es de Coderhouse). La skill lee solo la ficha de la estación actual.
3. **Agentes** (dos, no más):
   - **Revisor de etapa**: generaliza al `revisor-entregas`. Puntúa el artefacto contra el gate de su etapa, sin reescribirlo.
   - **Abogado del diablo** (opcional): busca sesgo de confirmación, métricas de vanidad e hipótesis sin validar. Entra en los momentos de decisión.
4. **Estado por producto**, en la carpeta de cada producto: ficha, `decisiones.md` y bitácora con la etapa actual. Más un hook de inicio de sesión.
5. **Enganche con lo que ya existe**: `/iniciar` crea el proyecto, el roadmap alimenta `/tablero`, el pitch o la propuesta va a `/reunion` (si hay cliente).

## 3. La trayectoria (sale de PE1-PE8 + final)

```
Definición y actores → Problema y oportunidad → Validación → Estrategia
  → Priorización y roadmap → PRD y user stories → Métricas → Pitch/Propuesta → (Portfolio)
```

Cada estación tiene:
- **Entrada**: qué necesita de la anterior.
- **Preguntas y framework**.
- **Artefacto** con plantilla.
- **Gate**: los criterios de evaluación de la PE correspondiente, convertidos en checklist con peso (están en `curso/plataforma/entregas/`).
- **Arrastre**: qué pasa a la siguiente.

**Reglas que cambian respecto del curso**
- **Se puede volver atrás**: si la validación falla, se vuelve a Problema. El gate puede decir "pivotar".
- **Dos profundidades**: modo **rápido** (una página por etapa, para ideas chicas y clientes) y modo **completo** (como las PE).
- **Puede convenir no construir**: si la conclusión es "configurá una herramienta existente", también es buen trabajo de PM y se cobra como consultoría.

## 4. Flujo con un cliente — ejemplo: peluquería con ausencias

Pedido de la clienta: "que dejen seña al sacar turno, sin que yo tenga que recordarles ni gestionar ni verificar comprobantes". Es una **solución**; el kit arranca separándola del problema.

| # | Etapa | Qué pasa en el ejemplo | Sale |
|---|---|---|---|
| 0 | Arranque (`/iniciar`) | Entrevista corta, una pregunta por vez | Carpeta del producto, ficha, bitácora |
| 1 | Definición y actores | Paga la dueña; usan las clientas y las peluqueras. Terceros: Mercado Pago, WhatsApp/Instagram. Riesgo: que la seña espante clientas | Ficha de 1 página + revisor |
| 2 | Problema y oportunidad | El problema es plata perdida en horas vacías más tiempo administrativo. Job: *"Cuando una clienta reserva, quiero asegurarme de que venga o me compense, para no perder el turno ni tiempo persiguiéndola"*. Medir ausencias por semana, plata perdida y horas en comprobantes. Competencia: Booksy, AgendaPro, Calendly con cobro, **Turnos 2.0**. Decisión: construir, configurar algo existente o sumarlo a Turnos 2.0 | Problema con números + abogado del diablo |
| 3 | Validación | Concierge MVP de 2 semanas: la dueña manda un link de Mercado Pago a mano. Umbral previo (por ejemplo, >80% paga y las ausencias bajan a la mitad). Si falla: seña solo para nuevas, o recordatorio sin seña | Seguir o pivotar |
| 4 | Estrategia (liviana) | NSM: % de turnos que terminan en servicio o en seña cobrada. Inputs: tasa de pago y recordatorios confirmados. 1 OKR | Interno |
| 5 | Priorización y roadmap | **MVP**: reserva online, seña con Mercado Pago, confirmación automática del pago (sin comprobantes) y recordatorio automático. **Después**: cancelación y reembolso, reprogramación, lista de espera. **Ahora no**: fidelización, estadísticas | Roadmap → `/tablero` |
| 6 | PRD y user stories | Gherkin con bordes: "Dado que no paga en 15 min, cuando vence el plazo, entonces el turno se libera". Casos: si cancela la peluquera, ¿se devuelve la seña? ¿Y las transferencias por fuera? | Interno |
| 7 | Métricas | Ausencias, pago de la seña, abandono en el pago, horas de administración. Las mismas del paso 2, para mostrar el antes y el después | Tablero de métricas |
| 8 | Propuesta (= pitch) | Problema con números, alcance, qué no entra, plazos y presupuesto | Reunión con `/reunion` |
| → | Construcción | Stories a `/tablero`; desarrollo (agentes de Turnos 2.0 si se suma ahí). Al mes, se miden las métricas y se vuelve a la etapa que haga falta | — |

**Reuniones con la clienta**

| Reunión | Se muestra | Se le pide |
|---|---|---|
| 1. Entrevista | — | Contexto, números actuales, cómo llegan las reservas |
| 2. Problema y experimento | Problema reformulado y cuánta plata pierde | Hacer el experimento de 2 semanas |
| 3. Resultados y alcance | Qué pasó, el MVP y el roadmap | Aprobar alcance y presupuesto |
| 4+. Avances | Demos | Validar cada parte |

Las etapas 4 y 6 son trabajo interno: la clienta ve el resultado.

**Roles**
- **Juan**: habla con la clienta y decide.
- **La skill**: guía y arma los artefactos.
- **El revisor**: no deja pasar de etapa sin el gate.
- **El abogado del diablo**: entra en las decisiones de construir o no, y de seguir o pivotar.

## 5. Decisiones pendientes antes de crear

1. **Alcance de uso**: productos propios (Turnos 2.0, ideas), de clientes, o ambos. Define si hacen falta stakeholders y propuesta.
2. **Dónde vive**: plugin en `juanxbini-automations` o solo dentro de este proyecto mientras dura el curso.
3. **Cuándo**: ahora, o después de terminar las PE (las PE4-PE8 sirven de prueba real de cada estación).

**Recomendación**: plugin, arrancar por el modo rápido y probarlo con Turnos 2.0 o con la PE4 mientras se hace.

**Decidido el 6 dic 2026** (después de probar la trayectoria con las tandas de mails de DEB Salón):
1. **Alcance:** los dos, funcionalidad de un producto existente (modo rápido) y producto nuevo (modo completo).
2. **Dónde vive:** global en `~/.claude/` por ahora. Si se reusa en otros proyectos, se pasa a plugin.
3. **Cuándo:** ahora.

**Lo que se creó:**
- La skill `~/.claude/skills/producto/` (`/producto`). Contiene `SKILL.md` y tres referencias:
  - `references/etapas.md`: gates y errores típicos por etapa.
  - `references/plantilla-documento.md`.
  - `references/jira.md`: el CSV para importar en Jira.
- El agente `~/.claude/agents/producto/revisor-producto.md`: revisa una etapa contra su gate y hace de abogado del diablo. Sale de `revisor-entregas`.
- El caso de prueba real: `turnos2.0/backend/docs/tandas-mails-producto.md` y `tandas-mails-prd.md`.

## 6. Insumos ya disponibles

- `curso/plataforma/teoria/`: teoría completa por módulo, base para las fichas de frameworks.
- `curso/plataforma/entregas/`: consignas y criterios con peso, base para los gates y las plantillas.
- `.claude/agents/revisor-entregas`: punto de partida del revisor de etapa.
- Skills existentes para enganchar: `/iniciar`, `/tablero`, `/reunion`, `/guia`.
