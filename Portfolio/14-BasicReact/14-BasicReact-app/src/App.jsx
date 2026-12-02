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

  return (
    <div className="container py-4">
      <h1 className="mb-4">Star wars fandom</h1>

      <div className="row g-4">
        {sw.map((movie) => {
          const aff = AFFILIATIONS[movie.best_character.affiliation];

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
                  <h6 className="card-subtitle mb-2 text-body-secondary">
                    {movie.year}
                  </h6>
                  <a
                    href="#"
                    className="card-link"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedMovie(movie);
                    }}
                  >
                    More...
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedMovie && (
        <div className="card border-0 shadow-sm mt-5 p-4">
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
              <span className="text-primary">
                {selectedMovie.best_character.affiliation}
              </span>
              <p className="mt-3">{selectedMovie.best_character.bio}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;