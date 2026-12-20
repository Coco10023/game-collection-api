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

// Exportera modellens funktioner
module.exports = {
    getAllGames,
    getGameById
}