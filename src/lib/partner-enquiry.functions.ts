import { createServerFn } from '@tanstack/react-start';
import { partnerEnquirySchema } from './partner-enquiry';

export const sendPartnerEnquiry = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => partnerEnquirySchema.parse(input))
  .handler(async ({ data }) => {
    // Public, narrowly scoped lead capture: validated inserts only; no visitor reads.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { error } = await supabaseAdmin.from('partner_enquiries').insert({
      name: data.name, company: data.company, work_email: data.work_email,
      type: data.type, message: data.message,
    });
    if (error) return { ok: false as const, error: 'Your enquiry could not be sent. Please try again.' };
    return { ok: true as const };
  });