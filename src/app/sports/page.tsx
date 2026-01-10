"use client"

import React from "react"
import { useEffect, useState, useRef } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Inter } from "next/font/google"
import EventGrid from "../../components/home/events"
import Categories from "../../components/home/categories"
import BannerCarousel, { FilterButtons, useFilters } from "../../components/home/carousel"
import Navbar from "../../components/home/navbar"
import DesktopMainLayout from "../../components/home/desktop-main-layout"
import { useDesktop } from "../../hooks/useDesktop"
const inter = Inter({ subsets: ["latin"] })
import DesktopNavbar from "../../components/home/desktop-navbar"
import { getEventsByTypeClient, transformEventToFrontend } from '@/lib/events-client';

type Banner = { id: string; title: string; img: string; alt: string }
type EventCategory = { id: string; title: string; img: string }
type Event = {
  id: string;
  category: string;
  name: string;
  price: string;
  img: string;
  href?: string; // This might also be needed if DesktopMainLayout expects it
  date?: string; // Add if DesktopMainLayout expects it
  language: string; // Add this property
  ageLimit: string; // Add this property
  eventType: string; // Add this property
}
export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const isDesktop = useDesktop()
  const [sportsEvents, setSportsEvents] = useState<Event[]>([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [desktopSearchQuery, setDesktopSearchQuery] = useState(''); // Add search state

  // Carousel state - ALL HOOKS MUST BE CALLED BEFORE ANY RETURNS
  const [index, setIndex] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const touchDeltaX = useRef(0)
  const { activeFilters, toggleFilter } = useFilters()

  const banners: Banner[] = [
    { id: "b1", title: "Banner title", img: "/banner.svg", alt: "Event banner" },
    { id: "b2", title: "New arrivals", img: "/banner.svg", alt: "Fresh events banner" },
    { id: "b3", title: "Banner title", img: "/banner.svg", alt: "Event banner" },
    { id: "b4", title: "New arrivals", img: "/banner.svg", alt: "Fresh events banner" },
  ]

  // Navigation functions
  

  // Redirect to sign in if not authenticated
  useEffect(() => {
    if (status === "loading") return // Still loading
    if (!session) {
      router.push("/auth/signin")
      return
    }
  }, [session, status, router])

  // Auto-advance every 5 seconds
   // Fetch sports events once on mount
  useEffect(() => {
    const fetchSportsEvents = async () => {
      setEventsLoading(true);
      try {
        const dbEvents = await getEventsByTypeClient('sports');
        const transformed = dbEvents.map(transformEventToFrontend);
        setSportsEvents(transformed);
      } catch (error) {
        console.error("Failed to fetch sports events:", error);
        setSportsEvents([]); // Fallback to empty if error
      } finally {
        setEventsLoading(false);
      }
    };
    fetchSportsEvents();
  }, []); // Empty dependency array means this runs once on mount


  // Show loading while checking authentication
  if (status === "loading") {
    return (
      <div className={`min-h-dvh bg-white flex items-center justify-center ${inter.className}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-600 mx-auto"></div>
          <p className="mt-2 text-sm text-zinc-600">Loading...</p>
        </div>
      </div>
    )
  }

  // Don't render the page if not authenticated
  if (!session) {
    return null
  }

 

  const eventCategories: EventCategory[] = [
    { id: "c1", title: "Cricket", img: "/cricket.svg" },
    { id: "c2", title: "Football", img: "/football.svg" },
    { id: "c3", title: "Hockey", img: "/hockey.svg" },
    { id: "c4", title: "Boxing", img: "/boxing.svg" },
  ]


  // If desktop, use DesktopMainLayout
  if (isDesktop) {
    
     return (
          <div className={`min-h-screen bg-gray-50 ${inter.className}`}>
            <DesktopNavbar logoText="rkade" onSearch={setDesktopSearchQuery} />
            <DesktopMainLayout events={sportsEvents} searchQuery={desktopSearchQuery} />
          </div>
        )
  }

  return (
    <div className={`min-h-dvh bg-gray-50 ${inter.className}`}>
      {/* Responsive container */}
      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl bg-white">
        <Navbar />
      

        <main className="px-4 sm:px-6 md:px-8 pb-[96px] pt-0 md:pt-36">
          {/* Banner carousel with sports events from database */}
          <BannerCarousel events={sportsEvents} banners={banners} />

          {/* Categories */}
          <Categories
            categories={eventCategories.map((c) => ({ id: c.id, title: c.title, img: c.img, href: c.title === 'Cricket' ? '/sports/cricket' : '#' }))}
            title="Sports"
            categoryType="sports"
            gridClass="grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10"
          />
          <FilterButtons 
            filters={['Category', 'Date', 'Price', 'Language']}
            activeFilters={activeFilters}
            onToggleFilter={toggleFilter}
            className="justify-center"
          />

          {/* All Events */}
          <EventGrid
            events={sportsEvents}
            title="All Sports"
            seeAllHref="/sports/allevents"
            gridClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
          />
        </main>
      </div>

      {/* Bottom Tab Bar */}
      
    </div>
  )
}

/* Components */






