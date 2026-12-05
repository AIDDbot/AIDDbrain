# Metodología AIDD · SDLC guiado por specs

> **Estado: alfa.** Modelo experimental de AI-Driven Development basado en SDD (Spec-Driven Development), en su variante Spec-anchored. Independiente del proyecto, la tecnología y el harness.

> El modelo de documentos del ciclo de vida: entidades, relaciones, identificadores, estados y frontmatter.
> Este documento concreta el SDLC Spec-anchored dentro del [modelo documental](foundation.md) de AIDD.
> **Este documento manda en el ámbito de este SDLC.** Si otro procedimiento de este SDLC dice otra cosa, gana este.
> Las partes marcadas con 🧪 están en experimento. El desglose y las plantillas de cada documento llegan después.

## 1. Entidades

| Entidad | Qué es | Vida |
|---|---|---|
| **Intent** | El porqué: un problema del usuario o una necesidad técnica. | Temporal: se cierra cuando el problema está resuelto. |
| **Spec** | El cómo: una parte del sistema, con sus límites, sus datos y sus reglas. | Permanente: vive con el código. Cada intent que la crea o la reabre abre un ciclo de estados. No tiene número de versión: el ciclo se identifica por su intent. |
| **Requisito EARS** | La regla: un comportamiento concreto de una spec, con la sintaxis EARS. Es un criterio de la sección Verificación de la spec. | Permanente, dentro de su spec. |
| **Archivo `.feature`** | La prueba: los escenarios de un requisito, en Gherkin. El Gherkin **no se ejecuta**: el código de las pruebas se genera directamente a partir de él. | Permanente. |
| **Escenario** | Un caso concreto (Given / When / Then) dentro de un `.feature`. | Permanente. |

### Encaje en el modelo documental

- Las specs vivas, sus requisitos EARS y los escenarios `.feature` son Project assets de Knowledge.
- Los tests y las evals ejecutables son Project assets de Automation.
- Los intents y los informes de cada ciclo son Change assets, aunque el informe viva junto a la spec.
- La verificación es una actividad transversal. El modelo documental no exige `.feature` para todas las metodologías; este SDLC concreta cuándo se crean y actualizan.

## 2. Relaciones

```mermaid
graph LR
    Intent[Intent] -->|origina o cambia 0..N| Spec[Spec]
    Spec -->|define 0..9| Req[Requisito EARS]
    Req -->|se describe en 0..1| Feature[Archivo .feature]
    Feature -->|contiene 1..N| Scenario[Escenario]
    Spec -.->|agrupa 0..N| Feature
```

| Relación | Cardinalidad | Nota |
|---|---|---|
| Intent → Spec | 0..N en los dos sentidos | **Es el núcleo del modelo.** El impacto decide cuántas specs (sección 3). Un intent puede cambiar varias specs. Una spec cambia con muchos intents a lo largo del tiempo. |
| Spec → Requisito EARS | 0..9 | Una spec técnica no tiene requisitos. El máximo de 9 obliga a hacer specs pequeñas. |
| Requisito EARS → `.feature` | 0..1 | Cada requisito tiene, como máximo, un `.feature`. |
| Spec → `.feature` | 0..N | 🧪 En experimento. Solo un intent `feat` con impacto `medium` o `high` crea `.feature` (sección 3). |
| `.feature` → Escenario | 1..N | Un `.feature` tiene al menos un escenario. |

## 3. Impacto y tipo

Dos campos del intent deciden qué documentos hacen falta:

- El **impacto** (`impact`) decide cuántas specs.
- El **tipo** (`type`) y el impacto deciden si hay `.feature`.

### Impacto: cuántas specs

El impacto mide el **alcance**: cuántas partes del sistema (specs) toca el cambio.

| `impact` | Specs | Cuándo | Ejemplos |
|---|---|---|---|
| `low` | 0 | Cambio trivial. Se resuelve directamente. | Cambiar el color de un botón. Cambiar el texto de un log. Extraer un bucle a una función. |
| `medium` | 1 | El cambio toca una parte del sistema. | Un comportamiento nuevo en una parte. |
| `high` | 2 o más | El cambio toca varias partes. | Un cambio que cruza varias partes del sistema. |

