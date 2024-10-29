import http from "http";

import express from "express";
import bodyParser from "body-parser";

import shopRouter from "./routes/shop.js";

const app = express();
const server = http.createServer(app);

app.use(bodyParser.urlencoded({ extended: true }));

app.use("/", shopRouter);

// app.use("/", (req, res, next) => {
//   res.send(
//     `<form method=POST action="/user"><input type="text" name="message"><button>send</button></form>`
//   );
// });

server.listen(process.env.PORT || 3000);
