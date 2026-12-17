import {
  Router,
  type NextFunction,
  type Request,
  type Response,
} from "express";

var router = Router();

const timeLog = (req: Request, res: Response, next: NextFunction) => {
  console.log("Time: ", Date.now());
  next();
};
router.use(timeLog);

router.get("/", function (req: Request, res: Response) {
  try {
    res.send("respond with a resource");
  } catch (error) {
    res.status(404).send("Something went wrong");

    throw new Error("Impossible d'acceder à la page", { cause: error });
  }
});

export default router;
