import express, { Request, Response } from "express";
import { routeHello, routeAPINames, routeWeather } from "./routes.js";
import path from "node:path";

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

const modules = path.join(process.cwd(), "node_modules");
app.use("/react", express.static(path.join(modules, "react/umd")));
app.use("/react-dom", express.static(path.join(modules, "react-dom/umd")));

app.get("/babel.js", (_req: Request, res: Response) => {
  res.sendFile(path.join(modules, "@babel/standalone/babel.min.js"));
});

app.get(["/components/weather", "/components/weather-component"], (_req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "weather.html"));
});

app.listen(port, () => {
  console.log("Listening on " + port);
});
