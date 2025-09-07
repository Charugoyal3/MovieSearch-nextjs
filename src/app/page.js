"use client";

import { useState } from "react";
import axios from "axios";
import SearchBar from "../../components/SearchBar";
import MovieCard from "../../components/MovieCard";

export default function Home() {
  const [movies, setMovies] = useState([]);

  const searchMovies = async (query) => {
    if (!query) return;
    const res = await axios.get(
      `https://www.omdbapi.com/?apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}&s=${query}`
    );

    if (res.data.Search) {
      setMovies(res.data.Search);
    } else {
      setMovies([]);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">🎬 Movie Search</h1>
      <SearchBar onSearch={searchMovies} />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
