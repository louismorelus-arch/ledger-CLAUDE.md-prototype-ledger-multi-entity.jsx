# Architecture Guide

## System Overview

The Multi-Entity Ledger System is built with a modern, scalable architecture:

```
┌─────────────┐         ┌──────────────┐         ┌────────────┐
│   Frontend  │◄──────►│   REST API   │◄──────►│ PostgreSQL │
│  Next.js    │        │  Express.js  │        │            │
└─────────────┘        └──────────────┘        └────────────┘
   (React)                                          (TypeORM)
```

## Frontend Architecture

**Location**: `/frontend`

The frontend is built with Next.js 14 and provides:
- Page-based routing
- Server-side rendering for SEO
- API layer for backend communication
- Redux for state management
- Tailwind CSS for styling

### Key Components
- `app/` - Next.js app router pages
- `components/` - Reusable React components
- `store/` - Redux slices and selectors
- `services/` - API client and utilities
- `types/` - TypeScript interfaces

## Backend Architecture

**Location**: `/backend`

The backend implements a layered architecture:

```
Routes → Controllers → Services → Repositories → Database
```

### Core Layers

1. **Routes** (`src/routes/`)
   - Express route definitions
   - Request routing and validation

2. **Controllers** (`src/controllers/`)
   - HTTP request handlers
   - Request/response transformation
   - Input validation

3. **Services** (`src/services/`)
   - Business logic
   - Transaction management
   - Multi-entity context

4. **Repositories** (`src/repositories/`)
   - Data access layer
   - TypeORM queries
   - Database abstraction

5. **Models** (`src/models/`)
   - Entity definitions
   - Database schema
   - Relationships

### Database Schema

Key entities:
- `entities` - Organizations/businesses
- `accounts` - Chart of accounts
- `transactions` - Journal entries
- `journal_entries` - Debit/credit postings
- `users` - System users
- `users_entities` - User-entity associations

## Authentication Flow

1. User logs in with credentials
2. Backend validates and returns JWT token
3. Frontend stores token in secure cookie
4. Subsequent requests include JWT in Authorization header
5. Backend middleware validates token and sets user context

## Multi-Entity Support

Every request context includes:
- `currentUser` - Authenticated user
- `currentEntity` - Selected entity ID
- `userPermissions` - Scoped permissions

All queries are automatically scoped to the current entity.

## Data Flow

### Creating a Transaction

```
Frontend Form
    ↓
API POST /api/transactions
    ↓
Controller validates
    ↓
Service applies business rules
    ↓
Repository inserts transaction + journal entries
    ↓
Database persists atomically
    ↓
Response returned to frontend
```

## Deployment

- **Frontend**: Deployed as static Next.js build or on Vercel
- **Backend**: Deployed as containerized service
- **Database**: Managed PostgreSQL instance
- **Orchestration**: Docker Compose for local dev, Kubernetes for production
