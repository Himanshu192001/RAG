import {config} from "dotenv";
import express from "express";
import http from "http";
import https from "https";
config();

const app = express();

const server = http.createServer(app);
server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});