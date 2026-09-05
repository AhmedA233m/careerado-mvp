# API Design Principles

Before defining endpoints, we lock these rules.

---

# 1. API Style

We use REST API design.

Base URL:

```text
/api/v1
```

Example:

```text
GET /api/v1/jobs
```

---

# 2. Authentication

Authentication endpoints:

```text
/auth
```

Protected resources require authentication.

Example:

```text
Authorization: Bearer <token>
```

---

# 3. Role-Based Access

Based on our database decision:

```text
users.role

candidate
employer
admin
```

Permissions:

| Role      | Access                                   |
| --------- | ---------------------------------------- |
| Candidate | Profile, jobs, applications              |
| Employer  | Company, jobs, applicants, subscriptions |
| Admin     | Management access                        |

---

# API Domain Structure

The MVP API will contain:

```text
/api/v1

├── auth
├── users
├── profiles
├── jobs
├── applications
├── companies
└── subscriptions
```

---

# 1. Authentication API

## Register

Creates a new account.

```
POST /auth/register
```

Access:

Public

Request:

```json
{
  "email": "user@example.com",
  "password": "password",
  "role": "candidate"
}
```

Response:

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "role": "candidate"
}
```

---

## Login

```
POST /auth/login
```

Access:

Public

Request:

```json
{
  "email": "user@example.com",
  "password": "password"
}
```

Response:

```json
{
  "access_token": "token",
  "token_type": "bearer"
}
```

---

## Logout

```
POST /auth/logout
```

Access:

Authenticated users

Purpose:

Invalidate session/token if required.

---

## Registration Rules

Public registration supports:

- candidate
- employer

Admin accounts are created manually and cannot be created through the public registration endpoint.

---

# 2. Candidate Profile API

Base:

```
/profiles
```

---

## Get Current Profile

```
GET /profiles/me
```

Access:

Candidate

---

## Create Profile

```
POST /profiles
```

Access:

Candidate

Request:

```json
{
  "full_name": "Ahmed",
  "headline": "Backend Developer",
  "bio": "..."
}
```

---

## Update Profile

```
PUT /profiles/me
```

Access:

Candidate

---

# Education API

## Add Education

```
POST /profiles/me/education
```

---

## List Education

```
GET /profiles/me/education
```

---

# Experience API

## Add Experience

```
POST /profiles/me/experience
```

---

## List Experience

```
GET /profiles/me/experience
```

---

# Skills API

## Add Skill

```
POST /profiles/me/skills
```

---

## List Skills

```
GET /profiles/me/skills
```

---

# Resume API

## Upload Resume

```
POST /profiles/me/resumes
```

Access:

Candidate

---

## List Resumes

```
GET /profiles/me/resumes
```

---

# 3. Job API

Base:

```
/jobs
```

---

# Public Job Discovery

## List Jobs

```
GET /jobs
```

Access:

Public

Purpose:

Job browsing.

---

## View Job

```
GET /jobs/{job_id}
```

Access:

Public

---

# Employer Job Management

## Create Job

```
POST /jobs
```

Access:

Employer

Requirements:

* authenticated employer
* active subscription

---

## Update Job

```
PUT /jobs/{job_id}
```

Access:

Employer owner

---

## Delete Job

```
DELETE /jobs/{job_id}
```

Access:

Employer owner

---

# 4. Company API

Base:

```
/companies
```

---

## Create Company

```
POST /companies
```

Access:

Employer

---

## Get Company

```
GET /companies/me
```

---

## Update Company

```
PUT /companies/me
```

---

# 5. Application API

Base:

```
/applications
```

---

# Candidate Actions

## Apply For Job

```
POST /jobs/{job_id}/apply
```

Access:

Candidate

---

## View Applications

```
GET /applications/me
```

Access:

Candidate

---

# Employer Actions

## View Job Applicants

```
GET /jobs/{job_id}/applications
```

Access:

Employer owner

---

## Update Application Status

```
PUT /applications/{application_id}/status
```

Access:

Employer owner

Request:

```json
{
  "status": "reviewing"
}
```

Allowed statuses:

```
submitted
reviewing
accepted
rejected
```

---

# 6. Subscription API

Base:

```
/subscriptions
```

---

## View Plans

```
GET /subscriptions/plans
```

Access:

Public

---

## Create Checkout

```
POST /subscriptions/create-checkout
```

Access:

Employer

Purpose:

Start payment process.

---

## Payment Webhook

```
POST /subscriptions/webhook
```

Access:

Payment provider only

Purpose:

Confirm payment.

Important:

The frontend does not activate subscriptions.

---

## Current Subscription

```
GET /subscriptions/current
```

Access:

Employer

---

# 7. Admin API

MVP minimal.

Base:

```
/admin
```

---

## View Users

```
GET /admin/users
```

---

## View Jobs

```
GET /admin/jobs
```

---

## Remove Job

```
DELETE /admin/jobs/{job_id}
```

---

# 8. Error Handling

Standard error format:

```json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "Job not found"
  }
}
```

Common responses:

```
200 OK

201 Created

400 Bad Request

401 Unauthorized

403 Forbidden

404 Not Found

500 Internal Server Error
```

---

# 9. API Development Principle

The API should expose only the minimum functionality required for the MVP marketplace workflow:

Candidate:

```
Register
→ Create Profile
→ Browse Jobs
→ Apply
→ Track Application
```

Employer:

```
Register
→ Create Company
→ Subscribe
→ Create Jobs
→ Review Applicants
```

The API should remain simple enough for MVP speed while maintaining a structure that supports future platform expansion.

---
