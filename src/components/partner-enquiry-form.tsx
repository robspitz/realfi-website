import { useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { ArrowRight, Check, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { partnerEnquirySchema, partnerTypes } from '@/lib/partner-enquiry';
import { sendPartnerEnquiry } from '@/lib/partner-enquiry.functions';

export function PartnerEnquiryForm() {
  const send = useServerFn(sendPartnerEnquiry);
  const [type, setType] = useState<string>('');
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    const result = partnerEnquirySchema.safeParse({
      name: form.get('name'), company: form.get('company'), work_email: form.get('work_email'),
      type, message: form.get('message'), website: form.get('website') ?? '',
    });
    if (!result.success) { setError(result.error.issues[0]?.message ?? 'Check your enquiry details.'); return; }
    setError(''); setPending(true);
    try {
      const response = await send({ data: result.data });
      if (response.ok) setSent(true);
      else setError(response.error);
    } catch { setError('Your enquiry could not be sent. Please try again.'); }
    finally { setPending(false); }
  }
  return <div>
    {sent ? <div className="partner-thanks" role="status"><Check aria-hidden /><h3>Thank you.</h3><p>Your partner enquiry has been sent.</p></div> :
      <form className="partner-form" onSubmit={submit} aria-label="Become a partner">
        <fieldset disabled={pending}>
          <div className="partner-form-grid">
            <div><Label htmlFor="partner-name">Name</Label><Input id="partner-name" name="name" required maxLength={100} autoComplete="name" /></div>
            <div><Label htmlFor="partner-company">Company</Label><Input id="partner-company" name="company" required maxLength={150} autoComplete="organization" /></div>
            <div><Label htmlFor="partner-email">Work email</Label><Input id="partner-email" name="work_email" type="email" required maxLength={255} autoComplete="email" /></div>
            <div><Label htmlFor="partner-type">Type</Label><Select value={type} onValueChange={setType} required disabled={pending}><SelectTrigger id="partner-type"><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent>{partnerTypes.map(value => <SelectItem key={value} value={value}>{value}</SelectItem>)}</SelectContent></Select></div>
            <div className="partner-message"><Label htmlFor="partner-message">Message</Label><Textarea id="partner-message" name="message" required maxLength={3000} rows={5} /></div>
          </div>
          <div className="partner-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          {error && <p role="alert" className="partner-form-error">{error}</p>}
          <Button type="submit" variant="fintech" className="main-button partner-send" disabled={pending}>{pending ? <><LoaderCircle className="animate-spin" aria-hidden />Sending…</> : <>Send <ArrowRight aria-hidden /></>}</Button>
        </fieldset>
      </form>}
    <p className="partner-business">Business enquiries only.</p>
  </div>;
}