import express from "express";
import fs from "fs/promises";

const app = express();

app.use(express.json());
const readUsers = async () => {
    const data = await fs.readFile("users.json", "utf8");
    return JSON.parse(data);// string to obj
};
const writeUsers = async (users) => {
    await fs.writeFile("users.json", JSON.stringify(users, null, 2));
};
// add a new user 

app.post("/user", async (req, res) => {
    try {
        const users = await readUsers();

        const { name, age, email } = req.body;
        // ensure that the email of the new user doesn’t exist before
        for (const id in users) {
            if (users[id].email === email) {
                return res.json({
                    message: "Email already exists."
                });
            }
        }


        const newId = Object.keys(users).length + 1;
        // add users
        users[newId] = {
            id: newId,
            name,
            age,
            email
        };

        await writeUsers(users);

        res.json({
            message: "User added successfully."
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//  update an existing user's name, age, or email by their ID

app.patch("/user/:id", async (req, res) => {
    try {
        const users = await readUsers();

        const id = req.params.id;

        if (!users[id]) {
            return res.json({
                message: "User ID not found."
            });
        }

        const { name, age, email } = req.body;

        if (name !== undefined) users[id].name = name;
        if (age !== undefined) users[id].age = age;
        if (email !== undefined) users[id].email = email;

        await writeUsers(users);

        res.json({
            message: "User updated successfully."
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//  delete a User by ID

app.delete("/user/:id", async (req, res) => {
    try {
        const users = await readUsers();

        const id = req.params.id;

        if (!users[id]) {
            return res.json({
                message: "User ID not found."
            });
        }

        delete users[id];

        await writeUsers(users);

        res.json({
            message: "User deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// get a user by their name

app.get("/user/getByName", async (req, res) => {
    try {
        const users = await readUsers();

        const name = req.query.name;

        for (const id in users) {
            if (users[id].name === name) {
                return res.json(users[id]);
            }
        }

        res.json({
            message: "User name not found."
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

//  get all users

app.get("/user", async (req, res) => {
    try {
        const users = await readUsers();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
});

//  filter users by minimum age

app.get("/user/filter", async (req, res) => {
    try {
        const users = await readUsers();

        const minAge = Number(req.query.minAge);

        const filteredUsers = {};

        for (const id in users) {
            if (users[id].age >= minAge) {
                filteredUsers[id] = users[id];
            }
        }

        if (Object.keys(filteredUsers).length === 0) {
            return res.status(404).json({
                message: "No users found."
            });
        }

        res.status(200).json(filteredUsers);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
});

//  get User by ID

app.get("/user/:id", async (req, res) => {
    try {
        const users = await readUsers();

        const id = req.params.id;

        const user = users[id];

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        res.status(200).json({
            message: "User found successfully",
            user: user
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
});
// porttttttttt
app.listen(3001, () => {
    console.log("Server is running on port 3001");
});
