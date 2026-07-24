import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { Transaction } from './Transaction';
import { Account } from './Account';

@Entity('journal_entries')
export class JournalEntry {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid')
  transaction_id: string;

  @Column('uuid')
  account_id: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  debit_amount: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  credit_amount: number;

  @Column({ nullable: true })
  description: string;

  @Column()
  line_number: number;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Transaction, (transaction) => transaction.entries)
  transaction: Transaction;

  @ManyToOne(() => Account)
  account: Account;
}
