import { createCollection } from "./create-collection.script.ts";
import { populateCollection } from "./populate-collection.script.ts";

const runScripts = async () => {
    try {
        await createCollection();
        console.log("Collection created successfully.");

        await populateCollection();
        console.log("Collection populated successfully.");
    } catch (error) {
        console.error("Error running scripts:", error);
    }
};

runScripts();