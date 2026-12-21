import * as z from "zod";

const connexion = z.object({
  DATABASE_USER: z.string(),
  DATABASE_PORT: z.coerce.number(),
  DATABASE_MDP: z.string(),
  DATABASE_URL: z.string(),
});

export const test_connexion = connexion.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  DATABASE_USER: process.env.DATABASE_USER,
  DATABASE_PORT: process.env.DATABASE_PORT,
  DATABASE_MDP: process.env.DATABASE_MDP,
});
console.log(test_connexion);
