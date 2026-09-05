# Careerado MVP Architecture

## 1. Purpose

The Careerado MVP architecture defines the technical foundation for the investor-ready MVP.

The goal of this architecture is to support the core Careerado marketplace workflow:

Job seekers discover and apply to jobs.

Employers create jobs, manage applicants, and subscribe to paid plans.

The architecture prioritizes:

- Fast MVP development
- Clear separation of responsibilities
- Maintainable code structure
- Ability to expand into the full Careerado platform later

This MVP intentionally avoids unnecessary complexity while preserving future scalability.

---

# 2. High-Level Architecture

Careerado MVP follows a simple client-server architecture.

                User Browser

                     |
                     |

          React + TypeScript Frontend

                     |
                     |

              FastAPI Backend API

                     |
      --------------------------------

      |                              |

PostgreSQL Database          Payment Provider


## Core Components

### Frontend

Responsible for:

- User interface
- Client-side navigation
- Form handling
- API communication
- User experience

Technology:

- React
- TypeScript
- Vite
- Tailwind CSS


### Backend

Responsible for:

- Business logic
- Authentication
- Authorization
- Data processing
- API endpoints
- Payment verification

Technology:

- Python
- FastAPI
- SQLAlchemy
- Alembic


### Database

Responsible for:

- Persistent application data
- User information
- Profiles
- Jobs
- Applications
- Subscription records

Technology:

- PostgreSQL


---

# 3. Frontend Architecture

The frontend follows a feature-based architecture.

Current structure:

frontend/src/

├── app/
├── components/
├── features/
├── hooks/
├── pages/
├── services/
├── types/
└── utils/


## Folder Responsibilities

### app/

Application-level configuration.

Examples:

- Routing
- Global providers
- Application initialization


### components/

Reusable UI components.

Contains:

- Layout components
- Form components
- Feedback components
- Common UI elements


### features/

Business functionality modules.

Current MVP feature areas:

features/

├── auth
├── profile
├── jobs
├── applications
├── companies
├── resumes
└── subscriptions


Each feature owns its related:

- Components
- Logic
- API interactions
- Types


### services/

Handles communication with external systems.

Examples:

- Backend API client
- Authentication requests
- Payment requests


### hooks/

Reusable React hooks.


### types/

Shared TypeScript definitions.


### utils/

General helper functions.

---

# 4. Backend Architecture

The backend follows a modular FastAPI structure.

Current structure:

backend/app/

├── core/
├── database/
├── models/
├── schemas/
├── routers/
└── services/


## Folder Responsibilities

### core/

Application configuration.

Examples:

- Environment settings
- Security configuration
- Application constants


### database/

Database configuration.

Responsible for:

- Database connection
- Session management
- Database initialization


### models/

SQLAlchemy database models.

Represent:

- Users
- Profiles
- Jobs
- Applications
- Subscriptions


### schemas/

Pydantic request and response models.

Responsible for:

- API validation
- Data serialization


### routers/

API endpoint definitions.

Examples:

- Authentication routes
- Job routes
- Application routes
- Subscription routes


### services/

Business logic layer.

Examples:

- Authentication logic
- Resume handling
- Payment processing
- Subscription management

---

# 5. Database Architecture

The MVP uses PostgreSQL as the primary database.

The database stores:

- Authentication data
- User profiles
- Job listings
- Applications
- Subscription information
- Payment records


The detailed database design is documented separately:

docs/DATABASE.md

---

# 6. Authentication Architecture

Authentication follows a secure API-based model.

Flow:
User

|

Registration/Login

|

Backend Authentication

|

Authenticated Session

|

Protected Resources


Authentication responsibilities:

Frontend:

- Login forms
- Token/session handling
- Protected navigation


Backend:

- Credential verification
- User authorization
- Protected endpoint access


---

# 7. Payment Architecture

Employer subscriptions are a required MVP capability.

Payment flow:

Employer

|

Select Subscription Plan

|

Checkout

|

Payment Provider

|

Payment Confirmation/Webhook

|

Backend Verification

|

Subscription Activation


Important principle:

The frontend is never the source of truth for payment completion.

The backend verifies payment status and updates subscription records.

---

# 8. MVP Deployment Architecture

Local development:

Docker Compose

|

├── Frontend Container
|
├── Backend Container
|
└── PostgreSQL Container


Production deployment can later evolve to include:

- Cloud hosting
- Managed databases
- Object storage
- Background workers
- Caching systems


---

# 9. Future Scalability

The MVP architecture is intentionally designed to allow future expansion.

Possible future additions:

- Redis caching
- Background job workers
- Object storage
- AI matching services
- Analytics systems
- Advanced search
- Messaging infrastructure


These are not part of the MVP implementation.

---

# 10. Architecture Principle

Careerado MVP follows this principle:

> Build the smallest complete marketplace system that demonstrates user value, while maintaining a foundation that can evolve into the full Careerado platform.