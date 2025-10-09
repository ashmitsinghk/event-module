"use client"

import React from "react"
import { useEffect, useState, useRef } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Inter } from "next/font/google"
import EventGrid from "../../components/home/events"
import Categories from "../../components/home/categories"
import Carousel from "../../components/home/carousel"
import Navbar from "../../components/home/navbar"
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
  date?: string | null;
  time?: string;
  duration?: string;
  language?: string;
  venue?: string;
}

export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  // Carousel state - ALL HOOKS MUST BE CALLED BEFORE ANY RETURNS
  const [index, setIndex] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const touchDeltaX = useRef(0)
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  // Toggle filter function
  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const banners: Banner[] = [
    { id: "b1", title: "Banner title", img: "/banner.svg", alt: "Event banner" },
    { id: "b2", title: "New arrivals", img: "/banner.svg", alt: "Fresh events banner" },
    { id: "b3", title: "Banner title", img: "/banner.svg", alt: "Event banner" },
    { id: "b4", title: "New arrivals", img: "/banner.svg", alt: "Fresh events banner" },
  ]

  // Navigation functions
  const goToPrevious = () => {
    setIndex((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const goToNext = () => {
    setIndex((prev) => (prev + 1) % banners.length)
  }

  const goToSlide = (slideIndex: number) => {
    setIndex(slideIndex)
  }

  // Redirect to sign in if not authenticated
  useEffect(() => {
    if (status === "loading") return // Still loading
    if (!session) {
      router.push("/auth/signin")
      return
    }
  }, [session, status, router])

  // Auto-advance every 5 seconds
  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(id)
  }, [banners.length])

  // Animate translateX when index changes
  useEffect(() => {
    const el = sliderRef.current
    if (!el) return
    el.style.transition = "transform 400ms ease"
    
    // Handle positioning based on slide index
    let transform
    if (index === 0) {
      // First slide: show completely (no offset)
      transform = '0%'
    } else if (index === banners.length - 1) {
      // Last slide: show completely (align to right)
      transform = `calc(-${index * 100}% + 50%)`
    } else {
      // Middle slides: center with partial sides visible
      transform = `calc(-${index * 100}% + 25%)`
    }
    
    el.style.transform = transform
  }, [index, banners.length])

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

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
    touchDeltaX.current = 0
    const el = sliderRef.current
    if (el) el.style.transition = "none"
  }
  function onTouchMove(e: React.TouchEvent) {
    if (touchStartX.current == null) return
    const currentX = e.touches[0].clientX
    touchDeltaX.current = currentX - touchStartX.current
    const el = sliderRef.current
    if (!el) return
    const containerWidth = el.parentElement?.clientWidth || 0
    
    // Calculate base transform based on slide position
    let baseTransform
    if (index === 0) {
      baseTransform = 0
    } else if (index === banners.length - 1) {
      baseTransform = -index * containerWidth + containerWidth * 0.5
    } else {
      baseTransform = -index * containerWidth + containerWidth * 0.25
    }
    
    el.style.transform = `translateX(${baseTransform + touchDeltaX.current}px)`
  }
  function onTouchEnd() {
    const threshold = 40 // px to decide swipe
    if (touchDeltaX.current > threshold) {
      setIndex((prev) => (prev - 1 + banners.length) % banners.length)
    } else if (touchDeltaX.current < -threshold) {
      setIndex((prev) => (prev + 1) % banners.length)
    } else {
      // snap back
      const el = sliderRef.current
      if (el) {
        el.style.transition = "transform 300ms ease"
        
        let transform
        if (index === 0) {
          transform = '0%'
        } else if (index === banners.length - 1) {
          transform = `calc(-${index * 100}% + 50%)`
        } else {
          transform = `calc(-${index * 100}% + 25%)`
        }
        
        el.style.transform = transform
      }
    }
    touchStartX.current = null
    touchDeltaX.current = 0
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
      img: "/brand1.svg",
      description: "The Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
      date: "2025-10-15",
      time: "18:30",
      duration: "181 min",
      language: "English",
      venue: "PVR Cinemas"
    },
    { 
      id: "e2", 
      category: "Drama", 
      name: "The Pursuit of Happyness", 
      price: "₹149", 
      img: "/brand2.svg",
      description: "A struggling salesman takes custody of his son as he's poised to begin a life-changing professional career.",
      date: "2025-10-16",
      time: "15:00",
      duration: "117 min",
      language: "English",
      venue: "INOX Megaplex"
    },
    { 
      id: "e3", 
      category: "Comedy", 
      name: "3 Idiots", 
      price: "₹99", 
      img: "/brand3.svg",
      description: "Two friends search for their long lost companion. They have a clue that he is in Goa.",
      date: "2025-10-17",
      time: "12:00",
      duration: "170 min",
      language: "Hindi",
      venue: "Cinepolis"
    },
    { 
      id: "e4", 
      category: "Thriller", 
      name: "Inception", 
      price: "₹179", 
      img: "/brand1.svg",
      description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task.",
      date: "2025-10-18",
      time: "21:00",
      duration: "148 min",
      language: "English",
      venue: "Carnival Cinemas"
    },
  ]

  return (
    <div className={`min-h-dvh bg-gray-50 ${inter.className}`}>
      {/* Responsive container */}
      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl bg-white">
        <Navbar />

        <main className="px-4 sm:px-6 md:px-8 pb-[96px] md:pb-24">
          {/* Banner carousel (replaced by Carousel component) */}
          <Carousel banners={banners} />

          {/* Categories */}
          <Categories
            categories={eventCategories.map((c) => ({ id: c.id, title: c.title, img: c.img, href: c.title === 'Movies' ? '/movies' : '#' }))}
            title="Movies"
            seeAllHref="/movies/allevents"
            gridClass="grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10"
          />
          <div className="flex flex-row gap-3 md:gap-4 justify-center mb-6 md:mb-8">
          <button 
            onClick={() => toggleFilter('category')}
            className={`px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold rounded-full transition ${
              activeFilters.includes('category')
                ? 'bg-gray-800 text-gray-200'
                : 'text-black bg-white border border-gray-200 hover:bg-gray-100 hover:text-gray-800'
            }`}
          >
            Category
          </button>
          <button 
            onClick={() => toggleFilter('date')}
            className={`px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold rounded-full transition ${
              activeFilters.includes('date')
                ? 'bg-gray-800 text-gray-200'
                : 'text-black bg-white border border-gray-200 hover:bg-gray-100 hover:text-gray-800'
            }`}
          >
            Date
          </button>
          <button 
            onClick={() => toggleFilter('price')}
            className={`px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold rounded-full transition ${
              activeFilters.includes('price')
                ? 'bg-gray-800 text-gray-200'
                : 'text-black bg-white border border-gray-200 hover:bg-gray-100 hover:text-gray-800'
            }`}
          >
            Price
          </button>
          <button 
            onClick={() => toggleFilter('language')}
            className={`px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold rounded-full transition ${
              activeFilters.includes('language')
                ? 'bg-gray-800 text-gray-200'
                : 'text-black bg-white border border-gray-200 hover:bg-gray-100 hover:text-gray-800'
            }`}
          >
            Language
          </button>
</div>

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

/* Components */
function TabItem({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button
      className={`flex flex-col items-center gap-1 text-xs ${active ? "text-zinc-900" : "text-zinc-500"}`}
      aria-current={active ? "page" : undefined}
    >
      <span className="h-5 w-5">{icon}</span>
      <span className="sr-only">{label}</span>
    </button>
  )
}

/* Icons */
function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-zinc-600">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 11l8-7 8 7" />
      <path d="M5 10v10h14V10" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function TicketIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2z" />
      <path d="M13 5v2" />
      <path d="M13 17v2" />
      <path d="M13 11v2" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  )
}

function DotsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="5" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="19" cy="12" r="1.6" />
    </svg>
  )
}
