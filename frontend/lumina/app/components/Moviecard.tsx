'use client';
import Image from 'next/image';

type MovieCardProps = {
  title: string;
 
};

export default function MovieCard({ title }: MovieCardProps) {
  return (
    <div className="w-40 sm:w-48 flex-shrink-0 cursor-pointer transition-transform duration-200 hover:scale-105">
      
      <h3 className="mt-2 text-sm text-white truncate">{title}</h3>
    </div>
  );
}