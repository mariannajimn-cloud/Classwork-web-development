import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import sw from "./data/data.js";
import Vote from "./models/Vote.js";
import Comment from "./models/Comment.js";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const withVotes = (movie, vote) => ({
  ...movie,
  likes: vote?.likes ?? 0,
  dislikes: vote?.dislikes ?? 0,
});

// Todas las películas, con sus votos
app.get("/api/movies", async (req, res) => {
  const votes = await Vote.find();
  const result = sw.map((movie) => {
    const vote = votes.find((v) => v.episode === movie.episode);
    return withVotes(movie, vote);
  });
  res.json(result);
});

// Una película, con sus votos
app.get("/api/movies/:episode", async (req, res) => {
  const movie = sw.find((m) => m.episode === req.params.episode);
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  const vote = await Vote.findOne({ episode: movie.episode });
  res.json(withVotes(movie, vote));
});

// Votar
app.post("/api/movies/:episode/vote", async (req, res) => {
  const { type } = req.body;
  if (type !== "like" && type !== "dislike") {
    return res.status(400).json({ error: 'type must be "like" or "dislike"' });
  }
  const field = type === "like" ? "likes" : "dislikes";
  const vote = await Vote.findOneAndUpdate(
    { episode: req.params.episode },
    { $inc: { [field]: 1 } },
    { new: true, upsert: true }
  );
  res.json({ likes: vote.likes, dislikes: vote.dislikes });
});

// Leer los comentarios de una película
app.get("/api/movies/:episode/comments", async (req, res) => {
  const comments = await Comment.find({ episode: req.params.episode }).sort({ createdAt: 1 });
  res.json(comments);
});

// Guardar un comentario: body { "name": "...", "comment": "..." }
app.post("/api/movies/:episode/comments", async (req, res) => {
  const name = req.body.name?.trim();
  const comment = req.body.comment?.trim();
  if (!name || !comment) {
    return res.status(400).json({ error: "name and comment are required" });
  }
  const saved = await Comment.create({ episode: req.params.episode, name, comment });
  res.status(201).json(saved);
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
  })
  .catch((err) => console.error("Could not connect to MongoDB:", err.message));