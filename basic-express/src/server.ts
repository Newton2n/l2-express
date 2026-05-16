import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import config from "./config/dotenv";
const app: Application = express();
import { Pool } from "pg";

const pool = new Pool({
  connectionString: config.connection_string,
});

//db pool
const initDb = async () => {
  try {
    await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(20),
    email VARCHAR(20) UNIQUE NOT NULL,
    password VARCHAR(20) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    age INT,

    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )
    `);

    console.log("ROW CREATED SUCCESSFULLY");
  } catch (error) {
    console.log("Error on creating row", error);
  }
};

initDb();
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Home route",
  });
});

//create user
app.post("/api/create-user", async (req: Request, res: Response) => {
  try {
    const { name, email, password, age } = req.body;

    console.log(name, email, password, age);
    const result = await pool.query(
      `
    INSERT INTO users (name,email,password,age) 
    VALUES($1,$2,$3,$4)
    RETURNING *
    `,
      [name, email, password, age],
    );

    console.log("result", result.rows[0]);
    res
      .status(201)
      .json({ message: "User created successfully", data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message, error: error });
  }
});

// get all user from a table
app.get("/api/get-users", async (req: Request, res: Response) => {
  try {
    const response = await pool.query(`
  SELECT * FROM users
  `);
    res.status(202).json({
      success: true,
      message: "Data retrieve successfully",
      data: response.rows,
    });

    console.log(response.rows);
  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, message: error.message, error: error });
  }
});

//get single user by id
app.get("/api/get-user/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const response = await pool.query(
      `
    SELECT * FROM users
    WHERE id = $1
    `,
      [id],
    );
    if (response.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "user not found",
        data: null,
      });
    }

    res.status(202).json({
      success: true,
      message: "user info data retrieve successfully",
      data: response.rows[0],
    });
    console.log("user info by id single", response);
  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, message: error.message, error: error });
  }
});

// update user

app.patch("/api/update-user/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const { name, email, password, age } = req.body;
    console.log(name, id, email, password, age);
    const response = await pool.query(
      `
    UPDATE users
    SET 
    name = COALESCE($1, name),
    email = COALESCE($2, email),
    password =COALESCE($3, password),
    age = COALESCE($4, age)
    WHERE id = $5
    RETURNING *
    `,
      [name, email, password, age, id],
    );

    console.log("response", response);

    if (response.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "user not found",
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: response.rows[0],
    });
  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, message: error.message, error: error });
  }
});

app.delete("/api/delete-user/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    console.log(id);
    const response = await pool.query(
      `
      DELETE FROM users
      WHERE id = $1;
      `,
      [id],
    );

    console.log(response);
    if (response.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "user not found",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: response.rows[0],
    });
  } catch (error) {
    console.log(error);
  }
});

app.listen(config.port, () => {
  console.log(` App listening on port ${config.port}`);
});
