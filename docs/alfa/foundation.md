# Metodología AIDD · Modelo documental

> **Estado: alfa.** Modelo experimental de organización del conocimiento y del trabajo en proyectos de AI-Driven Development.
> Independiente del producto, la tecnología, el harness y el SDLC elegido.

Este documento define las responsabilidades de los artefactos de un proyecto.
Foundation es uno de sus niveles: el de los documentos fundacionales.
El Playbook de cada proyecto concreta la metodología y enlaza su SDLC.
Para la variante Spec-anchored de SDD, consulta [SDLC-SDD.md](SDLC-SDD.md).

## 1. Modelo general

El modelo se organiza en cuatro niveles: **2–3–2–1**.

| Nivel | Nombre | Artefactos o familias | Finalidad |
|---|---|---|---|
| 1 | Entry points | README, AGENTS | Orientar a humanos y agentes. |
| 2 | Foundation | Brief, Blueprint, Playbook | Establecer las decisiones fundacionales. |
| 3 | Project assets | Knowledge, Automation | Mantener el conocimiento y las capacidades del proyecto. |
| 4 | Change assets | Artefactos de cambio | Organizar y registrar cada intervención. |

```mermaid
graph TD
    Readme[README] --> Foundation[Foundation]
    Agents[AGENTS] --> Foundation
    Foundation --> Brief[Brief]
    Foundation --> Blueprint[Blueprint]
    Foundation --> Playbook[Playbook]
    Brief --> Project[Project assets]
    Blueprint --> Project
    Playbook --> Project
    Project --> Knowledge[Knowledge]
    Project --> Automation[Automation]
    Knowledge -->|contexto| Change[Change assets]
    Automation -->|capacidades| Change
    Change -->|actualiza| Project
    Notepad[NOTEPAD] -.->|continuidad| Change
```

Las puertas de entrada orientan hacia Foundation. Sus tres perspectivas
se desarrollan mediante recursos de conocimiento y automatización.
Los cambios usan esos recursos y pueden actualizarlos. NOTEPAD facilita
la continuidad del trabajo sin constituir un nivel adicional.

Los niveles son conceptuales. No obligan a replicar el modelo en carpetas.

## 2. Entry points

| Artefacto | Audiencia principal | Responsabilidad |
|---|---|---|
| `README.md` | Humanos | Presentar el proyecto, su propósito y cómo empezar. |
| `AGENTS.md` | Agentes | Orientar el trabajo, indicar las restricciones y enlazar el contexto y las capacidades relevantes. |

Ambos son puntos de entrada, no copias de la documentación del proyecto.
Enlazan los documentos fundacionales y los recursos que cada audiencia necesita.

## 3. Foundation

Tres perspectivas complementarias: **producto, tecnología y proceso**.

| Documento | Perspectiva | Pregunta | Audiencia principal |
|---|---|---|---|
| Brief | Producto | ¿Qué construimos y por qué? | Product owners, analistas, negocio. |
| Blueprint | Tecnología | ¿Con qué arquitectura y tecnología? | Arquitectos y desarrolladores. |
| Playbook | Proceso | ¿Cómo trabajamos? | Humanos y agentes que intervienen en el proyecto. |

### Brief

Define la visión, los objetivos, el alcance y las capacidades del producto.
Enlaza los modelos de dominio, el glosario, las reglas de negocio y el roadmap.

### Blueprint

Define las decisiones principales de arquitectura, tecnología y diseño.
Enlaza modelos de datos, diagramas, ADR y recursos técnicos de apoyo.

### Playbook

Define las políticas de trabajo: metodología, documentación, gestión de cambios,
calidad, verificación, integración y publicación.
Enlaza el SDLC elegido, los procedimientos y los recursos de automatización.

Los tres documentos son vivos, pero relativamente estables. Establecen
las grandes decisiones y delegan el detalle en los Project assets.

## 4. Project assets

Recursos permanentes que evolucionan con el producto. Su clasificación es
funcional, no una repetición de las tres perspectivas de Foundation.

| Familia | Responsabilidad | Ejemplos |
|---|---|---|
| Knowledge | Describir el sistema y el modo de trabajo. | Glosario, modelos, reglas, ADR, SDLC, roadmap, changelog, specs vivas, escenarios Gherkin. |
| Automation | Proporcionar capacidades para actuar y comprobar. | Scripts, skills, linters, workflows, tests ejecutables y evals ejecutables. |

### Knowledge

Conocimiento consultable por humanos y agentes: negocio, tecnología y proceso.
Mantén vigente la información que describe el sistema y conserva los registros
históricos que tengan valor, como los ADR y las entradas del changelog.

### Automation

Recursos reutilizables para ejecutar tareas del proyecto, incluidas las de calidad.
Las skills son transversales: pueden aplicar conocimiento de cualquiera de las
perspectivas fundacionales, no solo del Playbook.

**Prefiere scripts y herramientas deterministas frente a instrucciones
interpretadas por un LLM cuando la tarea pueda resolverse de forma determinista.**
Reduce el consumo de tokens y mejora la reproducibilidad. Usa skills para aportar
contexto, dirigir tareas que requieren razonamiento y coordinar herramientas.

Ejemplo: el Blueprint establece las decisiones técnicas; una skill guía su
aplicación y un linter comprueba las reglas que pueden automatizarse.
Las reglas declarativas que sigan siendo necesarias pertenecen a Knowledge.

## 5. Documentos de referencia

Estos artefactos pertenecen a Knowledge y tienen especial relevancia para todo
el proyecto. No constituyen una cuarta perspectiva fundacional.

