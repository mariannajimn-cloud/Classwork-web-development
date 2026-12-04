import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Row, Col, Card, Spinner, Button } from "react-bootstrap";

const AFFILIATIONS = {
  Jedi:      { logo: "jedi.png",   good: true },
  Rebellion: { logo: "rebel.png",  good: true },
  Sith:      { logo: "sith.png",   good: false },
  Empire:    { logo: "empire.png", good: false },
};

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredMovie, setHoveredMovie] = useState(null);

  // Pide las películas (con sus votos) al backend
  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      });
  }, []);

  // Manda el voto al backend y actualiza los números
  const handleVote = (episode, type) => {
    fetch(`/api/movies/${episode}/vote`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type }),
    })
      .then((res) => res.json())
      .then((votes) => {
        setMovies((prev) =>
          prev.map((m) => (m.episode === episode ? { ...m, ...votes } : m))
        );
      });
  };

  if (loading) return <div className="text-center py-5"><Spinner animation="border" /></div>;

  return (
    <Row xs={1} sm={2} md={3} className="g-4">
      {movies.map((movie) => {
        const aff = AFFILIATIONS[movie.best_character.affiliation];

        return (
          <Col key={movie.episode}>
            <Card
              className="h-100"
              onMouseEnter={() => setHoveredMovie(movie.episode)}
              onMouseLeave={() => setHoveredMovie(null)}
            >
              <div className="img-box">
                {hoveredMovie === movie.episode ? (
                  <div className={`logo ${aff.good ? "good" : "evil"}`}>
                    <img src={`/images/${aff.logo}`} alt={movie.best_character.affiliation} />
                    <span className="tint"></span>
                  </div>
                ) : (
                  <Card.Img variant="top" src={`/images/${movie.poster}`} alt={movie.title} className="poster" />
                )}
              </div>

              <Card.Body>
                <Card.Title>{movie.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-body-secondary">{movie.year}</Card.Subtitle>
                <Link to={`/movie/${movie.episode}`}>More...</Link>

                <div className="mt-2 d-flex gap-2">
                  <Button size="sm" variant="outline-success" onClick={() => handleVote(movie.episode, "like")}>
                    Like {movie.likes}
                  </Button>
                  <Button size="sm" variant="outline-danger" onClick={() => handleVote(movie.episode, "dislike")}>
                    Dislike {movie.dislikes}
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        );
      })}
    </Row>
  );
}

export default MovieList;