### Tipo: los tipos de Conventional Commits

Así el intent y sus commits usan las mismas palabras.

| `type` | Qué es |
|---|---|
| `feat` | Comportamiento nuevo. |
| `fix` | Corrección de un fallo. |
| `refactor` | Cambio de código sin cambiar el comportamiento. |
| `chore` | Mantenimiento: librerías, configuración, herramientas. |

### Qué documentos crea cada intent

Solo un intent `feat` con impacto `medium` o `high` crea archivos `.feature`.

| `type` \ `impact` | `low` | `medium` | `high` |
|---|---|---|---|
| `feat` | Sin spec. | 1 spec y sus `.feature`. | Varias specs y sus `.feature`. |
| `fix`, `refactor`, `chore` | Sin spec. | 1 spec. | Varias specs. |

### Matices

- **Alcance, no riesgo.** Un cambio en una sola spec puede ser delicado (por ejemplo, en seguridad). Si el riesgo importa, será otro campo. Hoy no existe.
- **El impacto es una estimación.** Se decide al escribir el intent, antes de saber qué specs toca. Se ajusta durante el análisis, mientras el intent está en `draft`.
- **Recomendación para `fix`:** no crea `.feature`, pero puede añadir un escenario a un `.feature` que ya existe. Un fallo suele ser un caso que faltaba. El escenario evita que vuelva.

## 4. Identificadores

| Entidad | ID | Expresión regular | Nombre de archivo |
|---|---|---|---|
| Intent | `I0001` | `^I[0-9]{4}$` | `I0001.<slug>.intent.md` |
| Spec | `S0001` | `^S[0-9]{4}$` | `S0001.<slug>.spec.md` |
| Requisito EARS | `R1` a `R9`, local a su spec | `^R[1-9]$` | — (vive dentro de su spec) |
| Requisito EARS (ID completo) | `S0001R1`: ID de la spec + ID local | `^S[0-9]{4}R[1-9]$` | — |
| Archivo `.feature` | El ID completo de su requisito | — | `S0001R1.<slug>.feature` |
| Informe de la spec (opcional) | El ID de su spec | — | `S0001.report.md` |

- **Slug:** kebab-case, en minúsculas. Expresión regular: `^[a-z0-9]+(?:-[a-z0-9]+)*$`. Ejemplo: `login-user`.
- El ID y el slug se separan con un **punto**.
- **Las specs no tienen número de versión.** Cada ciclo de una spec se identifica por el intent que lo abre (sección 5). El orden de los ciclos es el orden de `intent_ids`. El historial de Git conserva las revisiones. No uses un campo `version` en el frontmatter de la spec.

## 5. Estados

Los intents y las specs tienen **los mismos 3 estados**. Los requisitos EARS no tienen estado: su checkbox dice si están verificados (sección 6).

| Estado | Intent | Spec |
|---|---|---|
| `draft` | El intent se revisa. | Un intent crea la spec o la reabre: empieza un ciclo nuevo. |
| `active` | El trabajo del intent está en marcha. | El cambio del ciclo se implementa y se verifica. |
| `closed` | El trabajo del intent terminó. | El ciclo terminó. El campo `resolution` dice el resultado. |

Cuando una entidad pasa a `closed`, el campo `resolution` dice por qué:

| `resolution` | Significado | Se usa en |
|---|---|---|
| `completed` | Se implementó y se verificó. | Intent, spec |
| `dropped` | Se descartó antes de terminar. | Intent, spec |
| `superseded` | Otra spec u otro diseño la reemplazó. | Spec |

**`closed` se refiere al ciclo, no a la spec.** Una spec `closed` con `completed` sigue siendo la referencia del comportamiento que describe. Es su estado normal.

Cuando un intent nuevo cambia la misma spec, empieza un ciclo nuevo:

1. Mantén su ID.
2. Añade el intent nuevo al final de `intent_ids`. El último intent de la lista es el del ciclo actual.
3. Copia el `type` del nuevo intent en la spec.
4. Pon el estado en `draft` y borra la `resolution` anterior.
5. Pon el estado en `active` cuando empiecen la implementación o la verificación.

Un ciclo es un par spec–intent. Por eso tiene su propia rama (sección 7) y, si hay algo que contar, su propia sección en el informe de la spec (sección 6).

