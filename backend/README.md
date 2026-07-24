# Ledger Backend API

Express.js server providing RESTful API for multi-entity ledger system.

## Setup

```bash
cd backend
npm install
```

## Development

```bash
npm run dev
```

## Database

```bash
# Run migrations
npm run migrate

# Seed with sample data
npm run seed
```

## API Endpoints

See `/docs/API.md` for complete endpoint documentation.

## Environment Variables

- `NODE_ENV` - Environment (development, production)
- `PORT` - Server port (default: 5000)
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - JWT signing secret
- `JWT_EXPIRY` - Token expiration (default: 24h)
