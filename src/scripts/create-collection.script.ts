import { client } from "../config/qdrant.config.js";

export const createCollection = async () => {
    await client.createCollection("items", {
        vectors: { size: 384, distance: "Cosine" },
    });
};