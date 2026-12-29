import { db } from "./data";

type WeatherInput = {
  zip: string;
  weather?: string;
  tempC?: string;
  tempF?: string;
  friends?: string[];
};

export const resolvers = {
  Query: {
    weather(_parent: unknown, args: { zip?: string }) {
      return db.filter(item => item.zip === args.zip);
    }
  },
  Mutation: {
    weather(_parent: unknown, args: { data?: WeatherInput }) {
      return db.filter(item => item.zip === args.data?.zip);
    }
  }
};
