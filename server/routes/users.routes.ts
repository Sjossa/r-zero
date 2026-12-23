import { Router, type Request, type Response } from "express";
import connexion from "../controllers/auth.controllers.ts";
import { pool } from "../database/db.ts";

var router = Router();

router.get("/", async function (req: Request, res: Response) {
  try {
    const stack = await pool.query("SELECT * FROM users");
    res.json(stack);
  } catch (error) {
    res.status(500).send("Something went wrong");
  }
});

router.post("/connexion", connexion);

export default router;