| Artefacto | Responsabilidad |
|---|---|
| Glossary | Mantener un lenguaje ubicuo para humanos y agentes, en producto, tecnología y proceso. |
| ROADMAP | Mostrar las capacidades actuales y previstas del producto y orientar su evolución. |
| CHANGELOG | Registrar los cambios implementados que afectan al usuario y distinguir los publicados de los pendientes de publicación. |

El glosario mantiene los términos y sus significados. El roadmap expresa la
dirección del producto, no el detalle de cada intervención. El changelog registra
la evolución efectiva, no sustituye al histórico de intents, issues o informes.

## 6. Change assets

Artefactos asociados a una intervención concreta: una funcionalidad, una corrección,
un refactoring o una tarea de mantenimiento (`feat`, `fix`, `refactor`, `chore`).

Ejemplos: intents, issues, planes, specs de cambio e informes.
El SDLC elegido determina cuáles se crean, cómo se relacionan y cuándo se cierran.

| Dimensión | Project assets | Change assets |
|---|---|---|
| Finalidad | Conocimiento y capacidades reutilizables. | Trabajo y evidencia de una intervención. |
| Vida | Permanente mientras resulte útil. | Asociada a un ciclo de trabajo. |
| Evolución | Actualización y mantenimiento. | Creación, ejecución y cierre. |

Temporal no significa que deba borrarse: un artefacto de cambio cerrado puede
conservarse como registro histórico. La clasificación tampoco impone una
ubicación física: un informe de cambio puede vivir junto a una spec permanente.

## 7. SDD y verificación

El modelo admite diferentes metodologías. Dentro de SDD, distingue dos
variantes según la naturaleza de la spec.

| Artefacto | Spec-first | Spec-anchored |
|---|---|---|
| Intent o issue, si se usa | Change | Change |
| Spec | Change: describe una intervención. | Knowledge: describe una parte vigente del sistema. |
| Requisitos EARS, si se usan | En la spec de cambio. | En la spec viva. |
| Escenarios `.feature`, si se usan | Knowledge: comportamiento vigente. | Knowledge: comportamiento vigente. |
| Tests y evals ejecutables | Automation | Automation |
| Planes e informes de ejecución | Change | Change |

En Spec-first, las specs cerradas pueden archivarse sin modificarlas. El
conocimiento vigente se mantiene en los Project assets, incluidos los escenarios
que se decida conservar. En Spec-anchored, las specs mantienen su identidad y
se actualizan con los sucesivos intents. Git conserva sus revisiones.

### Verification como actividad transversal

Verification no es una familia independiente de artefactos. El Playbook
establece las políticas y el SDLC concreta los procedimientos.

- Knowledge describe lo que se espera: requisitos y escenarios.
- Automation comprueba lo que sucede: tests, evals y linters.
- Change registra los resultados y las excepciones de cada intervención.

Los `.feature` son opcionales en el modelo. Si se usan, representan escenarios
de comportamiento verificable y se mantienen alineados con el producto vigente.
El SDLC determina su granularidad, ubicación, obligatoriedad y relación con las
pruebas ejecutables. En la variante AIDD Spec-anchored, el Gherkin sirve de
fuente para generar pruebas; no se ejecuta directamente.

## 8. Working memory

`NOTEPAD.txt` es una memoria de trabajo minimalista compartida entre humano
y agente. Permite continuar el trabajo entre sesiones sin reconstruir todo el
contexto anterior. Es transversal a los cuatro niveles.

```text
NOTEPAD
=======

LAST
----
- Implemented source validation.

NEXT
----
- Add ingestion tests.

BLOCK
-----
- None.

QUESTION
--------
- Should duplicate sources be rejected?
```

| Sección | Contenido |
|---|---|
| LAST | Último trabajo realizado. |
| NEXT | Próximos pasos. |
| BLOCK | Impedimentos para continuar. |
| QUESTION | Decisiones pendientes de resolver. |

Usa texto plano con encabezados Setext (`=` para H1 y `-` para H2).
Consulta el archivo al comenzar una sesión y actualízalo al terminarla.
No requiere frontmatter, identificadores, fechas ni histórico acumulativo.
Puede ser local y personal, o versionarse si el equipo necesita compartirlo.
No es documentación oficial ni evidencia de verificación. Traslada las
decisiones duraderas y los resultados relevantes a sus artefactos correspondientes.

La dimensión temporal se complementa así:

| Pasado | Presente de trabajo | Futuro |
|---|---|---|
| CHANGELOG | NOTEPAD | ROADMAP |

El roadmap también recoge capacidades actuales y el changelog puede contener
cambios integrados pendientes de publicación.

## 9. Principios

- Orienta a cada audiencia desde su punto de entrada.
- Separa las decisiones fundacionales del detalle que las desarrolla.
- Evita duplicar información. Enlaza la fuente de referencia de cada dato.
- Separa el conocimiento y las capacidades permanentes del trabajo de cambio.
- Prioriza automatización determinista cuando sea viable.
- Mantén la verificación como actividad transversal al desarrollo.
- Adapta los artefactos a la metodología y al SDLC del proyecto.

## Abierto

- [ ] Definir formatos, plantillas y convenciones de nombres y ubicación de los artefactos.
- [ ] Validar el modelo en proyectos con distintas metodologías y harnesses.
- [ ] Concretar el mantenimiento del conocimiento vigente en Spec-first.
- [ ] Definir un SDLC Spec-first. Entre otras cosas, cómo se trata una prueba que falla cuando su spec ya está archivada.

La estructura física, la obligatoriedad de cada artefacto y su formato quedan
pendientes de concreción, salvo el formato ligero acordado para NOTEPAD.
