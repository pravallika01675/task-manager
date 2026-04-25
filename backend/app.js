const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];

app.get("/tasks", (req, res) => res.json(tasks));

app.post("/tasks", (req, res) => {
    const task = { id: Date.now(), text: req.body.text };
    tasks.push(task);
    res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
    tasks = tasks.filter(t => t.id != req.params.id);
    res.send("Deleted");
});

app.listen(3000, () => console.log("Running on 3000"));
