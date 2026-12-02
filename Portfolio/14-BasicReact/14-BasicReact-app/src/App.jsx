import { useState } from "react";
import sw from "./data/data.js";
import "./App.css";

const AFFILIATIONS = {
  Jedi:      { logo: "jedi.png",   good: true },
  Rebellion: { logo: "rebel.png",  good: true },
  Sith:      { logo: "sith.png",   good: false },
  Empire:    { logo: "empire.png", good: false },
};

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [hoveredMovie, setHoveredMovie] = useState(null);
  const [votes, setVotes] = useState({});
  const [comments, setComments] = useState({}); // solo en memoria: se borran al recargar
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const vote = (episode, type) => {
    setVotes((prev) => {
      const current = prev[episode] || { likes: 0, dislikes: 0 };
      return { ...prev, [episode]: { ...current, [type]: current[type] + 1 } };
    });
  };

  const addComment = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    const ep = selectedMovie.episode;
    setComments((prev) => ({
      ...prev,
      [ep]: [...(prev[ep] || []), { name: name.trim(), comment: text.trim() }],
    }));
    setName("");
    setText("");
  };

  const selectedComments = selectedMovie ? comments[selectedMovie.episode] || [] : [];

  return (
    <div className="container py-4">
      <h1 className="mb-4">Star wars fandom</h1>

      <div className="row g-4">
        {sw.map((movie) => {
          const aff = AFFILIATIONS[movie.best_character.affiliation];
          const v = votes[movie.episode] || { likes: 0, dislikes: 0 };

          return (
            <div className="col-6 col-md-4" key={movie.episode}>
              <div
                className="card h-100"
                onMouseEnter={() => setHoveredMovie(movie.episode)}
                onMouseLeave={() => setHoveredMovie(null)}
              >
                <div style={{ aspectRatio: "2 / 3", overflow: "hidden" }}>
                  {hoveredMovie === movie.episode ? (
                    <div className={`logo ${aff.good ? "good" : "evil"}`}>
                      <img src={`/images/${aff.logo}`} alt={movie.best_character.affiliation} />
                      <span className="tint"></span>
                    </div>
                  ) : (
                    <img
                      src={`/images/${movie.poster}`}
                      alt={movie.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  )}
                </div>

                <div className="card-body">
                  <h5 className="card-title">{movie.title}</h5>
                  <h6 className="card-subtitle mb-2 text-body-secondary">{movie.year}</h6>
                  <a
                    href="#"
                    className="card-link"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedMovie(movie);
                      setTimeout(() => document.getElementById("detail")?.scrollIntoView({ behavior: "smooth" }), 0);
                    }}
                  >
                    More...
                  </a>

                  <div className="mt-2 d-flex gap-2">
                    <button className="btn btn-sm btn-outline-success" onClick={() => vote(movie.episode, "likes")}>
                      Like {v.likes}
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => vote(movie.episode, "dislikes")}>
                      Dislike {v.dislikes}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedMovie && (
        <div id="detail" className="mt-5">
          <div className="card border-0 shadow-sm p-4 mb-4">
            <div className="row">
              <div className="col-lg-6 mb-4">
                <img
                  src={`/images/${selectedMovie.best_character.image}`}
                  alt={selectedMovie.best_character.name}
                  className="img-fluid rounded"
                />
              </div>
              <div className="col-lg-6">
                <h3>{selectedMovie.best_character.name}</h3>
                <span className="text-primary">{selectedMovie.best_character.affiliation}</span>
                <p className="mt-3">{selectedMovie.best_character.bio}</p>
              </div>
            </div>
          </div>

          <h4 className="text-primary">Comments</h4>
          {selectedComments.length === 0 && <p className="text-body-secondary">No comments yet.</p>}
          {selectedComments.map((c, i) => (
            <div key={i} className="mb-3">
              <h6 className="mb-0">{c.name}</h6>
              <p className="mb-0">{c.comment}</p>
            </div>
          ))}

          <form onSubmit={addComment} className="mt-3 mb-5">
            <input
              className="form-control mb-2"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <textarea
              className="form-control mb-2"
              placeholder="Comment"
              rows="3"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Add comment</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;