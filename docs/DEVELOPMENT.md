# Careerado MVP Development Guide

## 1. Purpose

This document defines the development workflow for Careerado MVP.

It explains:

- How to run the project locally
- How services are managed
- How code changes should be made
- How testing is performed
- How database changes are handled

The goal is to maintain a consistent development process while building the MVP.


---

# 2. Project Structure

The repository contains:

```

careerado-mvp/

├── backend/
├── frontend/
├── docs/
├── docker-compose.yml
├── .env.example
└── README.md

```

Responsibilities:

## backend/

Contains:

- FastAPI application
- Database logic
- API routes
- Business services
- Backend tests


## frontend/

Contains:

- React application
- UI components
- Pages
- Feature modules
- Frontend services


## docs/

Contains:

- Product scope
- Architecture decisions
- Database design
- API specifications
- Development workflow


---

# 3. Local Development Setup

## Requirements

Install:

- Docker Desktop
- Git
- Node.js
- npm


Backend and database dependencies are managed through Docker.


---

# 4. Environment Setup

Create local environment file:

```

.env

```

from:

```

.env.example

```

Example:

```

DATABASE_URL=
JWT_SECRET=
PAYMENT_PROVIDER_KEY=

```

Never commit:

```

.env

```

Only:

```

.env.example

```

is tracked in Git.


---

# 5. Running the Application

The project uses Docker Compose.

## Build containers

```

docker compose build

```


## Start development environment

```

docker compose up

```


Services:

```

Frontend
|
|
Backend API
|
|
PostgreSQL

```


## Stop services

```

docker compose down

```


---

# 6. Backend Development

Backend location:

```

backend/

```

Application structure:

```

app/

├── core
├── database
├── models
├── schemas
├── routers
└── services

```


Responsibilities:

## routers

API endpoints.


## models

Database entities.


## schemas

Request and response validation.


## services

Business logic.


## database

Database configuration.


---

# 7. Frontend Development

Frontend location:

```

frontend/

```


Structure:

```

src/

├── app
├── components
├── features
├── hooks
├── pages
├── services
├── types
└── utils

```


Development principles:

- Components should be reusable
- Features should contain related functionality
- API communication should be separated from UI logic
- Shared types should be centralized


---

# 8. Database Workflow

Database:

```

PostgreSQL

```


ORM:

```

SQLAlchemy

```


Migration tool:

```

Alembic

```


Database changes follow this workflow:

```

Modify Model

↓

Create Migration

↓

Review Migration

↓

Apply Migration

↓

Test Application

```


Never modify production database structure manually.


---

# 9. Testing Workflow

Testing is required before completing features.


Backend:

Testing framework:

```

pytest

```


Run tests:

```

docker compose exec backend pytest

```


Tests should cover:

- API behavior
- Business logic
- Database interactions


---

# 10. Git Workflow

Development follows incremental commits.


Commit examples:

```

Add authentication API

Create job model

Implement subscription checkout flow

Fix application status update

```


Commits should:

- Describe one logical change
- Avoid unrelated modifications
- Keep history understandable


---

# 11. Feature Development Workflow

Each feature follows:

```

1. Update documentation

   ```
    ↓
   ```

2. Design database changes

   ```
    ↓
   ```

3. Implement backend

   ```
    ↓
   ```

4. Create API endpoints

   ```
    ↓
   ```

5. Implement frontend

   ```
    ↓
   ```

6. Add tests

   ```
    ↓
   ```

7. Commit changes

```


---

# 12. Code Quality Rules

Development should follow:

- Clear naming conventions
- Small focused modules
- Avoid unnecessary duplication
- Keep business logic out of UI components
- Keep database logic out of API routes


---

# 13. MVP Development Priorities

Implementation order:

## Phase 1

Authentication

- Registration
- Login
- Role handling


## Phase 2

Candidate profile

- Profile
- Education
- Experience
- Skills
- Resume


## Phase 3

Jobs

- Job creation
- Job browsing
- Job details


## Phase 4

Applications

- Apply
- Review
- Status updates


## Phase 5

Payments

- Subscription plans
- Checkout
- Payment verification


---

# 14. Future Infrastructure

The MVP may later introduce:

- Redis
- Background workers
- Object storage
- Advanced search
- AI services
- Analytics


These are not required for MVP development.


---

# 15. Development Principle

Careerado MVP development follows:

> Build the smallest complete version of the marketplace, validate the product, and expand only when required.