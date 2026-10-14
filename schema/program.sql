CREATE TABLE program (
    program_id INT PRIMARY KEY,
    name VARCHAR(80) UNIQUE NOT NULL,
    length_weeks INT NOT NULL,
    price int NOT NULL
);