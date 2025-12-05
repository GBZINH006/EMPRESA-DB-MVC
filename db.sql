CREATE DATABASE empresa;

\c empresa;

CREATE TABLE funcionarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(50),
    cargo VARCHAR(50)
);

INSERT INTO funcionarios (nome, cargo) VALUES ('Carlos', 'Gerente'), ('Mariana', 'Desenvolvedora');

