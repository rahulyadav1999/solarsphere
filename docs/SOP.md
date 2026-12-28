# SolarSphere — Standard Operating Procedure

**Version:** 1.1  
**Status:** Approved baseline  
**Project:** SolarSphere

## 1. Purpose

This document establishes the standard engineering workflow for developing, testing, maintaining, and documenting SolarSphere.

## 2. Development Principles

- Build one feature at a time.
- Prioritize correctness, security, and maintainability.
- Keep implementation modular and testable.
- Avoid unnecessary complexity.
- Verify functionality before marking tasks complete.
- Document significant technical decisions.

## 3. Technology Standards

- Frontend: Next.js, TypeScript, Tailwind CSS.
- Backend: Python, FastAPI.
- Database: PostgreSQL through Supabase.
- Authentication: Supabase Auth.
- ORM: SQLAlchemy.
- Database migrations: Alembic.
- Testing: Pytest.
- Version control: Git and GitHub.

## 4. Project Structure

```text
solarsphere/
├── docs/
├── frontend/
├── backend/
├── tests/
├── README.md
├── .env.example
└── .gitignore
```

## 5. Coding Standards

### Frontend
- Use TypeScript.
- Prefer reusable components.
- Keep UI components separate from business logic.
- Validate user inputs.
- Provide clear loading, error, and success states.

### Backend
- Use FastAPI route handlers for HTTP concerns.
- Keep business logic in service modules.
- Use Pydantic for request and response validation.
- Use SQLAlchemy for database operations.
- Handle exceptions consistently.

### Database
- Use PostgreSQL.
- Use migrations for schema changes.
- Associate user-owned records with authenticated users.
- Apply authorization checks to every protected operation.

## 6. Authentication and Security

- Use Supabase Auth.
- Validate access tokens in FastAPI.
- Never trust a user ID supplied by the frontend as proof of ownership.
- Derive the authenticated user identity from a verified token.
- Apply Row Level Security where appropriate.
- Never expose service-role credentials in frontend code.
- Store secrets in environment variables.
- Never commit `.env` files.

## 7. Testing Standards

- Test critical business logic.
- Test API validation and error handling.
- Test authentication and authorization.
- Test database ownership boundaries.
- Run relevant tests before committing changes.
- Do not claim successful testing without execution evidence.

## 8. Data Quality

- Prefer official and traceable sources.
- Record data provenance where applicable.
- Validate external data before using it.
- Clearly label sample and synthetic data.
- Never present fabricated measurements as real-world results.

## 9. Git Workflow

- Use `main` as the stable branch.
- Make focused commits.
- Use descriptive commit messages.
- Review changes before pushing.
- Do not commit secrets, temporary files, or generated environments.

## 10. Documentation

Keep the following documents updated:

- PRD.md
- ARCHITECTURE.md
- MASTER_TRACKER.md
- DATABASE.md
- API.md
- TESTING.md
- DEPLOYMENT.md
- Architecture Decision Records

## 11. AI-Assisted Development

- Understand generated code before adopting it.
- Verify commands and code locally.
- Avoid copying code without understanding its purpose.
- Investigate errors using their actual output.
- Do not introduce unnecessary dependencies.

## 12. Completion Criteria

A task is complete only when:

1. Implementation is finished.
2. Relevant tests pass.
3. Security and authorization implications are checked.
4. Documentation is updated where necessary.
5. Changes are reviewed.
6. Work is committed to Git.

## 13. Change Management

Significant changes to architecture, dependencies, data models, or security decisions must be documented through an Architecture Decision Record.

The approved architecture may evolve when evidence justifies a change.