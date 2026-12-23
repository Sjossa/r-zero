import { Pool } from "pg";
import { test_connexion } from "../schema/db_schema.ts";

export const pool = new Pool({
  connectionString: test_connexion.DATABASE_URL,
});
