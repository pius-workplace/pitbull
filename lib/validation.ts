import { z } from 'zod';

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(80, 'Name is too long'),
  phone: z
    .string()
    .trim()
    .min(7, 'Enter a valid phone number')
    .max(24, 'Phone number is too long')
    .regex(/^[+]?[\d\s()-]+$/, 'Use digits only, with an optional country code'),
  email: z.union([z.literal(''), z.string().trim().email('Enter a valid email address')]),
  topic: z.enum(['membership', 'visit', 'coaching', 'guidance', 'schedule', 'business', 'general']),
  message: z.string().trim().max(1200, 'Keep your message under 1200 characters').optional().or(z.literal('')),
  website: z.literal('').optional(), // honeypot — leave empty
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
