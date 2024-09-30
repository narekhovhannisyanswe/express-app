import http from "node:http";

import routes from "./routes.js";

const server = http.createServer(routes);

server.listen(process.env.PORT || 3000);
