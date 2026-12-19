-- Skapa databasen
CREATE DATABASE IF NOT EXISTS game_collection;

-- Välj databasen
USE game_collection; 

-- Skapa tabell för spelsamlingen 
CREATE TABLE IF NOT EXISTS games (
    id INT AUTO_INCREMENT PRIMARY KEY, 
    title VARCHAR(150) NOT NULL,
    platform VARCHAR(100) NOT NULL,
    release_year INT NOT NULL, 
    completed BOOLEAN NOT NULL DEFAULT FALSE
);

-- Lägg till testdata i tabellen 
INSERT INTO games (title, platform, release_year, completed) 
Values 
     ('Dead Space Remaster', 'Xbox Series X', 2023, TRUE),
     ('Dead Space 2', 'Xbox 360', 2011, TRUE),
     ('Gears of war 3', 'Xbox 360', 2011, TRUE),
     ('Gears of war Eday', 'Xbox Series X', 2026, FALSE);

-- Visa samtliga spel i tabellen
SELECT * FROM games;