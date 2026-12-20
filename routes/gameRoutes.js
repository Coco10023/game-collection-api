// Importera controllern
const { default: fastify } = require("fastify");
const gameController = require("../controllers/gameControllers");

// Importeera valideringsschemat 
const gameSchema = require("../schemas/gameSchema");

// Definiera routes
const gameRoutes = async (fastify) => {

    //Hämta alla spel
    fastify.get("/games", gameController.getAllGames);

    // Hämta ett specifikt spel
    fastify.get("/games/:id", gameController.getGameById);

    // Lägg till ett nytt spel med validering
    fastify.post("/games", {
        schema: {
            body: gameSchema
        }
    }, gameController.createGame);
};

// Exportera routes
module.exports = gameRoutes;