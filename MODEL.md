# MODEL.md

## Overview

The application is designed as a lightweight ESG emissions ingestion and review platform.

It supports ingestion from multiple enterprise data sources including:

- SAP fuel procurement exports
- Utility electricity consumption exports
- Corporate travel records

The system normalizes uploaded data into a unified emissions model and allows analysts to review suspicious records before approval.

---

# Core Models

## 1. Company

Represents a tenant organization.

### Purpose

Supports multi-tenancy so that emissions data from different organizations can remain isolated.

### Important Fields

- name

### Why It Exists

Enterprise ESG systems are inherently multi-tenant because multiple organizations may use the same platform.

---

# 2. DataSource

Tracks where uploaded data originated.

### Important Fields

- company
- source_type
- uploaded_by
- uploaded_at

### Source Types

- sap
- utility
- travel

### Why It Exists

ESG reporting requires traceability of source-of-truth systems.

Analysts must know:
- where data came from
- when it was uploaded
- which system generated it

This model creates ingestion lineage.

---

# 3. EmissionRecord

Main normalized emissions table.

### Important Fields

- scope
- category
- activity_value
- activity_unit
- normalized_value
- normalized_unit
- emission_factor
- emissions_kg_co2e
- suspicious
- status

### Why It Exists

Different source systems provide inconsistent formats and units.

This model creates a normalized structure for:
- SAP fuel records
- electricity consumption
- travel emissions

All records are transformed into a consistent schema.

---

# Scope Categorization

Supports:
- Scope 1
- Scope 2
- Scope 3

This aligns with standard greenhouse gas accounting methodologies.

---

# Unit Normalization

Different systems may provide:
- Liters
- kWh
- km
- nights

The model stores both:
- original activity units
- normalized units

This improves auditability and transformation transparency.

---

# Suspicious Flag

A rule-based anomaly indicator.

### Current Logic

Records above a configured emissions threshold are flagged as suspicious.

### Why

Analysts need a lightweight review workflow for unusually large emissions entries.

A deterministic threshold was intentionally chosen over opaque AI scoring for explainability.

---

# Status Workflow

Each emission record supports:
- pending
- approved
- rejected

### Why

ESG reporting requires human review before records become audit-ready.

---

# 4. AuditLog

Tracks all review actions.

### Important Fields

- record
- action
- timestamp

### Why It Exists

ESG compliance requires audit trails.

This model tracks:
- uploads
- approvals
- rejections

so changes remain historically traceable.

---

# Design Goals

The system was intentionally designed to prioritize:

- traceability
- auditability
- explainable transformations
- simple analyst workflows
- realistic enterprise ingestion patterns

over premature optimization or excessive complexity.