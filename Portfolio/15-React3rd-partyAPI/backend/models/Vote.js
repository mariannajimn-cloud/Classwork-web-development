import mongoose from "mongoose";

// Un documento por película con su conteo de votos
const voteSchema = new mongoose.Schema({
  episode: { type: String, required: true, unique: true },
  likes: { type: Number, default: 0 },
  dislikes: { type: Number, default: 0 },
});

export default mongoose.model("Vote", voteSchema);