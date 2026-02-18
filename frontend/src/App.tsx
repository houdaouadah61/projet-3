import { useEffect, useState } from "react";

interface Movie {
  _id: string;
  title: string;
  director: string;
  year: number;
  genre: string;
  duration: number;
}

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/movies")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erreur lors de la récupération des films");
        }
        return response.json();
      })
      .then((data: Movie[]) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur API:", err);
        setError("Impossible de charger les films");
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>🎬 Gestionnaire de Films</h1>

      {loading && <p>Chargement...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && movies.length === 0 && (
        <p>Aucun film trouvé.</p>
      )}

      {!loading &&
        !error &&
        movies.map((movie) => (
          <div
            key={movie._id}
            style={{
              border: "1px solid #ccc",
              padding: 15,
              marginBottom: 10,
              borderRadius: 8,
              backgroundColor: "#f9f9f9",
            }}
          >
            <h3 style={{ margin: "0 0 8px 0" }}>{movie.title}</h3>
            <p><strong>Réalisateur :</strong> {movie.director}</p>
            <p><strong>Année :</strong> {movie.year}</p>
            <p><strong>Genre :</strong> {movie.genre}</p>
            <p><strong>Durée :</strong> {movie.duration} min</p>
          </div>
        ))}
    </div>
  );
}
