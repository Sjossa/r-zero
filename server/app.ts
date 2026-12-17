import express, { type Express } from "express";
import user from "./routes/users.ts";
const app: Express = express();

app.use("/", user);

app.listen(3000);
