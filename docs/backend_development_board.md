# Gestion des Stages — Backend Development Board

For backend development, I recommend organizing everything as a development task board, rather than keeping the original Jira user stories as they are.

We'll keep the original EPICs and IDs recognizable, but break each feature into concrete backend tasks that you can actually implement.

The organization follows this hierarchy:

- **EPIC** → A backend module.
- **Feature** → A functionality inside that module.
- **Task** → Something you need to develop.
- **Subtask** → A specific implementation step, when necessary.

The work is organized in implementation order, so you can start with the database and authentication, then move to the business logic, APIs, notifications and statistics.

## Suggested Kanban columns

`BACKLOG` → `TO DO` → `IN PROGRESS` → `TESTING` → `DONE`

## Priority levels

- **P0 Essential:** backend cannot function correctly without it.
- **P1 Important:** core application functionality.
- **P2 Additional:** reporting, improvements and optional functionality.

---

## Phase 0 — Backend foundation

These tasks are prerequisites for the rest of the project. They don't necessarily need their own EPIC in your professor's Jira.

### P0 — Do first

| Task ID | Task | Priority |
|---|---|---|
| BE-001 | Initialize backend project and folder structure | P0 |
| BE-002 | Configure environment variables and configuration files | P0 |
| BE-003 | Configure database connection | P0 |
| BE-004 | Design database entities and relationships | P0 |
| BE-005 | Implement database migrations | P0 |
| BE-006 | Implement common API response structure | P0 |
| BE-007 | Implement global exception handling | P0 |
| BE-008 | Configure request validation | P0 |
| BE-009 | Configure logging | P1 |
| BE-010 | Configure API documentation (Swagger/OpenAPI) | P1 |
| BE-011 | Configure CORS and security settings | P0 |
| BE-012 | Configure backend testing environment | P1 |

Suggested folder structure:

```text
backend/
├── src/
│   ├── config/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── students/
│   │   ├── companies/
│   │   ├── offers/
│   │   ├── applications/
│   │   ├── internships/
│   │   ├── notifications/
│   │   ├── dashboard/
│   │   └── reports/
│   ├── common/
│   ├── database/
│   └── main
├── tests/
├── .env
└── README.md
```

This is a suggested structure, not a requirement to use a specific framework.

---

## Phase 1 — Authentication and user management

**Related EPIC:** GDS-40 — Administration de l'application

### P0 — Foundation

#### BE-AUTH — Authentication

- **AUTH-001** — Create User entity/model.
- **AUTH-002** — Define user roles (ADMIN, STUDENT, COMPANY).
- **AUTH-003** — Implement user registration.
- **AUTH-004** — Implement user login.
- **AUTH-005** — Implement password hashing.
- **AUTH-006** — Implement authentication token generation and validation.
- **AUTH-007** — Implement logout/session invalidation.
- **AUTH-008** — Implement forgot-password functionality.
- **AUTH-009** — Implement password reset.
- **AUTH-010** — Implement authentication middleware/guards.
- **AUTH-011** — Implement role-based authorization.
- **AUTH-012** — Test authentication and authorization endpoints.

#### BE-USERS — User management

- **USER-001** — Create user profile management.
- **USER-002** — Implement retrieving user information.
- **USER-003** — Implement updating user information.
- **USER-004** — Implement retrieving all users (admin only).
- **USER-005** — Implement filtering users by role.
- **USER-006** — Implement account activation/deactivation.
- **USER-007** — Implement user account deletion or soft deletion.
- **USER-008** — Implement changing user roles (admin only).
- **USER-009** — Implement user account validation.
- **USER-010** — Test user management endpoints.

#### BE-STUDENTS — Student profiles

- **STUDENT-001** — Create Student entity/model.
- **STUDENT-002** — Define relationship between Student and User.
- **STUDENT-003** — Implement student profile creation.
- **STUDENT-004** — Implement updating student academic information.
- **STUDENT-005** — Implement retrieving student profile.
- **STUDENT-006** — Implement uploading and managing CV/documents.
- **STUDENT-007** — Implement listing students for authorized users.
- **STUDENT-008** — Test student profile endpoints.

#### BE-COMPANIES — Company management

**Related story:** GDS-42

- **COMPANY-001** — Create Company entity/model.
- **COMPANY-002** — Define relationship between Company and User.
- **COMPANY-003** — Implement company registration.
- **COMPANY-004** — Implement company profile retrieval.
- **COMPANY-005** — Implement company profile updating.
- **COMPANY-006** — Implement listing partner companies.
- **COMPANY-007** — Implement company verification/approval.
- **COMPANY-008** — Implement accepting or rejecting company registration requests.
- **COMPANY-009** — Implement company account suspension.
- **COMPANY-010** — Implement company deletion or deactivation.
- **COMPANY-011** — Test company management endpoints.

