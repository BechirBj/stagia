# Entities and Relationships

This document extracts the backend domain entities from `backend_development_board.md` and defines the suggested relational structure.

## Entity Overview

| Entity | Purpose |
|---|---|
| User | Authentication and common account information |
| Student | Student academic profile |
| Company | Company profile and verification |
| InternshipOffer | Internship offers published by companies |
| Application | A student's application to an internship offer |
| ApplicationHistory | Audit history of application status changes |
| Internship | An accepted and confirmed student internship |
| InternshipDocument | Documents associated with an internship |
| OfferHistory | Offer validation and status history |
| Notification | Notifications sent to platform users |

## Relationships

```mermaid
erDiagram
    USER ||--o| STUDENT : has
    USER ||--o| COMPANY : has
    USER ||--o{ NOTIFICATION : receives
    COMPANY ||--o{ INTERNSHIP_OFFER : publishes
    STUDENT ||--o{ APPLICATION : submits
    INTERNSHIP_OFFER ||--o{ APPLICATION : receives
    APPLICATION ||--o{ APPLICATION_HISTORY : tracks
    APPLICATION ||--o| INTERNSHIP : creates
    STUDENT ||--o{ INTERNSHIP : completes
    COMPANY ||--o{ INTERNSHIP : hosts
    INTERNSHIP ||--o{ INTERNSHIP_DOCUMENT : contains
    INTERNSHIP_OFFER ||--o{ OFFER_HISTORY : tracks
```

## User

Stores authentication and common account information for every platform role.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | Identifier | Yes | Primary key |
| email | String | Yes | Unique login email |
| password | String | Yes | Hashed password |
| role | Enum | Yes | `ADMIN`, `STUDENT`, or `COMPANY` |
| accountStatus | Enum | Yes | Active, inactive, suspended, or deleted state |
| createdAt | DateTime | Yes | Account creation timestamp |
| updatedAt | DateTime | Yes | Last update timestamp |
| deletedAt | DateTime | No | Soft-deletion timestamp |

Relationships:

- One User has zero or one Student profile.
- One User has zero or one Company profile.
- One User has zero or many Notifications.

## Student

Stores the academic profile associated with a student user.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | Identifier | Yes | Primary key |
| userId | Identifier | Yes | Foreign key to User |
| firstName | String | Yes | Student first name |
| lastName | String | Yes | Student last name |
| university | String | Yes | University or institution |
| specialization | String | Yes | Study specialization or field |
| academicInformation | String/Structured value | No | Additional academic information |
| cv | Document reference | No | Student CV file reference |
| createdAt | DateTime | Yes | Profile creation timestamp |
| updatedAt | DateTime | Yes | Last update timestamp |

Relationships:

- Belongs to exactly one User.
- Can submit zero or many Applications.
- Can complete zero or many Internships.
- Can have CV and application documents managed in storage.

## Company

Stores company profile and verification information.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | Identifier | Yes | Primary key |
| userId | Identifier | Yes | Foreign key to User |
| name | String | Yes | Company name |
| description | String | No | Company description |
| address | String | No | Company address |
| verificationStatus | Enum | Yes | Pending, approved, rejected, or suspended state |
| createdAt | DateTime | Yes | Registration timestamp |
| updatedAt | DateTime | Yes | Last update timestamp |

Relationships:

- Belongs to exactly one User.
- Publishes zero or many InternshipOffers.
- Hosts zero or many Internships.

## InternshipOffer

Represents an internship opportunity published by a company.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | Identifier | Yes | Primary key |
| companyId | Identifier | Yes | Foreign key to Company |
| title | String | Yes | Offer title |
| description | String | Yes | Offer description |
| domain | String | Yes | Internship domain |
| location | String | Yes | Internship location |
| duration | String/Number | Yes | Internship duration |
| requirements | String | No | Candidate requirements |
| deadline | Date | Yes | Application deadline |
| status | Enum | Yes | `DRAFT`, `PENDING`, `APPROVED`, `REJECTED`, or `CLOSED` |
| rejectionReason | String | No | Reason returned during validation |
| publishedAt | DateTime | No | Publication timestamp |
| createdAt | DateTime | Yes | Creation timestamp |
| updatedAt | DateTime | Yes | Last update timestamp |
| deletedAt | DateTime | No | Archive or soft-deletion timestamp |

Relationships:

- Belongs to exactly one Company.
- Receives zero or many Applications.
- Has zero or many OfferHistory entries.

## Application

Represents a student's application to an internship offer.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | Identifier | Yes | Primary key |
| studentId | Identifier | Yes | Foreign key to Student |
| offerId | Identifier | Yes | Foreign key to InternshipOffer |
| applicationDate | DateTime | Yes | Submission timestamp |
| status | Enum | Yes | `PENDING`, `ACCEPTED`, `REJECTED`, or `WITHDRAWN` |
| createdAt | DateTime | Yes | Record creation timestamp |
| updatedAt | DateTime | Yes | Last status update timestamp |

