import { Movie } from '@/types';
import Link from 'next/link';

interface MovieCardProps {
    movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
    return (
        <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="aspect-[2/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <Link href={`/movies/${movie.id}`} className="w-full">
                        <button className="w-full py-2 bg-indigo-600 text-white rounded-lg font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform">
                            Book Now
                        </button>
                    </Link>
                </div>
                <div className="w-full h-full flex items-center justify-center text-zinc-400 font-bold text-lg select-none">
                    {movie.title[0]}
                </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 line-clamp-1">{movie.title}</h3>
                    <span className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold uppercase tracking-wider rounded">
                        {movie.language}
                    </span>
                </div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-4 flex-grow">
                    {movie.description}
                </p>
                <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        {movie.durationMinutes} mins
                    </span>
                    <span className="font-medium text-indigo-600 dark:text-indigo-400">
                        {movie.genre}
                    </span>
                </div>
            </div>
        </div>
    );
}