## 6. Frontmatter

Cada documento empieza con una cabecera YAML (frontmatter). Los nombres de los campos van en inglés.

### Intent

```yaml
---
id: I0001
slug: login-user
type: feat               # feat | fix | refactor | chore
impact: medium           # low (0 specs) | medium (1) | high (2 o más)
status: active           # draft | active | closed
resolution:              # solo si closed: completed | dropped
---
```

### Spec

```yaml
---
id: S0001
slug: login-user
type: feat               # feat | fix | refactor | chore; el del intent actual
status: draft            # draft | active | closed
resolution:              # solo si closed: completed | dropped | superseded
intent_ids: [I0001]      # intents que la crearon o la cambiaron, en orden; el último es el del ciclo actual
---
```

El `type` de la spec coincide con el del intent que abre el ciclo.

Después del frontmatter, la spec tiene **tres secciones**, en este orden.

| Sección | Contenido |
|---|---|
| `## Problema` | Concreta el problema del intent en esta parte del sistema. Describe la necesidad técnica. |
| `## Solución` | Títulos de nivel 3 numerados y listas cortas de acciones. Nombra los componentes principales y sus responsabilidades. Incluye rutas si aclaran el alcance. Usa scripts de apoyo para las tareas deterministas. |
| `## Verificación` | Hasta 9 criterios en formato EARS. Cada criterio tiene un ID local único, de `R1` a `R9`. |

Dentro de la spec, usa el ID local (`R1`). Fuera de la spec, usa el ID completo: el ID de la spec y el ID local juntos. Ejemplo: `R1` de `S0001` es `S0001R1`.

Cada spec tiene **su propia carpeta**, `docs/specs/<id>.<slug>/`, con el mismo ID y slug que su archivo. En esa carpeta viven, junto a la spec:

- Sus `.feature` (sección 8).
- Su **informe** (`S0002.report.md`), **solo si hay algo que contar** (secciones 8 y 9).

```text
docs/specs/
└── S0002.cli-help/
    ├── S0002.cli-help.spec.md
    ├── S0002R1.show-help.feature
    ├── S0002R2.show-version.feature
    └── S0002.report.md          # opcional
```

### Informe de la spec

Si todo va bien, no hace falta un informe. La evidencia ya está en otros sitios: los checkboxes de la spec, las pruebas con el ID completo en su nombre o atributos y el commit del par spec–intent. Conserva también la evidencia necesaria para reproducir las evaluaciones del harness cuando corresponda.

Crea o amplía el informe cuando hay algo que contar:

- Un criterio falla o no se pudo verificar (su checkbox queda sin marcar).
- Un hallazgo de la revisión no se arregla en este ciclo.
- El código se desvía de la spec, o la spec tiene un límite conocido.

Las decisiones técnicas generales (versiones, herramientas, estructura) no van en el informe: van a la documentación de arquitectura o a un ADR.

Formato: un solo archivo por spec. Una sección por ciclo, con el ID de su intent, en el orden de `intent_ids`. Dentro, solo los apartados con contenido:

```markdown
# S0003 · Informe

## I0003

### Verificación
- `S0003R4`: <qué falló o no se pudo ejecutar, y por qué>.

### Revisión
- <hallazgo sin arreglar, desviación o límite conocido>.
```

Las secciones de ciclos anteriores se conservan: son el histórico de la spec. Si existe el informe, la sección Verificación de la spec lo enlaza.

### Requisito EARS

Cada criterio es un checkbox en la sección Verificación. Lleva su ID local, su slug y su frase EARS.

- Marca el checkbox cuando la verificación confirma el comportamiento.
- Desmárcalo si el criterio cambia.
- Cada criterio pertenece a una sola spec.
- Los intents que crean o cambian la spec van en su campo `intent_ids`, no en el criterio.

```markdown
- [ ] `R1` · `valid-login` — WHEN el usuario envía credenciales válidas, THE sistema SHALL iniciar sesión y devolver un token de acceso.
```

### Archivo `.feature`

Gherkin no tiene frontmatter. En su lugar, las **etiquetas** enlazan el archivo con su spec y su requisito:

