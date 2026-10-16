CREATE TABLE public.partner_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  company text NOT NULL CHECK (char_length(company) BETWEEN 1 AND 150),
  work_email text NOT NULL CHECK (char_length(work_email) BETWEEN 3 AND 255),
  type text NOT NULL CHECK (type IN ('Wallet', 'Lending or trading', 'Data or analytics', 'Other')),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 3000)
);
GRANT ALL ON public.partner_enquiries TO service_role;
ALTER TABLE public.partner_enquiries ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.partner_enquiries IS 'Business partner enquiries; server inserts only. Visitors have no read, update or delete access.';