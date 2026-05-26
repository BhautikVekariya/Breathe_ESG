# Breathe ESG Assignment

## Overview

This project is a simplified ESG emissions ingestion and analyst review platform built using:

- Django REST Framework
- React
- PostgreSQL / SQLite
- Recharts

The system ingests emissions-related data from multiple enterprise source types, normalizes it into a unified structure, and provides an analyst review workflow with audit tracking.

---

# Features

## Ingestion Sources

Supports ingestion from:

- SAP fuel procurement exports
- Utility electricity exports
- Corporate travel records

---

# Core Functionality

- CSV upload ingestion
- Multi-source tracking
- Emissions normalization
- Scope 1 / 2 / 3 categorization
- Suspicious record detection
- Approve / Reject workflow
- Audit trail logging
- Dashboard analytics
- CSV export
- Search and filtering

---

# Tech Stack

## Backend

- Django
- Django REST Framework
- Pandas

## Frontend

- React
- Axios
- Recharts

---

# Project Structure

```txt
backend/
frontend/
MODEL.md
DECISIONS.md
TRADEOFFS.md
SOURCES.md