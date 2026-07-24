import { Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { AppDataSource } from '@/data-source';
import { Transaction } from '@/models/Transaction';
import { JournalEntry } from '@/models/JournalEntry';
import { Account } from '@/models/Account';
import { UserEntity } from '@/models/UserEntity';
import { AuthRequest } from '@/middleware/auth';
import { ValidationError, NotFoundError, ForbiddenError } from '@/utils/errors';
import { createTransactionSchema } from '@/utils/schemas';
import { logger } from '@/utils/logger';

const transactionRepository = AppDataSource.getRepository(Transaction);
const journalEntryRepository = AppDataSource.getRepository(JournalEntry);
const accountRepository = AppDataSource.getRepository(Account);
const userEntityRepository = AppDataSource.getRepository(UserEntity);

const checkEntityAccess = async (userId: string, entityId: string) => {
  const userEntity = await userEntityRepository.findOne({
    where: { user_id: userId, entity_id: entityId },
  });
  if (!userEntity) {
    throw new ForbiddenError(403, 'You do not have access to this entity');
  }
};

export const getTransactions = async (req: AuthRequest, res: Response) => {
  const { entityId } = req.params;
  const { startDate, endDate, status } = req.query;

  await checkEntityAccess(req.user!.id, entityId);

  let query = transactionRepository.createQueryBuilder('t').where('t.entity_id = :entityId', { entityId });

  if (startDate) {
    query = query.andWhere('t.transaction_date >= :startDate', { startDate });
  }

  if (endDate) {
    query = query.andWhere('t.transaction_date <= :endDate', { endDate });
  }

  if (status) {
    query = query.andWhere('t.status = :status', { status });
  }

  const transactions = await query.leftJoinAndSelect('t.entries', 'entries').getMany();

  res.json(transactions);
};

export const getTransaction = async (req: AuthRequest, res: Response) => {
  const { entityId, transactionId } = req.params;

  await checkEntityAccess(req.user!.id, entityId);

  const transaction = await transactionRepository.findOne({
    where: { id: transactionId, entity_id: entityId },
    relations: ['entries'],
  });

  if (!transaction) {
    throw new NotFoundError();
  }

  res.json(transaction);
};

export const createTransaction = async (req: AuthRequest, res: Response) => {
  const { entityId } = req.params;
  const { error, value } = createTransactionSchema.validate(req.body);

  if (error) {
    throw new ValidationError(400, 'Validation failed', error.details);
  }

  await checkEntityAccess(req.user!.id, entityId);

  const { transactionDate, description, referenceNumber, entries } = value;

  // Validate entries balance
  const totalDebits = entries.reduce((sum: number, e: any) => sum + (e.debitAmount || 0), 0);
  const totalCredits = entries.reduce((sum: number, e: any) => sum + (e.creditAmount || 0), 0);

  if (Math.abs(totalDebits - totalCredits) > 0.01) {
    throw new ValidationError(400, 'Transaction must balance (debits must equal credits)');
  }

  const transaction = transactionRepository.create({
    id: uuidv4(),
    entity_id: entityId,
    transaction_date: transactionDate,
    description,
    reference_number: referenceNumber,
    created_by: req.user!.id,
  });

  await transactionRepository.save(transaction);

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const account = await accountRepository.findOne({
      where: { id: entry.accountId, entity_id: entityId },
    });

    if (!account) {
      throw new ValidationError(400, `Account ${entry.accountId} not found`);
    }

    const journalEntry = journalEntryRepository.create({
      id: uuidv4(),
      transaction_id: transaction.id,
      account_id: entry.accountId,
      debit_amount: entry.debitAmount,
      credit_amount: entry.creditAmount,
      line_number: i + 1,
    });

    await journalEntryRepository.save(journalEntry);
  }

  logger.info(`Transaction created: ${transaction.id}`);

  res.status(201).json(transaction);
};
