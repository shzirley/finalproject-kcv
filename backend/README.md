# Backend Starter (Model-Ready Skeleton)

This backend is a minimal starter API so frontend and infrastructure can move forward before the AI model is finished.

## What it includes

- `GET /health` for health checks
- `POST /api/v1/scans` to create a scan job
- `GET /api/v1/scans/:id` to poll scan status
- In-memory job store and mock analysis output

## Run

From project root:

```bash
npm run backend
```

Or with auto-restart during development:

```bash
npm run backend:dev
```

Server default: `http://127.0.0.1:8787`

## Example API usage

Create scan:

```bash
curl -X POST http://127.0.0.1:8787/api/v1/scans \
  -H "Content-Type: application/json" \
  -d "{\"domain\":\"kemenkeu.go.id\"}"
```

Check status:

```bash
curl http://127.0.0.1:8787/api/v1/scans/<job-id>
```

## Notes

- Data is **not persisted** yet (memory only).
- The current "analysis" is intentionally mock output (`model.version = mock-v1`).
- When your teammate's model is ready, replace `buildMockResult()` with real inference logic.
