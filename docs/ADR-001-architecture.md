# ADR 001: Track A Stack

- Status: Accepted
- Date: 2026-05-08

## Context
Need a full-stack generator-like app from API contract quickly.

## Decision
Use React + Vite frontend, Express API, PostgreSQL with in-memory fallback, Redis reserved for queue/cache layer, and OpenAPI contract-first docs.

## Consequences
Fast local start and production-ready extension path for CI/CD and observability.
