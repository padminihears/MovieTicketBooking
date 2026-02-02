import MovieList from "@/components/MovieList";
import { api } from "@/lib/api";
import { Movie } from "@/types";

export default async function Home() {
  let movies: Movie[] = [];

  try {
    movies = await api.getMovies();
  } catch (e) {
    console.error("Failed to fetch movies from backend:", e);
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
      {/* Hero Section */}
      <header className="relative h-[600px] flex items-center justify-center overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 scale-105 animate-pulse-slow"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-zinc-950"></div>

        <div className="relative z-10 max-w-4xl px-6 text-center">
          <div className="inline-block px-4 py-1.5 bg-indigo-600/20 border border-indigo-500/30 rounded-full text-indigo-400 text-xs font-black uppercase tracking-[0.3em] mb-6 animate-bounce-subtle">
            Now Streaming Exclusive
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 uppercase italic leading-none">
            XYZ <span className="text-indigo-500 shadow-indigo-500/50">Movies</span>
          </h1>
          <p className="text-xl text-zinc-300 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
            Experience the magic of cinema. Browse the latest blockbusters and book your seats in seconds with our state-of-the-art platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <a href="#movies" className="px-10 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl transition-all hover:scale-105 shadow-2xl shadow-indigo-600/40 uppercase tracking-widest text-sm flex items-center justify-center">
              Explore All Movies
            </a>
            <a href="#movies" className="px-10 py-4 bg-white/5 hover:bg-white/10 text-white font-black rounded-2xl transition-all border border-white/10 backdrop-blur-xl uppercase tracking-widest text-sm flex items-center justify-center">
              View Schedule
            </a>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 left-0 right-0 z-10 hidden md:block">
          <div className="max-w-7xl mx-auto px-6 flex justify-center gap-20">
            <div className="text-center">
              <p className="text-3xl font-black text-white italic">200+</p>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Theatres</p>
            </div>
            <div className="text-center border-x border-white/10 px-20">
              <p className="text-3xl font-black text-white italic">15k+</p>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Weekly Shows</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-black text-white italic">1M+</p>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Happy Viewers</p>
            </div>
          </div>
        </div>
      </header>

      {/* Movie Section */}
      <main id="movies" className="max-w-7xl mx-auto px-6 py-24 scroll-mt-20">
        <div className="mb-16">
          <span className="text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.4em] text-xs mb-3 block">Discover Content</span>
          <h2 className="text-5xl font-black flex items-center gap-4 tracking-tighter">
            Now <span className="text-zinc-300 dark:text-zinc-800 italic">Showing</span>
            <div className="h-1 w-20 bg-indigo-600 rounded-full mt-2"></div>
          </h2>
        </div>

        <MovieList initialMovies={movies} />
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-12 px-6 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-400 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black">X</div>
            <span className="font-bold text-zinc-900 dark:text-white">XYZ TICKETS</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-indigo-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Contact Us</a>
          </div>
          <p>© 2026 XYZ Movie Booking Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
