---
name: slidev-plantuml
description: Render PlantUML diagrams (UML sequence, use case, component, deployment, activity, C4) in Slidev slides, including server configuration and privacy considerations. Use when the user needs formal UML or C4 diagrams, already has PlantUML sources, or Mermaid cannot express the diagram.
---

# Slidev PlantUML Diagrams

Fenced `plantuml` blocks are rendered as images through a PlantUML server.

## Basic usage

````md
```plantuml
@startuml
actor User
participant "Web App" as Web
database DB

User -> Web : submit order
Web -> DB : INSERT order
DB --> Web : id
Web --> User : confirmation
@enduml
```
````

## Scaling

````md
```plantuml {scale: 0.7}
@startuml
...
@enduml
```
````

## Choosing the server

By default diagrams are sent to the public server `https://www.plantuml.com/plantuml`. Override in the headmatter:

```yaml
---
plantUmlServer: http://localhost:8080
---
```

Self-host with Docker for private or offline work:

```bash
docker run -d -p 8080:8080 plantuml/plantuml-server:jetty
```

> **Privacy**: diagram source is encoded into the image URL sent to the server. For confidential architecture, always use a self-hosted server.

## Useful diagram types

### Component / deployment

````md
```plantuml {scale: 0.8}
@startuml
node "Kubernetes" {
  [API] --> [Worker]
  [API] --> database "Postgres"
}
cloud "CDN" --> [API]
@enduml
```
````

### Activity

````md
```plantuml
@startuml
start
:Receive request;
if (Authenticated?) then (yes)
  :Process;
else (no)
  :Return 401;
endif
stop
@enduml
```
````

### C4 model (via standard library)

````md
```plantuml {scale: 0.65}
@startuml
!include <C4/C4_Container>
Person(user, "Customer")
System_Boundary(s, "Shop") {
  Container(web, "Web App", "Vue")
  Container(api, "API", "Node.js")
  ContainerDb(db, "Database", "PostgreSQL")
}
Rel(user, web, "Uses")
Rel(web, api, "JSON/HTTPS")
Rel(api, db, "SQL")
@enduml
```
````

## Mermaid or PlantUML?

| Prefer Mermaid when | Prefer PlantUML when |
|---|---|
| Offline rendering is needed | Strict UML notation is required |
| Simple flows and sequences | C4, deployment or use-case diagrams |
| You want theme-matched SVG | The team already maintains `.puml` files |

## Guidelines for agents

- Always wrap with `@startuml` / `@enduml`.
- Warn the user that the default server is public and requires internet access (also at export time).
- Use `skinparam` or `!theme` (e.g. `!theme plain`) to match the deck's look.
- Keep diagrams readable at a distance: ≤ 10 participants/components.
