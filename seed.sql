
-- ============================================
-- FITDESK DEMO SEED SCRIPT
-- Reference Data
-- ============================================

-- Specialities
insert into public.specialities (name)
values
    ('Strength Training'),
    ('Weight Loss'),
    ('Cardio Fitness'),
    ('Yoga'),
    ('Pilates'),
    ('Nutrition Coaching'),
    ('Rehabilitation'),
    ('Mobility and Flexibility')
on conflict (name) do nothing;


-- Services
insert into public.services
    (name, type, duration_minutes, price, capacity, description)
values
    ('Personal Training', 'one_on_one', 60, 65.00, 1,
     'Individual strength and fitness coaching'),
    ('Group Strength Class', 'group_class', 60, 25.00, 12,
     'Instructor-led group strength workout'),
    ('HIIT Training', 'group_class', 45, 20.00, 15,
     'High-intensity interval training'),
    ('Fitness Assessment', 'assessment', 45, 40.00, 1,
     'Fitness evaluation and goal setting'),
    ('Yoga Session', 'group_class', 60, 22.00, 10,
     'Guided yoga and flexibility session'),
    ('Pilates Training', 'group_class', 50, 25.00, 10,
     'Core strength and controlled movement'),
    ('Rehabilitation Session', 'one_on_one', 60, 70.00, 1,
     'Individual mobility and recovery training'),
    ('Nutrition Consultation', 'assessment', 30, 35.00, 1,
     'Personal nutrition and lifestyle consultation')
on conflict (name) do nothing;


-- Programs
insert into public.programs
    (name, description, length_weeks, price)
values
    ('12-Week Transformation',
     'A structured fitness and lifestyle transformation program',
     12, 450.00),
    ('Beginner Fitness Plan',
     'A guided introduction to strength and cardiovascular training',
     8, 250.00),
    ('Strength Development',
     'Progressive resistance training focused on building strength',
     10, 375.00),
    ('Weight Management',
     'A combined exercise and lifestyle coaching program',
     12, 400.00),
    ('Mobility and Recovery',
     'A program focused on flexibility, mobility, and recovery',
     6, 180.00)
on conflict (name) do nothing;


-- ============================================
-- TRAINERS AND SPECIALITY ASSIGNMENTS
-- ============================================

-- Insert demo trainers
insert into public.trainers
    (full_name, email, hire_date, hourly_rate)
values
    ('Marcus Johnson', 'marcus@fitdesk.demo', '2023-02-01', 35.00),
    ('Sarah Williams', 'sarah@fitdesk.demo', '2023-05-15', 32.00),
    ('David Chen', 'david@fitdesk.demo', '2022-11-10', 40.00),
    ('Olivia Martinez', 'olivia@fitdesk.demo', '2024-01-08', 30.00),
    ('James Thompson', 'james@fitdesk.demo', '2023-08-21', 38.00),
    ('Aisha Patel', 'aisha@fitdesk.demo', '2024-03-04', 33.00),
    ('Daniel Brooks', 'daniel@fitdesk.demo', '2022-06-13', 42.00),
    ('Emma Wilson', 'emma@fitdesk.demo', '2023-10-02', 31.00)
on conflict (email) do update set
    full_name = excluded.full_name,
    hire_date = excluded.hire_date,
    hourly_rate = excluded.hourly_rate;


-- Assign specialities
insert into public.trainer_specialities
    (trainer_id, speciality_id)
select
    t.id,
    sp.id
