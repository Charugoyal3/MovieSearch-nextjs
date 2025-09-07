import Link from "next/link";

export default function MovieCard({ movie }) {
  return (
    <Link href={`/movie/${movie.imdbID}`}>
      <div className="bg-white shadow-md rounded-lg overflow-hidden cursor-pointer hover:shadow-xl transition">
        {movie.Poster && movie.Poster !== "N/A" ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-full h-64 object-cover"
          />
        ) : (
          <div className="h-64 bg-gray-300 flex items-center justify-center">
            No Image
          </div>
        )}
        <div className="p-3">
          <h3 className="font-semibold text-lg truncate">{movie.Title}</h3>
          <p className="text-sm text-gray-600">{movie.Year}</p>
        </div>
      </div>
    </Link>
  );
}
