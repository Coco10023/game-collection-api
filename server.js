// Importera Fastify = require("fastify")({ logger: true}); 
const fastify = require("fastify")({ logger: true });

// Definiera en route för att testa webbtjänsten
fastify.get("/", async (request, reply) => {
    return {message: "Game Collection API is running" }; 
});

// Starta servern
const start = async () => {
    try {
        await fastify.listen({ port: 3000});
    } catch (error) {
        fastify.log.error(error);
        process.exit(1);
    }
}

start();