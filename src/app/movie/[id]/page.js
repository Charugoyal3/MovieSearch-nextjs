import axios from "axios";

export default async function MovieDetails({ params }) {
  const { id } = params;
  const res = await axios.get(
    `https://www.omdbapi.com/?apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}&i=${id}&plot=full`
  );
  const movie = res.data;
  console.log(movie, res,"lll");

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md p-6 rounded-lg">
      {movie.Poster && movie.Poster !== "N/A" && (
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-64 mx-auto rounded"
        />
      )}
      <h1 className="text-3xl font-bold mt-4 text-center">{movie.Title}</h1>
      <p className="text-gray-700 mt-2 text-center">{movie.Genre}</p>
      <p className="mt-4">{movie.Plot}</p>
      <p className="mt-4 text-sm text-gray-600">Released: {movie.Released}</p>
      <p className="text-sm text-gray-600">IMDB Rating: {movie.imdbRating}</p>
    </div>
  );
}
