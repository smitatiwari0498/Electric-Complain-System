import pkg from "pg";

const { Pool } = pkg;

const db = new Pool({
  user: "postgres",
  host: "localhost",
  database: "electric_complaint",
  password: "root",
  port: 5432,
});

export default db;