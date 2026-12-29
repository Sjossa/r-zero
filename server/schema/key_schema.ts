import z from "zod";

export const connexion_key = z.object({
  JWT_SECRET: z.string().trim(),
});

export const loginBodySchema = z.object({
  user_name: z.string().trim().min(1, "Pseudo requis"),
  passwords: z.string().min(1, "Mot de passe requis"),
});
