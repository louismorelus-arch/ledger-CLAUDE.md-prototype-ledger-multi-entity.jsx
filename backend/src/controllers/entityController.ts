import { Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { AppDataSource } from '@/data-source';
import { Entity } from '@/models/Entity';
import { UserEntity } from '@/models/UserEntity';
import { AuthRequest } from '@/middleware/auth';
import { ValidationError, NotFoundError, ForbiddenError } from '@/utils/errors';
import { createEntitySchema } from '@/utils/schemas';
import { logger } from '@/utils/logger';

const entityRepository = AppDataSource.getRepository(Entity);
const userEntityRepository = AppDataSource.getRepository(UserEntity);

export const getAll = async (req: AuthRequest, res: Response) => {
  const userEntities = await userEntityRepository.find({
    where: { user_id: req.user!.id },
    relations: ['entity'],
  });

  const entities = userEntities.map((ue) => ue.entity);
  res.json(entities);
};

export const getById = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  const userEntity = await userEntityRepository.findOne({
    where: { user_id: req.user!.id, entity_id: id },
  });

  if (!userEntity) {
    throw new ForbiddenError(403, 'You do not have access to this entity');
  }

  const entity = await entityRepository.findOne({ where: { id } });
  if (!entity) {
    throw new NotFoundError();
  }

  res.json(entity);
};

export const create = async (req: AuthRequest, res: Response) => {
  const { error, value } = createEntitySchema.validate(req.body);
  if (error) {
    throw new ValidationError(400, 'Validation failed', error.details);
  }

  const { name, code, description } = value;

  const entity = entityRepository.create({
    id: uuidv4(),
    name,
    code,
    description,
  });

  await entityRepository.save(entity);

  const userEntity = userEntityRepository.create({
    id: uuidv4(),
    user_id: req.user!.id,
    entity_id: entity.id,
    role: 'admin',
  });

  await userEntityRepository.save(userEntity);
  logger.info(`Entity created: ${entity.id}`);

  res.status(201).json(entity);
};

export const update = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  const userEntity = await userEntityRepository.findOne({
    where: { user_id: req.user!.id, entity_id: id },
  });

  if (!userEntity) {
    throw new ForbiddenError(403, 'You do not have permission to update this entity');
  }

  const entity = await entityRepository.findOne({ where: { id } });
  if (!entity) {
    throw new NotFoundError();
  }

  Object.assign(entity, req.body);
  await entityRepository.save(entity);
  logger.info(`Entity updated: ${id}`);

  res.json(entity);
};
