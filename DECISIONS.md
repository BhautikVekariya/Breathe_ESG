# DECISIONS.md

# Overview

This document explains the architectural and implementation decisions made during development of the ESG ingestion and analyst review platform.

The assignment intentionally contained ambiguity, so multiple assumptions and simplifications were required.

---

# 1. Why Django REST + React

## Decision

Used Django for backend APIs and React for frontend dashboard UI.

## Why

Django provides:
- rapid API development
- ORM support
- authentication support
- admin tooling
- strong relational modeling

React provides:
- interactive dashboard capabilities
- reusable UI components
- responsive analyst workflows

This combination is common in internal enterprise tooling.

---

# 2. Why CSV Uploads Were Chosen

## Decision

Used CSV uploads for all three source types.

## Why

Real enterprise workflows commonly rely on CSV exports because:
- SAP exports are frequently flattened into CSV reports
- utilities often provide downloadable CSV reports
- travel platforms export expense reports as CSV

CSV ingestion also simplified normalization logic within assignment time constraints.

---

# 3. Why Three Source Types Were Modeled

## Decision

Separated ingestion into:
- SAP fuel data
- utility electricity data
- corporate travel data

## Why

The assignment specifically emphasized handling multiple realistic ESG source systems.

Different source types imply:
- different emission categories
- different units
- different business workflows

---

# 4. Why a Unified EmissionRecord Model Was Used

## Decision

Normalized all ingestion pipelines into one emissions table.

## Why

Real ESG reporting platforms typically transform heterogeneous source data into a canonical reporting structure.

This simplifies:
- analytics
- dashboards
- approval workflows
- audit processes

---

# 5. Why Threshold-Based Suspicious Detection Was Used

## Decision

Records with high emissions values are flagged as suspicious.

## Current Rule

Records with emissions above a configured threshold are flagged.

## Why

The assignment required analyst review workflows.

A deterministic threshold was intentionally chosen because:
- it is explainable
- easy to audit
- simple to justify
- appropriate for assignment scope

More advanced anomaly detection systems were intentionally not implemented.

---

# 6. Why Approve/Reject Workflow Exists

## Decision

Records remain pending until reviewed.

## Why

ESG reporting requires human oversight before records become audit-ready.

The workflow supports:
- analyst review
- correction opportunities
- suspicious record handling
- audit traceability

---

# 7. Why Audit Logging Was Added

## Decision

All uploads and review actions generate audit logs.

## Why

Compliance workflows require historical traceability.

The audit trail helps answer:
- who changed what
- when records were uploaded
- which records were approved or rejected

---

# 8. Why Source Tracking Was Preserved

## Decision

Each record maintains linkage to its originating source.

## Why

ESG compliance workflows require source-of-truth tracking.

Analysts must understand:
- which ingestion pipeline created the record
- which business system originated the data

---

# 9. Assumptions Made

## SAP

Handled simplified flat-file exports rather than full IDoc or OData integrations.

## Utility Data

Assumed CSV exports from utility provider portals.

## Travel Data

Assumed simplified travel exports with distance-based calculations.

---

# 10. What Would Be Clarified With a PM

If working with a real PM, the following would require clarification:

- exact anomaly thresholds
- required approval SLAs
- tenant isolation requirements
- preferred utility providers
- expected upload volumes
- whether asynchronous ingestion is required
- required audit retention duration

---

# 11. Design Philosophy

The project intentionally prioritized:
- explainability
- auditability
- realistic ingestion flows
- analyst usability
- traceable transformations

over excessive feature scope.