import {
  Router,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { pool } from "../database/db.ts";

var router = Router();

const timeLog = (req: Request, res: Response, next: NextFunction) => {
  console.log("Time: ", Date.now());
  next();
};
router.use(timeLog);

router.get("/", async function (req: Request, res: Response) {
  try {
    const stack = await pool.query("SELECT * FROM users");
    console.log(stack);
  } catch (error) {
    res.status(404).send("Something went wrong");

    throw new Error("Impossible d'acceder à la page", { cause: error });
  }
});

export default router;
