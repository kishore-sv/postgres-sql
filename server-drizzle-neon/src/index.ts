import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { drizzle } from 'drizzle-orm/neon-http';
import { usersTable } from "./db/schema";
import { eq } from "drizzle-orm";

dotenv.config();
const PORT = process.env.PORT || 3000;
const db = drizzle(process.env.DATABASE_URL!);

console.log(process.env.NODE_ENV);


const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
    res.json({ status: "ok" });
});

// get all users
app.get("/users", async (_, res) => {
    try {
        const result = await db.select().from(usersTable);
        res.json(result)
    } catch (error) {
        res.json(error);

    }
});

//get single user
app.get("/users/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({ error: "Invalid user id" });
    }

    try {
        const result = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.id, id));

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

// create a user
app.post("/create", async (req, res) => {
    const user: typeof usersTable.$inferInsert = {
        name: 'ram',
        age: 30,
        email: 'ram@example.com',
    };
    try {
        await db.insert(usersTable).values(user);
        res.json("New user created!")
    } catch (error) {
        res.json(error)
    }
})


//update
app.put("/users/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({ error: "Invalid user id" });
    }

    const { name, email } = req.body;

    if (!name && !email) {
        return res.status(400).json({ error: "No fields to update" });
    }

    try {
        const result = await db
            .update(usersTable)
            .set({
                ...(name && { name }),
                ...(email && { email }),
            })
            .where(eq(usersTable.id, id))
            .returning();

        if (result.length === 0) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(result[0]);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

//delete a user
app.delete("/users/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({ error: "Invalid user id" });
    }

    try {
        const result = await db
            .delete(usersTable)
            .where(eq(usersTable.id, id))
            .returning();

        if (result.length === 0) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json({
            message: "User deleted successfully",
            user: result[0],
        });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
})


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});