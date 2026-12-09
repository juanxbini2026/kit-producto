# Etapas de la trayectoria de producto

Una sección por etapa. Leé solo la que está en curso.

Cada etapa trae:
- **Módulo:** de dónde sale en el curso. Si la carpeta del curso existe en esta máquina (`C:\Users\Usuario\Desktop\CoderHouse\Product Manager\`), el texto completo está en su `curso\teoria\`. Si no existe, alcanza con lo que dice este archivo.
- **Entrada:** qué necesita de la etapa anterior.
- **Preguntas y framework.**
- **Artefacto.**
- **Gate:** qué tiene que estar para aprobarla.
- **Errores típicos.**

## Índice
- Outcome
- 1. Definición y actores (M1)
- 2. Problema y oportunidad (M2)
- 3. Validación (M3)
- 4. Estrategia (M4)
- 5. Priorización y roadmap (M5)
- 6. PRD y user stories (M6)
- Refinamiento del backlog (M5, U3)
- 7. Métricas (M7)
- 8. Propuesta al cliente (M8)

---

## Outcome (M3, árbol de oportunidades; M4)

**Qué es:** el cambio de comportamiento que buscamos, con un número.
- Output es lo que hacemos: construir, mandar, lanzar.
- Outcome es lo que cambia en las personas: vuelven, reservan, arman solos.

**Preguntas:**
- ¿Quién es el usuario de esto? Puede no ser quien recibe el resultado: en DEB Salón el usuario de la herramienta de campañas es el dueño, no la gente que recibe los mails.
- ¿Qué tendría que pasar para decir que funcionó?

**Formato:** proponé 2 o 3 candidatos en una tabla (outcome / qué premia / problema) y recomendá uno. Si hace falta, separá dos niveles:
- **Producto:** lo que el sistema tiene que lograr. Es el principal.
- **Negocio:** el resultado final, que se mira al lado.

Sumale **guardias**: lo que no se puede romper mientras se mueve el outcome (costo, salud, no regalar de más).

**Dónde se guarda:** en `M3-Validacion/01-outcome.md`. Se define antes que el M1, pero en el mapa queda en el M3, que es el módulo del que sale.

**Gate:** un outcome con número y cómo se mide · guardias · elegido por Juan.

**Errores típicos:**
- Un outcome que es una feature ("tener tandas").
- Elegir la plata como outcome: la plata es una consecuencia.

## 1. Definición y actores (M1)

**Entrada:** el pedido y el outcome.

**Framework:** mapa de actores. Para cada uno: rol (paga, decide, usa, recibe, terceros), qué le importa y su **poder** sobre el resultado (matriz de Mendelow: poder × interés). En un producto nuevo, también quién paga y cómo, y los riesgos de negocio, técnicos y operativos.

**Artefacto:**
- El producto en una línea.
- Tabla de actores.
- Riesgos de entrada, escritos como cosas que se pueden medir.

**Gate:** actores con interés y poder · el riesgo principal formulado como hipótesis medible.

**Errores típicos:**
- Confundir un canal o una herramienta con un actor.
- Olvidar a quien paga o a terceros que pueden bloquear (proveedores, límites, plataformas).

## 2. Problema y oportunidad (M2)

**Entrada:** los actores.

**Frameworks:**
- **5 porqués:** desde el pedido (una solución) hasta el problema raíz. Si se hace sin el cliente, se marca como hipótesis.
- **JTBD:** "Cuando [situación], quiero [acción], para [resultado]". Tiene tres dimensiones: funcional, emocional y social. Buscá el **evento disparador**: qué pasó que hizo que lo de antes ya no alcanzara.
- **Criterio de éxito del usuario**, en números: es la semilla de la North Star.
- **Alternativas:** competencia directa, indirecta y **sustitutos**. "No hacer nada" casi siempre es la competencia más fuerte.

**Artefacto:**
- El pedido, reconocido como solución.
- Los 5 porqués.
- El problema raíz.
- El JTBD.
- Las alternativas.
- La **guía de entrevista** al cliente: una pregunta por vez, sin mostrar soluciones, buscando el disparador y los números.

**Gate:** problema raíz **confirmado por el cliente**, no por Juan · JTBD con su criterio de éxito · alternativas nombradas.

Si se avanza sin la confirmación, se escribe como **riesgo aceptado** y la entrevista queda como hito.

**Errores típicos:**
- Tomar el pedido como problema.
- Problemas genéricos ("hacer crecer el negocio").
- Describir funcionalidades en esta etapa.

## 3. Validación (M3)

**Entrada:** el problema y el riesgo principal.

**Framework:** hipótesis de valor: "Creemos que [segmento] tiene [problema]. Si ofrecemos [solución], observaremos [resultado medible] porque [insight]".
- Identificá el **supuesto más riesgoso**: el que, si es falso, hace caer todo.
- **Umbral fijado antes de mirar:** "≥ X % → seguimos · entre Y y X → probar a mano · < Y → pivotar".
- Para una funcionalidad existente, **primero los datos que ya hay**: una consulta de solo lectura que arme el embudo real. Revisá también que la medición funcione: un 0 puede ser una métrica rota, no un dato.
- Si los números no alcanzan, un experimento barato: concierge o Mago de Oz (hacerlo a mano antes de automatizar).
- **Leer el embudo (M7):** el cuello de botella es la mayor caída relativa. Hay tres causas posibles: interacción (UX), cognición (no se entiende) o valor (no conviene). La métrica dice dónde se pierde la gente, no por qué: recorré el flujo real como lo haría un usuario y anotá cada fricción.

**Artefacto:**
- La hipótesis.
- El umbral.
- Los resultados en tabla.
- La lectura.
- **El veredicto: seguir, pivotar o abandonar.**
- Los pasos baratos que siguen.

**Gate:** umbral fijado antes · números · veredicto escrito.

**Errores típicos:**
- Acomodar los datos.
- Sacar conclusiones de muestras chicas sin decirlo.
- Confundir usabilidad con valor.
- Discovery infinito: alcanza con aprender lo necesario para la próxima decisión.

## 4. Estrategia (M4)

**Entrada:** el veredicto y el outcome.

**Framework:**

| Pieza | Pregunta | Horizonte |
|---|---|---|
| Visión | ¿Adónde vamos? Una línea, con el usuario y el cambio | 2 a 3 años |
| Pilares | ¿Por qué esto y no la alternativa? Lo difícil de copiar | 1 año |
| North Star | El valor que recibe el usuario: **valor realizado**, no actividad | Años |
| Inputs | Las palancas que mueven la North Star: amplitud, profundidad, frecuencia y eficiencia | Meses |
| OKR | Objetivo cualitativo + 3 KR "de X a Y" | Trimestre |
| Boundaries | Qué no es | — |

Hay tres "juegos" que ayudan a elegir la North Star: atención, transacción y productividad. Una herramienta interna suele jugar el de productividad (trabajos completados).

**Gate:** North Star que no sea de vanidad · inputs con su valor de hoy · KRs medibles de X a Y · aprobada por Juan.

**Errores típicos:**
- La North Star es la plata.
- KRs que son tareas ("lanzar X").
- Cambiar la North Star seguido.

## 5. Priorización y roadmap (M5)

**Entrada:** la spec, la maqueta o la lista de ideas, más la estrategia.

**Framework:**
- **MoSCoW** para cortar el alcance con el cliente. Regla: los **Must ≤ 60 %** del esfuerzo.
- **RICE** si hay que comparar muchas iniciativas distintas. Con menos de 50 % de confianza, falta discovery.
- Para cada pieza: **¿de qué cuelga?** (KR o North Star) y **¿qué pasa si no la hacemos?**
- Lo que contradice un boundary va a Won't.
- El esfuerzo es una estimación tuya marcada como tal: después estima Juan.
- **Escalas de RICE con una sola convención:** cada variable con su escala escrita una vez y usada igual en toda la tabla (la confianza siempre en %, por ejemplo 100 · 80 · 50, sin mezclar con 1 · 0,8 · 0,5).
- **Score vs. prioridad final:** RICE ordena por valor pero no ve las dependencias. Lo que bloquea a otra pieza puede subir de prioridad sin tocarle el score; cada excepción al orden numérico se marca con su motivo ("habilitante", "dependencia").
- **Piezas con confianza baja:** antes del test, escribí qué resultado la adelanta, la mantiene o la replantea.

**Artefacto:**
- Tabla: # · pieza · de qué cuelga · si no la hacemos · días · MoSCoW.
- Totales por categoría.
- Backlog con dos columnas separadas: puesto por score y prioridad final (Alta, Media, Baja), con la etiqueta de cada excepción.
- Roadmap Now / Next / Later (o fases), con las **dependencias dibujadas**: flechas entre piezas y fases, no solo en texto.
- El primer experimento con usuarios sale del MVP y registra la línea base de la North Star antes de construir la fase siguiente.
- Después del piloto, RICE se recalcula con lo observado y se revisa si las habilitantes siguen en el mismo orden.
- Lo que va aparte, en otra rama o feature.

**Gate:** Must ≤ 60 % · cada pieza colgada del OKR · escalas de RICE con una sola convención · cada excepción al orden del score etiquetada · dependencias dibujadas · aprobada por Juan.

**Errores típicos:**
- Todo es Must.
- Fechas exactas en el roadmap.
- Olvidar la deuda técnica y las dependencias.
- Un backlog que no coincide con el orden del score y no dice por qué.
- Mezclar formatos de la misma variable en la tabla (80 % en una fila, 0,8 en otra).

## 6. PRD y user stories (M6)

**Entrada:** los Must.

**Framework:** PRD en cuatro bloques.
- **A. Contexto:** problema con números, usuario, OKR y North Star.
- **B. Solución:**
  - alcance y **fuera de alcance**, explícito;
  - user stories;
  - requisitos no funcionales **medibles** (rendimiento, seguridad, privacidad, límites);
  - blueprint del flujo con sus estados de **carga, vacío y error**.
- **C. Validación:** métricas, supuestos y riesgos.
- **D. Colaboración:** preguntas abiertas (quién responde, si bloquean) y referencias.

**Historias:**
- Formato "Como [rol], quiero [acción], para [beneficio]". El "para" no se omite nunca.
- Que cumplan **INVEST**.
- Criterios en **Gherkin**: Dado / Cuando / Entonces / Y.
- Incluir los **casos borde**, no solo el camino feliz.

Hacé la **pregunta de oro**: ¿hay algún punto donde el sistema necesite un dato que no tenemos?

**Artefacto:** el PRD son los archivos de `M6-Definicion/`, uno por bloque: contexto, alcance, fuera de alcance, user stories, criterios Gherkin, requisitos no funcionales, blueprint y preguntas abiertas (`references/estructura.json`). No se arma un `-prd.md` aparte. Si hay una spec vieja, queda como referencia y el PRD manda.

**Gate:** cada Must con su historia y sus criterios · 3 o más requisitos no funcionales medibles · blueprint con 2 errores y 1 estado de vacío o carga · aprobado por Juan.

**Errores típicos:**
- Historias técnicas ("como sistema quiero…").
- Criterios vagos ("rápido", "fácil").
- Solo el camino feliz.
- Olvidar los requisitos no funcionales.

## Refinamiento del backlog (M5, U3)

**Definition of Ready**, por historia:
- formato,
- criterios claros,
- dependencias resueltas,
- estimada por el equipo,
- medición definida,
- que entre en un sprint (si no, se divide).

**Cómo dividir:**
- por flujo de usuario,
- por regla de negocio,
- por nivel de esfuerzo (lo mínimo primero, las extensiones después).

**Dependencias:** de código (ramas que todavía no están en producción), de datos, de terceros y del cliente (respuestas que hacen falta antes del primer uso).

**Artefacto:**
- Tabla del backlog con épica, historias, dependencias, estimación (la pone Juan) y orden.
- Sprint goal del primer sprint, como resultado y no como lista de tareas.
- Después, el CSV para Jira (`jira.md`).

## 7. Métricas (M7)

**Framework AARRR:** adquisición, activación (el momento "aha"), retención, revenue y referidos.
- Un **funnel propio del producto**, con conversión relativa entre pasos.
- **Qué evento mide cada paso** y dónde se ve.
- Instrumentación antes de lanzar: si un evento no se registra, el paso no existe.
- Métricas accionables, no de vanidad.
- Segmentar: por fuente, dispositivo y grupo.

**Gate:** cada paso del embudo con su evento y su fuente · los KRs se pueden calcular con eso.

## 8. Propuesta al cliente (M8)

**Qué lleva:**
- el problema con números,
- qué se construye y **qué no**,
- el plan (Now / Next / Later),
- qué se le pide al cliente (decisiones, datos, tiempo).

Se escribe para alguien de afuera, sin jerga ni nombres internos (respetá las reglas de marca del proyecto). Si la entrevista de la etapa 2 sigue pendiente, se hacen en la misma reunión: **primero escuchar, después proponer**.

**Herramientas:** si el proyecto tiene `/reunion` o `informe-reunion`, se usan.
