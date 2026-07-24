import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, Check } from 'typeorm';
import { Entity as LedgerEntity } from './Entity';
import { JournalEntry } from './JournalEntry';

@Entity('transactions')
export class Transaction {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid')
  entity_id: string;

  @Column('date')
  transaction_date: Date;

  @Column()
  description: string;

  @Column({ nullable: true })
  reference_number: string;

  @Column({ default: 'posted' })
  status: string;

  @Column('uuid')
  created_by: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => LedgerEntity, (entity) => entity.transactions)
  entity: LedgerEntity;

  @OneToMany(() => JournalEntry, (entry) => entry.transaction, { cascade: true })
  entries: JournalEntry[];
}
