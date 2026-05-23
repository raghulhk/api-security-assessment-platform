# Automated API Security Assessment Framework

Professional API Security Testing Framework built using FastAPI, Async Python, SQLAlchemy, Docker, and Next.js.

## Features

- Full API Security Scanning
- CORS Misconfiguration Detection
- Security Headers Analysis
- Rate Limiting Detection
- IDOR Scanner
- Sensitive Data Exposure Scanner
- JSON & HTML Report Generation
- SQLite Database Persistence
- Interactive Frontend Dashboard
- Docker Support
- Swagger API Documentation

---

## Tech Stack

### Backend
- FastAPI
- Python 3.12
- SQLAlchemy
- SQLite
- AsyncIO
- Uvicorn

### Frontend
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui

### DevOps
- Docker
- Docker Compose

---

## Project Architecture

```text
Frontend (Next.js)
       |
       v
FastAPI Backend
       |
       v
Scanner Engine
       |
       +--> CORS Scanner
       +--> Security Headers Scanner
       +--> Rate Limit Scanner
       +--> IDOR Scanner
       +--> Sensitive Data Scanner
       |
       v
SQLite Database + Reports
