const express = require("express");

const app = express();
app.get("/", (_req, res) => res.send("node-port-env — port from .env (PORT)"));

const port = process.env.PORT;
app.listen(port, () => console.log(`listening on ${port}`));
