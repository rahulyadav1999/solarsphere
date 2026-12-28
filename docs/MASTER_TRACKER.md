# SolarSphere — Master Project Tracker

**Version:** 1.1  
**Project Status:** Phase 1 — In Progress  
**Last Updated:** 28 December 2026

## Status Definitions

- [ ] Not started
- [x] Completed
- [~] In progress
- [!] Blocked

## Phase 0 — Product and Architecture Planning

- [x] Define product vision and target users.
- [x] Define initial geographic focus.
- [x] Define initial residential release scope.
- [x] Approve technology stack.
- [x] Approve modular monolith architecture.
- [x] Select Supabase Auth.
- [x] Establish engineering standards.
- [x] Draft product requirements.
- [x] Draft technical architecture.
- [x] Prepare Phase 1 implementation plan.

## Phase 1 — Engineering Foundation and User Accounts

### Milestone 1: Repository and Environment

- [x] Create GitHub repository.
- [x] Clone repository locally.
- [x] Create initial project directories.
- [x] Create README.md.
- [x] Create SOP.md.
- [x] Create PRD.md.
- [x] Create ARCHITECTURE.md.
- [ ] Create MASTER_TRACKER.md in the repository.
- [ ] Create Architecture Decision Record.
- [ ] Create `.gitignore`.
- [ ] Create `.env.example`.
- [ ] Review and commit documentation.
- [ ] Push initial documentation to GitHub.

### Milestone 2: Frontend Foundation

- [ ] Initialize Next.js with TypeScript.
- [ ] Configure Tailwind CSS.
- [ ] Create application layout.
- [ ] Create Home page.
- [ ] Create Sign In page.
- [ ] Create Sign Up page.
- [ ] Create Dashboard page.
- [ ] Verify responsive layout and navigation.

### Milestone 3: Backend Foundation

- [ ] Set up Python environment.
- [ ] Install FastAPI and core dependencies.
- [ ] Create backend application structure.
- [ ] Implement health-check endpoint.
- [ ] Configure environment variables.
- [ ] Configure CORS.
- [ ] Verify API documentation.

### Milestone 4: Supabase and Authentication

- [ ] Create Supabase project.
- [ ] Configure authentication settings.
- [ ] Connect frontend to Supabase Auth.
- [ ] Implement registration.
- [ ] Implement sign-in.
- [ ] Implement sign-out.
- [ ] Implement session handling.
- [ ] Implement FastAPI access-token validation.
- [ ] Protect authenticated endpoints.
- [ ] Configure database authorization and RLS.

### Milestone 5: Database and Property Management

- [ ] Define initial database schema.
- [ ] Configure SQLAlchemy.
- [ ] Configure Alembic.
- [ ] Create initial migration.
- [ ] Implement property creation.
- [ ] Implement property retrieval.
- [ ] Implement property updates.
- [ ] Implement property deletion.
- [ ] Enforce authenticated ownership.
- [ ] Write database and API tests.

### Milestone 6: Integration and Review

- [ ] Connect frontend to backend.
- [ ] Verify registration-to-property workflow.
- [ ] Test authorization boundaries.
- [ ] Test validation and error handling.
- [ ] Update documentation.
- [ ] Resolve critical defects.
- [ ] Complete Phase 1 review.

## Phase 2 — Rooftop Solar Assessment

- [ ] Define assessment inputs.
- [ ] Research solar calculation methodology.
- [ ] Implement initial capacity estimation.
- [ ] Implement generation estimation.
- [ ] Validate calculations.
- [ ] Build assessment interface.
- [ ] Save and retrieve assessments.
- [ ] Test assessment workflows.

## Phase 3 — Solar Financial Calculator

- [ ] Research installation cost assumptions.
- [ ] Define tariff and consumption inputs.
- [ ] Implement savings calculations.
- [ ] Implement payback estimation.
- [ ] Implement long-term projections.
- [ ] Research subsidy eligibility rules.
- [ ] Build financial calculator interface.
- [ ] Validate financial outputs.

## Phase 4 — Forecasting and Monitoring

- [ ] Evaluate weather and irradiance sources.
- [ ] Integrate relevant external data.
- [ ] Define forecasting methodology.
- [ ] Evaluate available historical datasets.
- [ ] Build generation forecasting.
- [ ] Define solar installation records.
- [ ] Implement manual energy readings.
- [ ] Compare expected and actual generation.

## Phase 5 — Advanced Solar Intelligence

- [ ] Research suitable panel defect datasets.
- [ ] Define diagnostics scope.
- [ ] Develop and evaluate computer vision models.
- [ ] Implement preliminary diagnostics.
- [ ] Research performance anomaly detection.
- [ ] Validate all model outputs.

## Phase 6 — Information, Impact, and Expansion

- [ ] Build verified government scheme information.
- [ ] Add source references and verification dates.
- [ ] Implement environmental impact estimates.
- [ ] Evaluate commercial property workflows.
- [ ] Prepare wider India expansion.

## Project Rules

1. Work on one task at a time.
2. Verify implementation before marking completion.
3. Update this tracker after completed milestones.
4. Record significant technical changes as ADRs.
5. Never expose credentials or confidential information.
6. Never represent synthetic data as real measurements.
7. Do not expand scope without reviewing its impact.

## Current Position

**Phase:** 1 — Engineering Foundation and User Accounts  
**Current milestone:** 1 — Repository and Environment  
**Next task:** Create ADR-001 documenting the approved technology stack and authentication decision.

**Phase 1 completion requires all six milestones to pass their acceptance criteria.**