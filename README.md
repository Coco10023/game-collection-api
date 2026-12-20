
# Game Collection API

## Beskrivning

Game Collection API är en REST-baserad webbtjänst för 
hantering av en spelsamling. Webbtjänsten är utvecklad 
med Fastify och använder MySQL för lagring av data.

Webbtjänsten har fullständig CRUD-funktionalitet 
(Create, Read, Update och Delete) och returnerar 
data i JSON-format.

Projektet är utvecklat som en del av laboration 2.2 
inom backend-baserad webbutveckling.

## Tekniker

- Node.js
- Fastify
- MySQL
- mysql2
- dotenv
- JSON Schema
- Git och GitHub
- Postman

## Installation

1. Klona projektets repository.
2. Installera projektets beroenden:

```bash
npm install
```

3. Starta MySQL.
4. Importera database.sql för att skapa databasen 
   och tabellen.
5. Skapa en .env-fil utifrån .env.example och 
   ange dina databasuppgifter.

Exempel på miljövariabler:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=game_collection
```

6. Starta webbtjänsten:

```bash
npm start
```

Alternativt kan servern startas i utvecklingsläge:

```bash
npm run dev
```

Webbtjänsten körs på:

http://localhost:3000

## Databas

Databasen heter game_collection och innehåller 
tabellen games.

| Fält | Datatyp | Beskrivning |
|---|---|---|
| id | INT | Unikt ID |
| title | VARCHAR(150) | Spelets titel |
| platform | VARCHAR(100) | Spelplattform |
| release_year | INT | Utgivningsår |
| completed | BOOLEAN | Om spelet är avklarat |

## API-endpoints

| Metod | Endpoint | Beskrivning |
|---|---|---|
| GET | /games | Hämtar samtliga spel |
| GET | /games/:id | Hämtar ett specifikt spel |
| POST | /games | Lägger till ett nytt spel |
| PUT | /games/:id | Uppdaterar ett befintligt spel |
| DELETE | /games/:id | Raderar ett befintligt spel |

## Testning

Webbtjänsten kan testas med Postman.

### GET - Hämta samtliga spel

GET http://localhost:3000/games

### GET - Hämta ett specifikt spel

GET http://localhost:3000/games/1

### POST - Lägg till ett spel

POST http://localhost:3000/games

Välj Body, raw och JSON i Postman.

```json
{
    "title": "Halo 3",
    "platform": "Xbox 360",
    "release_year": 2007,
    "completed": false
}
```

### PUT - Uppdatera ett spel

PUT http://localhost:3000/games/1

```json
{
    "title": "Halo 3",
    "platform": "Xbox 360",
    "release_year": 2007,
    "completed": true
}
```

### DELETE - Radera ett spel

DELETE http://localhost:3000/games/1

Använd ID för det spel som ska hämtas, 
uppdateras eller raderas.

## Validering

Webbtjänsten använder JSON Schema för att validera 
inkommande data innan den lagras i databasen.

- Samtliga fält är obligatoriska vid POST och PUT.
- Titel och plattform måste innehålla text.
- Utgivningsår måste vara ett heltal mellan 1950 och 2100.
- Completed ska vara ett boolean-värde.
- ID måste vara ett positivt heltal inom databasens intervall.

## HTTP-statuskoder

| Statuskod | Beskrivning |
|---|---|
| 200 | Anropet lyckades |
| 201 | En ny resurs skapades |
| 400 | Ogiltig inkommande data |
| 404 | Resursen hittades inte |
| 500 | Internt serverfel |

## Projektstruktur

- config/ - Databasanslutning.
- models/ - Databasförfrågningar.
- controllers/ - Hantering av anrop och svar.
- routes/ - Definition av endpoints.
- schemas/ - Valideringsscheman.
- database.sql - Databasstruktur och testdata.
- server.js - Konfiguration och start av servern.

## Dokumentation

- [Fastify](https://fastify.dev/)
- [MySQL2](https://sidorares.github.io/node-mysql2/docs)
- [Node.js](https://nodejs.org/)
