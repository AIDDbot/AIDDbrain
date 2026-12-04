# SDLC guiado por specs (Spec-Driven Development)

> El modelo de documentos del ciclo de vida: entidades, relaciones, identificadores, estados y frontmatter.
> **Este documento manda.** Si otro documento dice otra cosa, gana este.
> Las partes marcadas con 🧪 están en experimento. El desglose y las plantillas de cada documento llegan después.
> Todos los documentos: [README.md](../../README.md)

## 1. Entidades

| Entidad | Qué es | Vida |
|---|---|---|
| **Intent** | El porqué: un problema del usuario o una necesidad técnica. | Temporal: se cierra cuando el problema está resuelto. |
| **Spec** | El cómo: una parte del sistema, con sus límites, sus datos y sus reglas. | Permanente: vive con el código. Cada revisión tiene su propio ciclo. |
| **Requisito EARS** | La regla: un comportamiento concreto de una spec, con la sintaxis EARS. | Permanente, dentro de su spec. |
| **Archivo `.feature`** | La prueba: los escenarios de un requisito, en Gherkin. El Gherkin **no se ejecuta**: el código de las pruebas se genera directamente a partir de él. | Permanente. |
| **Escenario** | Un caso concreto (Given / When / Then) dentro de un `.feature`. | Permanente. |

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
| Spec → Requisito EARS | 0..9 | Una spec técnica no tiene requisitos. |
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
| Requisito EARS | `R1` to `R9` within a spec | `^R[1-9]$` | — (vive dentro de su spec) |
| Archivo `.feature` | Qualified requirement ID | — | `S0001R1.<slug>.feature` |

- **Slug:** kebab-case, en minúsculas. Expresión regular: `^[a-z0-9]+(?:-[a-z0-9]+)*$`. Ejemplo: `login-user`.
- El ID y el slug se separan con un **punto**.

## 5. Estados

Intents and specs use three lifecycle states.

| State | Intent | Spec |
| --- | --- | --- |
| `draft` | The intent is under review. | An intent creates the spec or opens a revision of it. |
| `active` | Work on the intent is in progress. | Implementation and verification of the revision are in progress. |
| `closed` | Work on the intent has ended. | Work on the revision has ended. The resolution identifies the outcome. |

Cuando una entidad pasa a `closed`, el campo `resolution` dice por qué:

| `resolution` | Significado | Se usa en |
|---|---|---|
| `completed` | Se implementó y se verificó. | Intent, spec |
| `dropped` | Se descartó antes de terminar. | Intent, spec |
| `superseded` | Otra versión u otro diseño la reemplazó. | Spec |

