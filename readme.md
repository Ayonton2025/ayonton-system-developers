# Ayonton System Developers — Overview

## Project Overview

This repository contains the Ayonton payments and project-management system. It includes a TypeScript/Node backend, a Next.js frontend, database configuration, and utilities for handling payments, invoices, projects, services, users, uploads, and notifications.

## What the System Does (Implemented / Covered)

- Backend API: REST endpoints for authentication, users, projects, services, invoices, payments, webhooks, and admin operations (see `backend/routes` and `backend/controllers`).
- Payment integrations and helpers: payment flows, calculation services, and sample payment tests (`utils/paymentCalculationService.ts`, `scripts/testPaymentSystem.ts`).
- Invoice and billing: models and controllers for invoice creation, retrieval, and lifecycle (`models/Invoice.ts`, `backend/controllers/invoiceController.ts`).
- User and team management: user, team, and permission models and endpoints (`models/User.ts`, `models/Team.ts`).
- File uploads: upload middleware and storage handling (`backend/middleware/uploadMiddleware.ts`).
- Middleware stack: auth, validation, caching, rate-limiting, and security middleware (`backend/middleware`).
- Email templating and notifications: templates and email service utilities (`templates/emails`, `utils/emailService.ts`).
- Scripts and helpers: database setup and utility scripts (`scripts/setupDatabase.ts`).

## Architecture & Folder Layout

- `backend/` — Node/TypeScript API server, controllers, middleware, models, and routes.
- `frontend/` — Next.js app with React components and frontend utilities.
- `database/` — DB connection code, indexes, migrations, and seeds.
- `uploads/` — persisted uploaded files.
- `scripts/` — helper scripts for setup and testing.

## What's Remaining / Known TODOs

- Frontend: finish UI pages, form flows, and integration with latest backend routes.
- Tests: add comprehensive unit and integration tests for critical payment flows and webhooks.
- CI/CD: create GitHub Actions (or other) workflows for automated tests, linting, and deployments.
- Documentation: expand developer docs with setup, local development, and deployment instructions.
- Security & hardening: secret management, input sanitization audit, and improved rate-limiting policies.
- Monitoring & observability: logging aggregation, metrics, and alerts for production.
- Performance: database indexing review and query optimizations.

## Roadmap and Status

This is an active work-in-progress project. We will continue improving features, tests, and documentation. Significant updates will be added to this repository as work proceeds.

## Contributing

Contributions are welcomed. If you'd like to help, please:

1. Fork the repository and create a feature branch.
2. Open a pull request with a clear description of changes.
3. Include tests where applicable and keep changes focused.

If you have questions or want to coordinate work, contact the maintainer at: ayonton@gmail.com

Thank you for your interest — contributions and feedback are appreciated, and we will update this README as the system evolves.
