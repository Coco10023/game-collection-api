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

    
    // Uppdatera ett befintligt spel med validering (PUT)
    fastify.put("/games/:id", {
        schema: {
            body: gameSchema,
            params: {
                type: "object",
                required: ["id"],
                properties: {
                    id: {
                        type: "integer",
                        minimum: 1
                    }
                }
            }
        }
    }, gameController.updateGame);


    // Radera ett befintligt spel
    fastify.delete("/games/:id", {
        schema: {
            params: {
                type: "object", 
                required: ["id"],
                properties: {
                    id: {
                        type: "integer",
                        minimum: 1
                    }
                }
            }
        }
    }, gameController.deleteGame);
}

// Exportera routes
module.exports = gameRoutes;