CREATE TABLE client (
    client_id INT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    email VARCHAR(80) UNIQUE NOT NULL,
    join_date DATE
);

CREATE TABLE phone_number (
    client_id int,
    phone_number VARCHAR(15),
    PRIMARY KEY (client_id, phone_number),
    FOREIGN KEY (client_id) REFERENCES client(client_id)
);

