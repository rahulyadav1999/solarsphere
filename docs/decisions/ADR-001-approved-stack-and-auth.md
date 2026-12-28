# ADR-001: Approved Technology Stack and Authentication

**Status:** Accepted  
**Date:** 28 December 2026  
**Decision Owners:** SolarSphere Project

## 1. Context

SolarSphere requires a maintainable architecture that supports a modern web interface, Python-based business logic, relational data management, and future machine learning capabilities.

The project is initially developed by a small team, so implementation simplicity, security, and manageable infrastructure costs are important.

## 2. Decisions

The following technology choices are approved:

| Component | Decision |
|---|---|
| Frontend | Next.js |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend | Python + FastAPI |
| Database | PostgreSQL |
| Managed platform | Supabase |
| Authentication | Supabase Auth |
| ORM | SQLAlchemy |
| Migrations | Alembic |
| Validation | Pydantic |
| Testing | Pytest |
| Version control | Git + GitHub |
| Architecture | Modular Monolith |

## 3. Authentication Decision

**Selected:** Supabase Auth.

### Reasons

- Provides managed authentication.
- Reduces the need to build security-sensitive authentication infrastructure.
- Integrates with the Next.js frontend.
- Supports token-based authentication for backend APIs.
- Works alongside Supabase PostgreSQL.

### Authentication Workflow

1. User registers or signs in through Supabase Auth.
2. Supabase issues an access token.
3. The frontend includes the token in protected API requests.
4. FastAPI verifies the token.
5. FastAPI derives the authenticated user identity.
6. Backend authorization determines whether the user can access the requested resource.

### Security Requirements

- Validate token signature and relevant claims.
- Never trust client-supplied user IDs for ownership.
- Protect user-owned database records.
- Configure appropriate Row Level Security policies.
- Keep service-role keys and secrets on trusted server infrastructure.

## 4. Architecture Decision

**Selected:** Modular Monolith.

A modular monolith provides clear separation of application responsibilities without the deployment and operational complexity of microservices.

The backend will initially operate as one FastAPI application with independently organized feature modules.

## 5. Alternatives Considered

### Custom Authentication with FastAPI

Rejected for the initial release because it introduces additional security implementation and maintenance responsibilities.

### Microservices

Rejected because the current product scope does not justify distributed services.

### Separate Database Infrastructure

Supabase-managed PostgreSQL was selected to reduce initial infrastructure management.

## 6. Consequences

### Benefits

- Faster initial development.
- Reduced authentication implementation burden.
- Clear separation between frontend, backend, and database.
- Python remains available for future solar calculations and ML.
- Architecture supports future product expansion.

### Trade-offs

- The project depends on Supabase for managed authentication.
- Supabase configuration and security policies require careful management.
- The modular monolith must maintain clear module boundaries as the application grows.

## 7. Review Conditions

Reconsider these decisions only when there is a demonstrated requirement involving:

- Performance or scaling limitations.
- Infrastructure cost.
- Security requirements.
- Operational complexity.
- New product capabilities.

Any change must be documented through a new ADR.

## 8. Final Decision

The technology stack, modular monolith architecture, and Supabase Auth are accepted as SolarSphere's approved engineering baseline.

Future changes are permitted through documented architecture decisions.