---

## Phase 2 — Internship offers management

**Related to:** Offer management and GDS-40 (GDS-43)

### P0 — Core functionality

#### BE-OFFERS — Internship offers

- **OFFER-001** — Create InternshipOffer entity/model.
- **OFFER-002** — Define relationship between InternshipOffer and Company.
- **OFFER-003** — Define offer attributes (title, description, domain, location, duration, requirements, deadline, etc.).
- **OFFER-004** — Implement creating an internship offer.
- **OFFER-005** — Implement updating an internship offer.
- **OFFER-006** — Implement deleting or archiving an internship offer.
- **OFFER-007** — Implement retrieving offer details.
- **OFFER-008** — Implement listing all published offers.
- **OFFER-009** — Implement filtering offers by domain, location and duration.
- **OFFER-010** — Implement searching offers by title or keywords.
- **OFFER-011** — Implement offer status management (DRAFT, PENDING, APPROVED, REJECTED, CLOSED).
- **OFFER-012** — Implement publishing an approved offer.
- **OFFER-013** — Implement closing an offer after its deadline or when manually closed.
- **OFFER-014** — Restrict company access to its own offers.
- **OFFER-015** — Test internship offer endpoints.

#### BE-OFFER-ADMIN — Offer validation

**Related story:** GDS-43

- **OFFER-ADMIN-001** — Implement listing offers awaiting validation.
- **OFFER-ADMIN-002** — Implement offer detail review for administrators.
- **OFFER-ADMIN-003** — Implement approving an internship offer.
- **OFFER-ADMIN-004** — Implement rejecting an internship offer.
- **OFFER-ADMIN-005** — Implement storing rejection reasons.
- **OFFER-ADMIN-006** — Implement modifying or deactivating non-compliant offers.
- **OFFER-ADMIN-007** — Implement offer validation history.
- **OFFER-ADMIN-008** — Test administrative offer validation.

---

## Phase 3 — Application management

**Related EPIC:** Proposed GDS-45 — Gestion des candidatures

**Related existing story:** GDS-18 — Retirer une candidature.

### P0 — Core functionality

This is one of the most important backend modules because it connects students, companies and internship offers.

#### BE-APPLICATIONS — Student applications

- **APP-001** — Create Application entity/model.
- **APP-002** — Define relationship between Application and Student.
- **APP-003** — Define relationship between Application and InternshipOffer.
- **APP-004** — Define application status (PENDING, ACCEPTED, REJECTED, WITHDRAWN).
- **APP-005** — Implement submitting an application.
- **APP-006** — Prevent students from applying twice to the same offer.
- **APP-007** — Validate offer availability before accepting an application.
- **APP-008** — Implement retrieving a student's applications.
- **APP-009** — Implement retrieving application details.
- **APP-010** — Implement application withdrawal (GDS-18).
- **APP-011** — Validate application withdrawal permissions and status.
- **APP-012** — Implement application status history.
- **APP-013** — Implement application document attachment.
- **APP-014** — Test student application endpoints.

#### BE-APPLICATION-REVIEW — Company application management

- **APP-REVIEW-001** — Implement listing applications received by a company.
- **APP-REVIEW-002** — Restrict companies to applications for their own offers.
- **APP-REVIEW-003** — Implement retrieving candidate information.
- **APP-REVIEW-004** — Implement viewing candidate CV and documents.
- **APP-REVIEW-005** — Implement accepting an application.
- **APP-REVIEW-006** — Implement rejecting an application.
- **APP-REVIEW-007** — Implement updating application status.
- **APP-REVIEW-008** — Prevent invalid status transitions.
- **APP-REVIEW-009** — Implement application processing history.
- **APP-REVIEW-010** — Test company application management.

#### BE-APPLICATION-ADMIN — Administrative supervision

**Related story:** GDS-44

- **APP-ADMIN-001** — Implement retrieving all platform applications.
- **APP-ADMIN-002** — Implement filtering applications by student, company, offer and status.
- **APP-ADMIN-003** — Implement viewing application details.
- **APP-ADMIN-004** — Implement administrative intervention on problematic applications.
- **APP-ADMIN-005** — Implement tracking application status changes.
- **APP-ADMIN-006** — Test application administration endpoints.

---

## Phase 4 — Internship tracking and management

**Related story:** GDS-44 — Superviser les candidatures et les stages.

### P1 — Important

An application and an internship should be separate entities. An accepted application can lead to the creation of an internship record.

#### BE-INTERNSHIPS — Internship management

