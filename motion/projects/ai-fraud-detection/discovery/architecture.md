# Verified runtime architecture

```mermaid
flowchart LR
  U[Browser] --> FE[React + Vite / Nginx]
  FE -->|REST /v1 + Bearer JWT| API[FastAPI]
  API --> DB[(PostgreSQL 16)]
  API --> Q[Persistent PostgreSQL queue]
  Q --> API
  DB --> G[Local graph views]
  G --> API
```

This is the implemented local runtime described by the source architecture document. BigQuery, external queues, production blocking, streaming and a separate worker service are not shown in the film because they are not part of this execution profile.
