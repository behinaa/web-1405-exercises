import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<WeatherDetailType>
) {
  const zipcode = req.query.zipcode;
  if (typeof zipcode !== "string") {
    res.status(400).end();
    return;
  }

  res.status(200).json({
    zipcode,
    weather: "sunny",
    temp: 35
  });
}
