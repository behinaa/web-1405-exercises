import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse<ResponseItem[]>
) {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) {
      res.status(500).end();
      return;
    }

    const users: ResponseItem[] = await response.json();
    const names = users.map(user => ({ id: user.id, name: user.name }));
    res.status(200).json(names);
  } catch {
    res.status(500).end();
  }
}
