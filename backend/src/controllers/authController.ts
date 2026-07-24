import { Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { AppDataSource } from '@/data-source';
import { User } from '@/models/User';
import { AuthRequest } from '@/middleware/auth';
import { ValidationError, UnauthorizedError } from '@/utils/errors';
import { registerSchema, loginSchema } from '@/utils/schemas';
import { logger } from '@/utils/logger';

const userRepository = AppDataSource.getRepository(User);

export const register = async (req: AuthRequest, res: Response) => {
  const { error, value } = registerSchema.validate(req.body);
  if (error) {
    throw new ValidationError(400, 'Validation failed', error.details);
  }

  const { email, password, firstName, lastName } = value;

  const existingUser = await userRepository.findOne({ where: { email } });
  if (existingUser) {
    throw new ValidationError(400, 'Email already registered');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = userRepository.create({
    id: uuidv4(),
    email,
    password_hash: hashedPassword,
    first_name: firstName,
    last_name: lastName,
  });

  await userRepository.save(user);
  logger.info(`User registered: ${email}`);

  res.status(201).json({
    message: 'User registered successfully',
    user: {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
    },
  });
};

export const login = async (req: AuthRequest, res: Response) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) {
    throw new ValidationError(400, 'Validation failed', error.details);
  }

  const { email, password } = value;

  const user = await userRepository.findOne({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    throw new UnauthorizedError(401, 'Invalid email or password');
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: process.env.JWT_EXPIRY || '24h' }
  );

  logger.info(`User logged in: ${email}`);

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
    },
  });
};
