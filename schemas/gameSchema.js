// Valideringsschema för nytt spel
const gameSchema = {
    type: "object",

    required: ["title", "platform", "release_year", "completed"], 

    properties: {
        title: {
            type: "string", 
            minLength: 1, 
            maxLength: 150,
            pattern: "\\S"
        },
        platform: {
            type: "string",
            minLength: 1,
            maxLength: 100,
            pattern: "\\s"
        },
        release_year: {
            type: "integer",
            minimum: 1950,
            maximum: 2100
        },
        completed: {
            type: "boolean"
        }
    }
};

// Exportera valideringsschemat 
module.exports = gameSchema; 