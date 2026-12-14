# Product understanding — AI Fraud Detection

Audit date: 2026-12-09. Source: `/home/lucianojr/pi-c1/`, clean Git worktree on `feature/H01-H10-casexportal-agentguard-integration`.

CASE is a local demonstrator for investigating Card Testing (`RF01`) and Pix Smurfing (`RF03`). The runnable stack is Docker Compose: React/Vite served by Nginx, FastAPI, and PostgreSQL 16. The API exposes incidents, evidence, executions and graph queries under `/v1/`; the frontend exposes login, incident monitoring, filters, detail drawer, evidence, Graph Explorer, candidate review and execution views.

Verified runtime facts:

- `GET /v1/health/live` returned `{"status":"ok","service":"case-backend","version":"1.0.0"}`.
- Authenticated `GET /v1/catalog` returned `data_origin: local_database`, `data_profile: operational`, and rules `RF01` and `RF03`.
- Existing Playwright E2E passed 4/4: Graph Explorer, filtering/detail/evidence, expired session and incident review.
- Real captures were taken at 1920×1080 using the local authenticated demo environment.
- The visible graph is sourced from the repository and supports investigation up to three hops.

Detection boundary:

- RF01 is a deterministic sliding-window rule for low-value card authorization attempts grouped by establishment, with formal thresholds in the repository specification.
- RF03 is a deterministic Pix distribution/smurfing rule with controlled synthetic scenarios and formal thresholds in the repository specification.
- The MVP is not represented as streaming, automatic blocking, or a production GCP deployment.
- No metrics or operational outcomes are stated in the film.
