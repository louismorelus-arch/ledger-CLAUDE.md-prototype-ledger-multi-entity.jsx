import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from './User';
import { Entity as LedgerEntity } from './Entity';

@Entity('user_entities')
export class UserEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid')
  user_id: string;

  @Column('uuid')
  entity_id: string;

  @Column()
  role: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => User, (user) => user.userEntities)
  user: User;

  @ManyToOne(() => LedgerEntity, (entity) => entity.userEntities)
  entity: LedgerEntity;
}
