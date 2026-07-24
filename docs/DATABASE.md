# Database Schema

## Overview

The ledger system uses PostgreSQL with a normalized schema supporting double-entry bookkeeping.

## Core Tables

### `entities`
Represents organizations or business units.

```sql
CREATE TABLE entities (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### `accounts`
Chart of accounts for each entity.

```sql
CREATE TABLE accounts (
  id UUID PRIMARY KEY,
  entity_id UUID NOT NULL REFERENCES entities(id),
  account_number VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- asset, liability, equity, revenue, expense
  normal_balance VARCHAR(10) NOT NULL, -- debit or credit
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(entity_id, account_number)
);
```

### `transactions`
Top-level transaction record.

```sql
CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  entity_id UUID NOT NULL REFERENCES entities(id),
  transaction_date DATE NOT NULL,
  description VARCHAR(255) NOT NULL,
  reference_number VARCHAR(100),
  status VARCHAR(50) DEFAULT 'posted', -- draft, posted, reversed
  created_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### `journal_entries`
Individual debit/credit postings.

```sql
CREATE TABLE journal_entries (
  id UUID PRIMARY KEY,
  transaction_id UUID NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
  account_id UUID NOT NULL REFERENCES accounts(id),
  debit_amount DECIMAL(15,2),
  credit_amount DECIMAL(15,2),
  description VARCHAR(255),
  line_number INT,
  created_at TIMESTAMP DEFAULT NOW(),
  CHECK (debit_amount IS NOT NULL OR credit_amount IS NOT NULL),
  CHECK ((debit_amount IS NULL OR debit_amount > 0) AND (credit_amount IS NULL OR credit_amount > 0))
);
```

### `users`
System users.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### `user_entities`
User access to entities.

```sql
CREATE TABLE user_entities (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  role VARCHAR(50) NOT NULL, -- admin, manager, viewer
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, entity_id)
);
```

## Indexes

```sql
CREATE INDEX idx_accounts_entity_id ON accounts(entity_id);
CREATE INDEX idx_transactions_entity_id ON transactions(entity_id);
CREATE INDEX idx_transactions_date ON transactions(transaction_date);
CREATE INDEX idx_journal_entries_transaction_id ON journal_entries(transaction_id);
CREATE INDEX idx_journal_entries_account_id ON journal_entries(account_id);
CREATE INDEX idx_user_entities_user_id ON user_entities(user_id);
CREATE INDEX idx_user_entities_entity_id ON user_entities(entity_id);
```

## Key Constraints

- Transactions must balance (sum of debits = sum of credits)
- Each entity has independent account charts
- Users can access multiple entities
- Audit trail maintained through created_at/updated_at
