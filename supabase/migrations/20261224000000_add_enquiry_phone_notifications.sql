alter table public.enquiries
  add column messaging_consent_at timestamptz,
  add column customer_whatsapp_submitted_at timestamptz,
  add column business_whatsapp_submitted_at timestamptz,
  add column customer_sms_submitted_at timestamptz,
  add column business_sms_submitted_at timestamptz;
