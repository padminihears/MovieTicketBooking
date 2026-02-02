"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Movie } from "@/types";
import Link from "next/link";

export default function MovieDetails() {
    const params = useParams();
    const id = params?.id as string;
    const router = useRouter();

    const [movie, setMovie] = useState<Movie | null>(null);
    const [shows, setShows] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        console.log("Fetching movie for ID:", id);

        const fetchData = async () => {
            try {
                // Fetch movie info
                const movieData = await api.getMovie(id);
                setMovie(movieData);

                // Fetch all shows and filter for this movie
                // We do this separately so movie info shows even if shows fetch fails
                try {
                    const allShows = await api.getShows();
                    console.log("All shows fetched:", allShows.length);

                    const movieShows = allShows.filter((s: any) => {
                        // Check multiple potential ID locations and ensure string comparison
                        const showMovieId = s.movie?.id || s.movieId;
                        return String(showMovieId) === String(id);
                    });

                    setShows(movieShows);
                } catch (showErr) {
                    console.error("Failed to fetch shows:", showErr);
                    // We don't block the movie display if shows fail
                }
            } catch (err: any) {
                console.error("Failed to fetch movie data:", err);
                setError(err.message || "Failed to load movie details");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-black">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
    );

    if (error || !movie) return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-6 text-center">
            <h1 className="text-4xl font-black mb-4">Oops!</h1>
            <p className="text-zinc-400 mb-8 max-w-md">
                {error || "We couldn't find the movie you're looking for. It might have been removed or the link is broken."}
            </p>
            <Link href="/" className="px-8 py-3 bg-indigo-600 rounded-xl font-bold hover:bg-indigo-500 transition-all">
                Back to Movies
            </Link>
        </div>
    );

    return (
        <div className="min-h-screen bg-black text-white pt-24">
            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="aspect-[2/3] bg-zinc-800 rounded-3xl flex items-center justify-center text-8xl font-black text-zinc-700 shadow-2xl overflow-hidden relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent"></div>
                        {movie.title[0]}
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        <div>
                            <span className="text-indigo-400 font-black uppercase tracking-[0.4em] text-xs mb-3 block">Selected Movie</span>
                            <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none mb-6">
                                {movie.title}
                            </h1>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <span className="px-6 py-2 bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 rounded-full text-xs font-black uppercase tracking-widest">{movie.genre}</span>
                            <span className="px-6 py-2 bg-zinc-800/50 border border-zinc-700 text-zinc-300 rounded-full text-xs font-black uppercase tracking-widest">{movie.language}</span>
                            <span className="px-6 py-2 bg-zinc-800/50 border border-zinc-700 text-zinc-300 rounded-full text-xs font-black uppercase tracking-widest">{movie.durationMinutes} mins</span>
                        </div>

                        <div className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 backdrop-blur-xl">
                            <h3 className="text-sm font-black uppercase tracking-widest text-zinc-500 mb-4">Synopsis</h3>
                            <p className="text-xl text-zinc-300 leading-relaxed font-medium">
                                {movie.description}
                            </p>
                        </div>

                        <div className="pt-8">
                            <h2 className="text-2xl font-black uppercase italic tracking-tight mb-8">Select <span className="text-indigo-500">Show Time</span></h2>
                            <div className="flex flex-wrap gap-4">
                                {shows.length > 0 ? shows.map((show) => (
                                    <Link
                                        key={show.id}
                                        href={`/booking/${show.id}`}
                                        className="px-10 py-5 bg-zinc-900 hover:bg-indigo-600 border border-zinc-800 hover:border-indigo-500 rounded-2xl transition-all font-black text-lg shadow-xl hover:shadow-indigo-600/20"
                                    >
                                        {new Date(show.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </Link>
                                )) : (
                                    <p className="text-zinc-500 italic">No shows available for this movie yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