from (
    values
        ('marcus@fitdesk.demo', 'Strength Training'),
        ('marcus@fitdesk.demo', 'Weight Loss'),
        ('sarah@fitdesk.demo', 'Yoga'),
        ('sarah@fitdesk.demo', 'Mobility and Flexibility'),
        ('david@fitdesk.demo', 'Strength Training'),
        ('david@fitdesk.demo', 'Cardio Fitness'),
        ('olivia@fitdesk.demo', 'Pilates'),
        ('olivia@fitdesk.demo', 'Mobility and Flexibility'),
        ('james@fitdesk.demo', 'Cardio Fitness'),
        ('james@fitdesk.demo', 'Weight Loss'),
        ('aisha@fitdesk.demo', 'Nutrition Coaching'),
        ('aisha@fitdesk.demo', 'Weight Loss'),
        ('daniel@fitdesk.demo', 'Rehabilitation'),
        ('daniel@fitdesk.demo', 'Strength Training'),
        ('emma@fitdesk.demo', 'Yoga'),
        ('emma@fitdesk.demo', 'Pilates')
) as assignments(email, speciality_name)
join public.trainers t
    on t.email = assignments.email
join public.specialities sp
    on sp.name = assignments.speciality_name
on conflict do nothing;


-- ============================================
-- CLIENTS AND PHONE NUMBERS
-- ============================================

-- Generate 50 demo clients
insert into public.clients (full_name, email, join_date)
select
    first_names.first_name || ' ' || last_names.last_name,
    'client' || n || '@fitdesk.demo',
    current_date - ((n * 7) % 700)::integer
from generate_series(1, 50) as series(n)
cross join lateral (
    select (array[
        'Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey',
        'Riley', 'Jamie', 'Avery', 'Cameron', 'Drew'
    ])[((n - 1) % 10) + 1] as first_name
) first_names
cross join lateral (
    select (array[
        'Smith', 'Johnson', 'Brown', 'Davis', 'Wilson',
        'Moore', 'Taylor', 'Anderson', 'Thomas', 'Jackson'
    ])[((n * 3 - 1) % 10) + 1] as last_name
) last_names
on conflict (email) do nothing;


-- Generate one phone number per demo client
insert into public.client_phone_numbers (client_id, phone_number)
select
    c.id,
    '+1512555' || lpad(
        (substring(c.email from '[0-9]+'))::text,
        4,
        '0'
    )
from public.clients c
where c.email like 'client%@fitdesk.demo'
on conflict do nothing;


-- ============================================
-- MEMBERSHIPS AND PROGRAM ENROLLMENTS
-- ============================================

-- Create one active membership per demo client
insert into public.memberships
    (client_id, tier, start_date, end_date, auto_renew, status)
select
    c.id,
    case
        when c.n % 3 = 0 then 'tier_3'
        when c.n % 3 = 1 then 'tier_1'
        else 'tier_2'
    end,
    current_date - (c.n % 20)::integer,
    current_date + (30 + (c.n % 6) * 30)::integer,
    c.n % 2 = 0,
    'active'
from (
    select
        id,
        row_number() over (order by email)::integer as n
    from public.clients
    where email like 'client%@fitdesk.demo'
) c
where not exists (
    select 1
    from public.memberships m
    where m.client_id = c.id
      and m.status = 'active'
);


-- Enroll 40 clients in fitness programs
with demo_clients as (
    select
        id,
        row_number() over (order by email)::integer as n
    from public.clients
    where email like 'client%@fitdesk.demo'
),
demo_programs as (
    select
        id,
        length_weeks,
        row_number() over (order by id)::integer as n
    from public.programs
)
insert into public.enrollments
    (client_id, program_id, enrollment_date, start_date, end_date, status)
select
    c.id,
    p.id,
    current_date - ((c.n * 5) % 100)::integer,
    current_date - ((c.n * 5) % 100)::integer,
    current_date - ((c.n * 5) % 100)::integer
        + (p.length_weeks * 7)::integer,
    case
        when current_date - ((c.n * 5) % 100)::integer
             + (p.length_weeks * 7)::integer < current_date
        then 'completed'
        else 'active'
    end
from demo_clients c
join demo_programs p
    on p.n = ((c.n - 1) % (select count(*) from demo_programs)) + 1
where c.n <= 40
and not exists (
    select 1
    from public.enrollments e
    where e.client_id = c.id
      and e.program_id = p.id
);


