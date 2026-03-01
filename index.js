const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const filePath = "./posts.json";

// Get all posts
app.get("/api/posts", (req, res) => {
  let posts = [];

  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath, "utf-8");
    posts = data ? JSON.parse(data) : [];
  }

  res.json(posts);
});

// Add new post
app.post("/api/posts", (req, res) => {
  const newPost = req.body;

  const data = fs.readFileSync(filePath);
  const posts = JSON.parse(data);

  posts.push(newPost);

  fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));

  res.json({ message: "Post added successfully" });
});
// Get post by ID
app.get("/api/posts/:id", (req, res) => {
  const { id } = req.params;

  const data = fs.readFileSync(filePath);
  const posts = JSON.parse(data);

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});