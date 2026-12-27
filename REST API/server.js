const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load environment variables from config/.env
dotenv.config({ path: "./config/.env" });

// Import the User Mongoose model
const User = require("./models/User");

const app = express();

// Middleware to parse incoming JSON request bodies
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Connect to MongoDB (Atlas or local) using Mongoose
mongoose
    .connect(MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => {
        console.error("MongoDB connection error:", err.message);
        process.exit(1);
    });

// GET : RETURN ALL USERS
app.get("/api/users", async (req, res) => {
    try {
        const users = await User.find();
        return res.status(200).json(users);
    } catch (err) {
        return res.status(500).json({ message: "Failed to fetch users", error: err.message });
    }
});

// POST : ADD A NEW USER TO THE DATABASE
app.post("/api/users", async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        return res.status(201).json(newUser);
    } catch (err) {
        return res.status(400).json({ message: "Failed to create user", error: err.message });
    }
});

// PUT : EDIT A USER BY ID
app.put("/api/users/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const updatedUser = await User.findByIdAndUpdate(id, req.body, {
        new: true, // Return the updated document
        runValidators: true, // Enforce schema validation on updates
        });

        if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json(updatedUser);
    } catch (err) {
        return res.status(400).json({ message: "Failed to update user", error: err.message });
    }
});

// DELETE : REMOVE A USER BY ID
app.delete("/api/users/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
        return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({ message: "User deleted", user: deletedUser });
    } catch (err) {
        return res.status(400).json({ message: "Failed to delete user", error: err.message });
    }
});

// Launch the Express server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});