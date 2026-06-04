# Metodología de Desarrollo: SDLC Moderno y Arquitectura Profesional

Esta documentación establece el estándar bajo el cual se desarrollará y mantendrá este proyecto. Refleja cómo opera un Senior/Architect/Tech Lead en la industria del software moderno.

## FASE 0 — VISIÓN DEL PRODUCTO (Antes de escribir código)
- **Preguntas:** ¿Qué problema resuelve?, ¿Quién lo usará?, ¿Cuál es el objetivo de negocio?, ¿Qué valor entrega?, ¿Cómo monetiza?, ¿Qué riesgos existen?
- **Herramientas:** Product Thinking, UX, User Stories, BPMN, Domain Modeling.
- **Roles:** Product Manager, Business Analyst, Software Architect.

## FASE 1 — REQUERIMIENTOS
Aquí defines: Funcionales, No funcionales, Seguridad, Escalabilidad, Rendimiento, Disponibilidad.
- **Ejemplo:** Login, Roles, JWT, 99.9% uptime, Respuesta < 200ms.
- **Aquí nacen:** Historias de usuario, Casos de uso, Épicas, Backlog Agile.

## FASE 2 — ARQUITECTURA (Ingeniería Real)
- **Arquitectura:** Monolito, Microservicios, Event Driven, Hexagonal, Clean Architecture, Serverless.
- **Principios:** SOLID, DRY, KISS, YAGNI, Separation of Concerns.
- **Diagramas:** C4 Model, UML, Sequence Diagrams, ERD.
- **Decisiones:** PostgreSQL o Mongo, REST o GraphQL, Kafka o RabbitMQ, Docker o Kubernetes, AWS o Azure.
*(Aquí el desarrollador deja de ser "coder" y se vuelve Ingeniero de sistemas distribuidos).*

## FASE 3 — DISEÑO TÉCNICO
Aquí defines: Estructura de carpetas, Patrones de diseño, DTOs, Entities, Services, Repositories, APIs, Contracts, Validaciones.
- **Patrones:** Repository, Factory, Strategy, Observer, CQRS, Mediator.

## FASE 4 — DESARROLLO (El Código)
- **Estándares:** Clean Code, Linters, Formatting, Static Analysis.
- **Control:** Git, GitFlow, Trunk Based Development.
- **Automatización:** Pre-commit hooks, Husky, SonarQube.
- **IA:** Copilot, Cursor, Claude Code, Agents. *(La IA ahora participa en TODO el SDLC).*

## FASE 5 — BASE DE DATOS (Crítico)
Se diseña: Modelo relacional, Índices, Optimización, Normalización, Migraciones, Transacciones.
- **Tecnologías:** PostgreSQL, MySQL, Redis, MongoDB.
- **Herramientas:** Prisma, Hibernate, TypeORM, Flyway, Liquibase.

## FASE 6 — TESTING (Calidad Profesional)
- Unit Testing (funciones), Integration Testing (módulos), E2E (flujos reales), Performance Testing (carga), Security Testing (vulnerabilidades), Contract Testing (APIs).
- **Herramientas:** JUnit, pytest, Jest, Cypress, Playwright, Postman, k6.
- **Prácticas:** TDD, Test Automation, AI-generated tests.

## FASE 7 — CIBERSEGURIDAD (DEVSECOPS)
Seguridad EN TODO, no solo al final.
- **Incluye:** SAST, DAST, Dependency Scanning, Secret Scanning, IAM, JWT, OAuth2, OWASP, Rate limiting.
- **Herramientas:** Snyk, Trivy, SonarQube, Vault, Dependabot.

## FASE 8 — DOCKER Y CONTAINERS
Empaquetado de la aplicación. Todo debe ser reproducible; el "funciona en mi máquina" ya no sirve.
- **Conceptos:** Dockerfile, Images, Containers, Docker Compose.

## FASE 9 — CI/CD (Magia Moderna)
Continuous Integration / Delivery / Deployment.
- **Pipeline:** Push Code -> Run Tests -> Run Security -> Build Docker -> Deploy -> Monitor.
- **Herramientas:** GitHub Actions, Jenkins, GitLab CI, ArgoCD.

## FASE 10 — CLOUD
La infraestructura vive en la nube (AWS, Azure, GCP).
- **Servicios:** EC2, S3, RDS, Lambda, Kubernetes.

## FASE 11 — OBSERVABILIDAD
Monitoreo en producción: Logs, Metrics, Traces, Errors.
- **Stack:** Prometheus, Grafana, ELK, OpenTelemetry.

## FASE 12 — ESCALABILIDAD (Pensamiento de Arquitecto)
- **Conceptos:** Load Balancing, Caching, CDN, Horizontal Scaling, Event Driven, Queues.

## FASE 13 — MANTENIMIENTO Y EVOLUCIÓN
El software nunca termina.
- **Prácticas:** Refactoring, Technical Debt, Feature Flags, Versioning, Monitoring, Incident Response.
