import { describe, expect, it } from 'vitest';
import { partnerEnquirySchema, partnerTypes } from './partner-enquiry';

const enquiry = { name: 'Test Person', company: 'Test Company', work_email: 'test@example.com', type: 'Wallet', message: 'Partnership enquiry' };
describe('Partner enquiry validation', () => {
  it.each(partnerTypes)('accepts the %s enquiry type', type => {
    expect(partnerEnquirySchema.safeParse({ ...enquiry, type }).success).toBe(true);
  });
  it('rejects unsupported enquiry types', () => {
    expect(partnerEnquirySchema.safeParse({ ...enquiry, type: 'Investment' }).success).toBe(false);
  });
  it('rejects invalid email and oversized messages', () => {
    expect(partnerEnquirySchema.safeParse({ ...enquiry, work_email: 'invalid' }).success).toBe(false);
    expect(partnerEnquirySchema.safeParse({ ...enquiry, message: 'a'.repeat(3001) }).success).toBe(false);
  });
  it('rejects whitespace-only required fields and bot submissions', () => {
    expect(partnerEnquirySchema.safeParse({ ...enquiry, company: ' ' }).success).toBe(false);
    expect(partnerEnquirySchema.safeParse({ ...enquiry, website: 'spam' }).success).toBe(false);
  });
});