- **INTERN-001** — Create Internship entity/model.
- **INTERN-002** — Define relationship between Internship, Student and Company.
- **INTERN-003** — Define relationship with the accepted Application.
- **INTERN-004** — Define internship status (PENDING_VALIDATION, ONGOING, COMPLETED, CANCELLED).
- **INTERN-005** — Implement creating an internship from an accepted application.
- **INTERN-006** — Implement retrieving internship details.
- **INTERN-007** — Implement listing student internships.
- **INTERN-008** — Implement listing company internships.
- **INTERN-009** — Implement updating internship information.
- **INTERN-010** — Implement starting an internship.
- **INTERN-011** — Implement completing an internship.
- **INTERN-012** — Implement internship status tracking.
- **INTERN-013** — Implement internship document management.
- **INTERN-014** — Implement internship history.
- **INTERN-015** — Test internship management endpoints.

#### BE-INTERNSHIP-ADMIN — Internship supervision

- **INTERN-ADMIN-001** — Implement listing all internships.
- **INTERN-ADMIN-002** — Implement filtering internships by status.
- **INTERN-ADMIN-003** — Implement viewing internship details.
- **INTERN-ADMIN-004** — Implement validating internships.
- **INTERN-ADMIN-005** — Implement rejecting internship validation with a reason.
- **INTERN-ADMIN-006** — Implement supervising ongoing internships.
- **INTERN-ADMIN-007** — Implement viewing completed internships.
- **INTERN-ADMIN-008** — Implement internship validation history.
- **INTERN-ADMIN-009** — Test administrative internship endpoints.

---

## Phase 5 — Notification system

**Related EPIC:** GDS-20 — Notifications

### P1 — Important

#### BE-NOTIFICATIONS — Notification management

- **NOTIF-001** — Create Notification entity/model.
- **NOTIF-002** — Define relationship between Notification and User.
- **NOTIF-003** — Define notification types.
- **NOTIF-004** — Implement notification creation service.
- **NOTIF-005** — Implement retrieving user notifications.
- **NOTIF-006** — Implement retrieving unread notifications.
- **NOTIF-007** — Implement marking a notification as read.
- **NOTIF-008** — Implement marking all notifications as read.
- **NOTIF-009** — Implement deleting notifications.
- **NOTIF-010** — Implement notification history.
- **NOTIF-011** — Implement notification pagination.
- **NOTIF-012** — Test notification endpoints.

#### BE-NOTIFICATION-TRIGGERS — Automatic notifications

- **NOTIF-TRIGGER-001** — Notify student when an application is accepted.
- **NOTIF-TRIGGER-002** — Notify student when an application is rejected.
- **NOTIF-TRIGGER-003** — Notify student when an application status changes.
- **NOTIF-TRIGGER-004** — Notify company when a student applies.
- **NOTIF-TRIGGER-005** — Notify company when a student withdraws an application.
- **NOTIF-TRIGGER-006** — Notify users when an offer is approved or rejected.
- **NOTIF-TRIGGER-007** — Notify students about internship status changes.
- **NOTIF-TRIGGER-008** — Notify administrators about pending validations.
- **NOTIF-TRIGGER-009** — Implement notification dispatching mechanism.
- **NOTIF-TRIGGER-010** — Test automatic notification triggers.

---

## Phase 6 — Dashboard and statistics

**Related EPIC:** GDS-19 — Tableau de bord et statistiques

### P1 — Important

The backend should provide aggregated data. The frontend will be responsible for rendering charts and graphs.

#### BE-DASHBOARD — Role-based dashboards

- **DASH-001** — Create dashboard service.
- **DASH-002** — Implement administrator dashboard endpoint.
- **DASH-003** — Implement student dashboard endpoint.
- **DASH-004** — Implement company dashboard endpoint.
- **DASH-005** — Restrict dashboard data according to user role.
- **DASH-006** — Implement retrieving recent platform activity.
- **DASH-007** — Implement retrieving recent user activity.
- **DASH-008** — Test dashboard endpoints for each role.

#### BE-STATISTICS — Global statistics

- **STAT-001** — Implement total number of registered students.
- **STAT-002** — Implement total number of registered companies.
- **STAT-003** — Implement total number of internship offers.
- **STAT-004** — Implement total number of applications.
- **STAT-005** — Implement counting applications by status.
- **STAT-006** — Implement counting ongoing internships.
- **STAT-007** — Implement counting completed internships.
- **STAT-008** — Implement counting internships awaiting validation.
- **STAT-009** — Implement statistics by company.
- **STAT-010** — Implement statistics by internship domain.
- **STAT-011** — Implement student registration evolution over time.
- **STAT-012** — Implement application evolution over time.
- **STAT-013** — Implement date-range filtering for statistics.
- **STAT-014** — Test statistics calculations.

#### BE-STUDENT-DASHBOARD — Student activity

- **STUDENT-DASH-001** — Implement retrieving student's total applications.
- **STUDENT-DASH-002** — Implement retrieving accepted applications.
- **STUDENT-DASH-003** — Implement retrieving rejected applications.
- **STUDENT-DASH-004** — Implement retrieving pending applications.
- **STUDENT-DASH-005** — Implement retrieving current internship information.
- **STUDENT-DASH-006** — Implement retrieving recent activity.

