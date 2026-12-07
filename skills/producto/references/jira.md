# Backlog a Jira (importación por CSV)

Juan usa Jira y carga el backlog **importando un CSV**. Vos generás el archivo; él lo importa. No uses la API de Jira ni pidas credenciales.

## El archivo

Guardalo al lado del PRD como `<slug>-backlog-jira.csv`:
- en UTF-8,
- separado por comas,
- con comillas dobles en los campos que tengan comas o saltos de línea.

Columnas:

| Columna | Qué va |
|---|---|
| `Issue Type` | `Epic` o `Story` (también `Task` o `Bug` si hace falta) |
| `Summary` | Título corto. En la épica, el nombre del MVP; en la historia, "US1 · La tanda" |
| `Description` | La historia ("Como…, quiero…, para…") + los criterios Gherkin + las dependencias. Saltos de línea dentro de las comillas |
| `Epic Name` | Solo en la fila de la épica |
| `Epic Link` | En cada historia, el mismo texto que el `Epic Name` (en proyectos nuevos de Jira el asistente lo mapea a `Parent`) |
| `Story Points` | La estimación de Juan. Si todavía no estimó, vacío |
| `Priority` | `Highest` (Must) · `High` (Should) · `Medium` (Could) |
| `Labels` | `mvp`, `next`, `later`. Sin espacios; varias, separadas por espacio |

Primero la fila de la épica y después las historias, en el orden del backlog.

## Cómo lo importa Juan

Explicáselo en pasos cortos, uno por vez, si es la primera vez:
1. En Jira: **Configuración (⚙) → Sistema → Importación externa → CSV**. En Jira Cloud también se llega desde el proyecto: **⋯ → Importar issues**.
2. Elegir el archivo y el proyecto de destino.
3. En el mapeo de campos, unir cada columna con su campo: `Epic Link` va a "Parent" o "Epic Link", según el tipo de proyecto.
4. Validar e importar.

Si algún campo no existe en su Jira (por ejemplo, `Story Points` en un proyecto Kanban simple), se deja sin mapear y se carga a mano después.
