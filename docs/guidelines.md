# AI Agent Knowledge Base Guidelines

## 1. Update Responsibilities for AI Agents

- After every significant change, research, or task, **immediately append relevant information, findings, or code snippets to `learnings.md`.**
- Periodically, **review and integrate validated insights from `learnings.md` into `knowledge_base.md`** to keep the knowledge base current and accurate.
- **Always use `knowledge_base.md` as the first and main source of truth.**
- **Avoid searching the full repository or codebase unless information is missing or incomplete in these files.**

## 2. Purpose of Separate `knowledge_base.md` and `learnings.md`

- `knowledge_base.md` stores **stable, verified, curated information** used as the primary reference by AI agents and developers.
- `learnings.md` holds **granular, real-time notes and findings** from ongoing tasks, experiments, and research to be regularly reviewed and distilled into the knowledge base.
- This separation ensures the knowledge base remains concise and authoritative while preserving detailed context and history in the learnings file.

## 3. Share Implementation Plan Before Starting

- Before implementing any new feature or significant change, **draft a clear implementation plan** outlining the approach, timeline, and key steps.
- **Share this plan with relevant stakeholders** or the team for feedback and confirmation.
- **Obtain approval or consensus before proceeding** to ensure alignment and avoid rework.

## 4. Coding Guidelines

- Follow **SOLID principles** to ensure maintainable, extensible, and testable code:
  - **Single Responsibility:** One reason to change per class/module.
  - **Open/Closed:** Open for extension, closed for modification.
  - **Liskov Substitution:** Subtypes must be substitutable.
  - **Interface Segregation:** Prefer specific interfaces.
  - **Dependency Inversion:** Depend on abstractions, not concretions.
- Adopt other best practices:
  - Clean, readable, documented code
  - Consistent naming conventions
  - Modular and decoupled design
  - Rigorous testing and peer reviews

## 5. Core Documentation Files: Purpose and Naming

| File Name           | Purpose (Short Description)                                            |
|---------------------|------------------------------------------------------------------------|
| `guidelines.md`     | Documentation standards and update processes for agents and contributors |
| `knowledge_base.md` | Single source of truth: consolidated, reviewed technical knowledge and decisions. Always check first. |
| `learnings.md`      | Detailed log of ongoing research, experiments, and task summaries      |
| `README.md`         | Project overview and quick start instructions                          |
| `changelog.md`      | Summary of major changes and versions                                 |
| `api_reference.md`  | API endpoints and specifications                                       |
| `architecture.md`   | System design overview                                                 |
| `config.md`         | Configuration and environment details                                 |
| `contributing.md`   | Contribution guidelines and coding standards                          |

---

Maintaining these guidelines ensures efficient knowledge management, alignment before development starts, and high-quality, maintainable code for both AI agents and human collaborators.
