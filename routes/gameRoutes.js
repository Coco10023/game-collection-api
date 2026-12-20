// Importera controllers
const { default: fastify } = require("fastify");
const gameController = require("../controllers/gameControllers");

// Definiera routes
const gameRoutes = async (fastify) => {

    //Hämta alla spel
    fastify.get("/games", gameController.getAllGames);

    // Hämta ett specifikt spel
    fastify.get("/games/:id", gameController.getGameById);
};

// Exportera routes
module.exports = gameRoutes;