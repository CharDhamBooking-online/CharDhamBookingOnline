alter table public.enquiries
  add column if not exists customer_email_status text not null default 'pending'
    check (customer_email_status in ('pending', 'sending', 'sent', 'failed')),
  add column if not exists owner_email_status text not null default 'pending'
    check (owner_email_status in ('pending', 'sending', 'sent', 'failed')),
  add column if not exists customer_email_sent_at timestamptz,
  add column if not exists owner_email_sent_at timestamptz;

update public.enquiries
set customer_email_status = 'sent'
where customer_acknowledged_at is not null
  and customer_email_status = 'pending';

update public.enquiries
set owner_email_status = 'sent'
where business_notified_at is not null
  and owner_email_status = 'pending';

update public.enquiries
set customer_email_sent_at = customer_acknowledged_at
where customer_acknowledged_at is not null
  and customer_email_sent_at is null;

update public.enquiries
set owner_email_sent_at = business_notified_at
where business_notified_at is not null
  and owner_email_sent_at is null;
