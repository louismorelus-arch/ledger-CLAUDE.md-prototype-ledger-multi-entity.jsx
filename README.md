# Multi-Entity Ledger System

A comprehensive double-entry bookkeeping system for managing financial transactions across multiple entities (organizations, businesses, departments).

## Features

- **Multi-Entity Support**: Manage separate ledgers for different organizations
- **Double-Entry Bookkeeping**: Full debit/credit transaction tracking
- **Real-time Dashboard**: View balances and transaction summaries
- **User Authentication**: Secure role-based access control
- **Transaction Management**: Record, edit, and reconcile transactions
- **Financial Reports**: Generate trial balance, income statements, and balance sheets
- **API-First Architecture**: RESTful API with comprehensive endpoints

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Docker & Docker Compose (optional)

### Development Setup

```bash
# Clone the repository
git clone https://github.com/louismorelus-arch/ledger-CLAUDE.md-prototype-ledger-multi-entity.jsx.git
cd ledger-CLAUDE.md-prototype-ledger-multi-entity.jsx

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Run migrations
npm run migrate

# Start development server
npm run dev
```

### Using Docker

```bash
docker-compose up
```

The application will be available at:
- Frontend: http://localhost:3000
- API: http://localhost:5000
- Database: localhost:5432

## Project Structure

```
├── frontend/          # React/Next.js UI application
├── backend/           # Express.js API server
├── shared/            # Shared types and utilities
├── db/                # Database migrations and schemas
├── docker-compose.yml # Docker orchestration
└── package.json       # Root workspace configuration
```

## Available Commands

```bash
# Development
npm run dev           # Start all services in development mode
npm run dev:frontend  # Start frontend only
npm run dev:backend   # Start backend only

# Database
npm run migrate       # Run database migrations
npm run seed          # Seed database with sample data

# Testing
npm run test          # Run all tests
npm run test:watch    # Run tests in watch mode

# Building
npm run build         # Build all applications
npm run build:frontend
npm run build:backend

# Production
npm run start         # Start production server
```

## Documentation

- [Architecture Guide](./docs/ARCHITECTURE.md)
- [API Reference](./docs/API.md)
- [Database Schema](./docs/DATABASE.md)
- [Contributing](./CONTRIBUTING.md)

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **UI Library**: React with TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL with TypeORM
- **Authentication**: JWT with bcrypt
- **Validation**: Joi
- **Logging**: Winston

### DevOps
- **Containerization**: Docker & Docker Compose
- **Testing**: Jest & Supertest
- **Linting**: ESLint & Prettier

## License

MIT
