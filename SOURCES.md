# SOURCES.md

# Overview

This document explains the real-world source formats researched for the assignment and the assumptions made while designing ingestion workflows.

The project intentionally focused on realistic simplified subsets of enterprise ESG data pipelines.

---

# 1. SAP Fuel and Procurement Data

## Research Performed

Researched:
- SAP flat-file exports
- SAP IDoc structures
- SAP OData integrations
- procurement fuel reporting exports

Typical SAP exports contain:
- plant codes
- fuel quantities
- material descriptions
- inconsistent units
- regional formatting differences

Many enterprise reporting teams ultimately export SAP data into CSV or Excel reports for downstream analysis.

---

## Chosen Approach

Used simplified CSV uploads representing SAP flat-file exports.

### Why

CSV exports are:
- common in enterprise workflows
- easier for analysts to review
- realistic for reporting teams
- appropriate for assignment scope

Full SAP integration was intentionally not implemented because:
- it requires enterprise connectivity
- SAP authentication setup
- middleware configuration
- significantly more infrastructure

---

## Sample Data Design

SAP sample records include:
- diesel fuel
- petrol fuel
- liters
- Scope 1 emissions

This reflects realistic stationary combustion reporting patterns.

---

## Real-World Limitations

A production implementation would also require:
- plant code lookup tables
- unit conversion libraries
- supplier mapping
- duplicate detection
- regional formatting support

---

# 2. Utility Electricity Data

## Research Performed

Researched utility provider exports and facilities reporting workflows.

Typical utility exports contain:
- meter IDs
- billing periods
- kWh usage
- tariff categories
- account identifiers

Many utility providers expose downloadable CSV reports through customer portals.

---

## Chosen Approach

Used CSV ingestion for electricity consumption records.

### Why

CSV utility exports are:
- extremely common
- easy for facilities teams to retrieve
- realistic for analyst workflows

---

## Sample Data Design

Utility records include:
- electricity consumption
- kWh units
- Scope 2 categorization

This aligns with common greenhouse gas accounting practices.

---

## Real-World Limitations

A production implementation would likely require:
- billing cycle reconciliation
- time-of-use tariff handling
- renewable energy certificates
- utility-specific APIs
- multi-meter aggregation

---

# 3. Corporate Travel Data

## Research Performed

Reviewed documentation and workflows from:
- Concur
- Navan
- corporate expense systems

Typical travel exports contain:
- airports
- hotel bookings
- travel categories
- employee names
- expense totals

Some systems provide distance data while others require airport-code-based calculations.

---

## Chosen Approach

Used simplified CSV travel exports.

### Why

CSV exports are realistic because:
- finance teams frequently export expense data
- travel reconciliation commonly occurs offline
- analyst review workflows often begin in spreadsheets

---

## Sample Data Design

Travel records include:
- flight travel
- hotel stays
- distance-based emissions
- Scope 3 categorization

This reflects common business travel emissions reporting.

---

## Real-World Limitations

A production implementation would require:
- airport geolocation mapping
- class-of-travel adjustments
- hotel emission factors
- duplicate booking handling
- multi-currency support

---

# Overall Design Philosophy

The ingestion system intentionally focused on:
- realistic enterprise data shapes
- explainable transformations
- analyst review workflows
- auditability
- source traceability

rather than attempting full enterprise-scale integrations.