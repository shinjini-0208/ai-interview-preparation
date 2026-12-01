require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

async function checkModels() {
    try {
        const models = await ai.models.list({
            config: {
                pageSize: 100
            }
        });

        for await (const model of models) {
            console.log("--------------------------------");
            console.log("Model:", model.name);
            console.log("Details:", JSON.stringify(model, null, 2));
        }

    } catch (error) {
        console.error("Error fetching models:", error);
    }
}

checkModels();