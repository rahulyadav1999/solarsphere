# SolarSphere — Product Requirements Document

**Version:** 1.1  
**Status:** Approved baseline  
**Initial Market:** Hyderabad, Telangana, India

## 1. Product Overview

SolarSphere is an integrated solar energy assessment and management platform designed to help users understand solar potential, evaluate financial benefits, and manage solar installations.

The initial release focuses on residential users, with an architecture that supports future commercial expansion.

## 2. Product Vision

Make solar energy adoption easier through reliable assessments, transparent financial estimates, useful energy insights, and accessible technology.

## 3. Target Users

- Homeowners considering rooftop solar.
- Existing residential solar owners.
- Businesses considering solar adoption (future expansion).
- Solar enthusiasts, students, and researchers.

## 4. Core Product Modules

1. Rooftop Solar Assessment
2. Solar Financial Calculator
3. Solar Generation Forecasting
4. Solar Performance Monitoring
5. AI-Assisted Panel Diagnostics
6. Government Solar Scheme Information
7. Environmental Impact Tracking
8. User Accounts and Dashboard

## 5. Initial Release Scope

The first release will include:

- User registration and authentication.
- User profile management.
- Property registration and management.
- Rooftop solar potential assessment.
- Solar installation cost and savings estimation.
- A personal dashboard.

Forecasting, monitoring, computer vision, and commercial workflows are planned for later releases.

## 6. Functional Requirements

### FR-01: User Authentication
Users must be able to register, sign in, and sign out using Supabase Auth.

### FR-02: User Profile
Authenticated users must be able to access and manage their basic profile information.

### FR-03: Property Management
Users must be able to create, view, update, and delete their own properties.

Property records should support:
- Property type.
- Usage type.
- Address and location.
- Roof area and other assessment inputs as the product evolves.

### FR-04: Rooftop Assessment
The platform should estimate suitable solar capacity using documented inputs and engineering assumptions.

### FR-05: Financial Calculator
The platform should estimate installation cost, potential savings, payback period, and long-term financial impact.

### FR-06: Energy Forecasting
Future releases should estimate solar generation using weather and solar irradiance data.

### FR-07: Performance Monitoring
Future releases should allow users to record and review solar installation performance.

### FR-08: AI Diagnostics
Future releases may provide preliminary image-based panel defect identification where suitable training and validation data exist.

### FR-09: Government Information
The platform should provide verified solar scheme information with official sources and last-verified dates.

### FR-10: Environmental Impact
The platform should estimate renewable energy generation and associated emissions avoided using documented conversion factors.

### FR-11: Dashboard
Users should have a dashboard showing their properties, assessments, and relevant solar information.

## 7. Non-Functional Requirements

- Security: Protect user accounts and property data.
- Privacy: Restrict access to user-owned records.
- Performance: Keep common application interactions responsive.
- Reliability: Handle unavailable external services gracefully.
- Maintainability: Use modular and testable components.
- Scalability: Support future expansion across India.
- Transparency: Disclose estimates, assumptions, and data limitations.

## 8. Important Product Constraints

- Solar calculations must be based on explicit assumptions.
- Subsidy eligibility must not be guaranteed without verified rules.
- Real-time monitoring requires genuine device integrations.
- AI diagnostics must not be presented as certified inspections.
- Synthetic data must never be presented as real measurements.

## 9. User Journey — Initial Release

1. User visits SolarSphere.
2. User creates an account.
3. User signs in.
4. User adds a property.
5. User enters property and roof information.
6. User requests a rooftop solar assessment.
7. User reviews estimated system capacity and financial results.
8. User can return to the dashboard to view saved information.

## 10. Success Metrics

- Successful registration and sign-in.
- Successful property creation and management.
- Successful completion of rooftop assessments.
- Accuracy and transparency of solar estimates.
- Reliability of the financial calculator.
- User engagement and return visits.

## 11. Future Expansion

- Commercial solar assessment.
- More detailed solar generation forecasts.
- Inverter and smart-meter integrations.
- Computer vision diagnostics.
- Advanced analytics and reporting.
- Expansion beyond Hyderabad into other Indian markets.