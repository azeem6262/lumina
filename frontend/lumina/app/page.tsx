'use client';
import { MovieCarousel } from './components/Moviecarousel';
import { mockRecommended, mockSimilar } from '../lib/mock-data';

export default function Home() {
  return (
    <main className="min-h-screen bg-black p-4 sm:p-8">

      <header className="mb-8">
        <h1 className="text-5xl font-bold text-white">
          Lumina
        </h1>
        <p className="text-xl text-gray-400">Your personal movie guide.</p>
      </header>

      {/* This component uses your mock data for now */}
      <MovieCarousel title="Recommended For You" movies={mockRecommended} />

      <MovieCarousel title="More Like 'Inception'" movies={mockSimilar} />

    </main>
  );
}