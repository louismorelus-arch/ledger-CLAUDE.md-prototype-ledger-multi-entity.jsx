import { Response } from 'express';
import { AppDataSource } from '@/data-source';
import { Account } from '@/models/Account';
import { JournalEntry } from '@/models/JournalEntry';
import { UserEntity } from '@/models/UserEntity';
import { AuthRequest } from '@/middleware/auth';
import { ForbiddenError } from '@/utils/errors';

const accountRepository = AppDataSource.getRepository(Account);
const journalEntryRepository = AppDataSource.getRepository(JournalEntry);
const userEntityRepository = AppDataSource.getRepository(UserEntity);

const checkEntityAccess = async (userId: string, entityId: string) => {
  const userEntity = await userEntityRepository.findOne({
    where: { user_id: userId, entity_id: entityId },
  });
  if (!userEntity) {
    throw new ForbiddenError(403, 'You do not have access to this entity');
  }
};

export const getTrialBalance = async (req: AuthRequest, res: Response) => {
  const { entityId } = req.params;
  const { date } = req.query;

  await checkEntityAccess(req.user!.id, entityId);

  const accounts = await accountRepository.find({
    where: { entity_id: entityId, is_active: true },
  });

  const report = {
    date: date || new Date().toISOString().split('T')[0],
    accounts: [] as any[],
    totalDebits: 0,
    totalCredits: 0,
  };

  for (const account of accounts) {
    const entries = await journalEntryRepository.find({
      where: { account_id: account.id },
    });

    const debitBalance = entries.reduce((sum, e) => sum + (e.debit_amount || 0), 0);
    const creditBalance = entries.reduce((sum, e) => sum + (e.credit_amount || 0), 0);

    if (debitBalance > 0 || creditBalance > 0) {
      report.accounts.push({
        accountNumber: account.account_number,
        name: account.name,
        type: account.type,
        debitBalance,
        creditBalance,
      });

      report.totalDebits += debitBalance;
      report.totalCredits += creditBalance;
    }
  }

  res.json(report);
};

export const getAccountBalance = async (req: AuthRequest, res: Response) => {
  const { entityId } = req.params;

  await checkEntityAccess(req.user!.id, entityId);

  const accounts = await accountRepository.find({
    where: { entity_id: entityId, is_active: true },
  });

  const balances = await Promise.all(
    accounts.map(async (account) => {
      const entries = await journalEntryRepository.find({
        where: { account_id: account.id },
      });

      const debitTotal = entries.reduce((sum, e) => sum + (e.debit_amount || 0), 0);
      const creditTotal = entries.reduce((sum, e) => sum + (e.credit_amount || 0), 0);

      const balance = account.normal_balance === 'debit' ? debitTotal - creditTotal : creditTotal - debitTotal;

      return {
        accountNumber: account.account_number,
        name: account.name,
        type: account.type,
        balance,
      };
    })
  );

  res.json(balances);
};
