"use client"

import React from "react"
import { useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Inter } from "next/font/google"
import EventGrid from "../../components/home/events"
import Categories from "../../components/home/categories"
import Carousel, { FilterButtons, useFilters } from "../../components/home/carousel"
import Navbar from "../../components/home/navbar"
import DesktopNavbar from "../../components/home/desktop-navbar"
import DesktopMainLayout from "../../components/home/desktop-main-layout"
import { useDesktop } from "../../hooks/useDesktop"
const inter = Inter({ subsets: ["latin"] })

type Banner = { id: string; title: string; img: string; alt: string }
type EventCategory = { id: string; title: string; img: string }
type Event = { 
  id: string; 
  category: string; 
  name: string; 
  price: string; 
  img: string;
  description?: string;
  date?: string; // Changed from string | null to string | undefined
  time?: string;
  duration?: string;
  language: string;
  venue?: string;
  href?: string;
  ageLimit: string;
  eventType: string;
}

export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const isDesktop = useDesktop()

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
    { id: "c1", title: "English", img: "/aujla.svg" },
    { id: "c2", title: "Hindi", img: "/diljit.svg" },
    { id: "c3", title: "Punjabi", img: "/prateek.svg" },
    { id: "c4", title: "Telegu", img: "/samay.svg" },
  ]

  const events: Event[] = [
    { 
      id: "e1", 
      category: "Action", 
      name: "Avengers: Endgame", 
      price: "₹199", 
      img: "/avengers.jpeg",
      description: "The Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
      date: "2025-10-15",
      time: "18:30",
      duration: "181 min",
      language: "English",
      venue: "PVR Cinemas",
      ageLimit: "13+",
      eventType: "movies"
    },
    { 
      id: "e2", 
      category: "Drama", 
      name: "The Pursuit of Happyness", 
      price: "₹149", 
      img: "/pursuitofhappyness.jpeg",
      description: "A struggling salesman takes custody of his son as he's poised to begin a life-changing professional career.",
      date: "2025-10-16",
      time: "15:00",
      duration: "117 min",
      language: "English",
      venue: "INOX Megaplex",
      ageLimit: "All",
      eventType: "movies"
    },
    { 
      id: "e3", 
      category: "Comedy", 
      name: "3 Idiots", 
      price: "₹99", 
      img: "/3idiots.jpeg",
      description: "Two friends search for their long lost companion. They have a clue that he is in Goa.",
      date: "2025-10-17",
      time: "12:00",
      duration: "170 min",
      language: "Hindi",
      venue: "Cinepolis",
      ageLimit: "All",
      eventType: "movies"
    },
    { 
      id: "e4", 
      category: "Thriller", 
      name: "Inception", 
      price: "₹179", 
      img: "/inception.jpeg",
      description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task.",
      date: "2025-10-18",
      time: "21:00",
      duration: "148 min",
      language: "English",
      venue: "Carnival Cinemas",
      ageLimit: "13+",
      eventType: "movies"
    },
  ]

  // Add href to events for navigation
  const eventsWithHref = events.map(event => ({
    ...event,
    href: `/movies/${event.id}`
  }))

  // Desktop Layout
  if (isDesktop) {
    return (
      <div className={`min-h-screen bg-gray-50 ${inter.className}`}>
        <DesktopNavbar logoText="EventApp" />
        <DesktopMainLayout events={eventsWithHref} />
      </div>
    )
  }

  // Mobile Layout (existing)
  return (
    <div className={`min-h-dvh bg-gray-50 ${inter.className}`}>
      {/* Responsive container */}
      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl bg-white">
        <Navbar />

        <main className="px-4 sm:px-6 md:px-8 pb-[96px] md:pb-24 pt-0 md:pt-36">
          {/* Banner carousel (replaced by Carousel component) */}
          <Carousel banners={banners} />

          {/* Categories */}
          <Categories
            categories={eventCategories.map((c) => ({ id: c.id, title: c.title, img: c.img, href: c.title === 'Movies' ? '/movies' : '#' }))}
            title="Movies"
            seeAllHref="/movie/allevents"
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
            events={events.map((e) => ({ ...e, href: `/movies/${e.id}` }))}
            title="All Movies"
            seeAllHref="/movies/allevents"
            gridClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
          />
        </main>
      </div>

      {/* Bottom Tab Bar */}
      
    </div>
  )
}



