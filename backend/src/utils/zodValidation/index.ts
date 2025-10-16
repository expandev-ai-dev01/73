import { z } from 'zod';

export const zString = z.string().min(1, 'stringRequired');
export const zNullableString = z.string().nullable();

export const zName = z.string().min(1, 'nameRequired').max(100, 'nameMaxLength');
export const zDescription = z
  .string()
  .min(1, 'descriptionRequired')
  .max(500, 'descriptionMaxLength');
export const zNullableDescription = z.string().max(500, 'descriptionMaxLength').nullable();

export const zFK = z.coerce.number().int().positive('idMustBePositive');
export const zNullableFK = z.coerce.number().int().positive('idMustBePositive').nullable();

export const zBit = z.coerce.number().int().min(0).max(1);

export const zDateString = z.string().refine((val) => !isNaN(Date.parse(val)), 'invalidDateFormat');

export const zEmail = z.string().email('invalidEmail');

export const zPhone = z.string().regex(/^\+?[1-9]\d{1,14}$/, 'invalidPhoneFormat');

export const zCPF = z.string().regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, 'invalidCPFFormat');

export const zCNH = z.string().regex(/^\d{11}$/, 'invalidCNHFormat');

export const zPlate = z.string().regex(/^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/, 'invalidPlateFormat');
