import cors from "cors";
import express, { type Express } from "express";
import user from "./routes/users.routes.ts";
const app: Express = express();

app.use(cors());

const corsOption = {
  origin: "*",
};
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/user", cors(corsOption), user);

app.listen(3000);
