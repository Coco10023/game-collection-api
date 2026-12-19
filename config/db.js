// Importera mysql2 med stöd för promieses
const mysql = require("mysql2/promise");

// Läs in miljövariabler från .env-filen
require("dotenv").config();

// Skapa en pool med databasanslutningar
const pool = mysql.createPool({
    host: process.env.DB_HOST, 
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME, 
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
}); 

// Exporterar databaspoolen
module.exports = pool; 