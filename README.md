# High-Scale Energy Ingestion Engine

## Overview

This service implements the core ingestion and analytics layer for a fleet platform managing
10,000+ smart meters and EVs emitting telemetry every 60 seconds.

The system ingests polymorphic telemetry streams, stores them efficiently, and provides
fast analytical insights into energy efficiency and vehicle performance.

---

## Architecture Overview

### Ingestion

- Single ingestion endpoint: `POST /v1/ingest`
- Supports two telemetry types:
  - Smart Meter (AC consumption)
  - Vehicle / Charger (DC delivery, SoC, temperature)
- Telemetry type is identified at runtime and validated using DTOs

### Data Strategy (Hot vs Cold)

To support both high write throughput and fast reads, the system separates data by usage pattern:

#### Cold Store (History)

- Append-only telemetry tables
- Used for analytics and auditing
- Optimized with time-based and composite indexes

#### Hot Store (Live)

- One row per device
- Updated using UPSERT semantics
- Used for dashboards and real-time status

This avoids scanning millions of historical rows for current state queries.

---

## Analytics

Endpoint:

GET /v1/analytics/performance/:vehicleId

Returns a 24-hour summary:

- Total AC energy consumed
- Total DC energy delivered
- Efficiency ratio (DC / AC)
- Average battery temperature

All analytics queries are time-bounded and index-backed to avoid full table scans.

---

## Scale Considerations

At scale:

- 10,000 devices
- 2 telemetry streams
- 1-minute heartbeat

Results in ~14.4 million records per day.

Design choices such as append-only history tables, indexed time-range queries, and
separate live-state tables ensure the system scales without degrading read performance.

---

## Schema Management

For the scope of this take-home assignment, TypeORM schema synchronization is enabled
to reduce setup friction and allow reviewers to spin up the system with a single command.

In a production environment, this would be replaced with explicit database migrations.

---

## Running the Project

### Prerequisites

- Docker
- Docker Compose

### Start the system

```bash
docker compose up --build


API will be available at:

http://localhost:3000
```
