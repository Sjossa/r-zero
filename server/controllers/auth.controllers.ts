import bcrypt from "bcrypt";
import { type Request, type Response } from "express";
import { pool } from "../database/db.ts";

export async function inscription(req: Request, res: Response) {
  const salt = 12;
  const password = req.body.password;
  const mail = req.body.mail;
  const username = req.body.user_name;

  const passwords_hash = await bcrypt.hash(password, salt);

  const values = [mail, passwords_hash, username];

  try {
    const results = await pool.query(
      "INSERT INTO users (user_name ,user_mail,passwords) VALUES ($1,$2,$3)",
      values,
    );
    res.json("ok");
  } catch (error) {
    console.log(error);
    res.status(500).send("something wrong");
  }
}

export async function connexion(req: Request, res: Response) {
  const password = req.body.password;
  const mail = req.body.mail;

  const values = [mail];

  const results = await pool.query(
    "SELECT user_mail,passwords from users WHERE user_mail = $1",
    values,
  );

  if (results.rowCount === 0) {
    res.status(401).send("mot de passe ou email incorrect");
    return;
  }

  let hash_compare = await bcrypt.compare(password, results.rows[0].passwords);
  if (hash_compare === false) {
    res.status(401).send("mot de passe ou email incorrect");
    return;
  }
  res.json("ok");
}
