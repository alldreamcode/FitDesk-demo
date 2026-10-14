CREATE TABLE client (
    client_id INT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    email VARCHAR(80) UNIQUE NOT NULL,
    join_date DATE
);

CREATE TABLE phone_number (
    client_id int,
    phone_number VARCHAR(15) NOT NULL,
    PRIMARY KEY (client_id, phone_number),
    FOREIGN KEY (client_id) REFERENCES client(client_id)
);

CREATE TABLE trainer (
    trainer_id INT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    email VARCHAR(80) UNIQUE NOT NULL,
    hire_date DATE,
    hourly_rate int
);


CREATE TABLE speciality (
    speciality_id INT PRIMARY KEY,
    speciality_name VARCHAR(80) NOT NULL
);

CREATE TABLE service (
    service_id INT PRIMARY KEY,
    name VARCHAR(80) UNIQUE NOT NULL,
    type VARCHAR(20) NOT NULL CHECK (type IN ('1-on-1', 'group class', 'assessment')),
    duration_min INT NOT NULL,
    price INT NOT NULL,
    capacity INT NOT NULL
);

CREATE TABLE program (
    program_id INT PRIMARY KEY,
    name VARCHAR(80) UNIQUE NOT NULL,
    length_weeks INT NOT NULL,
    price int NOT NULL
);

CREATE TABLE membership (
    membership_id INT UNIQUE,
    client_id INT UNIQUE,
    tier VARCHAR(20) NOT NULL CHECK (type IN ('Tier 1', 'Tier 2', 'Tier 3')),
    start_date TIME NOT NULL,
    end_date TIME NOT NULL,
    auto_renew BOOLEAN NOT NULL DEFAULT TRUE,
    status VARCHAR(80) NOT NULL,

    PRIMARY KEY (membership_id, client_id),
    FOREIGN KEY (client_id) REFERENCES client(client_id)

);

CREATE TABLE session (
    session_id INT UNIQUE,
    service_id INT UNIQUE,
    trainer_id INT UNIQUE,
    status VARCHAR(20) NOT NULL CHECK (type IN('Scheduled', 'Completed', 'Cancelled', 'No-Show')),
    start_time DATE,

    PRIMARY KEY (session_id, service_id, trainer_id),
    FOREIGN KEY (trainer_id) REFERENCES trainer(trainer_id),
    FOREIGN KEY (service_id) REFERENCES service(service_id)

);

CREATE TABLE availability (
    availability_id INT UNIQUE,
    trainer_id INT UNIQUE,
    day_of_week VARCHAR(80) NOT NULL,
    start_date TIME NOT NULL,
    end_date TIME NOT NULL,
    PRIMARY KEY (availability_id, trainer_id),
    FOREIGN KEY (trainer_id) REFERENCES trainer(trainer_id)
);

