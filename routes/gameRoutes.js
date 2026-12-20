// Importera controllern
const { default: fastify } = require("fastify");
const gameController = require("../controllers/gameControllers");

// Importeera valideringsschemat 
const gameSchema = require("../schemas/gameSchema");
const idSchema = require("../schemas/idSchema");

// Definiera routes
const gameRoutes = async (fastify) => {

    //Hämta alla spel
    fastify.get("/games", gameController.getAllGames);


    // Hämta ett specifikt spel
    fastify.get("/games/:id", {
        schema: {
            params: idSchema
        }
    }, gameController.getGameById);


    // Lägg till ett nytt spel med validering
    fastify.post("/games", {
        schema: {
            body: gameSchema
        }
    }, gameController.createGame);

    
    // Uppdatera ett befintligt spel (PUT)
    fastify.put("/games/:id", {
        schema: {
            params: idSchema,
            body: gameSchema
        }
    }, gameController.updateGame);


    // Radera ett befintligt spel
    fastify.delete("/games/:id", {
        schema: {
            params: idSchema
        }
    }, gameController.deleteGame);
};

// Exportera routes
module.exports = gameRoutes;