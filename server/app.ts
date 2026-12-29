import cors from "cors";
import express, { type Express } from "express";
import user from "./routes/users.routes.ts";
const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/user", user);

app.listen(3000);
