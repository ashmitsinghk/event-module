"use client"

import React from "react"
import { useEffect, useState, useRef } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

type Banner = { id: string; title: string; img: string; alt: string }
type EventCategory = { id: string; title: string; img: string }
type Event = { id: string; category: string; name: string; price: string; img: string }

export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  // Carousel state - ALL HOOKS MUST BE CALLED BEFORE ANY RETURNS
  const [index, setIndex] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const touchDeltaX = useRef(0)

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
    { id: "c1", title: "IIT-D", img: "/pears.svg" },
    { id: "c2", title: "DU", img: "/watermelon.svg" },
    { id: "c3", title: "GGSIU", img: "/lemon.svg" },
    { id: "c4", title: "DTU", img: "/wood.svg" },
  ]

  const events: Event[] = [
    { id: "e1", category: "Campus", name: "Event name", price: "₹1099", img: "/brand1.svg" },
    { id: "e2", category: "Events", name: "Event name", price: "₹1099", img: "/brand2.svg" },
    { id: "e3", category: "Movies", name: "Event name", price: "₹1099", img: "/brand3.svg" },
    { id: "e4", category: "Sports", name: "Event name", price: "₹1099", img: "/brand3.svg" },
  ]

  return (
    <div className={`min-h-dvh bg-gray-50 ${inter.className}`}>
      {/* Responsive container */}
      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl bg-white">
        <header className="px-4 sm:px-6 md:px-8 pt-4 pb-2">
          {/* Location and Logo */}
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div className="flex items-center gap-2">
              <LocationIcon />
              <div>
                <p className="text-sm font-bold text-zinc-900">{session?.user?.current_city || "City"}</p>
                <p className="text-xs text-zinc-500">{session?.user?.current_state || "State"}</p>
              </div>
            </div>
            <div className="flex items-center gap-32 sm:gap-16 md:gap-24 lg:gap-36">
              <span className="text-lg md:text-xl font-bold">Logo</span>
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-zinc-300 flex items-center justify-center overflow-hidden">
                {session?.user?.image ? (
                  <img 
                    src={session.user.image} 
                    alt={session.user.name || "User profile"} 
                    className="w-full h-full object-cover"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <UserIcon />
                )}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <form role="search" className="relative mb-4 md:mb-6">
            <input
              type="search"
              placeholder="Search"
              aria-label="Search"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 md:pl-12 pr-3 py-2 md:py-3 text-[15px] md:text-base placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
            <svg
              aria-hidden="true"
              className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-zinc-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20L17 17" />
            </svg>
          </form>
        </header>

        <main className="px-4 sm:px-6 md:px-8 pb-[96px] md:pb-24">
          {/* Banner carousel */}
          <section aria-label="Promotions" className="mb-6 md:mb-8">
            <div
              className="relative w-full h-96 md:h-[28rem] lg:h-[32rem] overflow-hidden rounded-xl"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div
                ref={sliderRef}
                className="flex"
                style={{ 
                  width: `${banners.length * 15}%`, 
                  transform: `translateX(calc(-${index * 100}% + 25%))`, 
                  height: "100%" 
                }}
              >
                {banners.map((b, slideIndex) => (
                  <div key={b.id} className="w-full h-full shrink-0 px-4">
                    <div 
                      className="relative w-full h-full rounded-xl overflow-hidden cursor-pointer transition-transform hover:scale-[1.02]"
                      onClick={() => {
                        if (slideIndex !== index) {
                          goToSlide(slideIndex)
                        }
                      }}
                    >
                      <img
                        src={b.img || "/placeholder.svg"}
                        alt={b.alt}
                        className="h-full w-full object-cover"
                        crossOrigin="anonymous"
                      />
                      <div className="absolute inset-0 flex items-start">
                        <h3 className="m-4 rounded-md bg-white/80 px-3 py-1.5 text-sm font-bold text-zinc-900">
                          {b.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={goToPrevious}
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white/90 rounded-full p-2 md:p-3 shadow-lg transition-all"
                aria-label="Previous slide"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button
                onClick={goToNext}
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white/90 rounded-full p-2 md:p-3 shadow-lg transition-all"
                aria-label="Next slide"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Clickable Dots */}
              <div className="absolute bottom-2 md:bottom-4 left-0 right-0 flex justify-center gap-2 md:gap-3">
                {banners.map((b, i) => (
                  <button
                    key={b.id}
                    onClick={() => goToSlide(i)}
                    className={`h-1.5 w-1.5 md:h-2 md:w-2 rounded-full transition-all ${
                      i === index ? "bg-zinc-900" : "bg-zinc-400/70 hover:bg-zinc-600"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
                <span className="sr-only">{`Slide ${index + 1} of ${banners.length}`}</span>
              </div>
            </div>
          </section>

          {/* Categories */}
          <section aria-labelledby="categories" className="mb-6 md:mb-8">
            <div className="mb-3 md:mb-4 flex items-center gap-3">
              <h2 id="categories" className="text-base md:text-lg font-bold">
                campuses
              </h2>
              <a href="/all-campus">
              <button className="text-sm md:text-base font-bold text-sky-600" aria-label="See all categories">
                {"See all >"}
              </button>
              </a>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4 md:gap-6">
              {eventCategories.map((category) => (
                <div key={category.id} className="text-center">
                  <div className="mx-auto h-16 w-16 md:h-20 md:w-20 lg:h-24 lg:w-24 overflow-hidden rounded-full border border-zinc-200 bg-white mb-2">
                    <img
                      src={category.img || "/placeholder.svg"}
                      alt={category.title}
                      className="h-full w-full object-cover"
                      crossOrigin="anonymous"
                    />
                  </div>
                  <p className="text-xs md:text-sm font-bold text-zinc-700">{category.title}</p>
                </div>
              ))}
            </div>
          </section>
          <div className="flex flex-row gap-3 md:gap-4 justify-center mb-6 md:mb-8">
          <button className="px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold text-white bg-gray-800 rounded-full hover:bg-gray-100 hover:text-gray-800">
  Category
</button>
<button className="px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold text-white bg-gray-800 rounded-full hover:bg-gray-100 hover:text-gray-800">
  Date
</button>
<button className="px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold text-white bg-gray-800 rounded-full hover:bg-gray-100 hover:text-gray-800">
  Price
</button>
<button className="px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold text-white bg-gray-800 rounded-full hover:bg-gray-100 hover:text-gray-800">
  language
</button>
</div>

          {/* All Events */}
          <section aria-labelledby="all-events" className="mb-6 md:mb-8">
            <div className="mb-3 md:mb-4 flex items-center gap-3">
              <h2 id="all-events" className="text-base md:text-lg font-bold">
                All  Campus Events
              </h2>
              <button className="text-sm md:text-base font-bold text-sky-600" aria-label="See all events">
                {"See all >"}
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
              {events.map((event) => (
                <article
                  key={event.id}
                  className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
                >
                  <div className="h-28 md:h-32 lg:h-36 w-full bg-zinc-100">
                    <img
                      src={event.img || "/placeholder.svg"}
                      alt={event.name}
                      className="h-full w-full object-cover"
                      crossOrigin="anonymous"
                    />
                  </div>
                  <div className="p-3 md:p-4">
                    <p className="text-[11px] md:text-xs text-zinc-500">{event.category}</p>
                    <h3 className="mt-0.5 line-clamp-2 text-sm md:text-base font-bold">{event.name}</h3>
                    <p className="mt-1 text-[13px] md:text-sm font-semibold text-emerald-600">
                      {event.price}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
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
