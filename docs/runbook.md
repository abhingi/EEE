# Incident Runbook + SLO

## SLO
- API availability: 99.9%
- p95 latency: < 300ms for GET /api/animations
- error rate: < 1%

## Alerts
- Health endpoint failing for 5m
- DB connection errors > 2% requests

## Mitigation
1. Check `/api/health` and app logs.
2. Fail over to in-memory mode by removing DATABASE_URL.
3. Rotate API_KEY if unauthorized traffic spikes.
