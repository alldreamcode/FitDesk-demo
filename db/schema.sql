CREATE TABLE client (
    client_id int not null,
    name varchar(80) not null,
    email varchar(80) not null,
    join_date date,

    primary key (client_id),
    constraint uq_client_email UNIQUE (email)
);

CREATE TABLE phone_number (
    client_id int not null,
    phone_number varchar(15) not null,

    primary key (client_id, phone_number),
    foreign key (client_id) references client(client_id) on delete cascade
);

CREATE TABLE speciality (
    speciality_id int not null,
    speciality_name varchar(80) not null,

    primary key (speciality_id),
    constraint uq_speciality_name UNIQUE (speciality_name)
);

CREATE TABLE trainer (
    trainer_id int not null,
    name varchar(80) not null,
    email varchar(80) not null,
    hire_date date,
    hourly_rate decimal(8,2),
    speciality_id int,

    primary key (trainer_id),
    foreign key (speciality_id) references speciality(speciality_id),
    constraint uq_trainer_email UNIQUE (email),
    constraint ck_trainer_hourly_rate CHECK (hourly_rate >= 0)
);

CREATE TABLE service (
    service_id int not null,
    name varchar(80) not null,
    type varchar(20) not null,
    duration_min int not null,
    price decimal(8,2) not null,
    capacity int not null,

    primary key (service_id),
    constraint uq_service_name UNIQUE (name),
    constraint ck_service_type CHECK (type IN ('1-on-1', 'group class', 'assessment')),
    constraint ck_service_duration CHECK (duration_min > 0),
    constraint ck_service_price CHECK (price >= 0),
    constraint ck_service_capacity CHECK (capacity >= 1)
);

CREATE TABLE program (
    program_id int not null,
    name varchar(80) not null,
    length_weeks int not null,
    price decimal(8,2) not null,

    primary key (program_id),
    constraint uq_program_name UNIQUE (name),
    constraint ck_program_length CHECK (length_weeks >= 1),
    constraint ck_program_price CHECK (price >= 0)
);

CREATE TABLE enrollment (
    enrollment_id int not null,
    client_id int not null,
    program_id int not null,
    enrollment_date date not null,
    start_date date not null,
    end_date date,
    status varchar(20) not null,

    primary key (enrollment_id),
    foreign key (client_id) references client(client_id),
    foreign key (program_id) references program(program_id),
    constraint ck_enrollment_status CHECK (status IN ('active', 'completed', 'cancelled')),
    constraint ck_enrollment_dates CHECK (end_date IS NULL OR end_date >= start_date)
);

CREATE TABLE membership (
    membership_id int not null,
    client_id int not null,
    tier varchar(20) not null,
    start_date date not null,
    end_date date,
    auto_renew boolean not null default true,
    status varchar(20) not null,

    primary key (membership_id),
    foreign key (client_id) references client(client_id),
    constraint ck_membership_tier CHECK (tier IN ('Tier 1', 'Tier 2', 'Tier 3')),
    constraint ck_membership_status CHECK (status IN ('active', 'expired', 'cancelled')),
    constraint ck_membership_dates CHECK (end_date IS NULL OR end_date >= start_date)
);

CREATE TABLE session (
    session_id int not null,
    trainer_id int not null,
    service_id int not null,
    start_time timestamp not null,
    status varchar(20) not null,

    primary key (session_id),
    foreign key (trainer_id) references trainer(trainer_id),
    foreign key (service_id) references service(service_id),
    constraint ck_session_status CHECK (status IN ('scheduled', 'completed', 'cancelled', 'no-show'))
);

CREATE TABLE session_client (
    session_id int not null,
    client_id int not null,
    booking_date date not null,
    attendance_status varchar(20) not null,

    primary key (session_id, client_id),
    foreign key (session_id) references session(session_id) on delete cascade,
    foreign key (client_id) references client(client_id),
    constraint ck_attendance_status CHECK (attendance_status IN ('booked', 'attended', 'no-show', 'cancelled'))
);

CREATE TABLE availability (
    availability_id int not null,
    trainer_id int not null,
    day_of_week varchar(10) not null,
    start_time time not null,
    end_time time not null,

    primary key (availability_id),
    foreign key (trainer_id) references trainer(trainer_id) on delete cascade,
    constraint ck_availability_day CHECK (day_of_week IN ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')),
    constraint ck_availability_times CHECK (end_time > start_time)
);

CREATE TABLE invoice (
    invoice_id int not null,
    client_id int not null,
    invoice_date date not null,
    total decimal(8,2) not null,
    status varchar(20) not null,

    primary key (invoice_id),
    foreign key (client_id) references client(client_id),
    constraint ck_invoice_total CHECK (total >= 0),
    constraint ck_invoice_status CHECK (status IN ('paid', 'unpaid', 'overdue'))
);

CREATE TABLE invoice_line_item (
    invoice_id int not null,
    line_no int not null,
    description varchar(200) not null,
    amount decimal(8,2) not null,

    primary key (invoice_id, line_no),
    foreign key (invoice_id) references invoice(invoice_id) on delete cascade,
    constraint ck_line_amount CHECK (amount >= 0)
);

CREATE TABLE payment (
    payment_id int not null,
    invoice_id int not null,
    payment_date date not null,
    amount decimal(8,2) not null,
    payment_method varchar(20) not null,
    status varchar(20) not null,

    primary key (payment_id),
    foreign key (invoice_id) references invoice(invoice_id),
    constraint ck_payment_amount CHECK (amount > 0),
    constraint ck_payment_method CHECK (payment_method IN ('card', 'cash', 'bank transfer')),
    constraint ck_payment_status CHECK (status IN ('completed', 'pending', 'failed', 'refunded'))
);