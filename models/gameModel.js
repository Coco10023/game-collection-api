// Importera databaspoolen 
const db = require("../config/db"); 

// Hämta alla spel från databasen 
const getAllGames = async () => {
    const [rows] = await db.execute("SELECT * FROM games");

    return rows;
};

// Hämta ett specifikt spel baserat på ID 
const getGameById = async (id) => {
    const [rows] = await db.execute(
        "SELECT * FROM games WHERE id = ?",
        [id]
    );

    return rows[0];
};

// Lägg till ett nytt spel i databasen 
const createGame = async (game) => {
    const { title, platform, release_year, completed } = game;

    const [result] = await db.execute(
        `INSERT INTO games (title, platform, release_year, completed)
        VALUES (?, ?, ?, ?)`,
        [title, platform, release_year, completed]
    );

    return result.insertId;
}

// Exportera modellens funktioner
module.exports = {
    getAllGames,
    getGameById,
    createGame
}