import fetch from "node-fetch";

export const routeHello = (): string => "Hello World!";

export async function routeAPINames(): Promise<string> {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error("Could not load users.");

  const users = (await response.json()) as ResponseItem[];
  return users
    .map(user => `id: ${user.id}, name: ${user.name}`)
    .map(line => line.replace(/&/g, "&amp;").replace(/</g, "&lt;"))
    .join("<br>");
}

function queryWeatherData(query: WeatherQueryInterface): WeatherDetailType {
  return {
    zipcode: query.zipcode,
    weather: "sunny",
    temp: 35
  };
}

export function routeWeather(query: WeatherQueryInterface): WeatherDetailType {
  return queryWeatherData(query);
}
