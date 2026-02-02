"use client";

import SeatMap from "@/components/SeatMap";
import { useParams } from "next/navigation";

export default function BookingPage() {
    const { showId } = useParams();

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6">
            <div className="w-full max-w-2xl">
                <header className="text-center mb-12">
                    <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-2">
                        Select Your <span className="text-indigo-500">Seats</span>
                    </h1>
                    <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold">
                        Cinema 4 • 07:00 PM • Screen 1
                    </p>
                </header>

                <SeatMap showId={showId as string} />
            </div>
        </div>
    );
}