```gherkin
@S0001 @S0001R1
Feature: S0001R1 - Inicio de sesión con credenciales válidas
  WHEN el usuario envía credenciales válidas, THE sistema SHALL iniciar sesión y devolver un token de acceso.

  @happy-path
  Scenario: Acceso con email y contraseña correctos
    Given que existe un usuario activo con email "usuario@dominio.com"
    When envía su contraseña correcta
    Then el sistema responde con estado 200 y un token JWT válido
```

## 7. Ramas de implementación

- Usa **una rama por cada par spec–intent**. Si un intent cambia varias specs, usa una rama para cada spec.
- Nombre: `<tipo-del-intent>/<id-spec>-<id-intent>`, con los IDs en minúsculas. El tipo es el campo `type` del intent. Expresión regular: `^(feat|fix|refactor|chore)/s[0-9]{4}-i[0-9]{4}$`.
- Ejemplos: la primera implementación de S0001 con I0001 (`feat`) usa `feat/s0001-i0001`. Si después un intent `fix` I0042 cambia S0001 y S0002, usa `fix/s0001-i0042` y `fix/s0002-i0042`.
- Trabaja en la rama actual y conserva los cambios que no son de este par. Si el par ya tiene rama, continúa en ella. Para un par nuevo, crea la rama desde la rama de integración del repositorio. La rama de integración es `main`, salvo que el repositorio diga otra cosa.
- Sigue las reglas del repositorio para commits, push e integración.

## 8. Verificación de una funcionalidad

Dale al implementador el intent, las specs afectadas y este procedimiento. Las specs definen los criterios de aceptación. Este procedimiento define cómo se verifican.

1. Para un intent `feat` con impacto `medium` o `high`, escribe o actualiza **un `.feature` por cada criterio afectado**, antes de implementar, en la carpeta de su spec (sección 6). Usa el ID completo y el slug en el nombre y las etiquetas de la sección 6.
2. Antes de implementar, identifica los criterios que requieren una comprobación interactiva. Confirma el acceso a la interfaz de destino y quién realizará la comprobación. Si el criterio requiere activar un enlace, comprueba su destino en esa interfaz. Una ejecución no interactiva puede verificar la respuesta y la ruta, pero no sustituye la interacción exigida.
3. Deriva las pruebas ejecutables y las evaluaciones del harness de los escenarios Gherkin, cuando corresponda. Usa el ejecutor de pruebas del repositorio para el comportamiento determinista. Cubre el caso correcto, los casos límite relevantes y los fallos. Si una operación puede fallar a medias, comprueba que los datos se conservan. Identifica las pruebas mediante el ID completo del requisito en su nombre o atributos.
4. Si la funcionalidad incluye una skill, haz una evaluación de principio a fin en el harness de destino. Instala la skill en un proyecto de prueba aparte, invócala desde el harness y compara el resultado con los criterios. Reutiliza la preparación y la ejecución cuando los escenarios lo permitan. Conserva los prompts, los cambios de preparación y los resultados necesarios para reproducir la evaluación, asociados a los IDs completos de los requisitos.
5. Marca el checkbox de un criterio cuando todas sus comprobaciones pasan. Si alguna falla o no se pudo ejecutar, deja el checkbox sin marcar y anótalo por ID completo en el apartado Verificación del informe de la spec (sección 6).

### Granularidad de los archivos `.feature`

Mantén un archivo por requisito. Reutiliza la preparación y las ejecuciones cuando sea posible. Conserva el límite de nueve requisitos por spec.

🧪 Evalúa la facilidad de navegación entre requisitos y archivos, y la repetición de preparación, acciones y resultados. Si para entender una acción y sus resultados hay que abrir varios archivos, valora agrupar requisitos con nombre en la spec y usar un `.feature` por grupo, con trazabilidad de cada escenario a los requisitos que verifica. Esta alternativa no forma parte todavía del modelo vigente.

## 9. Cerrar un cambio de spec

