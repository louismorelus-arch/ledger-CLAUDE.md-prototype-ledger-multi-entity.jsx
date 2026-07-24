import { AppDataSource } from '@/data-source';
import { User } from '@/models/User';
import { Entity } from '@/models/Entity';
import { Account } from '@/models/Account';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';
import { logger } from '@/utils/logger';

const seedDatabase = async () => {
  try {
    await AppDataSource.initialize();
    logger.info('Database connected');

    const userRepository = AppDataSource.getRepository(User);
    const entityRepository = AppDataSource.getRepository(Entity);
    const accountRepository = AppDataSource.getRepository(Account);

    // Create test user
    const hashedPassword = await bcrypt.hash('password123', 10);
    const user = userRepository.create({
      id: uuidv4(),
      email: 'demo@example.com',
      password_hash: hashedPassword,
      first_name: 'Demo',
      last_name: 'User',
    });
    await userRepository.save(user);
    logger.info('Demo user created');

    // Create sample entity
    const entity = entityRepository.create({
      id: uuidv4(),
      name: 'Acme Corporation',
      code: 'ACME001',
      description: 'Sample organization',
    });
    await entityRepository.save(entity);
    logger.info('Sample entity created');

    // Create chart of accounts
    const accounts = [
      { accountNumber: '1000', name: 'Cash', type: 'asset', normalBalance: 'debit' },
      { accountNumber: '1100', name: 'Accounts Receivable', type: 'asset', normalBalance: 'debit' },
      { accountNumber: '1500', name: 'Equipment', type: 'asset', normalBalance: 'debit' },
      { accountNumber: '2000', name: 'Accounts Payable', type: 'liability', normalBalance: 'credit' },
      { accountNumber: '2100', name: 'Notes Payable', type: 'liability', normalBalance: 'credit' },
      { accountNumber: '3000', name: 'Common Stock', type: 'equity', normalBalance: 'credit' },
      { accountNumber: '4000', name: 'Sales Revenue', type: 'revenue', normalBalance: 'credit' },
      { accountNumber: '5000', name: 'Cost of Goods Sold', type: 'expense', normalBalance: 'debit' },
      { accountNumber: '5100', name: 'Salaries Expense', type: 'expense', normalBalance: 'debit' },
      { accountNumber: '5200', name: 'Rent Expense', type: 'expense', normalBalance: 'debit' },
    ];

    for (const acc of accounts) {
      const account = accountRepository.create({
        id: uuidv4(),
        entity_id: entity.id,
        account_number: acc.accountNumber,
        name: acc.name,
        type: acc.type,
        normal_balance: acc.normalBalance,
      });
      await accountRepository.save(account);
    }
    logger.info('Sample accounts created');

    logger.info('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
