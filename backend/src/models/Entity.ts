import { Entity as TypeORMEntity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToMany } from 'typeorm';
import { Account } from './Account';
import { Transaction } from './Transaction';
import { UserEntity } from './UserEntity';

@TypeORMEntity('entities')
export class Entity {
  @PrimaryColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  code: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ default: 'active' })
  status: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => Account, (account) => account.entity)
  accounts: Account[];

  @OneToMany(() => Transaction, (transaction) => transaction.entity)
  transactions: Transaction[];

  @OneToMany(() => UserEntity, (userEntity) => userEntity.entity)
  userEntities: UserEntity[];
}
