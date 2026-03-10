const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
const path = require("path");

// Load the api key directly from the .env.local
dotenv.config({ path: path.join(__dirname, '.env.local') });

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error("NO API KEY DETECTED!");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
    console.log("Fetching available models for your API key...");
    try {
        // Warning: listModels is not actively exported on the genAI top level class in all sdk versions. 
        // We will make a raw fetch request instead to the REST API.
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);

        if (!response.ok) {
            console.error("Failed to fetch models list! HTTP Status:", response.status);
            const text = await response.text();
            console.error(text);
            return;
        }

        const data = await response.json();

        console.log("----- SUPPORTED MODELS -----");
        if (data.models && data.models.length > 0) {
            data.models.forEach(model => {
                if (model.supportedGenerationMethods && model.supportedGenerationMethods.includes('generateContent')) {
                    console.log(`- ${model.name.replace('models/', '')}`);
                }
            });
        } else {
            console.log("No models available. This usually means your region is blocked or billing is not enabled.");
        }
        console.log("----------------------------");

    } catch (err) {
        console.error("Error during fetch:", err);
    }
}

listModels();
