"use client"

import React from "react"
import { useEffect, useState, useRef } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Inter } from "next/font/google"
import Image from "next/image"
import EventGrid from "../../components/home/events"
import Categories from "../../components/home/categories"
import Navbar from "../../components/home/navbar"
import DesktopNavbar from "../../components/home/desktop-navbar"
import DesktopMainLayout from "../../components/home/desktop-main-layout"
import { useDesktop } from "../../hooks/useDesktop"
const inter = Inter({ subsets: ["latin"] })

type Banner = { id: string; title: string; img: string; alt: string; description?: string }
type EventCategory = { id: string; title: string; img: string }
type Event = { id: string; category: string; name: string; price: string; img: string }

export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const isDesktop = useDesktop()

  // Carousel state - ALL HOOKS MUST BE CALLED BEFORE ANY RETURNS
  const [index, setIndex] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const touchDeltaX = useRef(0)

  const banners: Banner[] = [
    { id: "b1", title: "Discover Amazing Events", img: "/Banner.svg", alt: "Event banner", description: "Find the best events, movies, and sports activities near you" },
    { id: "b2", title: "New Experiences Await", img: "/Banner.svg", alt: "Fresh events banner", description: "Join exciting events and create memorable moments" },
  ]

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
    el.style.transform = `translateX(-${index * 100}%)`
  }, [index])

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
    const width = el.clientWidth / banners.length
    const base = -index * width
    el.style.transform = `translateX(${base + touchDeltaX.current}px)`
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
        el.style.transform = `translateX(-${index * 100}%)`
      }
    }
    touchStartX.current = null
    touchDeltaX.current = 0
  }

  const eventCategories: EventCategory[] = [
    { id: "c1", title: "Campus", img: "/pears.svg", },
    { id: "c2", title: "Events", img: "/watermelon.svg" },
    { id: "c3", title: "Movies", img: "/lemon.svg" },
    { id: "c4", title: "Sports", img: "/wood.svg" },
  ]

  const events: Event[] = [
    { id: "e1", category: "Campus", name: "Event name", price: "₹1099", img: "/zerotoone.svg" },
    { id: "e2", category: "Events", name: "Event name", price: "₹1099", img: "/flyer.svg" },
    { id: "e3", category: "Movies", name: "Event name", price: "₹1099", img: "/zerotoone.svg" },
    { id: "e4", category: "Sports", name: "Event name", price: "₹1099", img: "/flyer.svg" },
     { id: "e5", category: "Campus", name: "Event name", price: "₹1099", img: "/zerotoone.svg" },
    { id: "e6", category: "Events", name: "Event name", price: "₹1099", img: "/flyer.svg" },
    { id: "e7", category: "Movies", name: "Event name", price: "₹1099", img: "/zerotoone.svg" },
    { id: "e8", category: "Sports", name: "Event name", price: "₹1099", img: "/flyer.svg" },
  ]

  // Prepare categories and events with hrefs
  const routeMap: Record<string, string> = {
    Campus: "/campus",
    Events: "/Eventspage",
    Movies: "/movies",
    Home: "/home",
    Sports: "/sports",
  }
  
  const categoriesWithHref = eventCategories.map((c) => ({
    id: c.id,
    title: c.title,
    img: c.img,
    href: routeMap[c.title] ?? "/Eventspage",
  }))

  const eventsWithHref = events.map((e) => ({ 
    ...e, 
    href: `/Eventspage/Eventname/${e.id}` 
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

        <main className="px-4 sm:px-6 md:px-8 pb-[96px] md:pb-24">
          {/* Banner carousel */}
          <section aria-label="Promotions" className="mb-6 md:mb-8">
            <div
              className="relative w-full overflow-hidden rounded-xl bg-zinc-100"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div
                ref={sliderRef}
                className="flex"
                style={{ width: `${banners.length * 50}%`, transform: `translateX(-${index * 100}%)` }}
              >
                {banners.map((b) => (
                  <div key={b.id} className="w-full shrink-0">
                    <div className="relative w-full aspect-[16/8] md:aspect-[20/7]">
                      <Image
                        src={"/brand1.svg"}
                        alt={b.alt}
                        width={800}
                        height={400}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-start">
                        <h3 className="m-4 md:m-6 rounded-md bg-white/80 px-3 md:px-4 py-1.5 md:py-2 text-sm md:text-base font-semibold text-zinc-900">
                          {b.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dots */}
              <div className="pointer-events-none absolute bottom-2 left-0 right-0 flex justify-center gap-2">
                {banners.map((b, i) => (
                  <span
                    key={b.id}
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${i === index ? "bg-zinc-900" : "bg-zinc-400/70"}`}
                  />
                ))}
                <span className="sr-only">{`Slide ${index + 1} of ${banners.length}`}</span>
              </div>
            </div>
          </section>

          {/* Categories */}
          <Categories
            categories={categoriesWithHref}
            title="Categories"
            seeAllHref="/Eventspage"
            gridClass="grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10"
          />

          {/* All Events */}
          <EventGrid
            events={eventsWithHref}
            title="All Events"
            seeAllHref="/home"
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
