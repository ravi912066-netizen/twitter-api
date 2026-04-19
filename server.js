const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, "db.json");

app.use(cors());
app.use(express.json());

function readDb() {
  return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

app.get("/", (req, res) => {
  res.json({
    message: "Twitter Public API is running",
    endpoints: [
      "/users",
      "/users/:id",
      "/posts",
      "/posts/:id",
      "/posts?userId=1"
    ]
  });
});

app.get("/users", (req, res) => {
  const db = readDb();
  res.json(db.users);
});

app.get("/users/:id", (req, res) => {
  const db = readDb();
  const user = db.users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

app.get("/posts", (req, res) => {
  const db = readDb();
  let result = db.posts;

  if (req.query.userId) {
    result = result.filter(p => p.userId === Number(req.query.userId));
  }

  res.json(result);
});

app.get("/posts/:id", (req, res) => {
  const db = readDb();
  const post = db.posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

app.post("/posts", (req, res) => {
  const db = readDb();
  const newPost = {
    id: db.posts.length ? Math.max(...db.posts.map(p => p.id)) + 1 : 1,
    userId: req.body.userId || 1,
    content: req.body.content || "",
    likes: req.body.likes || 0,
    createdAt: new Date().toISOString()
  };
  db.posts.unshift(newPost);
  writeDb(db);
  res.status(201).json(newPost);
});

app.patch("/posts/:id", (req, res) => {
  const db = readDb();
  const index = db.posts.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Post not found" });

  db.posts[index] = { ...db.posts[index], ...req.body };
  writeDb(db);
  res.json(db.posts[index]);
});

app.delete("/posts/:id", (req, res) => {
  const db = readDb();
  const index = db.posts.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Post not found" });

  const deleted = db.posts[index];
  db.posts.splice(index, 1);
  writeDb(db);
  res.json({ message: "Deleted", deleted });
});

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});