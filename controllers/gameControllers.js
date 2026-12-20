// Importera modellen 
const gameModel = require("../models/gameModel");

// Hämta alla spel
const getAllGames = async (request, reply) => {
    try {
        const games = await gameModel.getAllGames();

        return reply.code(200).send(games);

    } catch (error) {
        request.log.error(error);

        return reply.code(500).send({
            message: "Misslyckas att hämta spelet"
        });
    }
}; 

// Hämta ett specifikt spel
const getGameById = async (request, reply) => {
    try {
        const { id } = request.params;
        const game = await gameModel.getGameById(id);
    

        // Kontrollera om spelet finns
        if (!game) {
            return reply.code(404).send({
                message: "Spelet hittades inte"
            });
         }

            return reply.code(200).send(game); 
    
        } catch (error) {
            request.log.error(error);

            return reply.code(500).send({
            message: "Misslyckades att hämta spelet"
            });
        }
};

// Exportera funktionerna
module.exports = {
    getAllGames, 
    getGameById
}

