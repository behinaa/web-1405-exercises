import fetch from "node-fetch";

export const routeHello = () => "Hello World!";

export const routeAPINames = async () => {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error("Could not load users.");

  const users = await response.json();
  return users
    .map(user => `id: ${user.id}, name: ${user.name}`)
    .map(line => line.replace(/&/g, "&amp;").replace(/</g, "&lt;"))
    .join("<br>");
};
