import { Routes, Route } from "react-router-dom";
import { Container } from "react-bootstrap";
import MovieList from "./pages/MovieList.jsx";
import MovieDetail from "./pages/MovieDetail.jsx";

function App() {
  return (
    <Container className="py-4">
      <h1 className="mb-4">Star wars fandom</h1>
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:episode" element={<MovieDetail />} />
      </Routes>
    </Container>
  );
}

export default App;