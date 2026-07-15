import { NextFunction, Request, Response } from 'express';
import z from 'zod';

type ValidateInputSchemas = {
  body?: z.ZodType;
  params?: z.ZodType;
  query?: z.ZodType;
};

export function validateBody<T extends z.ZodType>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues });
    }

    req.body = parsed.data;
    next();
  };
}

export function validateParams<T extends z.ZodType>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues });
    }

    req.params = parsed.data as typeof req.params;
    next();
  };
}

export function validateQuery<T extends z.ZodType>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.query);

    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues });
    }

    req.query = parsed.data as typeof req.query;
    next();
  };
}

export function validateInput(schemas: ValidateInputSchemas) {
  const checks: Array<{ key: 'params' | 'query' | 'body'; schema: z.ZodType }> = [];

  if (schemas.params) checks.push({ key: 'params', schema: schemas.params });
  if (schemas.query) checks.push({ key: 'query', schema: schemas.query });
  if (schemas.body) checks.push({ key: 'body', schema: schemas.body });

  return (req: Request, res: Response, next: NextFunction) => {
    for (const { key, schema } of checks) {
      const parsed = schema.safeParse(req[key]);

      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.issues });
      }

      req[key] = parsed.data;
    }

    next();
  };
}