A spec closed as `completed` remains the reference for the behavior it documents. When a later intent changes the same spec, keep its ID, add the new intent to `intent_ids`, copy that intent's `type`, set the status to `draft`, and remove the previous `resolution`. Set the status to `active` when implementation or verification starts.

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
type: feat               # feat | fix | refactor | chore
status: draft            # draft | active | closed
resolution:              # solo si closed: completed | dropped | superseded
intent_ids: [I0001]      # intents que la crearon o la cambiaron
---
```

Set the spec `type` to the Conventional Commit type of the intent that opens the revision. Use the same values as for intents in section 3.

Use Git history to track spec revisions. Omit the `version` field from spec frontmatter.

After the frontmatter, use these three sections in this order.

| Section | Content |
| --- | --- |
| Problem | Refine the problem from the intent. Describe the technical need in this part of the system. |
| Solution | Use numbered level-three headings and short action lists. Name the main components and their responsibilities. Include paths when they clarify scope. Use supporting scripts for deterministic tasks. |
| Verification | List up to nine criteria in EARS format. Give each criterion a unique local ID from `R1` to `R9`. |

Use the local ID inside the spec. For references outside the spec, join the spec ID and the local ID. For example, `R1` in `S0001` becomes `S0001R1`.

### Requisito EARS

Write each criterion as a checkbox in Verification. Include its local ID, slug, and EARS statement. Select the checkbox when verification confirms the behavior. Clear it if the criterion changes. Record the intents that create or change the spec in its `intent_ids` field. Each criterion belongs to one spec.

- [ ] `R1` · `valid-login` — When a user submits valid credentials, the system shall issue an access token.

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

## 7. Implementation branches

- Use one dedicated Git branch for each pair of spec and intent. If an intent changes several specs, use a separate branch for each spec.
- Name the branch `<type>/<spec-id>-<intent-id>`. Use the `type` from the spec frontmatter. Check that it matches the `type` of the intent that opens the revision. Convert the spec and intent IDs to lowercase for the branch name. The branch name must match `^(feat|fix|refactor|chore)/s[0-9]{4}-i[0-9]{4}$`.
- For the first implementation of S0001 under I0001, use `feat/s0001-i0001`. If a later `fix` intent I0042 changes S0001 and S0002, use `fix/s0001-i0042` and `fix/s0002-i0042`.
- Use the current checkout and preserve unrelated changes. Continue on the branch for the same pair. For a new pair, create the branch from the repository's integration branch. Use `main` as the base unless the repository specifies a different integration branch.
- Follow the repository's rules for commits, pushes, and integration.

## 8. Feature verification

Give the implementer the intent, the affected specs, and access to this procedure. The specs define the acceptance criteria. This procedure defines how to verify them.

1. For a `feat` intent with `medium` or `high` impact, write or update one `.feature` file per affected criterion in `docs/specs/features/`. Use the qualified requirement ID and slug in the file name, such as `S0001R1.record-decision.feature`. Use the tags from section 6.
2. Before implementation, identify each criterion that requires an interactive check. Confirm access to the target interface and name who will perform the check. For a link, activate it in the target interface and confirm which document opens. A non-interactive run can verify the response and destination path.
3. Derive executable tests and harness evals from the Gherkin scenarios. Use the repository's test runner for deterministic behavior. Cover successful behavior, relevant boundary cases, and failures. Check preserved data when an operation can fail after a partial update.
4. If the feature includes an agent skill, run an end-to-end eval in the target harness. Install the skill in a separate test project, invoke it through the harness, and check the result against the acceptance criteria. Use the same setup or copies of it for related scenarios. Record the prompts and the changes to the setup that reproduce the results.
5. Record the verification results by qualified requirement ID. Select a criterion's checkbox after its checks pass. Record any check that could not run and leave its checkbox clear.

### Example for S0001

- Use S0001 to test the one-file-per-criterion rule. Write four `.feature` files for R1–R4 in `feat/s0001-i0001` before writing the implementation. Use the existing file name convention and put one or more scenarios for the same criterion in each file.
- Use Bun tests for the deterministic ingestion operations. Cover a new page, an existing page, repeated ingestion of the same source, a path with spaces, rejected paths, and an index write failure that preserves the source status.
- Use one end-to-end eval to collect evidence for all four criteria. Copy `skills/ingest-source/` to `.agents/skills/ingest-source/` in a separate test project. Launch Codex CLI from that project's root. Ask `$ingest-source` to ingest `docs/decisions/Billing policy.md`.
- Follow the index link to the page and the citation to the source. Verify the decision, the `Active` source status, and that the original file is unchanged. Record the results for `S0001R1` through `S0001R4`. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

### Review the S0001 pilot

- Record how easy it is to find the `.feature` file from a requirement ID and to find the requirement from the file. Record where scenarios repeat setup, actions, or results.
- Keep one file per criterion if the repetition is mainly in the setup and each file makes sense on its own. If readers must open several files to understand one action and its related results, consider defining named groups of criteria in the spec. Use each group's slug in its `.feature` file name and link the scenarios to the criteria they verify.
- Keep the limit of nine criteria per spec. Use the number of criteria that the behavior needs.

### Review the S0002 pilot

- The four `.feature` files shared one billing policy. The answer and the citation came from the same run and each result mapped to its own requirement. Keep one file per criterion. Reuse the setup and the run where the scenarios permit it.
- Bun checked path resolution and rejected a junction that led outside the project. The Codex CLI eval checked what the agent reported from those results and from the source text. An early run included a link to a source that did not support the answer. The eval exposed the need to say when to leave a citation out.
- The non-interactive CLI emitted the expected Markdown link. The acceptance criterion also required activation in the terminal. Add the interactive check to the verification plan before implementation so the required interface and verifier are available at closeout.

## 9. Finalize a spec change

1. Review the diff for the spec and intent pair. Check that the implementation, spec, requirement IDs, and applicable `.feature` files agree. Check `intent_ids`.
2. Verify the final revision. Run the applicable tests, type checks, and builds. For a skill, run the end-to-end eval in the target harness. If the repository is a suitable target, also test the skill in the repository itself. Confirm that the run preserves the original sources and keep local test data out of the integration changes.
3. Record the results in the spec's Verification section by qualified requirement ID. Identify the revision or skill version tested and the harness used when applicable. Retain earlier results as historical evidence. If a required check fails or cannot run, report it and leave the change pending.
4. On the implementation branch, set the verified spec revision to `closed` with resolution `completed`. For a discarded or replaced spec, use the resolution from section 5. For a replacement, link to the current spec or design. Close the intent as `completed` when its full scope has been implemented and verified. For an intent that affects several specs, check all of them before closing the intent.
5. Add a short entry under `Unreleased` in the project changelog for changes that affect users. Use the existing changelog, or create `CHANGELOG.md` at the repository root for the first entry. Describe the effect on users. Keep verification evidence in the spec. At release, move the entries to a section for the product version.
6. Review the integration diff and report the evidence and any remaining work. Include the implementation, verification evidence, final spec status, and applicable changelog entry in the same integration change. Follow the repository's rules for authorization, commits, pushes, and merges. After an authorized merge, verify that the expected changes are present on the integration branch and update the session notes.

## 10. Release a product version

1. Select the product version with SemVer. Use the project manifest as the source for this version if it has a version field. Check the version in the release files and lockfiles where applicable.
2. Check that the release scope is integrated and that the version tag is available. Move the entries for this release from `Unreleased` to a dated version section in the changelog. Keep an `Unreleased` section for later changes. Use the version section to write the release notes.
3. Run applicable tests, type checks, builds, and installation or end-to-end checks for the release candidate. Confirm that the release includes the expected files. Stop if a required check fails.
4. With authorization to publish, commit the release changes on the integration branch. Create an annotated tag `v<version>` on that commit. Push the release commit and its tag to the approved remote.
5. Publish the release from that tag on the project's hosting service. Publish separate packages or binaries only when they are part of the release scope. Verify the remote tag, its commit, and the published release. Record the result in the session notes. If publication fails after the tag is pushed, resume publication with the same tag.

## Abierto

- [ ] 🧪 Spec → `.feature` 0..N: ¿qué pasa si una spec agrupa `.feature` que no salen de un requisito EARS?
- [ ] Desglose y plantilla de cada documento. Automatizar la verificación mediante una skill.
