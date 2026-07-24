import { v4 as uuidv4 } from 'uuid';

export class CreateInitialIndexes1234567890007 {
  public async up(queryRunner: any): Promise<void> {
    await queryRunner.query(`CREATE INDEX idx_accounts_entity_id ON accounts(entity_id);`);
    await queryRunner.query(`CREATE INDEX idx_transactions_entity_id ON transactions(entity_id);`);
    await queryRunner.query(`CREATE INDEX idx_transactions_date ON transactions(transaction_date);`);
    await queryRunner.query(`CREATE INDEX idx_journal_entries_transaction_id ON journal_entries(transaction_id);`);
    await queryRunner.query(`CREATE INDEX idx_journal_entries_account_id ON journal_entries(account_id);`);
    await queryRunner.query(`CREATE INDEX idx_user_entities_user_id ON user_entities(user_id);`);
    await queryRunner.query(`CREATE INDEX idx_user_entities_entity_id ON user_entities(entity_id);`);
  }

  public async down(queryRunner: any): Promise<void> {
    await queryRunner.query(`DROP INDEX idx_accounts_entity_id;`);
    await queryRunner.query(`DROP INDEX idx_transactions_entity_id;`);
    await queryRunner.query(`DROP INDEX idx_transactions_date;`);
    await queryRunner.query(`DROP INDEX idx_journal_entries_transaction_id;`);
    await queryRunner.query(`DROP INDEX idx_journal_entries_account_id;`);
    await queryRunner.query(`DROP INDEX idx_user_entities_user_id;`);
    await queryRunner.query(`DROP INDEX idx_user_entities_entity_id;`);
  }
}
