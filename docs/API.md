# API Reference

## Base URL

```
http://localhost:5000/api
```

## Authentication

All endpoints (except `/auth/login` and `/auth/register`) require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Core Endpoints

### Authentication

#### POST /auth/register
Register a new user.

```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### POST /auth/login
Authenticate and receive JWT token.

```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

Response:
```json
{
  "token": "eyJhbGc...",
  "user": { "id": "...", "email": "..." }
}
```

### Entities

#### GET /entities
List all entities accessible to current user.

#### POST /entities
Create new entity (admin only).

```json
{
  "name": "Company Name",
  "code": "COMP001",
  "description": "Description"
}
```

#### GET /entities/:id
Get entity details.

#### PUT /entities/:id
Update entity.

### Accounts

#### GET /entities/:entityId/accounts
List chart of accounts for entity.

#### POST /entities/:entityId/accounts
Create new account.

```json
{
  "accountNumber": "1000",
  "name": "Cash",
  "type": "asset",
  "normalBalance": "debit"
}
```

### Transactions

#### GET /entities/:entityId/transactions
List transactions for entity.

Query parameters:
- `startDate` - ISO date
- `endDate` - ISO date
- `status` - draft|posted|reversed

#### POST /entities/:entityId/transactions
Create new transaction.

```json
{
  "transactionDate": "2024-01-15",
  "description": "Office supplies",
  "referenceNumber": "INV001",
  "entries": [
    { "accountId": "...", "debitAmount": 100 },
    { "accountId": "...", "creditAmount": 100 }
  ]
}
```

#### GET /entities/:entityId/transactions/:id
Get transaction details with entries.

#### PUT /entities/:entityId/transactions/:id
Update transaction (draft only).

#### DELETE /entities/:entityId/transactions/:id
Delete transaction (draft only).

### Reports

#### GET /entities/:entityId/reports/trial-balance
Generate trial balance report.

```json
{
  "date": "2024-01-31",
  "accounts": [
    {
      "accountNumber": "1000",
      "name": "Cash",
      "debitBalance": 5000,
      "creditBalance": 0
    }
  ],
  "totalDebits": 50000,
  "totalCredits": 50000
}
```

#### GET /entities/:entityId/reports/account-balance
Get account balances.

## Error Responses

### 400 Bad Request
```json
{
  "error": "Validation failed",
  "details": { "field": "error message" }
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid or missing token"
}
```

### 403 Forbidden
```json
{
  "error": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "error": "Internal server error"
}
```
