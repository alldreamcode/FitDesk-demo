CREATE TABLE trainer (
    trainer_id INT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    email VARCHAR(80) UNIQUE NOT NULL,
    hire_date DATE,
    hourly_rate int
);