-- ============================================
-- TRAINING SESSIONS
-- ============================================

with demo_trainers as (
    select
        id,
        row_number() over (order by id)::integer as trainer_number
    from public.trainers
    where email like '%@fitdesk.demo'
),
demo_services as (
    select
        id,
        row_number() over (order by id)::integer as service_number
    from public.services
),
schedule as (
    select
        t.id as trainer_id,
        t.trainer_number,
        d.day_number,
        s.id as service_id,
        (current_date + d.day_number)::timestamp
            + make_interval(hours => 7 + t.trainer_number)
            as session_start
    from demo_trainers t
    cross join generate_series(1, 5) as d(day_number)
    join demo_services s
        on s.service_number =
           ((t.trainer_number + d.day_number - 2) % 8) + 1
)
insert into public.sessions
    (trainer_id, service_id, start_time, end_time, status, notes)
select
    trainer_id,
    service_id,
    session_start,
    session_start + interval '60 minutes',
    'scheduled',
    'Demo training session'
from schedule
where not exists (
    select 1
    from public.sessions existing
    where existing.trainer_id = schedule.trainer_id
      and existing.start_time = schedule.session_start
);


-- ============================================
-- SESSION BOOKINGS
-- ============================================

with demo_clients as (
    select
        id,
        row_number() over (order by email)::integer as client_number
    from public.clients
    where email like 'client%@fitdesk.demo'
),
demo_sessions as (
    select
        s.id,
        sv.capacity,
        sv.type,
        row_number() over (
            order by s.start_time, s.id
        )::integer as session_number
    from public.sessions s
    join public.services sv on sv.id = s.service_id
    where s.notes = 'Demo training session'
      and s.status = 'scheduled'
      and s.start_time > now()
),
booking_slots as (
    select
        s.id as session_id,
        ((s.session_number * 3 + slot.slot_number - 2) % 50) + 1
            as client_number
    from demo_sessions s
    cross join lateral generate_series(
        1,
        least(
            s.capacity,
            case
                when s.type = 'group_class' then 3
                else 1
            end
        )
    ) as slot(slot_number)
)
insert into public.session_clients
    (session_id, client_id, booking_date, attendance_status)
select
    bs.session_id,
    c.id,
    now(),
    'booked'
from booking_slots bs
join demo_clients c
    on c.client_number = bs.client_number
where not exists (
    select 1
    from public.session_clients existing
    where existing.session_id = bs.session_id
      and existing.client_id = c.id
);


-- ============================================
-- DEMO INVOICES
-- ============================================

insert into public.invoices
    (client_id, invoice_number, invoice_date, due_date, status, notes)
select
    c.id,
    'FD-DEMO-' || lpad(c.n::text, 4, '0'),
    current_date - (c.n % 25)::integer,
    current_date + (15 + (c.n % 15))::integer,
    case
        when c.n <= 20 then 'paid'
        when c.n <= 30 then 'unpaid'
        else 'unpaid'
    end,
    'Demo invoice'
from (
    select
        id,
        row_number() over (order by email)::integer as n
    from public.clients
    where email like 'client%@fitdesk.demo'
) c
where c.n <= 40
on conflict (invoice_number) do nothing;


-- ============================================
-- DEMO INVOICE LINE ITEMS
-- ============================================

with demo_invoices as (
    select
        i.id as invoice_id,
        row_number() over (
            order by i.invoice_number
        )::integer as invoice_number
    from public.invoices i
    where i.invoice_number like 'FD-DEMO-%'
),
demo_services as (
    select
        id,
        name,
        price,
        row_number() over (order by id)::integer as service_number
    from public.services
)
insert into public.invoice_line_items
    (invoice_id, line_number, description, quantity, unit_price, service_id)
select
    i.invoice_id,
    1,
    s.name,
    1,
    s.price,
    s.id
from demo_invoices i
join demo_services s
    on s.service_number = ((i.invoice_number - 1) % 8) + 1
