import { QdrantClient } from "@qdrant/js-client-rest";
import { config } from "dotenv";    
config();
console.log("Qdrant host:", process.env.QDRANT_HOST);
console.log("Qdrant API key:", process.env.QDRANT_API_KEY);
export const client = new QdrantClient({
    url: process.env.QDRANT_HOST as string || "",
    apiKey: process.env.QDRANT_API_KEY as string || "",
});