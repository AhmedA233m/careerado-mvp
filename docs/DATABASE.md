# Careerado MVP Database Design

## 1. Database Overview

Careerado MVP uses PostgreSQL as the primary database.

The database stores:

- User accounts
- Candidate profiles
- Employer companies
- Job listings
- Applications
- Subscription information
- Payment records

The database design focuses on supporting the MVP marketplace workflow:

Candidate discovers → applies → tracks application

Employer creates → publishes → reviews applicants


---

# 2. Database Principles

## MVP First

The database only contains entities required for the investor-ready MVP.

Excluded:

- AI matching
- Messaging
- Analytics warehouse
- Advertising system
- Advanced recruiter permissions


## Expandable Design

The schema should allow future additions without major restructuring.

Possible future additions:

- Organizations
- Permissions
- AI services
- Advanced search
- Analytics


## Data Integrity

The database should enforce:

- Foreign key relationships
- Required fields
- Unique constraints
- Valid ownership rules


---

# 3. User and Authentication Domain

## users

Central authentication table for all account types.

All users exist in this table.

Roles:

- candidate
- employer
- admin


Fields:

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| email | string | Unique login email |
| password_hash | string | Encrypted password |
| role | enum | User account type |
| is_active | boolean | Account status |
| created_at | timestamp | Creation time |
| updated_at | timestamp | Last update |


Relationship:
users

1 : 1

job_seeker_profiles

users

1 : 1

companies



---

# 4. Candidate Domain


# job_seeker_profiles

Stores candidate professional information.


Fields:

| Field | Type | Description |
|-|-|-|
| id | UUID | Primary key |
| user_id | UUID | Linked user |
| full_name | string | Candidate name |
| headline | string | Professional title |
| bio | text | About candidate |
| location | string | Location |
| created_at | timestamp | Creation time |
| updated_at | timestamp | Last update |


Relationship:

users

1

|

1

job_seeker_profiles


---

# education

Stores candidate education history.


Fields:

| Field | Type |
|-|-|
| id | UUID |
| profile_id | UUID |
| institution | string |
| degree | string |
| field_of_study | string |
| start_date | date |
| end_date | date |


Relationship:

job_seeker_profile

1

|

many

education


---

# experience

Stores candidate work experience.


Fields:

| Field | Type |
|-|-|
| id | UUID |
| profile_id | UUID |
| company_name | string |
| job_title | string |
| description | text |
| start_date | date |
| end_date | date |


Relationship:

job_seeker_profile

1

|

many

experience


---

# skills

Stores candidate skills.


Fields:

| Field | Type |
|-|-|
| id | UUID |
| profile_id | UUID |
| name | string |


Relationship:

job_seeker_profile

1

|

many

skills


---

# resumes

Stores uploaded resume information.


Fields:

| Field | Type |
|-|-|
| id | UUID |
| profile_id | UUID |
| file_url | string |
| filename | string |
| uploaded_at | timestamp |


Relationship:

job_seeker_profile

1

|

many

resumes


---

# 5. Employer Domain


# companies

Stores employer company information.


Fields:

| Field | Type |
|-|-|
| id | UUID |
| user_id | UUID |
| name | string |
| description | text |
| website | string |
| location | string |
| created_at | timestamp |


Relationship:

users

1

|

1

companies


---

# jobs

Stores employer job postings.


Fields:

| Field | Type |
|-|-|
| id | UUID |
| company_id | UUID |
| title | string |
| description | text |
| location | string |
| employment_type | string |
| status | enum |
| created_at | timestamp |


Job status:

draft
published
closed


Relationship:

company

1

|

many

jobs


---

# applications

Connects candidates and jobs.


Fields:

| Field | Type |
|-|-|
| id | UUID |
| job_id | UUID |
| candidate_id | UUID |
| status | enum |
| applied_at | timestamp |


Application status:

submitted
reviewing
accepted
rejected

Relationship:
candidate

1

|

many

applications

many

|

1

job


---
## Job Publishing Rule

Job creation and publishing are controlled by employer subscription status.

Workflow:

Employer Account
    |
Company Profile
    |
Active Subscription Check
    |
Job Publishing Permission

Only employers with an active subscription can publish jobs.

Draft jobs may exist before activation, but public job visibility requires an active subscription.

---

# 6. Subscription and Payment Domain


# subscription_plans

Available employer subscription plans.


Fields:

| Field | Type |
|-|-|
| id | UUID |
| name | string |
| price | decimal |
| duration | string |
| features | JSON |


---

# subscriptions

Active employer subscriptions.


Fields:

| Field | Type |
|-|-|
| id | UUID |
| company_id | UUID |
| plan_id | UUID |
| status | enum |
| start_date | timestamp |
| end_date | timestamp |


Subscription status:

active
expired
cancelled

Relationship:

company

1

|

many

subscriptions

---

# payments

Stores payment transactions.


Fields:

| Field | Type |
|-|-|
| id | UUID |
| subscription_id | UUID |
| provider | string |
| transaction_id | string |
| amount | decimal |
| status | string |
| created_at | timestamp |


Relationship:

subscription

1

|

many

payments

---

# 7. Application Workflow


Candidate:
Create account

↓

Complete profile

↓

Browse jobs

↓

Apply

↓

Track application status

Employer:

Create account

↓

Create company

↓

Subscribe

↓

Create job

↓

Review applicants

↓

Update status

---

# 8. Future Expansion

Future versions may add:

- Organizations
- Multiple recruiters
- Permissions
- Candidate search marketplace
- AI matching
- Messaging
- Analytics


These are intentionally outside MVP scope.


---

# 9. Database Principle

The Careerado MVP database should provide the smallest complete data model capable of demonstrating the marketplace workflow while maintaining a foundation for future growth.