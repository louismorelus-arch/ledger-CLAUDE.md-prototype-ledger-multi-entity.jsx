# Getting Started

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/louismorelus-arch/ledger-CLAUDE.md-prototype-ledger-multi-entity.jsx.git
cd ledger-CLAUDE.md-prototype-ledger-multi-entity.jsx
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

```bash
cp .env.example .env
```

Edit `.env` with your database credentials and other settings.

### 4. Start with Docker (Recommended)

```bash
docker-compose up
```

This will:
- Start PostgreSQL database
- Run database migrations
- Start the backend API (http://localhost:5000)
- Start the frontend (http://localhost:3000)

### 5. Manual setup (without Docker)

#### Database

```bash
# Create database
creatdb ledger_db

# Run migrations
npm run migrate

# (Optional) Seed with sample data
npm run seed
```

#### Backend

```bash
cd backend
npm install
npm run dev
```

API will be available at `http://localhost:5000`

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

UI will be available at `http://localhost:3000`

## First Time Setup

1. **Register** at http://localhost:3000/register
2. **Login** at http://localhost:3000/login
3. **Create an Entity** to start recording transactions
4. **Create Accounts** for your chart of accounts
5. **Record Transactions** with debits and credits
6. **View Reports** - Trial Balance and Account Balances

## Demo Credentials (after seeding)

- **Email**: demo@example.com
- **Password**: password123
- **Default Entity**: Acme Corporation

## Available Commands

### Development

```bash
# Start all services
npm run dev

# Start frontend only
npm run dev:frontend

# Start backend only
npm run dev:backend
```

### Database

```bash
# Run migrations
npm run migrate

# Seed with sample data
npm run seed
```

### Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch
```

### Building

```bash
# Build all packages
npm run build

# Build specific package
npm run build:frontend
npm run build:backend
```

### Linting

```bash
# Run linter
npm run lint

# Format code
npm run format
```

## Project Structure

```
.
├── frontend/                 # Next.js React application
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/      # React components
│   │   ├── store/           # Redux state management
│   │   ├── services/        # API client services
│   │   └── types/           # TypeScript interfaces
│   ├── package.json
│   └── tsconfig.json
│
├── backend/                  # Express.js API server
│   ├── src/
│   │   ├── index.ts         # Entry point
│   │   ├── data-source.ts   # TypeORM configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business logic
│   │   ├── models/          # Database entities
│   │   ├── routes/          # Express routes
│   │   ├── middleware/      # Express middleware
│   │   ├── migrations/      # Database migrations
│   │   ├── seeds/           # Database seeders
│   │   └── utils/           # Utilities
│   ├── package.json
│   └── tsconfig.json
│
├── shared/                   # Shared types and utilities
│   ├── src/
│   │   ├── types.ts         # TypeScript interfaces
│   │   └── index.ts         # Exports
│   ├── package.json
│   └── tsconfig.json
│
├── db/                       # Database related files
│   └── migrations/           # SQL migrations
│
├── docs/                     # Documentation
│   ├── ARCHITECTURE.md       # System architecture
│   ├── API.md               # API reference
│   └── DATABASE.md          # Database schema
│
├── docker-compose.yml        # Docker orchestration
├── package.json             # Root workspace
├── tsconfig.json            # TypeScript config
├── .env.example             # Environment template
├── README.md                # This file
└── CONTRIBUTING.md          # Contribution guide
```

## Technology Stack

### Frontend
- **Next.js 14** - React framework
- **React 18** - UI library
- **Redux Toolkit** - State management
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **TypeScript** - Type safety

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeORM** - ORM for database
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Joi** - Input validation
- **Winston** - Logging

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **TypeScript** - Type checking
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Documentation

- [Architecture Guide](./docs/ARCHITECTURE.md) - System design and data flow
- [API Reference](./docs/API.md) - Complete endpoint documentation
- [Database Schema](./docs/DATABASE.md) - Database design
- [Contributing Guide](./CONTRIBUTING.md) - Development guidelines

## Common Issues

### Port already in use

Change ports in `.env` or docker-compose.yml:

```bash
# Frontend on 3001
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Backend on 5001
PORT=5001
```

### Database connection failed

Ensure PostgreSQL is running:

```bash
# macOS
brew services start postgresql

# Linux
sudo systemctl start postgresql

# Docker
docker-compose up db
```

### Migrations not running

```bash
# Clear and rebuild
rm -rf backend/dist
npm run migrate
```

## Support

For issues and questions:
1. Check existing [GitHub Issues](https://github.com/louismorelus-arch/ledger-CLAUDE.md-prototype-ledger-multi-entity.jsx/issues)
2. Create a new issue with details
3. Join discussions in GitHub Discussions

## License

MIT
