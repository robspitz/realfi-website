import { z } from 'zod';

export const partnerTypes = ['Wallet', 'Lending or trading', 'Data or analytics', 'Other'] as const;
export const partnerEnquirySchema = z.object({
  name: z.string().trim().min(1, 'Enter your name.').max(100),
  company: z.string().trim().min(1, 'Enter your company.').max(150),
  work_email: z.string().trim().email('Enter a valid work email.').max(255),
  type: z.enum(partnerTypes),
  message: z.string().trim().min(1, 'Enter a message.').max(3000),
  website: z.string().max(0, 'Unable to send this enquiry.').optional(),
}).strict();
export type PartnerEnquiry = z.infer<typeof partnerEnquirySchema>;