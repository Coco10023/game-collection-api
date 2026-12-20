// Importera Fastify = require("fastify")({ logger: true}); 
const fastify = require("fastify")({ logger: true });

// Importera databasenpoolen
const db = require("./config/db"); 


// Importera routes
const gameRoutes = require("./routes/gameRoutes");

// Registrera routes 
fastify.register(gameRoutes); 


// Grundläggande route
fastify.get("/", async (request, reply) => {
    return { message: "Game Collection API körs"};
});

// Starta servern
const start = async () => {
    try {
        // Testa databasanslutningen
        await db.query("SELECT 1");
        console.log("Databas anslutning lyckades!");

        // Starta Fastify-servern
        await fastify.listen({ port: 3000 });

    } catch (error) {
        fastify.log.error(error);
        process.exit(1);
    }
};

start();