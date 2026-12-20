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

// Uppdatera ett befintligt spel i databasen 
const updateGame = async (id, game) => {
    const { title, platform, release_year, completed } = game;

    const [result] = await db.execute(
        `UPDATE games
        SET title = ?, platform = ?, release_year = ?, completed = ?
        WHERE id = ?`,
        [title, platform, release_year, completed, id]
    );

    return result.affectedRows;

};

// Radera ett spel från databasen 
const deleteGame = async (id) => {
    const [result] = await db.execute(
        "DELETE FROM games WHERE id = ?",
        [id]
    );

    return result.affectedRows;

};


// Exportera modellens funktioner
module.exports = {
    getAllGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame
}