Relationships:

- Belongs to exactly one Student.
- Belongs to exactly one InternshipOffer.
- Has zero or many ApplicationHistory entries.
- Can create zero or one Internship after acceptance and confirmation.

Constraints:

- A student can submit only one application for the same offer.
- The offer must be available before submission or acceptance.
- Invalid application status transitions must be rejected.

## ApplicationHistory

Tracks application status changes for auditing and processing.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | Identifier | Yes | Primary key |
| applicationId | Identifier | Yes | Foreign key to Application |
| previousStatus | Enum | No | Status before the change |
| newStatus | Enum | Yes | Status after the change |
| changedBy | Identifier | Yes | User who performed the change |
| reason | String | No | Optional rejection or intervention reason |
| changedAt | DateTime | Yes | Status-change timestamp |

Relationships:

- Belongs to exactly one Application.
- Is associated with the User identified by `changedBy`.

## Internship

Represents a confirmed student internship created from an accepted application.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | Identifier | Yes | Primary key |
| applicationId | Identifier | Yes | Unique foreign key to Application |
| studentId | Identifier | Yes | Foreign key to Student |
| companyId | Identifier | Yes | Foreign key to Company |
| startDate | Date | No | Internship start date |
| endDate | Date | No | Internship end date |
| status | Enum | Yes | `PENDING_VALIDATION`, `ONGOING`, `COMPLETED`, or `CANCELLED` |
| validationStatus | Enum | Yes | Pending, approved, or rejected |
| rejectionReason | String | No | Reason for rejecting validation |
| createdAt | DateTime | Yes | Record creation timestamp |
| updatedAt | DateTime | Yes | Last update timestamp |

Relationships:

- Is optionally created from exactly one accepted Application.
- Belongs to exactly one Student.
- Belongs to exactly one Company.
- Has zero or many InternshipDocuments.
- Is associated with administrative validation history.

## InternshipDocument

Stores documents associated with an internship.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | Identifier | Yes | Primary key |
| internshipId | Identifier | Yes | Foreign key to Internship |
| name | String | Yes | Document name |
| fileReference | String | Yes | Stored file path or identifier |
| documentType | String | No | Document category |
| uploadedBy | Identifier | Yes | User who uploaded the document |
| uploadedAt | DateTime | Yes | Upload timestamp |

Relationships:

- Belongs to exactly one Internship.
- Is associated with a User through `uploadedBy`.

## OfferHistory

Tracks offer validation and status history.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | Identifier | Yes | Primary key |
| offerId | Identifier | Yes | Foreign key to InternshipOffer |
| previousStatus | Enum | No | Status before the change |
| newStatus | Enum | Yes | Status after the change |
| changedBy | Identifier | Yes | Administrator who changed the status |
| reason | String | No | Rejection or modification reason |
| changedAt | DateTime | Yes | Status-change timestamp |

Relationships:

- Belongs to exactly one InternshipOffer.
- Is associated with the User identified by `changedBy`.

## Notification

Stores notifications delivered to a platform user.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | Identifier | Yes | Primary key |
| recipientId | Identifier | Yes | Foreign key to User |
| type | Enum/String | Yes | Notification category |
| message | String | Yes | Notification message |
| readStatus | Boolean | Yes | Whether the notification was read |
| readAt | DateTime | No | Read timestamp |
| createdAt | DateTime | Yes | Notification creation timestamp |

Relationships:

- Belongs to exactly one User recipient.

## Status Enums

| Entity | Values |
|---|---|
| User role | `ADMIN`, `STUDENT`, `COMPANY` |
| InternshipOffer status | `DRAFT`, `PENDING`, `APPROVED`, `REJECTED`, `CLOSED` |
| Application status | `PENDING`, `ACCEPTED`, `REJECTED`, `WITHDRAWN` |
| Internship status | `PENDING_VALIDATION`, `ONGOING`, `COMPLETED`, `CANCELLED` |

## Cardinality Summary

| Parent | Relationship | Child |
|---|---|---|
| User | has zero or one | Student |
| User | has zero or one | Company |
| User | receives zero or many | Notifications |
| Company | publishes zero or many | InternshipOffers |
| Student | submits zero or many | Applications |
| InternshipOffer | receives zero or many | Applications |
| Application | has zero or many | ApplicationHistory |
| Application | creates zero or one | Internship |
| Student | completes zero or many | Internships |
| Company | hosts zero or many | Internships |
| Internship | contains zero or many | InternshipDocuments |
| InternshipOffer | has zero or many | OfferHistory |
