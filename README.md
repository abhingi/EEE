# GPT-3 Animation Full-Stack Website (Light Theme)

## What this includes
- OpenAPI contract (`openapi.yaml`)
- Express API with auth, validation, CRUD
- React light-themed frontend with create/list animation jobs
- PostgreSQL schema bootstrap + seed file
- CI workflow, ADR, SLO runbook, and basic smoke test

## Run
```bash
npm install
npm run dev
```

API: `http://localhost:4000`  
Web: `http://localhost:5173`

Use header `x-api-key: dev-key` for write requests.
