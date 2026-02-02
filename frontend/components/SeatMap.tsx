"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

interface SeatMapProps {
    showId: string;
}

export default function SeatMap({ showId }: SeatMapProps) {
    const [seats, setSeats] = useState<any[]>([]);
    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (showId) {
            api.getAvailableSeats(showId)
                .then((data: any) => {
                    // Assuming data is a list of ShowSeatStatus
                    setSeats(data);
                })
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [showId]);

    const toggleSeat = (seatId: string) => {
        setSelectedSeats(prev =>
            prev.includes(seatId) ? prev.filter(s => s !== seatId) : [...prev, seatId]
        );
    };

    const handleBooking = async () => {
        setBooking(true);
        try {
            // In a real app, we'd have a user ID from session
            const userId = "c1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d"; // Placeholder
            const res = await api.lockSeats({
                showId,
                userId,
                seatIds: selectedSeats
            });

            // Auto-confirm for this demo
            await api.confirmBooking(res.id);

            alert("Booking Successful!");
            router.push("/");
        } catch (err: any) {
            alert("Booking failed: " + err.message);
        } finally {
            setBooking(false);
        }
    };

    if (loading) return <div className="p-20 text-center text-zinc-500 animate-pulse">Loading seating arrangement...</div>;

    // Group seats by row for display
    const rows = [...new Set(seats.map(s => s.seat.rowCode))].sort();

    return (
        <div className="flex flex-col items-center gap-12 p-8 bg-zinc-950 rounded-3xl border border-zinc-800 shadow-2xl">
            {/* Screen */}
            <div className="w-full max-w-lg">
                <div className="h-2 w-full bg-indigo-500 rounded-full shadow-[0_0_20px_rgba(99,102,241,0.5)] mb-2"></div>
                <p className="text-center text-xs text-zinc-500 uppercase tracking-[0.5em]">Screen This Way</p>
            </div>

            {/* Seats */}
            <div className="grid gap-3">
                {rows.map(rowCode => (
                    <div key={rowCode} className="flex gap-3 items-center">
                        <span className="w-4 text-xs font-bold text-zinc-600 mr-2">{rowCode}</span>
                        {seats
                            .filter(s => s.seat.rowCode === rowCode)
                            .sort((a, b) => a.seat.seatNumber - b.seat.seatNumber)
                            .map((seatStatus) => {
                                const isSelected = selectedSeats.includes(seatStatus.seat.id);
                                const isBooked = seatStatus.status === 'BOOKED';
                                const isLocked = seatStatus.status === 'LOCKED';

                                return (
                                    <button
                                        key={seatStatus.seat.id}
                                        disabled={isBooked || isLocked}
                                        onClick={() => toggleSeat(seatStatus.seat.id)}
                                        className={`
                                            w-8 h-8 rounded-md text-[10px] font-bold transition-all transform
                                            ${isBooked ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed' :
                                                isLocked ? 'bg-zinc-800/50 text-orange-500/50 cursor-not-allowed' :
                                                    isSelected ? 'bg-indigo-600 text-white scale-110 shadow-lg shadow-indigo-500/40' :
                                                        'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'}
                                        `}
                                    >
                                        {seatStatus.seat.seatNumber}
                                    </button>
                                );
                            })}
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div className="flex gap-8 text-xs">
                <div className="flex items-center gap-2 text-zinc-400">
                    <div className="w-4 h-4 rounded bg-zinc-900"></div> Available
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                    <div className="w-4 h-4 rounded bg-indigo-600"></div> Selected
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                    <div className="w-4 h-4 rounded bg-zinc-800"></div> Booked
                </div>
            </div>

            {/* Summary */}
            <div className="w-full flex justify-between items-center bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                <div>
                    <p className="text-zinc-500 text-xs mb-1 uppercase tracking-wider">Seats Selected</p>
                    <p className="font-bold text-white">
                        {selectedSeats.length > 0 ? `${selectedSeats.length} Seats` : 'None'}
                    </p>
                </div>
                <div>
                    <p className="text-zinc-500 text-xs mb-1 uppercase tracking-wider text-right">Total Price</p>
                    <p className="text-2xl font-black text-indigo-400">
                        ₹{selectedSeats.length * 250}
                    </p>
                </div>
            </div>

            <button
                disabled={selectedSeats.length === 0 || booking}
                onClick={handleBooking}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black rounded-xl transition-all shadow-xl shadow-indigo-600/20 uppercase"
            >
                {booking ? 'Processing...' : 'Confirm Booking'}
            </button>
        </div>
    );
}
