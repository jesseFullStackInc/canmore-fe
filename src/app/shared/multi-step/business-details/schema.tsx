import { z } from 'zod';

export const businessStepOneSchema = z.object({
  businessName: z.string().min(1, 'Business Name is required'),
  businessAddress: z.string().min(1, 'Address is required'),
  businessPhone: z.string().min(1, 'Phone is required'),
  businessEmail: z.string().email('Invalid email'),
  businessNumber: z.string().length(9, 'Business Number must be 9 digits'),
  taxNumber: z.string().optional(),
});

export const shareholderSchema = z.object({
  firstName: z.string().min(1, 'First name required'),
  lastName: z.string().min(1, 'Last name required'),
  sharesPercent: z.number().min(0).max(100),
});

export const directorSchema = z.object({
  firstName: z.string().min(1, 'First name required'),
  lastName: z.string().min(1, 'Last name required'),
});

export const datesSchema = z.object({
  incorporationDate: z.string().min(1, 'Date required'),
  saleDate: z.string().min(1, 'Date required'),
});

export type BusinessStepOneSchema = z.infer<typeof businessStepOneSchema>;
export type ShareholderSchema = z.infer<typeof shareholderSchema>;
export type DirectorSchema = z.infer<typeof directorSchema>;
export type DatesSchema = z.infer<typeof datesSchema>;
