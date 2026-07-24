import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { Entity as LedgerEntity } from './Entity';

@Entity('accounts')
export class Account {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid')
  entity_id: string;

  @Column()
  account_number: string;

  @Column()
  name: string;

  @Column()
  type: string;

  @Column()
  normal_balance: string;

  @Column({ default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => LedgerEntity, (entity) => entity.accounts)
  entity: LedgerEntity;
}
