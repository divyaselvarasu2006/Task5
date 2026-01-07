 let users = [];

app.post("/submit", (req, res) => {
    const name = req.body.username;

    if (name.length < 3) {
        res.send("Server validation failed");
    } else {
        users.push(name);
        res.send("Valid data stored successfully");
const express = require("express");
const app = express();

app.get("/api/users", (req, res) => {
    res.json([
        { id: 1, name: "Divya" },
        { id: 2, name: "Alex" }
    ]);
});

app.listen(3000, () => {
    console.log("API running");
});
