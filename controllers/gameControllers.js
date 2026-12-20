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

// Lägg till ett nytt spel
const createGame = async (request, reply) => {
    try {
        // Hämta inkommande data 
        const game = request.body; 

        // Lägg till spelet i databasen 
        const id = await gameModel.createGame(game);

        // Returnera ett lyckat svar
        return reply.code(201).send({
            message: "Spel skapat framgångsrikt",
            id: id
        });
    } catch (error) {
        request.log.error(error);

        return reply.code(500).send({
            message: "Misslyckades att skapa spel"
        });
    }
};

// Uppdatera ett befintligt spel
const updateGame = async (request, reply) => {
    try {
        // Hämta spelets ID och den nya informationen
        const { id } = request.params;
        const game = request.body; 

        // Uppdatera spelet i databasen 
        const affectedRows = await gameModel.updateGame(id, game);

        // Kontrollera om spelet finns 
        if (affectedRows === 0) {
            return reply.code(404).send({
                message: "Spel inte funnet"
            });
        }

        // Returnera ett lyckat svar
        return reply.code(200).send({
            message: "Spel lyckades uppdatera"
        });
    } catch (error) {
        request.log.error(error);

        return reply.code(500).send({
            message: "Misslyckades att uppdatera spelet"
        });
    }
};


// Radera ett befintligt spel
const deleteGame = async (request, reply) => {
    try {
        // Hämta spelets ID
        const { id } = request.params;

        // Radera spelet frn databasen
        const affectedRows = await gameModel.deleteGame(id);

        // Kontrollera om spelet finns
        if (affectedRows === 0) {
            return reply.code(404).send({
                message: "Spel inte funnet"
            });
        }

        // Returnera ett lyckat svar
        return reply.code(200).send({
            message: "Spel raderades framgångsrikt"
        });
    } catch (error) {
        request.log.error(error);

        return reply.code(500).send({
            message: "MIsslyckades att radera spel"
        });
    }
};

// Exportera funktionerna
module.exports = {
    getAllGames, 
    getGameById,
    createGame,
    updateGame,
    deleteGame
}

