import * as z from "zod";

export const auth_schema = z.object({
  username: z.string(),
  passwords: z.string(),
  mail: z.string(),
});

const test_connexion = auth_schema.safeParse({
  username: "johnny",
  passwords: "szdzer123",
  mail: "johnny@johnny.fr",
});
