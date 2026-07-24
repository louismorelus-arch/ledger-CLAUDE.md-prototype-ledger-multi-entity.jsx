import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { User } from '@/models/User';
import { Entity } from '@/models/Entity';
import { Account } from '@/models/Account';
import { Transaction } from '@/models/Transaction';
import { JournalEntry } from '@/models/JournalEntry';
import { UserEntity } from '@/models/UserEntity';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USER || 'ledger',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'ledger_db',
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
  entities: [User, Entity, Account, Transaction, JournalEntry, UserEntity],
  migrations: ['src/migrations/*.ts'],
  subscribers: [],
});
