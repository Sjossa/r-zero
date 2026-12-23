import { type Request, type Response } from "express";
import { pool } from "../database/db.ts";

export default async function connexion(req: Request, res: Response) {
  const password = req.body.password;
  const mail = req.body.mail;

  const values = [mail, password];

  const results = await pool.query(
    "SELECT user_mail,password from users WHERE user_mail = $1",
    values,
  );

  if (results.rowCount === 0) {
    res.status(401).send("mot de passe ou email incorrect");
    return;
  }
  res.json(results.rows);
}
