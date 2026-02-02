"use client";

import { useState, useMemo } from "react";
import MovieCard from "./MovieCard";
import { Movie } from "@/types";

interface MovieListProps {
    initialMovies: Movie[];
}

export default function MovieList({ initialMovies }: MovieListProps) {
    const [search, setSearch] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("All");
    const [selectedLanguage, setSelectedLanguage] = useState("All");

    const genres = useMemo(() => ["All", ...new Set(initialMovies.map(m => m.genre))], [initialMovies]);
    const languages = useMemo(() => ["All", ...new Set(initialMovies.map(m => m.language))], [initialMovies]);

    const filteredMovies = useMemo(() => {
        return initialMovies.filter(movie => {
            const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase()) ||
                movie.description.toLowerCase().includes(search.toLowerCase());
            const matchesGenre = selectedGenre === "All" || movie.genre === selectedGenre;
            const matchesLanguage = selectedLanguage === "All" || movie.language === selectedLanguage;
            return matchesSearch && matchesGenre && matchesLanguage;
        });
    }, [initialMovies, search, selectedGenre, selectedLanguage]);

    return (
        <div className="space-y-12">
            {/* Search and Filters Bar */}
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-white dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 backdrop-blur-sm">
                <div className="relative w-full md:max-w-md">
                    <input
                        type="text"
                        placeholder="Search movies, genres, descriptions..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-12 py-3 focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                    />
                    <svg className="absolute left-4 top-3.5 w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>

                <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                    <div className="flex flex-col gap-1.5 min-w-[120px]">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Genre</label>
                        <select
                            value={selectedGenre}
                            onChange={(e) => setSelectedGenre(e.target.value)}
                            className="bg-zinc-100 dark:bg-zinc-800 border-none rounded-lg py-2 pl-3 pr-8 text-xs font-bold focus:ring-2 focus:ring-indigo-500 transition-all"
                        >
                            {genres.map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                    </div>

                    <div className="flex flex-col gap-1.5 min-w-[120px]">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Language</label>
                        <select
                            value={selectedLanguage}
                            onChange={(e) => setSelectedLanguage(e.target.value)}
                            className="bg-zinc-100 dark:bg-zinc-800 border-none rounded-lg py-2 pl-3 pr-8 text-xs font-bold focus:ring-2 focus:ring-indigo-500 transition-all"
                        >
                            {languages.map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredMovies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

            {filteredMovies.length === 0 && (
                <div className="text-center py-20 bg-zinc-100/50 dark:bg-zinc-900/20 rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800">
                    <svg className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <p className="text-zinc-500 text-lg italic">No movies found matching your criteria.</p>
                    <button
                        onClick={() => { setSearch(""); setSelectedGenre("All"); setSelectedLanguage("All"); }}
                        className="mt-4 text-indigo-500 hover:underline font-bold"
                    >
                        Clear all filters
                    </button>
                </div>
            )}
        </div>
    );
}