1. **Revisa el diff** del par spec–intent. Comprueba que el código, la spec, los IDs de los requisitos y los `.feature` coinciden. Comprueba que el intent del ciclo es el último de `intent_ids`. Arregla los hallazgos. Si uno queda sin arreglar, o hay una desviación o un límite conocido, anótalo en el apartado Revisión del informe de la spec (sección 6). Las decisiones técnicas generales van al blueprint o a un ADR.
2. **Verifica el estado final de la spec.** Ejecuta las pruebas, las comprobaciones de tipos y la compilación que correspondan. Para una skill, haz la evaluación de principio a fin en el harness de destino. Si el propio repositorio es un destino adecuado, prueba también la skill en él. Comprueba que la ejecución conserva los datos originales. No metas datos de prueba locales en la integración.
3. **Anota lo que no salió bien.** Si todo pasa, basta con los checkboxes. Si un criterio falla o no se puede verificar, anótalo por ID completo en el informe de la spec, con el harness y la revisión o versión probada si importan. Enlaza el informe desde la sección Verificación de la spec. No borres las secciones de ciclos anteriores. Si una comprobación obligatoria falla o no se puede ejecutar, dilo y deja el cambio pendiente.
4. **Cierra el ciclo.** En la rama de implementación, pon la spec en `closed` con `completed`. Para una spec descartada o reemplazada, usa la `resolution` de la sección 5. Si se reemplaza, enlaza la spec o el diseño nuevo. Cierra el intent con `completed` cuando todo su alcance está implementado y verificado. Si el intent afecta a varias specs, revísalas todas antes de cerrarlo.
5. **Actualiza el CHANGELOG** si el cambio afecta a los usuarios: una entrada corta en `Unreleased`. Usa el `CHANGELOG.md` de la raíz del repositorio, o créalo con la primera entrada. Describe el efecto para el usuario. La evidencia se queda en la spec, en las pruebas y, si existe, en el informe de la spec.
6. **Integra.** Revisa el diff de integración e informa de la evidencia y del trabajo pendiente. El código, el informe (si existe), el estado final de la spec y la entrada del CHANGELOG van en el mismo cambio. Sigue las reglas del repositorio para autorizar, hacer commit, push y merge. Después del merge, comprueba que los cambios están en la rama de integración.

## 10. Publicar una versión del producto

Solo el producto tiene versión (SemVer). Las specs no tienen versión: sus ciclos se identifican por intent (sección 5).

1. **Elige la versión** con SemVer. Si el proyecto tiene un manifiesto con versión, esa es la fuente. Comprueba la versión en los archivos de la release y en los lockfiles, si aplica.
2. **Prepara las notas.** Comprueba que todo el alcance de la release está integrado y que el tag de la versión está libre. Mueve las entradas de `Unreleased` a una sección con la versión y la fecha. Deja una sección `Unreleased` vacía para los cambios siguientes. Esa sección es la base de las notas de la release.
3. **Verifica el candidato.** Ejecuta las pruebas, las comprobaciones de tipos, la compilación y las comprobaciones de instalación o de principio a fin que correspondan. Comprueba que la release incluye los archivos esperados. Para si una comprobación obligatoria falla.
4. **Crea el tag.** Con autorización para publicar, haz commit de los cambios de la release en la rama de integración. Crea un tag anotado `v<versión>` en ese commit. Haz push del commit y del tag al remoto aprobado.
5. **Publica** la release desde ese tag en el servicio de alojamiento del proyecto. Publica paquetes o binarios solo si son parte de la release. Comprueba el tag remoto, su commit y la release publicada. Si la publicación falla después del push del tag, reintenta con el mismo tag.

## 11. Continuidad del trabajo

Si el proyecto usa `NOTEPAD.txt`, consúltalo al comenzar la sesión y actualízalo al terminar con LAST, NEXT, BLOCK y QUESTION, según el [modelo documental](foundation.md). No sustituye a los intents, las specs, los informes ni el changelog.

## Abierto

- [ ] 🧪 Spec → `.feature` 0..N: ¿qué pasa si una spec agrupa `.feature` que no salen de un requisito EARS?
- [ ] 🧪 Validar la granularidad de los archivos `.feature` y valorar la agrupación de requisitos (sección 8).
- [ ] 🧪 ¿Dónde se guarda la evidencia de una evaluación en el harness (prompts, preparación y resultados)? Las secciones 6 y 8 piden conservarla, pero no dicen dónde.
- [ ] Plantilla de cada documento. Automatizar la verificación con una skill.
