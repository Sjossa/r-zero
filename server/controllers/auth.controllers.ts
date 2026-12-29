import bcrypt from "bcrypt";
import { type Request, type Response } from "express";

import { SignJWT } from "jose";
import { pool } from "../database/db.ts";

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
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const alg = "HS256";

  const password = req.body.passwords;
  const user_name = req.body.user_name;

  const values = [user_name];
  try {
    const results = await pool.query(
      "SELECT user_id ,user_mail,passwords from users WHERE user_name = $1",
      values,
    );
    if (results.rowCount === 0) {
      res.status(401).send("mot de passe ou email incorrect");
      return;
    }
    const hash_compare = await bcrypt.compare(
      password,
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

    res.json(jwt);
  } catch (error) {
    console.log(error);
    res.status(500).send("something wrong");
  }
}
