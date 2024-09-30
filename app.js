import http from "http";
import express from "express";

const app = express();

const server = http.createServer(app);

server.listen(process.env.PORT || 3000);
