// Importera databaspoolen 
const db = require("../config/db"); 


// Hämta alla spel från databasen 
const getAllGames = async () => {
    const [rows] = await db.execute("SELECT * FROM games");

    // Konvertera completed till boolean 
    return rows.map(game => ({
        ...game, 
        completed: Boolean(game.completed)
    }));
};

// Hämta ett specifikt spel baserat på ID 
const getGameById = async (id) => {
    const [rows] = await db.execute(
        "SELECT * FROM games WHERE id = ?",
        [id]
    );

    // Kontrollera om spelets finns 
    if (rows.length === 0) {
        return null;
    }

    // Konvertera completed till boolean
    return {
        ...rows[0],
        completed: Boolean(rows[0].completed)
    };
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