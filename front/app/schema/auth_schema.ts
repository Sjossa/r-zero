import * as z from "zod";

export const auth_schema = z.object({
  username: z.string(),
  passwords: z.string(),
  mail: z.string(),
});

export const connexion_schema = z.object({
  username: z.string(),
  passwords: z.string(),
});
