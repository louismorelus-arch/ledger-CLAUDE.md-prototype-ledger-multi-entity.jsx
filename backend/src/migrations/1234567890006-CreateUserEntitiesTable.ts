import { MigrationInterface, QueryRunner, Table, TableForeignKey } from 'typeorm';

export class CreateUserEntitiesTable1234567890005 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'user_entities',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            default: "uuid_generate_v4()",
          },
          {
            name: 'user_id',
            type: 'uuid',
          },
          {
            name: 'entity_id',
            type: 'uuid',
          },
          {
            name: 'role',
            type: 'varchar',
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
        uniques: [
          {
            name: 'UQ_user_entity',
            columnNames: ['user_id', 'entity_id'],
          },
        ],
      })
    );

    await queryRunner.createForeignKey(
      'user_entities',
      new TableForeignKey({
        columnNames: ['user_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'CASCADE',
      })
    );

    await queryRunner.createForeignKey(
      'user_entities',
      new TableForeignKey({
        columnNames: ['entity_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'entities',
        onDelete: 'CASCADE',
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('user_entities');
  }
}
