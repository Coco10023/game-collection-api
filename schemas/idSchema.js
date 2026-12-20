// Valideringsschema för ID-parametern
const idSchema = {
    type: "object",
    required: ["id"],

    properties: {
        id: {
            type: "integer",
            minimum: 1, 
            maximum: 2147483647
        }
    }
};

// Exportera valideringsschemat
module.exports = idSchema;