where not exists (
    select 1
    from public.invoice_line_items existing
    where existing.invoice_id = i.invoice_id
      and existing.line_number = 1
);


-- ============================================
-- DEMO PAYMENTS
-- ============================================

with demo_invoices as (
    select
        i.id,
        i.total_amount,
        row_number() over (
            order by i.invoice_number
        )::integer as invoice_number
    from public.invoices i
    where i.invoice_number like 'FD-DEMO-%'
)
insert into public.payments
    (
        invoice_id,
        payment_date,
        amount,
        payment_method,
        status,
        transaction_reference
    )
select
    i.id,
    now() - (i.invoice_number * interval '1 day'),
    case
        when i.invoice_number <= 20 then i.total_amount
        when i.invoice_number <= 30 then i.total_amount * 0.50
        else i.total_amount
    end,
    case
        when i.invoice_number % 3 = 0 then 'cash'
        when i.invoice_number % 3 = 1 then 'card'
        else 'bank_transfer'
    end,
    case
        when i.invoice_number <= 30 then 'completed'
        else 'pending'
    end,
    'FD-DEMO-PAY-' || lpad(i.invoice_number::text, 4, '0')
from demo_invoices i
where i.invoice_number <= 35
and i.total_amount > 0
and not exists (
    select 1
    from public.payments existing
    where existing.transaction_reference =
        'FD-DEMO-PAY-' || lpad(i.invoice_number::text, 4, '0')
);


-- ============================================
-- TRAINER WEEKLY AVAILABILITY
-- ============================================

insert into public.trainer_availability
    (trainer_id, day_of_week, start_time, end_time)
select
    t.id,
    d.day_of_week,
    time '08:00',
    time '18:00'
from public.trainers t
cross join generate_series(1, 5) as d(day_of_week)
where t.email like '%@fitdesk.demo'
and not exists (
    select 1
    from public.trainer_availability existing
    where existing.trainer_id = t.id
      and existing.day_of_week = d.day_of_week
      and existing.start_time = time '08:00'
      and existing.end_time = time '18:00'
);

-- demo data added Dec 5: upcoming sessions, bookings, and attendance

insert into sessions (trainer_id, service_id, start_time, end_time, status)
values
  (7, 3, '2026-12-10 14:00:00+00', '2026-12-10 15:00:00+00', 'scheduled'),
  (3, 2, '2026-12-11 14:00:00+00', '2026-12-11 15:00:00+00', 'scheduled'),
  (1, 5, '2026-12-12 06:00:00+00', '2026-12-12 07:00:00+00', 'scheduled'),
  (6, 1, '2026-12-14 08:00:00+00', '2026-12-14 09:00:00+00', 'scheduled'),
  (2, 2, '2026-12-19 11:00:00+00', '2026-12-19 12:00:00+00', 'scheduled'),
  (4, 3, '2026-12-20 16:00:00+00', '2026-12-20 17:00:00+00', 'scheduled');

-- bookings for the sessions above (ids 42 to 47 in the production database)
insert into session_clients (session_id, client_id, booking_date, attendance_status)
values
  (42, 5,  CURRENT_DATE, 'booked'),
  (42, 12, CURRENT_DATE, 'booked'),
  (42, 27, CURRENT_DATE, 'booked'),
  (43, 3,  CURRENT_DATE, 'booked'),
  (43, 18, CURRENT_DATE, 'booked'),
  (44, 9,  CURRENT_DATE, 'booked'),
  (45, 21, CURRENT_DATE, 'booked'),
  (46, 34, CURRENT_DATE, 'booked'),
  (46, 14, CURRENT_DATE, 'booked'),
  (47, 41, CURRENT_DATE, 'booked');

-- mark bookings for past sessions as attended
update session_clients
set attendance_status = 'attended'
where attendance_status = 'booked'
  and session_id in (select id from sessions where start_time < now());
