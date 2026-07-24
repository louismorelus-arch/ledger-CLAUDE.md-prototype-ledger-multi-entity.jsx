// User types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

// Entity types
export interface Entity {
  id: string;
  name: string;
  code: string;
  description?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEntityRequest {
  name: string;
  code: string;
  description?: string;
}

export interface UpdateEntityRequest {
  name?: string;
  description?: string;
  status?: 'active' | 'inactive';
}

// Account types
export type AccountType = 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
export type NormalBalance = 'debit' | 'credit';

export interface Account {
  id: string;
  entityId: string;
  accountNumber: string;
  name: string;
  type: AccountType;
  normalBalance: NormalBalance;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAccountRequest {
  accountNumber: string;
  name: string;
  type: AccountType;
  normalBalance: NormalBalance;
}

// Transaction types
export type TransactionStatus = 'draft' | 'posted' | 'reversed';

export interface JournalEntry {
  id: string;
  transactionId: string;
  accountId: string;
  debitAmount?: number;
  creditAmount?: number;
  description?: string;
  lineNumber: number;
  createdAt: Date;
}

export interface CreateJournalEntry {
  accountId: string;
  debitAmount?: number;
  creditAmount?: number;
  description?: string;
}

export interface Transaction {
  id: string;
  entityId: string;
  transactionDate: Date;
  description: string;
  referenceNumber?: string;
  status: TransactionStatus;
  createdBy: string;
  entries: JournalEntry[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTransactionRequest {
  transactionDate: Date;
  description: string;
  referenceNumber?: string;
  entries: CreateJournalEntry[];
}

// Report types
export interface AccountBalance {
  accountNumber: string;
  name: string;
  type: AccountType;
  balance: number;
}

export interface TrialBalanceReport {
  date: string;
  accounts: {
    accountNumber: string;
    name: string;
    type: AccountType;
    debitBalance: number;
    creditBalance: number;
  }[];
  totalDebits: number;
  totalCredits: number;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
