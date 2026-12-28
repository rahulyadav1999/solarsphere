# SolarSphere — Technical Architecture Specification

**Version:** 1.1  
**Status:** Approved baseline  
**Architecture Style:** Modular Monolith

## 1. Architecture Overview

SolarSphere will use a modular monolith architecture.

The frontend, backend, and database will be separate logical components, but the backend will initially be deployed as one application.

This keeps the system maintainable without introducing unnecessary microservice complexity.

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js |
| Programming language | TypeScript |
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

## 3. High-Level Architecture

```text
                  USER
                    |
                    v
          NEXT.JS FRONTEND
                    |
          +---------+---------+
          |                   |
          v                   v
     SUPABASE AUTH        FASTAPI BACKEND
          |                   |
          |              TOKEN VALIDATION
          |                   |
          |              BUSINESS LOGIC
          |                   |
          |              SQLALCHEMY
          |                   |
          +-------------------+
                    |
                    v
             POSTGRESQL
                SUPABASE
```

The frontend handles user interaction. FastAPI handles application business logic. Supabase provides managed authentication and PostgreSQL infrastructure.

## 4. Frontend Architecture

Technology:
- Next.js
- TypeScript
- Tailwind CSS

Responsibilities:
- Application pages and navigation.
- Registration and sign-in interfaces.
- User dashboard.
- Property management interface.
- Rooftop assessment interface.
- Financial calculator interface.
- API communication and session handling.

Frontend modules should be organized around product features rather than putting all application logic in a single component.

## 5. Backend Architecture

Technology:
- Python
- FastAPI
- Pydantic
- SQLAlchemy

Logical modules:

- `auth`: Authentication and user identity verification.
- `users`: User profile operations.
- `properties`: Property management.
- `solar_assessment`: Rooftop assessment calculations.
- `financial`: Solar financial calculations.
- `forecasting`: Future generation forecasting.
- `monitoring`: Future installation monitoring.
- `diagnostics`: Future computer vision capabilities.

The initial implementation will prioritize authentication, users, and properties.

## 6. Authentication Architecture

**Provider:** Supabase Auth.

Authentication workflow:

1. User registers or signs in through the frontend.
2. Supabase Auth authenticates the user.
3. The frontend receives an access token.
4. The frontend includes the token in protected API requests.
5. FastAPI validates the token using trusted Supabase signing configuration.
6. FastAPI derives the authenticated user identity.
7. The backend authorizes access to the requested resource.

Security requirements:
- Validate token signature, issuer, audience, and expiry as appropriate to the configured Supabase token format.
- Never trust user IDs supplied by the client for ownership checks.
- Protect private routes.
- Apply database ownership restrictions.
- Keep private credentials on the server only.

## 7. Database Architecture

**Database:** PostgreSQL through Supabase.

Initial logical entities:

- Users / authenticated identities.
- User profiles.
- Properties.

Future entities:

- Rooftop assessments.
- Solar installations.
- Energy readings.
- Financial projections.
- Forecast records.
- Diagnostic records.

User-owned records must have clear ownership relationships.

Database migrations will be managed through Alembic. Database authorization and Supabase Row Level Security must be designed together to avoid inconsistent or bypassable security policies.

## 8. Solar Calculation Engine

Solar calculations will be implemented as independent Python business-logic modules.

Initial assessment inputs may include:
- Location.
- Roof area.
- Roof orientation and tilt, when known.
- Electricity consumption.
- System assumptions and losses.

Outputs may include:
- Estimated system capacity.
- Estimated energy generation.
- Estimated installation cost.
- Estimated savings.
- Estimated payback period.

All calculations must document assumptions and units. Results must be described as estimates, not guarantees.

## 9. External Integrations

Candidate sources:

| Purpose | Source |
|---|---|
| Weather | Open-Meteo |
| Solar irradiance | NASA POWER / PVGIS |
| Maps | OpenStreetMap |
| Government schemes | MNRE / National Portal for Rooftop Solar |
| Electricity tariffs | Official state tariff sources |

External services must be isolated behind integration modules. The application must handle timeouts, unavailable services, invalid responses, and stale data.

## 10. Future Machine Learning Architecture

Machine learning will be introduced only when relevant data and validated use cases are available.

Potential technologies:
- Scikit-learn.
- XGBoost.
- PyTorch.

Potential applications:
- Solar generation forecasting.
- Performance anomaly detection.
- Image-based panel diagnostics.

Training, validation, inference, and data provenance must be documented separately. Models must not be presented as reliable without appropriate evaluation.

## 11. Background Processing

The first release will not introduce a distributed task queue.

If future workloads require asynchronous processing, we will evaluate a lightweight background-processing approach based on actual requirements.

Redis and other infrastructure will not be introduced without a demonstrated need.

## 12. Deployment Strategy

Initial development:
- Local Next.js frontend.
- Local FastAPI backend.
- Supabase-managed database and authentication.

Production hosting will be selected later based on deployment requirements, security, cost, and reliability.

Docker may be introduced when it improves environment consistency.

## 13. Security and Observability

Security:
- HTTPS in production.
- Secure session handling.
- Token validation.
- User-level authorization.
- Input validation.
- Secret management.
- Appropriate database access policies.

Observability:
- Structured application logs.
- Useful error messages.
- Health-check endpoints.
- Monitoring of external integration failures.

## 14. Architecture Constraints

- No initial microservices.
- No Kubernetes in the first release.
- No unnecessary infrastructure.
- No custom authentication system.
- No unverified solar performance claims.
- No fabricated production measurements.

## 15. Architecture Change Management

Significant changes must be documented in an Architecture Decision Record (ADR), including alternatives, rationale, trade-offs, and consequences.

The approved baseline can evolve when engineering evidence supports the change.