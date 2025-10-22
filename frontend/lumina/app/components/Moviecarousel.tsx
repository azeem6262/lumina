'use client';
import Moviecard from './Moviecard';

// Define the shape of a movie object
type Movie = {
  movieId: number;
  title: string;
  reason?: string; // Optional reason for the "Explainable AI"
};

type MovieCarouselProps = {
  title: string;
  movies: Movie[];
};

export function MovieCarousel({ title, movies }: MovieCarouselProps) {
  return (
    <div className="w-full py-6">
      <h2 className="text-3xl font-bold text-white mb-4">{title}</h2>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {movies.map((movie) => (
          <Moviecard
            key={movie.movieId}
            title={movie.title}
          />
        ))}
      </div>
    </div>
  );
}