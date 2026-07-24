import { logger } from '@/utils/logger';

export class ValidationError extends Error {
  constructor(
    public statusCode: number = 400,
    message: string = 'Validation failed',
    public details?: any
  ) {
    super(message);
  }
}

export class NotFoundError extends Error {
  constructor(public statusCode: number = 404, message: string = 'Resource not found') {
    super(message);
  }
}

export class UnauthorizedError extends Error {
  constructor(public statusCode: number = 401, message: string = 'Unauthorized') {
    super(message);
  }
}

export class ForbiddenError extends Error {
  constructor(public statusCode: number = 403, message: string = 'Forbidden') {
    super(message);
  }
}
