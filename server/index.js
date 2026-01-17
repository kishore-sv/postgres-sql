const express = require("express");

const app = express();

const pool = require("./db");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/todos", async (req, res) => {
  try {
    console.log("Content-Type:", req.headers["content-type"]);
    console.log("Raw body:", req.body);
    console.log("Headers:", req.headers);
    console.log("Raw body:", req.body);
    res.json({ body: req.body });

    // const {name,description}=req.body;
    // console.log(name,description)
    // const newTodo=await pool.query("INSERT INTO sample (name,description ) VALUES($1,$2) RETURNING *",[name,description]
    // );
    // res.json(newTodo);
  } catch (err) {
    console.log("error", err);
  }
});

app.get("/todos", async (req, res) => {
  try {
    const allTodos = await pool.query("SELECT * FROM sample");
    res.json(allTodos.rows);
  } catch (error) {
    console.log(error);
  }
});

app.get("/todos/:name", async (req, res) => {
  try {
    const { name } = req.params;
    const todo = await pool.query("SELECT * FROM sample WHERE name=$1", [name]);
    res.json(todo.rows[0]);
  } catch (error) {
    console.log(error);
  }
});

app.put("/todos/:name", async (req, res) => {
  try {
    const { name } = req.params;
    const { description } = req.body;

    const updatedTodo = await pool.query(
      "UPDATE sample SET description= $1 WHERE name=$2 RETURNINg *",
      [description, name]
    );

    res.json(updatedTodo.rows[0]);
  } catch (error) {
    console.log(error);
  }
});

app.delete("/todos/:name", async (req, res) => {
  try {
    const { name } = req.params;
    const deletedRes = await pool.query("DELETE FROM sample WHERE name=$1", [
      name,
    ]);
    res.json({ status: 200, message: `${name} is deleted successfullys` });
  } catch (error) {
    console.log(error);
  }
});

app.listen(8000, () => console.log("server is running in port 8000"));
