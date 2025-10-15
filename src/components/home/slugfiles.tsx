"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { getCampusById } from "@/lib/campuses";
import { baseEvents as sharedBaseEvents, getEventById } from "@/lib/events";
import { useSession } from "next-auth/react";
import Navbar from "./navbar";

// Add type definitions
type Event = {
  id: string;
  category: string;
  name: string;
  price: string;
  img: string;
};

type Campus = {
  id: string;
  name: string;
  fullName: string;
  image: string;
  location: string;
};

// use shared events list from src/lib/events
const baseEvents = sharedBaseEvents as Event[];

interface Props {
    /** slug in the form of '{campusId}-{eventId}' */
    slug?: string;
    /** alternatively pass campus and event directly */
    campus?: Campus;
    event?: Event;
    /** callback when campus is missing instead of redirecting */
    onCampusMissing?: () => void;
}

export default function CampusEventComponent({ slug, campus: propCampus, event: propEvent, onCampusMissing }: Props) {
    const router = useRouter();
    const [campus, setCampus] = useState<Campus | null>(propCampus || null);
    const [event, setEvent] = useState<Event | null>(propEvent || null);
    const [qty, setQty] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [isBooking, setIsBooking] = useState(false);
    const { data: session } = useSession();

    // lock background scroll when modal is open
    useEffect(() => {
        if (showModal) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [showModal]);

    const handleConfirmBooking = async () => {
        if (isBooking) return;
        setIsBooking(true);
        try {
            // TODO: call booking API here. For now simulate a short delay.
            await new Promise((res) => setTimeout(res, 800));
            setShowModal(false);
            alert(`Booked ${qty} seat(s) for ₹${total}`);
        } catch (err) {
            console.error('Booking error:', err);
            alert('Booking failed. Please try again.');
        } finally {
            setIsBooking(false);
        }
    };

    useEffect(() => {
        // If props supplied directly, prefer them
        if (propCampus) setCampus(propCampus);
        if (propEvent) setEvent(propEvent);

        // If slug provided, parse it
        const s = slug;
        if (!s) return;
        const parts = s.split("-");
        const eventId = parts[parts.length - 1];
        const campusId = parts.slice(0, parts.length - 1).join("-");

        // resolve campus via shared helper (handles exact and normalized matches)
        const c = getCampusById(campusId);
        if (!c) {
            if (onCampusMissing) {
                onCampusMissing();
            } else {
                // default fallback — navigate to the parsed campus page if possible
                if (campusId) {
                    router.push(`/campuses/${campusId}`);
                } else {
                    router.push(`/campuses`);
                }
            }
            return;
        }
        setCampus(c);

        const ev = getEventById(eventId) || baseEvents[0];
        if (ev) {
            const newEvent: Event = { 
                id: String(ev.id),
                category: String(ev.category || ''),
                price: String(ev.price || '0'),
                img: String(ev.img || '/brand1.svg'),
                name: `${c.name} ${ev.name}` 
            };
            setEvent(newEvent);
        }
    }, [slug, propCampus, propEvent, onCampusMissing, router]);

    if (!campus || !event) {
        return (
            <div className="min-h-dvh bg-white flex items-center justify-center">
                <p className="text-sm text-zinc-600">Loading event...</p>
            </div>
        );
    }

    // parse numeric price (simple) - handle possibly undefined price
    const numericPrice = Number((event.price || "").replace(/[^0-9]/g, "")) || 0;
    const total = numericPrice * qty;

    return (
        <div className="min-h-dvh bg-gray-50">
            <div className="mx-auto w-full max-w-[420px] bg-white">
                <Navbar/>

                <main className="px-4 pb-8 pt-0 md:pt-36">
                    <div className="mb-4">
                        <div className="rounded-xl border-4 border-sky-300 overflow-hidden">
                            <Image src={event.img || session?.user?.image || "/brand1.svg"} alt={event.name} width={400} height={160} className="w-full h-40 object-cover" />
                        </div>
                    </div>

                    

                    <h1 className="text-xl font-bold mb-2">{event.name}</h1>
                      <div className="gap-2 mb-3 flex flex-col">
                        
                    {/* tag list with icons */}
                    <div className="gap-2 mb-3 flex flex-col">
                        {/* simple inline icon components */}
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-zinc-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                <path d="M7 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="text-xs bg-zinc-100 px-3 py-1 rounded-full">Hackathon</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-zinc-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                <path d="M7 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="text-xs bg-zinc-100 px-3 py-1 rounded-full">15 Oct, 9:00 AM</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-zinc-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                <path d="M21 10c0 6-9 11-9 11s-9-5-9-11a9 9 0 1 1 18 0z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="12" cy="10" r="2.5" fill="currentColor" />
                            </svg>
                            <span className="text-xs bg-zinc-100 px-3 py-1 rounded-full">New Delhi</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-zinc-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2 12h20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="text-xs bg-zinc-100 px-3 py-1 rounded-full">English</span>
                        </div>
                    </div>
                    </div>
                    <section className="text-md text-zinc-700 mb-4">
                        <h2 className="font-semibold mb-2">Event Details</h2>
                        <p className="leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse a accumsan dui. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Quisque varius tellus ut urna ullamcorper, at pulvinar lorem lobortis. In gravida ante sit amet, ac tempus massa ullamcorper eu.</p>
                    </section>

                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-zinc-700">Quantity</div>
                            <div className="flex items-center gap-3">
                                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-1 bg-zinc-100 rounded">-</button>
                                <div className="px-3 py-1 border rounded">{qty}</div>
                                <button onClick={() => setQty((q) => q + 1)} className="px-3 py-1 bg-zinc-100 rounded">+</button>
                            </div>
                        </div>
                    </div>

                                    <div className="mb-6 flex items-center justify-between">
                                        <div className="text-sm text-zinc-700">Total Price</div>
                                        <div className="text-lg font-semibold">₹{total}</div>
                                    </div>

                                    <button onClick={() => setShowModal(true)} className="w-full bg-black text-white py-3 rounded-lg font-semibold">Book Seats</button>

                                    {/* Modal overlay */}
                                    {showModal && (
                                        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
                                            {/* translucent backdrop */}
                                            <div className="absolute inset-0 bg-black opacity-40" onClick={() => setShowModal(false)} />

                                            <div className="relative w-full max-w-md md:mb-0 bg-white rounded-xl shadow-lg overflow-hidden z-10">
                                                <div className="p-2 border-b">
                                                    <h3 className="text-lg font-semibold">Confirm Booking</h3>
                                                    <p className="text-sm text-zinc-600">Review your seats and total before booking</p>
                                                </div>
                                                <div className="p-4 space-y-3">
                                                    <div className="flex items-center justify-between">
                                                        <div className="text-sm text-zinc-700">Subtotal</div>
                                                        <div className="font-medium">₹{numericPrice}</div>
                                                    </div>

                                                    <div className="flex items-center justify-between">
                                                        <div className="text-sm text-zinc-700">Quantity</div>
                                                        <div className="font-medium">{qty}</div>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <div className="text-sm text-zinc-700">taxes</div>
                                                        <div className="font-medium">free</div>
                                                    </div>

                                                    <div className="flex items-center justify-between">
                                                        <div className="text-sm text-zinc-700">Total</div>
                                                        <div className="text-lg font-semibold">₹{total}</div>
                                                    </div>
                                                </div>

                                                <div className="p-4 border-t flex gap-3">
                                                    <button onClick={() => setShowModal(false)} className="flex-1 py-2 rounded border">Cancel</button>
                                                    <button onClick={() => handleConfirmBooking()} className="flex-1 py-2 rounded bg-black text-white">Book Seats</button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                </main>
            </div>
        </div>
    );
}

