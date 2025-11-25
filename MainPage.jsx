import { useState } from "react";
import moviesData from "../data/movies";

export default function MainPage() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("title");
  const [selectedGenre, setSelectedGenre] = useState(""); // new genre filter
  const [showOverview, setShowOverview] = useState({});

  const toggleOverview = (id) => {
    setShowOverview((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Get all unique genres
  const allGenres = [
    ...new Set(moviesData.flatMap((movie) => movie.genre || [])),
  ];

  // Filter movies
  const filteredMovies = moviesData
    .filter((movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((movie) =>
      selectedGenre ? movie.genre?.includes(selectedGenre) : true
    )
    .sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "year") return a.year - b.year;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="page">
      <h2>Main Page</h2>

      {/* Controls */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="title">Title</option>
          <option value="year">Year</option>
          <option value="rating">Rating</option>
        </select>

        {/* Genre filter */}
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
        >
          <option value="">All Genres</option>
          {allGenres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {/* Movies */}
      <div className="movies-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <div
              key={movie.id}
              className="movie-card"
              onClick={() => toggleOverview(movie.id)}
            >
              <img src={movie.image} alt={movie.title} />
              <h3>{movie.title}</h3>
              <p>
                <strong>Year:</strong> {movie.year}
              </p>
              <p>
                <strong>Director:</strong> {movie.director}
              </p>
              <p>
                <strong>Rating:</strong> {movie.rating}
              </p>
              {movie.genre && (
                <p>
                  <strong>Genre:</strong> {movie.genre.join(", ")}
                </p>
              )}
              {movie.duration && (
                <p>
                  <strong>Duration:</strong> {movie.duration}
                </p>
              )}

              {/* Show overview only if clicked */}
              {showOverview[movie.id] && movie.overview && (
                <p>
                  <strong>Overview:</strong> {movie.overview}
                </p>
              )}
            </div>
          ))
        ) : (
          <p>No movies found.</p>
        )}
      </div>

      {/* Navigation links */}
      <nav>
        <a href="/login">Login</a> | <a href="/register">Register</a> |{" "}
        <a href="/about">About</a>
      </nav>
    </div>
  );
}
