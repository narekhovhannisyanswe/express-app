import fs from "fs";

const users = ["user 1", "user 2", "user 3"];

const routeHandler = (req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === "/") {
    res.write(usersHTML);
    return res.end();
  }

  if (url === "/user" && method === "POST") {
    const rawData = [];
    req.on("data", (chunk) => rawData.push(chunk));
    return req.on("end", () => {
      const newUser = Buffer.concat(rawData).toString().split("=")[1];
      users.push(newUser);
      res.statusCode = 303;
      res.setHeader("Location", "/users");
      return res.end();
    });
  }

  if (url === "/users") {
    res.write(generateUsersHTML());
    res.end();
  }
};

export default routeHandler;

const generateUsersHTML = () => `
    <html lang="en">
    <head><title>Users</title></head>
    <body>
      <h1>Users route</h1>
      <ul>
        ${users.map((user) => `<li>${user}</li>`).join("")}
      </ul>
      <form action="/user" method="POST">
        <input type="text" name="user" />
        <button type="submit">add</button>
      </form>
      </body>
    </html>
`;
