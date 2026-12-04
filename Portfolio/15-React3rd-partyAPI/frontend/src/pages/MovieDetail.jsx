import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Row, Col, Card, Image, Spinner, Form, Button } from "react-bootstrap";

function MovieDetail() {
  const { episode } = useParams();
  const [movie, setMovie] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  // Pide la película y sus comentarios al backend
  useEffect(() => {
    fetch(`/api/movies/${episode}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));

    fetch(`/api/movies/${episode}/comments`)
      .then((res) => res.json())
      .then((data) => setComments(data));
  }, [episode]);

  // Guarda un comentario nuevo en MongoDB
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    fetch(`/api/movies/${episode}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, comment: text }),
    })
      .then((res) => res.json())
      .then((saved) => {
        setComments((prev) => [...prev, saved]); // lo agrega a la lista
        setName("");
        setText("");
      });
  };

  if (!movie) return <div className="text-center py-5"><Spinner animation="border" /></div>;

  const character = movie.best_character;

  return (
    <>
      <Link to="/">← Back to movies</Link>
      <h2 className="mt-3">{movie.title} ({movie.year})</h2>

      <Card className="border-0 shadow-sm my-4">
        <Card.Body className="p-4">
          <Row>
            <Col lg={6} className="mb-4">
              <Image src={`/images/${character.image}`} alt={character.name} fluid rounded />
            </Col>
            <Col lg={6}>
              <h3>{character.name}</h3>
              <span className="text-primary">{character.affiliation}</span>
              <p className="mt-3">{character.bio}</p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <h4 className="text-primary">Comments</h4>
      {comments.length === 0 && <p className="text-body-secondary">No comments yet. Be the first!</p>}
      {comments.map((c) => (
        <div key={c._id} className="mb-3">
          <h6 className="mb-0">{c.name}</h6>
          <p className="mb-0">{c.comment}</p>
        </div>
      ))}

      <Form onSubmit={handleSubmit} className="mt-4">
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control value={name} onChange={(e) => setName(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Comment</Form.Label>
          <Form.Control as="textarea" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        </Form.Group>
        <Button type="submit">Add comment</Button>
      </Form>
    </>
  );
}

export default MovieDetail;