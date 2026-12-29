import express from "express";
import { routeHello, routeAPINames } from "./routes.js";

const app = express();
const port = 3000;

app.get("/hello", (req, res) => {
  res.send(routeHello());
});

app.get("/api/names", async (req, res) => {
  try {
    const names = await routeAPINames();
    res.send(names);
  } catch {
    res.status(500).send("Could not load users.");
  }
});

app.listen(port, () => {
  console.log("Listening on " + port);
});