#### BE-COMPANY-DASHBOARD — Company activity

- **COMPANY-DASH-001** — Implement retrieving company's total offers.
- **COMPANY-DASH-002** — Implement retrieving published offers.
- **COMPANY-DASH-003** — Implement retrieving pending offers.
- **COMPANY-DASH-004** — Implement retrieving applications received.
- **COMPANY-DASH-005** — Implement counting applications by status.
- **COMPANY-DASH-006** — Implement retrieving ongoing internships.

---

## Phase 7 — Reports and exports

**Related EPIC:** GDS-25 — Gestion des statistiques et des rapports

### P2 — Additional functionality

#### BE-REPORTS — Report generation

- **REPORT-001** — Create report generation service.
- **REPORT-002** — Implement global platform activity report.
- **REPORT-003** — Implement internship offers report.
- **REPORT-004** — Implement applications report.
- **REPORT-005** — Implement internship tracking report.
- **REPORT-006** — Implement company statistics report.
- **REPORT-007** — Implement student statistics report.
- **REPORT-008** — Implement report filtering by date.
- **REPORT-009** — Implement report filtering by company.
- **REPORT-010** — Implement report filtering by application status.
- **REPORT-011** — Implement PDF report export.
- **REPORT-012** — Implement Excel report export.
- **REPORT-013** — Test report generation and exports.

---

## Phase 8 — Final backend quality and security

These tasks are important because the application handles personal information, student documents and company data.

### P0 / P1

#### BE-SECURITY — Security

- **SEC-001** — Verify authorization on all protected endpoints.
- **SEC-002** — Verify users cannot access other users' private data.
- **SEC-003** — Verify companies cannot access other companies' applications.
- **SEC-004** — Validate uploaded file types and sizes.
- **SEC-005** — Protect sensitive user information.
- **SEC-006** — Prevent unauthorized modifications of application statuses.
- **SEC-007** — Verify password reset security.
- **SEC-008** — Implement appropriate rate limiting.
- **SEC-009** — Review database access and query security.

#### BE-TESTING — Testing

- **TEST-001** — Write authentication unit tests.
- **TEST-002** — Write user management unit tests.
- **TEST-003** — Write company management unit tests.
- **TEST-004** — Write internship offer unit tests.
- **TEST-005** — Write application management unit tests.
- **TEST-006** — Write internship management unit tests.
- **TEST-007** — Write notification unit tests.
- **TEST-008** — Write dashboard and statistics unit tests.
- **TEST-009** — Implement integration tests for important workflows.
- **TEST-010** — Test invalid inputs and unauthorized requests.
- **TEST-011** — Test application-to-internship workflow.

#### BE-DOCUMENTATION — Documentation

- **DOC-001** — Document backend installation.
- **DOC-002** — Document environment variables.
- **DOC-003** — Document database schema.
- **DOC-004** — Document authentication endpoints.
- **DOC-005** — Document API endpoints.
- **DOC-006** — Document user roles and permissions.
- **DOC-007** — Document application workflow.
- **DOC-008** — Document deployment instructions.

---

## Database design — What to implement first

Before implementing all these endpoints, I recommend designing the database around these entities.

### Main database entities (suggested relational structure)

| Entity | Contents |
|---|---|
| User | Authentication, email, password, role, account status |
| Student | Academic information, university, specialization, CV |
| Company | Company name, description, address, verification status |
| InternshipOffer | Title, description, requirements, deadline, status |
| Application | Student, offer, application date, status |
| Internship | Student, company, dates, status, validation |
| Notification | Recipient, type, message, read status, date |
| ApplicationHistory | Application status changes and timestamps |
| InternshipDocument | Documents associated with an internship |
| OfferHistory | Offer validation and status history |

### Suggested entity relationships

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

A few design decisions:

- User should handle authentication and common account information.
- Student and Company should contain their respective profile information.
- Application should represent the student's application, not the internship itself.
- Internship should be created when an application is accepted and the internship is confirmed.
- Notification should be reusable for every user role.
- History entities are useful for tracking changes and auditing administrative actions.

---

## Recommended development order

Don't implement the modules in random order. Some depend on others.

```mermaid
flowchart TD
    A[Backend Setup] --> B[Database Design]
    B --> C[Authentication and Roles]
    C --> D[User and Profile Management]
    D --> E[Company Management]
    E --> F[Internship Offers]
    F --> G[Application Management]
    G --> H[Internship Management]
    H --> I[Notifications]
    I --> J[Dashboards and Statistics]
    J --> K[Reports and Exports]
    K --> L[Final Testing and Documentation]
```

This is the recommended main sequence. You can develop notifications and some administration functions in parallel once their dependencies are ready.
