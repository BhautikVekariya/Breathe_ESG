# TRADEOFFS.md

# Overview

Due to assignment scope and time constraints, several features were intentionally not implemented.

The focus was placed on realistic ingestion flows, auditability, and analyst review workflows rather than feature breadth.

---

# 1. No OCR or PDF Parsing

## Decision

Did not implement OCR extraction from utility PDF bills.

## Why

Many utilities provide PDF invoices, but reliable OCR pipelines require:
- document parsing
- vendor-specific templates
- extraction validation
- confidence scoring

This would significantly increase complexity and reduce reliability within assignment scope.

Instead, the project focuses on structured CSV ingestion.

---

# 2. No Async Processing Queue

## Decision

CSV ingestion is processed synchronously.

## Why

Production-grade ingestion systems often use:
- Celery
- Kafka
- RabbitMQ
- background workers

to handle large uploads asynchronously.

For assignment scale, synchronous processing was simpler, easier to debug, and sufficient for expected dataset sizes.

---

# 3. No Machine Learning Anomaly Detection

## Decision

Used deterministic threshold-based suspicious detection instead of AI/ML anomaly scoring.

## Why

Explainability and auditability were prioritized.

Rule-based thresholds are:
- easier to justify
- easier to debug
- easier for analysts to understand

More advanced anomaly detection systems would require:
- historical training data
- tuning
- validation
- explainability workflows

which were intentionally avoided for simplicity and transparency.

---

# 4. No Full SAP Integration

## Decision

Handled simplified SAP export CSVs rather than:
- IDoc processing
- BAPI integration
- OData synchronization

## Why

Full SAP integration would require:
- enterprise connectivity
- authentication flows
- SAP-specific middleware

The assignment was scoped toward ingestion realism rather than enterprise integration infrastructure.

---

# 5. No Role-Based Access Control

## Decision

Did not implement multiple analyst roles or permissions.

## Why

The assignment focused primarily on:
- ingestion
- normalization
- review workflows
- auditability

Authentication and RBAC were considered secondary to core ESG data workflows.

---

# Final Note

The project intentionally prioritized:
- understandable architecture
- realistic ingestion assumptions
- traceability
- auditability
- explainable workflows

over implementing every possible enterprise feature.