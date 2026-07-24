import Joi from 'joi';

export const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const createEntitySchema = Joi.object({
  name: Joi.string().required(),
  code: Joi.string().required(),
  description: Joi.string().optional(),
});

export const createAccountSchema = Joi.object({
  accountNumber: Joi.string().required(),
  name: Joi.string().required(),
  type: Joi.string().valid('asset', 'liability', 'equity', 'revenue', 'expense').required(),
  normalBalance: Joi.string().valid('debit', 'credit').required(),
});

export const createTransactionSchema = Joi.object({
  transactionDate: Joi.date().required(),
  description: Joi.string().required(),
  referenceNumber: Joi.string().optional(),
  entries: Joi.array()
    .items(
      Joi.object({
        accountId: Joi.string().required(),
        debitAmount: Joi.number().optional(),
        creditAmount: Joi.number().optional(),
      })
    )
    .required(),
});
