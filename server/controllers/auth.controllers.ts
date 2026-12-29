import bcrypt from "bcrypt";
import { type Request, type Response } from "express";

import { SignJWT } from "jose";
import { pool } from "../database/db.ts";
import { connexion_key, loginBodySchema } from "../schema/key_schema.ts";

export async function inscription(req: Request, res: Response) {
  const salt = 12;
  const password = req.body.passwords;
  const mail = req.body.mail;
  const username = req.body.user_name;

  const passwords_hash = await bcrypt.hash(password, salt);

  const values = [username, mail, passwords_hash];

  try {
    const results = await pool.query(
      "INSERT INTO users (user_name ,user_mail,passwords) VALUES ($1,$2,$3)",
      values,
    );

    res.json("ok");
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      typeof error.code === "string"
    ) {
      if (error.code === "23505") {
        return res
          .status(409)
          .json({ message: "l'adresse mail ou le pseudo est déjà utilisé" });
      }
    }
    console.log(res.statusCode);

    res.status(500).send("something wrong");
  }
}

export async function connexion(req: Request, res: Response) {
  const results_zod = connexion_key.safeParse(process.env.JWT_SECRET);
  if (!results_zod.success) {
    res.status(500).send("vous n'etes pas autorriser");
    return;
  }

  const secret = new TextEncoder().encode(process.env.JWT_SECRET);

  const alg = "HS256";

  const parsed = loginBodySchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      error: "Données de connexion invalides",
    });
    return;
  }

  const { user_name, passwords } = parsed.data;

  const values = [user_name];
  try {
    const results = await pool.query(
      "SELECT user_id ,passwords from users WHERE user_name = $1",
      values,
    );
    if (results.rowCount === 0) {
      res.status(401).send("mot de passe ou email incorrect");
      return;
    }
    const hash_compare = await bcrypt.compare(
      passwords,
      results.rows[0].passwords,
    );
    if (hash_compare === false) {
      res.status(401).send("mot de passe ou email incorrect");
      return;
    }
    const user_id = results.rows[0].user_id;
    const jwt = await new SignJWT({ user_id })
      .setProtectedHeader({ alg })
      .setIssuedAt()
      .setIssuer("Charlie")
      .setAudience("user")
      .setExpirationTime("5h")
      .sign(secret);

    res
      .cookie("token_connexion", jwt, {
        expires: new Date(Date.now() + 18000000),
        httpOnly: true,
        sameSite: "lax",
        secure: false,
      })
      .json("valider");
  } catch (error) {
    console.log(error);
    res.status(500).send("something wrong");
  }
}
