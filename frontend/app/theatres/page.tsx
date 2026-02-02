"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Link from "next/link";

export default function TheatresPage() {
    const [theatres, setTheatres] = useState<any[]>([]);
    const [cities, setCities] = useState<any[]>([]);
    const [selectedCity, setSelectedCity] = useState<string>("All");
    const [loading, setLoading] = useState(true);
    const [selectedTheatre, setSelectedTheatre] = useState<any>(null);
    const [shows, setShows] = useState<any[]>([]);
    const [loadingShows, setLoadingShows] = useState(false);

    useEffect(() => {
        Promise.all([
            api.getTheatres(),
            api.getCities()
        ]).then(([theatreData, cityData]) => {
            setTheatres(theatreData);
            setCities(cityData);
        })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const fetchShows = async (theatre: any) => {
        setLoadingShows(true);
        setSelectedTheatre(theatre);
        try {
            const data = await api.getShowsByTheatre(theatre.id);
            setShows(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoadingShows(false);
        }
    };

    const filteredTheatres = selectedCity === "All"
        ? theatres
        : theatres.filter(t => t.city.name === selectedCity);

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-black">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-black text-white pt-24 px-6 md:px-12 pb-24">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
                    <div>
                        <span className="text-indigo-400 font-black uppercase tracking-[0.4em] text-xs mb-3 block">Partner Network</span>
                        <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter">
                            Explore <span className="text-indigo-500">Theatres</span>
                        </h1>
                    </div>

                    <div className="flex flex-col gap-2 min-w-[200px]">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Filter by City</label>
                        <select
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                        >
                            <option value="All">All Cities</option>
                            {cities.map(city => (
                                <option key={city.id} value={city.name}>{city.name}</option>
                            ))}
                        </select>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredTheatres.map((theatre) => (
                        <div key={theatre.id} className="group bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:bg-zinc-900 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10">
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-500 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-10V4m0 10V4m0 10h1m-1 4h1m-7 10l1.22-1.22A2 2 0 0110.18 13H14a2 2 0 012 2v6"></path></svg>
                                </div>
                                <span className="px-3 py-1 bg-zinc-800 rounded text-[10px] font-black uppercase tracking-widest text-zinc-400">
                                    {theatre.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2 group-hover:text-indigo-400 transition-colors">
                                {theatre.name}
                            </h3>
                            <p className="text-zinc-500 text-sm font-medium mb-6 line-clamp-1 italic">
                                {theatre.address}, {theatre.city.name}
                            </p>

                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => fetchShows(theatre)}
                                    className="w-full py-3 bg-zinc-800 hover:bg-indigo-600 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                                >
                                    View Playing Movies
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Shows Modal/Section */}
                {selectedTheatre && (
                    <div className="mt-24 p-12 bg-zinc-900/50 border border-indigo-500/30 rounded-[3rem] backdrop-blur-3xl animate-in fade-in slide-in-from-bottom-8 duration-500">
                        <div className="flex justify-between items-center mb-12">
                            <div>
                                <span className="text-indigo-400 font-black uppercase tracking-widest text-xs mb-2 block">Now Showing @</span>
                                <h2 className="text-4xl font-black italic uppercase tracking-tighter">{selectedTheatre.name}</h2>
                            </div>
                            <button
                                onClick={() => setSelectedTheatre(null)}
                                className="p-3 hover:bg-zinc-800 rounded-full transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>

                        {loadingShows ? (
                            <div className="py-20 text-center animate-pulse text-zinc-500 font-bold uppercase tracking-widest">Finding Shows...</div>
                        ) : shows.length > 0 ? (
                            <div className="grid grid-cols-1 gap-6">
                                {/* Group shows by movie */}
                                {Object.entries(
                                    shows.reduce((acc: any, show: any) => {
                                        const movieTitle = show.movie.title;
                                        if (!acc[movieTitle]) acc[movieTitle] = [];
                                        acc[movieTitle].push(show);
                                        return acc;
                                    }, {})
                                ).map(([movieTitle, movieShows]: [any, any]) => (
                                    <div key={movieTitle} className="bg-zinc-950 p-6 rounded-3xl border border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6">
                                        <div>
                                            <h4 className="text-2xl font-black uppercase italic tracking-tight mb-1">{movieTitle}</h4>
                                            <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest">{movieShows[0].movie.genre} • {movieShows[0].movie.durationMinutes} Mins</p>
                                        </div>
                                        <div className="flex flex-wrap gap-3">
                                            {movieShows.map((show: any) => (
                                                <Link
                                                    key={show.id}
                                                    href={`/booking/${show.id}`}
                                                    className="px-6 py-3 bg-zinc-900 hover:bg-indigo-600 rounded-xl text-sm font-black transition-all border border-zinc-800 hover:scale-105 shadow-xl"
                                                >
                                                    {new Date(show.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-20 text-center text-zinc-500 italic border-2 border-dashed border-zinc-800 rounded-3xl">
                                No shows currently scheduled for this theatre.
                            </div>
                        )}
                    </div>
                )}

                {filteredTheatres.length === 0 && (
                    <div className="text-center py-32 bg-zinc-900/20 rounded-3xl border-2 border-dashed border-zinc-800 mt-12">
                        <p className="text-zinc-500 text-xl italic">No theatres found in this city.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
