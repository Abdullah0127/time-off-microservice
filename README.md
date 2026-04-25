# Time-Off Microservice (TRD)

## Overview

This microservice is responsible for handling employee time-off requests while ensuring synchronization with an external Human Capital Management (HCM) system, which acts as the source of truth for employee leave balances.

The system ensures that every leave request is validated against the employee’s available balance before approval or rejection.

---

## Problem Statement

Employees request leave through the ReadyOn system, but all leave balances are maintained in an external HCM system (e.g., Workday, SAP).

The key challenge is to ensure:

- Consistency between internal service and external HCM system
- Accurate real-time validation of available leave balance
- Safe handling of external system failures or inconsistencies
- Preventing overuse of leave beyond available balance

---

## Architecture

- NestJS backend framework
- SQLite database for persistent storage
- HCM mock service (simulating external system)
- TypeORM for ORM mapping

---

## Core Components

### 1. TimeOff Service

- Handles creation and retrieval of leave requests
- Validates leave request against HCM balance
- Stores requests in database
- Implements business logic for approval/rejection

---

### 2. HCM Service (Mock)

- Maintains in-memory employee balances
- Provides balance lookup
- Deducts balance after approval
- Simulates external HR system (e.g., Workday/SAP)

---

### 3. Database (SQLite)

- Stores time-off requests
- Ensures persistence across restarts
- Tracks request status (APPROVED / REJECTED / PENDING)

---

## API Endpoints

### TimeOff

- POST /timeoff → create request
- GET /timeoff → list requests

### HCM

- GET /hcm/:id → get employee balance

---

## Flow

1. Employee submits leave request
2. System checks HCM balance
3. If sufficient:
   - Request is APPROVED
   - Balance is deducted
   - Request is stored in DB
4. If insufficient:
   - Request is REJECTED
   - No changes are made

---

## Error Handling

- Invalid employee → request rejected
- Insufficient balance → request rejected
- Missing HCM record → safe failure response
- External system failure → no state mutation performed

---

## Design Decisions

- Used NestJS for modular and scalable architecture
- Used TypeORM for database abstraction
- Used SQLite for simplicity and portability
- Mocked HCM to simulate real-world external dependency
- Separation of concerns between controller, service, and external system

---

## Testing Strategy

- Manual API testing via Postman / Thunder Client

### Covered Scenarios:

- Valid leave request processing
- Insufficient balance rejection
- Invalid employee handling
- Multiple sequential requests
- Balance consistency after deduction

---

## Edge Cases Considered

- Employee not found in HCM system
- Concurrent leave requests affecting balance
- Negative or invalid input values
- External HCM failure or timeout
- Duplicate request submissions

---

## Assumptions

- HCM is the single source of truth for balances
- Each request belongs to a single employee
- No overlapping leave validation required
- System operates in a simplified HR workflow

---

## Future Improvements

- Add authentication (JWT-based security)
- Implement manager approval workflow
- Replace mock HCM with real external API integration
- Add Redis caching for performance optimization
- Add automated unit and integration testing
- Implement rate limiting for API protection
- Add event-driven architecture (Kafka/RabbitMQ)

---

## Summary

This microservice demonstrates:

- Clean and modular backend architecture
- External system integration (HCM simulation)
- Defensive backend design principles
- Real-world leave management workflow
- Proper separation of concerns and scalability considerations

This system reflects real-world HR workflows where multiple systems must stay consistent while handling unreliable external dependencies.
