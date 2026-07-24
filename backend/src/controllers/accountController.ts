import { Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { AppDataSource } from '@/data-source';
import { Account } from '@/models/Account';
import { UserEntity } from '@/models/UserEntity';
import { AuthRequest } from '@/middleware/auth';
import { ValidationError, NotFoundError, ForbiddenError } from '@/utils/errors';
import { createAccountSchema } from '@/utils/schemas';
import { logger } from '@/utils/logger';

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

export const getAccounts = async (req: AuthRequest, res: Response) => {
  const { entityId } = req.params;

  await checkEntityAccess(req.user!.id, entityId);

  const accounts = await accountRepository.find({
    where: { entity_id: entityId },
  });

  res.json(accounts);
};

export const getAccount = async (req: AuthRequest, res: Response) => {
  const { entityId, accountId } = req.params;

  await checkEntityAccess(req.user!.id, entityId);

  const account = await accountRepository.findOne({
    where: { id: accountId, entity_id: entityId },
  });

  if (!account) {
    throw new NotFoundError();
  }

  res.json(account);
};

export const createAccount = async (req: AuthRequest, res: Response) => {
  const { entityId } = req.params;
  const { error, value } = createAccountSchema.validate(req.body);

  if (error) {
    throw new ValidationError(400, 'Validation failed', error.details);
  }

  await checkEntityAccess(req.user!.id, entityId);

  const { accountNumber, name, type, normalBalance } = value;

  const account = accountRepository.create({
    id: uuidv4(),
    entity_id: entityId,
    account_number: accountNumber,
    name,
    type,
    normal_balance: normalBalance,
  });

  await accountRepository.save(account);
  logger.info(`Account created: ${account.id}`);

  res.status(201).json(account);
};
