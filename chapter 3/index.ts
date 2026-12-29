import express, { Request, Response } from "express";
import { routeHello, routeAPINames, routeWeather } from "./routes.js";

const app = express();
const port = 3000;

app.get("/hello", (_req: Request, res: Response): void => {
  res.send(routeHello());
});

app.get("/api/names", async (_req: Request, res: Response): Promise<void> => {
  try {
    const names = await routeAPINames();
    res.send(names);
  } catch {
    res.status(500).send("Could not load users.");
  }
});

app.get("/api/weather/:zipcode", (req: Request, res: Response): void => {
  const weather = routeWeather({ zipcode: req.params.zipcode });
  res.json(weather);
});

app.listen(port, () => {
  console.log("Listening on " + port);
});
